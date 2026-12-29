import "server-only";
import { cookies } from "next/headers";
import { createHmac, timingSafeEqual, createHash } from "crypto";

const NAME = "kief_admin";
const WEEK = 7 * 24 * 3600;
export const hasPassword = () => (process.env.ADMIN_PASSWORD || "").length >= 10;
const sign = (exp: number) => createHmac("sha256", process.env.ADMIN_PASSWORD!).update(`admin.${exp}`).digest("hex");
const same = (a: string, b: string) => timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

export async function isAdmin() {
  if (!hasPassword()) return false;
  const [exp, mac] = ((await cookies()).get(NAME)?.value || "").split(".");
  return !!mac && Number(exp) > Date.now() / 1000 && same(mac, sign(Number(exp)));
}

export async function signIn(password: string) {
  if (!hasPassword() || !same(password, process.env.ADMIN_PASSWORD!)) {
    await new Promise((r) => setTimeout(r, 1500)); // slows down guessing
    return false;
  }
  const exp = Math.floor(Date.now() / 1000) + WEEK;
  (await cookies()).set(NAME, `${exp}.${sign(exp)}`, { httpOnly: true, secure: process.env.NODE_ENV === "production" && !!process.env.VERCEL, sameSite: "strict", path: "/", maxAge: WEEK });
  return true;
}

export async function signOut() { (await cookies()).delete(NAME); }
