const crypto = require("crypto");

const encode = (value) => Buffer.from(value).toString("base64url");
const decode = (value) => Buffer.from(value, "base64url").toString("utf8");

const signature = (input, secret) =>
  crypto.createHmac("sha256", secret).update(input).digest("base64url");

const sign = (payload, secret, expiresInSeconds = 24 * 60 * 60) => {
  if (!secret) throw new Error("JWT secret is not configured");
  const issuedAt = Math.floor(Date.now() / 1000);
  const body = { ...payload, iat: issuedAt, exp: issuedAt + expiresInSeconds };
  const header = { alg: "HS256", typ: "JWT" };
  const input = `${encode(JSON.stringify(header))}.${encode(JSON.stringify(body))}`;
  return `${input}.${signature(input, secret)}`;
};

const verify = (token, secret) => {
  if (!token || !secret) return null;

  const parts = String(token).split(".");
  if (parts.length !== 3) return null;
  const [head, payload, sig] = parts;

  let header;
  try {
    header = JSON.parse(decode(head));
  } catch (e) {
    return null;
  }
  if (!header || header.alg !== "HS256") return null;

  const expected = Buffer.from(signature(`${head}.${payload}`, secret));
  const received = Buffer.from(sig);
  if (
    expected.length !== received.length ||
    !crypto.timingSafeEqual(expected, received)
  ) {
    return null;
  }

  let data;
  try {
    data = JSON.parse(decode(payload));
  } catch (e) {
    return null;
  }
  if (!data || typeof data.exp !== "number") return null;
  if (data.exp <= Math.floor(Date.now() / 1000)) return null;

  return data;
};

module.exports = { sign, verify };
