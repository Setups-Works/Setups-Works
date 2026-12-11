// Signed session cookie. Uses only Web Crypto, so the proxy and server code can both verify it.
export const COOKIE = "sw_admin";
export const MAX_AGE = 60 * 60 * 12; // twelve hours

const enc = new TextEncoder();

/** Key for signing. The password is mixed in, so changing it signs everyone out. */
const secret = () => `setups-works-admin:${process.env.ADMIN_SECRET ?? ""}:${process.env.ADMIN_EMAIL ?? ""}:${process.env.ADMIN_PASSWORD ?? ""}`;

const b64 = (bytes: ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

const sign = async (text: string) => {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret()), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64(await crypto.subtle.sign("HMAC", key, enc.encode(text)));
};

const same = (a: string, b: string) => {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
};

export async function createToken(): Promise<string> {
  const body = `v1.${Math.floor(Date.now() / 1000) + MAX_AGE}`;
  return `${body}.${await sign(body)}`;
}

export async function verifyToken(token: string | undefined): Promise<boolean> {
  if (!token || !process.env.ADMIN_PASSWORD) return false;
  const [version, expires, mac] = token.split(".");
  if (version !== "v1" || !expires || !mac) return false;
  if (Number(expires) < Date.now() / 1000) return false;
  return same(mac, await sign(`${version}.${expires}`));
}

/** Compares two strings without leaking where they differ. */
export const safeEqual = async (a: string, b: string) => same(await sign(`pw:${a}`), await sign(`pw:${b}`));
