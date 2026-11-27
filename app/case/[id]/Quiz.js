"use client";
import { useState } from "react";

export default function Quiz({ caseId, quiz, best, canSave }) {
  const [started, setStarted] = useState(false);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [bestShown, setBestShown] = useState(best);
  const qs = quiz.questions;
  const q = qs[i];

  function choose(k) {
    if (picked !== null) return;
    setPicked(k);
    if (k === q.answer) setScore((s) => s + 1);
  }

  async function next() {
    if (i + 1 < qs.length) {
      setI(i + 1);
      setPicked(null);
      return;
    }
    setDone(true);
    if (canSave) {
      try {
        await fetch("/api/quiz", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ caseId, quizId: quiz.id, score, total: qs.length }) });
        if (!bestShown || score > bestShown.score) setBestShown({ score, total: qs.length });
      } catch {}
    }
  }

  function restart() {
    setI(0); setPicked(null); setScore(0); setDone(false); setStarted(true);
  }

  if (!started) {
    return (
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <div>
          <h3>{quiz.title}</h3>
          <div className="muted" style={{ fontSize: "0.92rem" }}>{qs.length} questions{bestShown ? ` · best score ${bestShown.score}/${bestShown.total}` : ""}</div>
        </div>
        <button className="btn" onClick={() => setStarted(true)}>{bestShown ? "Try again" : "Start"}</button>
      </div>
    );
  }

  if (done) {
    return (
      <div>
        <h3>{quiz.title}</h3>
        <p style={{ fontSize: "1.3rem", margin: "10px 0" }}><b>{score} / {qs.length}</b> {score === qs.length ? "Perfect, doctor!" : score >= qs.length / 2 ? "Nice work, doctor." : "Good try. Have another go."}</p>
        <button className="btn ghost" onClick={restart}>Try again</button>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h3>{quiz.title}</h3>
        <span className="tag">{i + 1} / {qs.length}</span>
      </div>
      <div className="progress"><span style={{ width: `${(i / qs.length) * 100}%` }} /></div>
      <p style={{ fontWeight: 600, fontSize: "1.08rem" }}>{q.q}</p>
      {q.options.map((o, k) => {
        let cls = "opt";
        if (picked !== null && k === q.answer) cls += " right";
        else if (picked === k) cls += " wrong";
        return <button key={k} className={cls} onClick={() => choose(k)} disabled={picked !== null}>{o}</button>;
      })}
      {picked !== null && (
        <div style={{ marginTop: 10 }}>
          <p style={{ margin: "0 0 10px" }}><b>{picked === q.answer ? "That's right." : "Not quite."}</b> {q.explain}</p>
          <button className="btn" onClick={next}>{i + 1 < qs.length ? "Next question" : "See my score"}</button>
        </div>
      )}
    </div>
  );
}
