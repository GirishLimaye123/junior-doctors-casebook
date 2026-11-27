import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE, readToken } from "./auth";

export async function getSession() {
  const store = await cookies();
  return readToken(store.get(COOKIE)?.value);
}

export async function requireSession() {
  const s = await getSession();
  if (!s) redirect("/login");
  return s;
}
