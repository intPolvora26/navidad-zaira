import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const COOKIE = "navidad_session";
const MAX_AGE = 60 * 60 * 24 * 30;
export const SESSION_MAX_AGE = MAX_AGE;
export function getAccessCode() {
  const code = process.env.ACCESS_CODE;
  return code && code.length >= 12 ? code : null;
}
function digest(code: string, data: string) {
  return createHmac("sha256", code).update(data).digest("hex");
}
function same(a: string, b: string) {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
export function validCode(input: string) {
  const configured = getAccessCode();
  return !!configured && same(digest(configured,"input:"+input), digest(configured,"input:"+configured));
}
export function createSession() {
  const code = getAccessCode();
  if (!code) throw new Error("ACCESS_CODE is missing or too short");
  const expires = Math.floor(Date.now()/1000)+MAX_AGE;
  return expires + "." + digest(code,"navidad:"+expires);
}
export async function authorized() {
  const code = getAccessCode();
  const token = (await cookies()).get(COOKIE)?.value;
  if (!code || !token) return false;
  const [expiry, sig, extra] = token.split(".");
  if (!expiry || !sig || extra || !/^\d+$/.test(expiry) || Number(expiry)<Date.now()/1000) return false;
  return same(sig,digest(code,"navidad:"+expiry));
}
