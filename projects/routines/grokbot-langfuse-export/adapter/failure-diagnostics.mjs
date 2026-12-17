// Probes run once per failed export batch to identify which layer is answering
// (Cloudflare edge / tunnel / Langfuse app) while OTLP writes fail.
import { performance } from "node:perf_hooks";

const BODY_LIMIT = 2000;

function redact(value, secrets) {
  let out = String(value ?? "");
  for (const secret of secrets) {
    if (secret && secret.length >= 3) out = out.split(secret).join("[redacted]");
  }
  return out;
}

async function probe(url, init, { fetchImpl, timeoutMs, secrets }) {
  const startedAt = performance.now();
  try {
    const res = await fetchImpl(url, { ...init, signal: AbortSignal.timeout(timeoutMs) });
    const headers = res.headers && typeof res.headers.entries === "function"
      ? Object.fromEntries(res.headers.entries())
      : { ...(res.headers ?? {}) };
    const text = await res.text();
    return {
      status: res.status,
      headers,
      body: redact(text, secrets).slice(0, BODY_LIMIT),
      duration_ms: Math.max(0, Math.round(performance.now() - startedAt)),
    };
  } catch (err) {
    return {
      error: redact(err instanceof Error ? err.message : String(err), secrets).slice(0, BODY_LIMIT),
      duration_ms: Math.max(0, Math.round(performance.now() - startedAt)),
    };
  }
}

export async function probeOnFailure({ baseUrl, publicKey, secretKey, fetchImpl = fetch, timeoutMs = 10000 }) {
  const base = String(baseUrl ?? "").replace(/\/+$/, "");
  const encoded = Buffer.from(`${publicKey ?? ""}:${secretKey ?? ""}`).toString("base64");
  const auth = `Basic ${encoded}`;
  const secrets = [auth, encoded, publicKey, secretKey];

  const [health, otel_empty_post] = await Promise.all([
    probe(`${base}/api/public/health`, { method: "GET" }, { fetchImpl, timeoutMs, secrets }),
    // Langfuse accepts an empty resourceSpans batch before any span processing,
    // so this authenticated POST exercises the OTLP route without writing data.
    probe(
      `${base}/api/public/otel/v1/traces`,
      {
        method: "POST",
        headers: { Authorization: auth, "content-type": "application/json" },
        body: JSON.stringify({ resourceSpans: [] }),
      },
      { fetchImpl, timeoutMs, secrets },
    ),
  ]);

  return { at: new Date().toISOString(), health, otel_empty_post };
}
