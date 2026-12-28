// Read-only precheck against Langfuse v4 before emitting a turn: Langfuse v4
// does not dedupe same-id OTLP writes, so existing traces must be skipped.
export async function traceExists({ baseUrl, publicKey, secretKey, traceId, fetchImpl = fetch }) {
  const url = `${baseUrl.replace(/\/+$/, "")}/api/public/v2/observations?traceId=${encodeURIComponent(traceId)}&limit=1&fields=core`;
  const auth = Buffer.from(`${publicKey}:${secretKey}`).toString("base64");
  const res = await fetchImpl(url, {
    method: "GET",
    headers: { Authorization: `Basic ${auth}` },
  });
  const body = await res.text();
  if (res.status < 200 || res.status >= 300) {
    const err = new Error(`Langfuse precheck HTTP ${res.status}: ${body.slice(0, 500)}`);
    err.code = res.status;
    err.data = body.slice(0, 4000);
    throw err;
  }
  let parsed;
  try {
    parsed = JSON.parse(body);
  } catch {
    const err = new Error(`Langfuse precheck returned non-JSON body: ${body.slice(0, 500)}`);
    err.code = res.status;
    throw err;
  }
  return Array.isArray(parsed?.data) && parsed.data.length > 0;
}
