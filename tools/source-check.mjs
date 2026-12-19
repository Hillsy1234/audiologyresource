import { createHash } from "node:crypto";
export function fingerprint(body, pdf, url) {
  const value = pdf
    ? body
    : body
        .toString()
        .replace(/<!--[\s\S]*?-->/g, " ")
        .replace(/<(script|style|noscript|svg)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
        .replace(/<[^>]*>/g, " ")
        .replace(/\s+/g, " ")
        .trim();
  // RNID rotates a hidden feedback field label on each response.
  const text =
    url === "https://rnid.org.uk/information-and-support/" && !pdf
      ? value.replace(
          /Back to top [^<>]{1,32} This field is for validation purposes and should be left unchanged\./,
          "Back to top [feedback validation]",
        )
      : value;
  return createHash("sha256").update(text).digest("hex");
}
export async function inspect(row, timeout = 11000) {
  const { url, label, title, baseline } = row;
  const result = { url, label, title, checked: new Date().toISOString() };
  try {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(timeout),
      headers: { "user-agent": "AudiologyResource/0.7 editorial link check" },
    });
    if (res.status !== 200) throw Error("HTTP " + res.status);
    const pdf = /\.pdf$/i.test(url),
      body = Buffer.from(await res.arrayBuffer());
    if (pdf && !body.subarray(0, 5).equals(Buffer.from("%PDF-")))
      throw Error("Expected PDF");
    if (
      !pdf &&
      (body.length < 800 ||
        /just a moment|access denied|captcha challenge|checking your browser|<title>[^<]*recaptcha/i.test(
          body.toString().slice(0, 5000),
        ))
    )
      throw Error("Check response manually");
    const hash = fingerprint(body, pdf, url);
    return {
      ...result,
      hash,
      status: !baseline
        ? "first observation"
        : hash === baseline
          ? "unchanged"
          : "changed",
    };
  } catch (err) {
    return {
      ...result,
      status: "unresolved",
      detail: err.message.slice(0, 100),
    };
  }
}
// Spread each publisher across the day. At most six requests run in one hourly slot.
export function batch(rows, hour) {
  const hosts = Map.groupBy(rows, (r) => new URL(r.url).hostname);
  return [...hosts.values()]
    .sort((a, b) => b.length - a.length)
    .flat()
    .filter((_, i) => i % 24 === hour);
}
