// Captures response status, all headers and a body prefix for OTLP HTTP writes.
// OTLPExporterError only keeps statusMessage/statusCode/body and drops headers,
// which hides whether Cloudflare, the tunnel, or Langfuse answered a 409.
import http from "node:http";
import { createRequire } from "node:module";
import path from "node:path";
import { performance } from "node:perf_hooks";
import https from "node:https";

const BODY_LIMIT = 4000;
const WRAPPED = Symbol("grokbot.httpCapture.wrapped");
const require = createRequire(import.meta.url);

let active = null;

function requestTarget(kind, isGet, args) {
  const [first, second, third] = args;
  let url;
  let options;
  let callbackIndex = -1;
  if (typeof first === "string" || first instanceof URL) {
    try {
      url = new URL(first);
    } catch {
      url = undefined;
    }
    if (typeof second === "function") callbackIndex = 1;
    else if (typeof third === "function") callbackIndex = 2;
    options = second && typeof second === "object" ? second : {};
  } else {
    options = first && typeof first === "object" ? first : {};
    if (typeof second === "function") callbackIndex = 1;
  }
  const hostname = options.hostname ?? options.host;
  const host =
    url?.host ??
    (hostname
      ? options.port && !String(hostname).endsWith(`:${options.port}`)
        ? `${hostname}:${options.port}`
        : String(hostname)
      : "localhost");
  const rawPath = url ? `${url.pathname}${url.search}` : String(options.path ?? "/");
  return {
    host,
    path: rawPath,
    pathname: url ? url.pathname : rawPath.split("?")[0],
    method: String(options.method ?? (isGet ? "GET" : "GET")).toUpperCase(),
    callbackIndex,
  };
}

function countRequestBytes(req, record) {
  let bytes = 0;
  record.request_bytes = 0;
  for (const name of ["write", "end"]) {
    const original = req[name];
    if (typeof original !== "function") continue;
    req[name] = function (chunk, ...rest) {
      if (chunk !== undefined && chunk !== null && typeof chunk !== "function") {
        const encoding = typeof rest[0] === "string" ? rest[0] : undefined;
        bytes +=
          typeof chunk === "string"
            ? Buffer.byteLength(chunk, encoding)
            : Buffer.isBuffer(chunk) || chunk instanceof Uint8Array
              ? chunk.byteLength
              : 0;
        record.request_bytes = bytes;
      }
      return original.call(this, chunk, ...rest);
    };
  }
}

function observeResponse(res, record, startedAt, push) {
  const decoder = new TextDecoder();
  let body = "";
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    if (body.length < BODY_LIMIT) body += decoder.decode().slice(0, BODY_LIMIT - body.length);
    record.body = body;
    record.duration_ms = Math.max(0, Math.round(performance.now() - startedAt));
    push(record);
  };
  // Listen alongside the exporter's own "data" listener instead of reading the
  // stream ourselves, so the exporter still receives every chunk.
  res.on("data", (chunk) => {
    if (body.length >= BODY_LIMIT) return;
    const buf = typeof chunk === "string" ? Buffer.from(chunk) : chunk;
    body += decoder.decode(buf, { stream: true }).slice(0, BODY_LIMIT - body.length);
  });
  res.on("end", finish);
  res.on("error", finish);
  res.on("close", finish);
}

export function installHttpCapture({ pathIncludes = "/api/public/otel/", max = 50 } = {}) {
  if (active) return active;
  const capacity = Math.max(1, Math.floor(Number(max)) || 50);
  const ring = new Array(capacity);
  let count = 0;
  const restored = [];

  const push = (record) => {
    ring[count % capacity] = record;
    count++;
  };
  const mark = () => count;
  const responsesSince = (index = 0) => {
    const start = Math.max(0, Number(index) || 0, count - capacity);
    const out = [];
    for (let seq = start; seq < count; seq++) out.push(ring[seq % capacity]);
    return out;
  };

  const wrapFunction = (kind, isGet, original) => {
    if (typeof original !== "function" || original[WRAPPED]) return original;
    const wrapped = function (...args) {
      const target = requestTarget(kind, isGet, args);
      if (!target.pathname.includes(pathIncludes)) return original.apply(this, args);
      const startedAt = performance.now();
      const record = {
        at: new Date().toISOString(),
        method: target.method,
        host: target.host,
        path: target.path,
        status: undefined,
        status_message: "",
        headers: {},
        body: "",
      };
      const onResponse = (res) => {
        record.status = res.statusCode;
        record.status_message = res.statusMessage ?? "";
        record.headers = { ...res.headers };
        observeResponse(res, record, startedAt, push);
      };
      if (target.callbackIndex >= 0) {
        const caller = args[target.callbackIndex];
        args[target.callbackIndex] = (res) => {
          onResponse(res);
          return caller(res);
        };
      }
      const req = original.apply(this, args);
      countRequestBytes(req, record);
      if (target.callbackIndex < 0) req.once("response", onResponse);
      return req;
    };
    wrapped[WRAPPED] = true;
    return wrapped;
  };

  const wrapModule = (mod, kind) => {
    for (const [name, isGet] of [["request", false], ["get", true]]) {
      const original = mod[name];
      const wrapped = wrapFunction(kind, isGet, original);
      if (wrapped !== original) {
        mod[name] = wrapped;
        restored.push([mod, name, original]);
      }
    }
  };

  wrapModule(http, "http");
  wrapModule(https, "https");

  // HttpExporterTransport._loadUtils() resolves `const { request } = await import("http")`
  // lazily on the first send (not at construction). That ESM namespace binding is
  // read-only and snapshots the pre-wrap CJS function, so wrapping http.request alone
  // never reaches the OTLP exporter; patch _loadUtils on the resolved CJS transport.
  let transportProto;
  let originalLoadUtils;
  try {
    const exporterEntry = require.resolve("@opentelemetry/exporter-trace-otlp-http");
    const baseEntry = createRequire(exporterEntry).resolve("@opentelemetry/otlp-exporter-base/node-http");
    const { createHttpExporterTransport } = require(path.join(path.dirname(baseEntry), "transport", "http-exporter-transport.js"));
    transportProto = createHttpExporterTransport({}).constructor.prototype;
    originalLoadUtils = transportProto._loadUtils;
    if (!originalLoadUtils[WRAPPED]) {
      const wrappedLoadUtils = async function () {
        let utils = await originalLoadUtils.call(this);
        if (typeof utils?.request === "function" && !utils.request[WRAPPED]) {
          const kind = new URL(this._parameters.url).protocol === "https:" ? "https" : "http";
          utils = { ...utils, request: wrapFunction(kind, false, utils.request) };
          this._utils = utils;
        }
        return utils;
      };
      wrappedLoadUtils[WRAPPED] = true;
      transportProto._loadUtils = wrappedLoadUtils;
    }
  } catch {
    // OTel transport layout changed or package missing: direct http/https wraps still apply.
  }

  const handle = {
    mark,
    responsesSince,
    uninstall() {
      for (const [mod, name, original] of restored) {
        if (mod[name]?.[WRAPPED]) mod[name] = original;
      }
      if (transportProto && originalLoadUtils && transportProto._loadUtils?.[WRAPPED]) {
        transportProto._loadUtils = originalLoadUtils;
      }
      if (active === handle) active = null;
    },
  };
  active = handle;
  return handle;
}

export function mark() {
  return active ? active.mark() : 0;
}

export function responsesSince(index) {
  return active ? active.responsesSince(index) : [];
}
