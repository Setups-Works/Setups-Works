// Sign-in for the admin panel: ADMIN_EMAIL (optional) and ADMIN_PASSWORD from the environment.
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE, MAX_AGE, createToken, safeEqual, verifyToken } from "./session";

export const configured = () => Boolean(process.env.ADMIN_PASSWORD);

export async function isAdmin() {
  return verifyToken((await cookies()).get(COOKIE)?.value);
}

/** Call at the top of every admin page, action and route. Sends visitors to the login page. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/sw-admin/login");
}

/** For route handlers, which should answer with 401 instead of redirecting. */
export const unauthorized = () => new Response("Unauthorized", { status: 401 });

// five wrong passwords from one address block it for fifteen minutes
const fails = new Map<string, { count: number; until: number }>();
const WINDOW = 15 * 60 * 1000;

export const blockedFor = (ip: string) => {
  const entry = fails.get(ip);
  return entry && entry.count >= 5 && entry.until > Date.now() ? Math.ceil((entry.until - Date.now()) / 60000) : 0;
};

export async function signIn(ip: string, email: string, password: string) {
  const wait = blockedFor(ip);
  if (wait) return { ok: false as const, error: `Too many attempts. Try again in ${wait} minute${wait > 1 ? "s" : ""}.` };
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return { ok: false as const, error: "ADMIN_PASSWORD is not set on the server." };
  const wantEmail = (process.env.ADMIN_EMAIL ?? "").trim().toLowerCase();
  // both are always compared, so the answer does not reveal which one was wrong
  const goodPassword = await safeEqual(password, expected);
  const goodEmail = !wantEmail || (await safeEqual(email.trim().toLowerCase(), wantEmail));
  if (!goodPassword || !goodEmail) {
    const entry = fails.get(ip);
    fails.set(ip, { count: entry && entry.until > Date.now() ? entry.count + 1 : 1, until: Date.now() + WINDOW });
    return { ok: false as const, error: "That email or password is not right." };
  }
  fails.delete(ip);
  (await cookies()).set(COOKIE, await createToken(), {
    httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/", maxAge: MAX_AGE,
  });
  return { ok: true as const };
}

export async function signOut() {
  (await cookies()).delete(COOKIE);
}
