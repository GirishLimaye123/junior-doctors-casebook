import { notFound } from "next/navigation";
import { requireSession } from "../../../lib/session";
import { getCase } from "../../../content/cases";
import { isUnlocked, bestScore, listUploads, mediaUrl } from "../../../lib/store";
import TopBar from "../../TopBar";
import Quiz from "./Quiz";
import Upload from "./Upload";

export const dynamic = "force-dynamic";

const PHASES = { class: "In class", bonus: "Bonus", homework: "Homework for next class" };

function VideoList({ videos, media }) {
  return videos.map((v, i) => (
    <div key={i} className="video" style={{ display: "block" }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
        <div>
          <b>{v.title}</b> <span className="muted">· {v.source}</span>
          {v.note && <div style={{ fontSize: "0.92rem" }}>{v.note}</div>}
        </div>
        {v.url && <a className="btn small" href={v.url} target="_blank" rel="noreferrer">Watch</a>}
      </div>
      {v.media && (media[v.media] ? <video src={media[v.media]} controls preload="metadata" playsInline /> : <div className="muted" style={{ fontSize: "0.9rem", marginTop: 6 }}>Video coming soon.</div>)}
    </div>
  ));
}

export default async function CasePage({ params }) {
  const { id } = await params;
  const c = getCase(id);
  if (!c) notFound();
  const session = await requireSession();
  const teacher = session.role === "teacher";
  const unlocked = await isUnlocked(c.id, c.defaultUnlocked);
  const show = unlocked || teacher;

  const videos = c.videos.filter((v) => show || !v.afterUnlock);
  const groups = Object.keys(PHASES).map((p) => [p, videos.filter((v) => v.phase === p)]).filter(([, vs]) => vs.length);
  const quizzes = c.quizzes.filter((q) => show || !q.afterUnlock);
  const scores = teacher ? {} : Object.fromEntries(await Promise.all(quizzes.map(async (q) => [q.id, await bestScore(session.username, c.id, q.id)])));
  const uploads = teacher ? [] : await listUploads(session.username, c.id);
  const mediaKeys = [...new Set(videos.filter((v) => v.media).map((v) => v.media))];
  const media = Object.fromEntries(await Promise.all(mediaKeys.map(async (k) => [k, await mediaUrl(c.id, k)])));

  return (
    <div className="wrap">
      <TopBar session={session} />
      <a href="/" className="muted" style={{ fontSize: "0.9rem" }}>← Casebook</a>

      <div className="patient" style={{ marginTop: 12 }}>
        <div className="photo"><span>PATIENT</span><span>PHOTO</span></div>
        <div style={{ flex: 1 }}>
          <div className="tag">CASE NO. <span style={{ color: "#1F5F7A" }}>{c.id}</span></div>
          <h1 style={{ marginTop: 4 }}>{c.name}, {c.age}</h1>
          <div className="muted">{c.title}</div>
          {c.quote && (<><div className="tag" style={{ marginTop: 10 }}>REASON FOR VISIT, IN THEIR OWN WORDS</div><p className="quote">“{c.quote}”</p></>)}
          {!c.quote && <p style={{ marginBottom: 0 }}>{c.summary}</p>}
        </div>
        <span className={`stamp ${unlocked ? "solved" : "new"}`}>{unlocked ? "SOLVED" : "NEW PATIENT"}</span>
      </div>
      {teacher && !unlocked && <p className="muted" style={{ fontSize: "0.9rem" }}>Teacher preview: you can see the locked parts. The girls can't yet. Unlock it in the teacher view.</p>}

      {groups.length > 0 && (
        <div className="section">
          <h2>Videos</h2>
          {groups.map(([p, vs]) => (
            <div key={p} className={`box ${p === "homework" ? "mission" : "study"}`}>
              <div className="eyebrow" style={p === "homework" ? { color: "#9A6408" } : {}}>{PHASES[p]}</div>
              <VideoList videos={vs} media={media} />
            </div>
          ))}
        </div>
      )}

      {quizzes.length > 0 && (
        <div className="section">
          <h2>Quizzes</h2>
          {quizzes.map((q) => (
            <div key={q.id} className="box">
              <Quiz caseId={c.id} quiz={q} best={scores[q.id] || null} canSave={!teacher} />
            </div>
          ))}
        </div>
      )}

      {!teacher && (
        <div className="section">
          <h2>My case file pages</h2>
          <div className="box">
            <p style={{ marginTop: 0 }}>Took a photo of your filled-in pages? Add them here so your casebook remembers them.</p>
            <Upload caseId={c.id} />
            {uploads.length > 0 && (
              <div className="thumbs">
                {uploads.map((u) => (
                  <a key={u.pathname} href={`/api/file?p=${encodeURIComponent(u.pathname)}`} target="_blank" rel="noreferrer">
                    <img src={`/api/file?p=${encodeURIComponent(u.pathname)}`} alt="My case file page" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {show ? (
        <div className="section">
          <h2>The answer</h2>
          <div className="box solvedbox">
            <div className="eyebrow" style={{ color: "#2E6B45" }}>Diagnosis</div>
            <h3 style={{ fontSize: "1.3rem", margin: "4px 0 8px" }}>{c.answer.diagnosis}</h3>
            <p>{c.answer.explanation}</p>
            <p><b>Where was the problem?</b> {c.answer.where}</p>
            <p><b>Treatment:</b> {c.answer.treatment}</p>
            <p style={{ marginBottom: 0 }}><b>Verdict:</b> “{c.answer.verdict}”</p>
          </div>
          {c.story && (
            <div className="box">
              <div className="eyebrow">Story corner · {c.story.title}</div>
              <p style={{ marginBottom: 0 }}>{c.story.text}</p>
            </div>
          )}
          <div className="section">
            <h2>Words from this case</h2>
            <div className="words">{c.words.map((w) => (<div key={w[0]} className="word"><b>{w[0]}</b><span>{w[1]}</span></div>))}</div>
          </div>
        </div>
      ) : (
        <div className="section">
          <div className="box" style={{ textAlign: "center" }}>
            <div className="eyebrow">The answer is locked</div>
            <p style={{ margin: "6px 0 0" }}>Solve the case in class first. It unlocks afterwards.</p>
            {c.story?.teaser && <p className="muted" style={{ marginBottom: 0 }}><i>{c.story.teaser}</i></p>}
          </div>
        </div>
      )}
    </div>
  );
}
