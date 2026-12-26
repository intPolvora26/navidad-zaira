import { NextRequest, NextResponse } from "next/server";
import { COOKIE, createSession, SESSION_MAX_AGE, validCode } from "../../../lib/session";
export const runtime = "nodejs";
export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (origin && origin !== req.nextUrl.origin) return new Response("Forbidden",{status:403});
  const form = await req.formData();
  const code = String(form.get("code") ?? "");
  if (code.length > 200 || !validCode(code)) return NextResponse.redirect(new URL("/?error=1",req.url),303);
  const response = NextResponse.redirect(new URL("/",req.url),303);
  response.cookies.set(COOKIE, createSession(), {
    httpOnly:true, sameSite:"strict", secure: req.nextUrl.protocol === "https:",
    path:"/", maxAge: SESSION_MAX_AGE,
  });
  return response;
}
