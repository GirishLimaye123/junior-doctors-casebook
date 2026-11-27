import { NextResponse } from "next/server";
import { getSession } from "../../../lib/session";
import { setUnlocked } from "../../../lib/store";
import { getCase } from "../../../content/cases";

export async function POST(req) {
  const s = await getSession();
  if (!s || s.role !== "teacher") return NextResponse.json({ error: "Teacher only" }, { status: 403 });
  const form = await req.formData();
  const caseId = String(form.get("caseId") || "");
  if (!getCase(caseId)) return NextResponse.json({ error: "No such case" }, { status: 400 });
  await setUnlocked(caseId, form.get("unlocked") === "1");
  return NextResponse.redirect(new URL("/teacher", req.url), 303);
}
