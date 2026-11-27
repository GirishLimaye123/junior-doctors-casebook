import { NextResponse } from "next/server";
import { COOKIE, getUsers, makeToken } from "../../../lib/auth";

export async function POST(req) {
  const form = await req.formData();
  const username = String(form.get("username") || "").trim().toLowerCase();
  const password = String(form.get("password") || "");
  const user = getUsers()[username];
  if (!user || user.password !== password) {
    return NextResponse.redirect(new URL("/login?error=1", req.url), 303);
  }
  const res = NextResponse.redirect(new URL("/", req.url), 303);
  res.cookies.set(COOKIE, await makeToken(username), { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 60 });
  return res;
}
