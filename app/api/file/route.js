import { NextResponse } from "next/server";
import { getSession } from "../../../lib/session";
import { findBlobUrl } from "../../../lib/store";

// Streams an uploaded page only to its owner or the teacher; the storage URL is never shown.
export async function GET(req) {
  const s = await getSession();
  if (!s) return new NextResponse("Not logged in", { status: 401 });
  const p = new URL(req.url).searchParams.get("p") || "";
  const parts = p.split("/");
  if (parts[0] !== "uploads" || parts.length < 4) return new NextResponse("Not found", { status: 404 });
  if (s.role !== "teacher" && parts[1] !== s.username) return new NextResponse("Not allowed", { status: 403 });
  const url = await findBlobUrl(p);
  if (!url) return new NextResponse("Not found", { status: 404 });
  const r = await fetch(url);
  return new NextResponse(r.body, { headers: { "Content-Type": r.headers.get("content-type") || "image/jpeg", "Cache-Control": "private, max-age=3600" } });
}
