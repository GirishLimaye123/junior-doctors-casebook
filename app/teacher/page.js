import { requireSession } from "../../lib/session";
import { getUsers } from "../../lib/auth";
import { cases } from "../../content/cases";
import { isUnlocked, bestScore, listUploads, mediaUrl } from "../../lib/store";
import TopBar from "../TopBar";

export const dynamic = "force-dynamic";

export default async function Teacher() {
  const session = await requireSession();
  const users = getUsers();
  const students = Object.entries(users).filter(([, u]) => (u.role || "student") === "student").map(([k, u]) => ({ username: k, name: u.name || k }));

  const rows = await Promise.all(
    [...cases].reverse().map(async (c) => {
      const unlocked = await isUnlocked(c.id, c.defaultUnlocked);
      const perStudent = await Promise.all(
        students.map(async (st) => ({
          ...st,
          scores: await Promise.all(c.quizzes.map(async (q) => ({ q, best: await bestScore(st.username, c.id, q.id) }))),
          uploads: await listUploads(st.username, c.id),
        }))
      );
      return { c, unlocked, perStudent };
    })
  );

  const media = {};
  for (const c of cases) {
    for (const v of c.videos.filter((v) => v.media)) {
      media[c.id] = media[c.id] || {};
      media[c.id][v.media] = await mediaUrl(c.id, v.media);
    }
  }

  return (
    <div className="wrap">
      <TopBar session={session} />
      <div className="eyebrow">Teacher view</div>
      <h1 style={{ margin: "6px 0 20px" }}>Your class</h1>

      {rows.map(({ c, unlocked, perStudent }) => (
        <div key={c.id} className="box" style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <div>
              <div className="tag">CASE {c.id}</div>
              <h3 style={{ fontSize: "1.2rem" }}>{c.name} · {c.answer.diagnosis}</h3>
              <span className={`stamp ${unlocked ? "solved" : "new"}`} style={{ marginTop: 6 }}>{unlocked ? "ANSWER UNLOCKED" : "ANSWER LOCKED"}</span>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <a className="btn ghost small" href={`/case/${c.id}`}>Preview page</a>
              <form action="/api/unlock" method="post">
                <input type="hidden" name="caseId" value={c.id} />
                <input type="hidden" name="unlocked" value={unlocked ? "0" : "1"} />
                <button className="btn small">{unlocked ? "Lock answer" : "Unlock answer"}</button>
              </form>
            </div>
          </div>

          {c.videos.filter((v) => v.media).map((v) => (
            <form key={v.media} action="/api/media" method="post" encType="multipart/form-data" style={{ marginTop: 12, display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
              <input type="hidden" name="caseId" value={c.id} />
              <input type="hidden" name="key" value={v.media} />
              <span style={{ fontSize: "0.92rem" }}><b>{v.title}</b> {media[c.id]?.[v.media] ? <span style={{ color: "#2E6B45" }}>· uploaded ✓</span> : <span className="muted">· not uploaded yet</span>}</span>
              <input type="file" name="file" accept="video/mp4" required style={{ fontSize: "0.85rem" }} />
              <button className="btn small">Upload video</button>
            </form>
          ))}
          <table style={{ marginTop: 14 }}>
            <thead><tr><th>Doctor</th><th>Quiz scores</th><th>Uploaded pages</th></tr></thead>
            <tbody>
              {perStudent.map((st) => (
                <tr key={st.username}>
                  <td><b>{st.name}</b></td>
                  <td>{st.scores.map(({ q, best }) => (<div key={q.id} style={{ fontSize: "0.9rem" }}>{q.title.split("·")[0].trim()}: {best ? `${best.score}/${best.total}` : <span className="muted">not yet</span>}</div>))}</td>
                  <td>
                    {st.uploads.length === 0 ? <span className="muted">none yet</span> : (
                      <div className="thumbs" style={{ marginTop: 0 }}>
                        {st.uploads.map((u) => (<a key={u.pathname} href={`/api/file?p=${encodeURIComponent(u.pathname)}`} target="_blank" rel="noreferrer"><img src={`/api/file?p=${encodeURIComponent(u.pathname)}`} alt="" style={{ width: 70, height: 88 }} /></a>))}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
      <p className="muted" style={{ fontSize: "0.9rem" }}>To add next week's case, add it to content/cases.js and redeploy (or ask Claude).</p>
    </div>
  );
}
