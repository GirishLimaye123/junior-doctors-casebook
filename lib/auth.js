// Tiny signed-cookie auth. Users come from the USERS env var:
// {"ari":{"password":"...","name":"Ari","role":"student"}, ...}
export const COOKIE = "jdc_session";
const enc = new TextEncoder();

function b64url(bytes) {
  let s = "";
  const arr = new Uint8Array(bytes);
  for (let i = 0; i < arr.length; i++) s += String.fromCharCode(arr[i]);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function fromB64url(str) {
  str = str.replace(/-/g, "+").replace(/_/g, "/");
  while (str.length % 4) str += "=";
  const bin = atob(str);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function key() {
  const secret = process.env.SESSION_SECRET || "dev-secret-change-me";
  return crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

export function getUsers() {
  try {
    return JSON.parse(process.env.USERS || "{}");
  } catch {
    return {};
  }
}

export async function makeToken(username) {
  const payload = b64url(enc.encode(JSON.stringify({ u: username, exp: Date.now() + 1000 * 60 * 60 * 24 * 60 })));
  const sig = await crypto.subtle.sign("HMAC", await key(), enc.encode(payload));
  return `${payload}.${b64url(sig)}`;
}

export async function readToken(token) {
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  try {
    const ok = await crypto.subtle.verify("HMAC", await key(), fromB64url(sig), enc.encode(payload));
    if (!ok) return null;
    const data = JSON.parse(new TextDecoder().decode(fromB64url(payload)));
    if (!data.exp || data.exp < Date.now()) return null;
    const user = getUsers()[data.u];
    if (!user) return null;
    return { username: data.u, name: user.name || data.u, role: user.role || "student" };
  } catch {
    return null;
  }
}
