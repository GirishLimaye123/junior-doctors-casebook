// Storage on Vercel Blob. Records are append-only (a new file each time),
// so we never fight the CDN cache when something changes.
import { put, list } from "@vercel/blob";

const hasBlob = () => !!process.env.BLOB_READ_WRITE_TOKEN;

async function listAll(prefix) {
  if (!hasBlob()) return [];
  let cursor;
  const out = [];
  do {
    const res = await list({ prefix, cursor, limit: 1000 });
    out.push(...res.blobs);
    cursor = res.hasMore ? res.cursor : undefined;
  } while (cursor);
  return out;
}

async function fetchJSON(url) {
  const r = await fetch(url, { cache: "no-store" });
  if (!r.ok) return null;
  return r.json();
}

export async function saveRecord(prefix, data) {
  const name = `${prefix}/${Date.now()}.json`;
  await put(name, JSON.stringify(data), { access: "public", contentType: "application/json", addRandomSuffix: true });
}

export async function latestRecord(prefix) {
  const blobs = await listAll(prefix + "/");
  if (!blobs.length) return null;
  blobs.sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt));
  return fetchJSON(blobs[0].url);
}

export async function allRecords(prefix) {
  const blobs = await listAll(prefix + "/");
  blobs.sort((a, b) => new Date(a.uploadedAt) - new Date(b.uploadedAt));
  const out = [];
  for (const b of blobs) {
    const d = await fetchJSON(b.url);
    if (d) out.push(d);
  }
  return out;
}

// ---- unlocks ----
export async function isUnlocked(caseId, defaultValue) {
  const rec = await latestRecord(`state/unlock/${caseId}`);
  return rec ? !!rec.unlocked : !!defaultValue;
}
export async function setUnlocked(caseId, unlocked) {
  await saveRecord(`state/unlock/${caseId}`, { unlocked, at: new Date().toISOString() });
}

// ---- quiz scores ----
export async function saveScore(user, caseId, quizId, score, total) {
  await saveRecord(`scores/${user}/${caseId}/${quizId}`, { user, caseId, quizId, score, total, at: new Date().toISOString() });
}
export async function bestScore(user, caseId, quizId) {
  const recs = await allRecords(`scores/${user}/${caseId}/${quizId}`);
  if (!recs.length) return null;
  return recs.reduce((a, b) => (b.score > a.score ? b : a));
}

// ---- uploads ----
export async function saveUpload(user, caseId, file, contentType) {
  const safe = (file.name || "page.jpg").replace(/[^a-zA-Z0-9._-]/g, "_");
  return put(`uploads/${user}/${caseId}/${Date.now()}-${safe}`, file, { access: "public", contentType, addRandomSuffix: true });
}
export async function listUploads(user, caseId) {
  const blobs = await listAll(`uploads/${user}/${caseId}/`);
  blobs.sort((a, b) => new Date(a.uploadedAt) - new Date(b.uploadedAt));
  return blobs.map((b) => ({ pathname: b.pathname, uploadedAt: b.uploadedAt }));
}
export async function findBlobUrl(pathname) {
  const blobs = await listAll(pathname);
  const hit = blobs.find((b) => b.pathname === pathname);
  return hit ? hit.url : null;
}

// ---- case media (videos the teacher uploads) ----
export async function saveMedia(caseId, key, file) {
  const safe = (file.name || "video.mp4").replace(/[^a-zA-Z0-9._-]/g, "_");
  const blob = await put(`media/${caseId}/${key}-${safe}`, file, { access: "public", contentType: file.type || "video/mp4", addRandomSuffix: true });
  await saveRecord(`state/media/${caseId}/${key}`, { url: blob.url, at: new Date().toISOString() });
  return blob.url;
}
export async function mediaUrl(caseId, key) {
  const rec = await latestRecord(`state/media/${caseId}/${key}`);
  return rec ? rec.url : null;
}
