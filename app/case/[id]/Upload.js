"use client";
import { useState } from "react";

// Shrinks phone photos before upload so they stay small and fast.
async function shrink(file) {
  if (!file.type.startsWith("image/")) return file;
  const img = await createImageBitmap(file);
  const max = 1800;
  const scale = Math.min(1, max / Math.max(img.width, img.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(img.width * scale);
  canvas.height = Math.round(img.height * scale);
  canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise((r) => canvas.toBlob(r, "image/jpeg", 0.85));
  return new File([blob], (file.name || "page").replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" });
}

export default function Upload({ caseId }) {
  const [status, setStatus] = useState("");

  async function onChange(e) {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setStatus(`Uploading ${files.length} page${files.length > 1 ? "s" : ""}…`);
    try {
      for (const f of files) {
        const small = await shrink(f);
        const fd = new FormData();
        fd.append("caseId", caseId);
        fd.append("file", small);
        const r = await fetch("/api/upload", { method: "POST", body: fd });
        if (!r.ok) throw new Error((await r.json()).error || "Upload failed");
      }
      setStatus("Saved! Refreshing…");
      window.location.reload();
    } catch (err) {
      setStatus("Something went wrong: " + err.message);
    }
  }

  return (
    <div>
      <label className="btn" style={{ cursor: "pointer" }}>
        Add photos of my pages
        <input type="file" accept="image/*" multiple onChange={onChange} style={{ display: "none" }} />
      </label>
      {status && <span className="muted" style={{ marginLeft: 12 }}>{status}</span>}
    </div>
  );
}
