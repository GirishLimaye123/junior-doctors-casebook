import { NextResponse } from "next/server";
import { getSession } from "../../../lib/session";
import { saveScore } from "../../../lib/store";
import { getCase } from "../../../content/cases";

export async function POST(req) {
  const s = await getSession();
  if (!s) return NextResponse.json({ error: "Not logged in" }, { status: 401 });
  const { caseId, quizId, score, total } = await req.json();
  if (!getCase(caseId)) return NextResponse.json({ error: "No such case" }, { status: 400 });
  await saveScore(s.username, caseId, String(quizId), Number(score) || 0, Number(total) || 0);
  return NextResponse.json({ ok: true });
}
