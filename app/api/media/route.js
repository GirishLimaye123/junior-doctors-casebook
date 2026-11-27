import { NextResponse } from "next/server";
import { getSession } from "../../../lib/session";
import { saveMedia } from "../../../lib/store";
import { getCase } from "../../../content/cases";

export async function POST(req) {
  const s = await getSession();
  if (!s || s.role !== "teacher") return NextResponse.json({ error: "Teacher only" }, { status: 403 });
  const form = await req.formData();
  const caseId = String(form.get("caseId") || "");
  const key = String(form.get("key") || "").replace(/[^a-z0-9-]/gi, "");
  const file = form.get("file");
  if (!getCase(caseId) || !key) return NextResponse.json({ error: "Bad request" }, { status: 400 });
  if (!file || typeof file === "string") return NextResponse.json({ error: "No file" }, { status: 400 });
  await saveMedia(caseId, key, file);
  return NextResponse.redirect(new URL("/teacher", req.url), 303);
}
