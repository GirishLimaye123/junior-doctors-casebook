import { NextResponse } from "next/server";
import { getSession } from "../../../lib/session";
import { saveUpload } from "../../../lib/store";
import { getCase } from "../../../content/cases";

export async function POST(req) {
  const s = await getSession();
  if (!s) return NextResponse.json({ error: "Not logged in" }, { status: 401 });
  const form = await req.formData();
  const caseId = String(form.get("caseId") || "");
  const file = form.get("file");
  if (!getCase(caseId)) return NextResponse.json({ error: "No such case" }, { status: 400 });
  if (!file || typeof file === "string") return NextResponse.json({ error: "No file" }, { status: 400 });
  if (!String(file.type).startsWith("image/")) return NextResponse.json({ error: "Please upload a photo" }, { status: 400 });
  if (file.size > 4 * 1024 * 1024) return NextResponse.json({ error: "That photo is too big" }, { status: 400 });
  await saveUpload(s.username, caseId, file, file.type);
  return NextResponse.json({ ok: true });
}
