import { requireSession } from "../lib/session";
import { cases } from "../content/cases";
import { isUnlocked } from "../lib/store";
import TopBar from "./TopBar";

export const dynamic = "force-dynamic";

export default async function Home() {
  const session = await requireSession();
  const states = await Promise.all(cases.map((c) => isUnlocked(c.id, c.defaultUnlocked)));
  const solved = cases.filter((_, i) => states[i]);
  const words = solved.flatMap((c) => c.words.map((w) => ({ word: w[0], meaning: w[1], from: c.name })));
  const stories = solved.filter((c) => c.story);

  return (
    <div className="wrap">
      <TopBar session={session} />
      <div className="eyebrow">My casebook</div>
      <h1 style={{ margin: "6px 0 6px" }}>Welcome, Dr {session.name}</h1>
      <p className="muted" style={{ marginTop: 0 }}>{solved.length} of {cases.length} cases solved. Your paper case files stay on paper. This is where everything else lives.</p>

      <div className="grid" style={{ marginTop: 20 }}>
        {[...cases].reverse().map((c) => {
          const done = states[cases.indexOf(c)];
          return (
            <a key={c.id} href={`/case/${c.id}`} className="card">
              <span className={`stamp ${done ? "solved" : "new"}`}>{done ? "SOLVED" : "NEW PATIENT"}</span>
              <div className="tag">CASE NO.</div>
              <div className="num">{c.id}</div>
              <h3 style={{ marginTop: 8 }}>{c.name}, {c.age}</h3>
              <div className="muted" style={{ fontSize: "0.92rem" }}>{c.title}</div>
              <div className="eyebrow" style={{ marginTop: 10, color: "#5B6168" }}>{c.system}</div>
              {done && <div style={{ marginTop: 8, fontWeight: 600, color: "#2E6B45" }}>{c.answer.diagnosis}</div>}
            </a>
          );
        })}
      </div>

      <div className="section">
        <h2>Words we've earned</h2>
        <div className="words">
          {words.map((w) => (
            <div key={w.word} className="word"><b>{w.word}</b><span>{w.meaning}</span><div className="tag" style={{ marginTop: 4 }}>FROM {w.from.toUpperCase()}'S CASE</div></div>
          ))}
        </div>
      </div>

      {stories.length > 0 && (
        <div className="section">
          <h2>Story corner</h2>
          {stories.map((c) => (
            <div key={c.id} className="box">
              <div className="eyebrow">{c.story.title}</div>
              <p style={{ marginBottom: 0 }}>{c.story.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
