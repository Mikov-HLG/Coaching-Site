"use client";

import { useEffect, useState } from "react";
import Wheel from "./Wheel";
import { answerOptions, areas, questions, scoreAreas } from "@/data/koleloto";

type Stage = "quiz" | "result";

export default function Quiz() {
  const [answers, setAnswers] = useState<number[]>(() => Array(questions.length).fill(0));
  const [cur, setCur] = useState(0);
  const [stage, setStage] = useState<Stage>("quiz");
  const [sent, setSent] = useState(false);

  function pick(v: number) {
    const next = [...answers];
    next[cur] = v;
    setAnswers(next);
    setTimeout(() => {
      if (cur < questions.length - 1) setCur(cur + 1);
      else {
        setStage("result");
        window.scrollTo(0, 0);
      }
    }, 220);
  }

  function reset() {
    setAnswers(Array(questions.length).fill(0));
    setCur(0);
    setSent(false);
    setStage("quiz");
    window.scrollTo(0, 0);
  }

  useEffect(() => {
    if (stage !== "quiz") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key >= "1" && e.key <= "5") pick(Number(e.key));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (stage === "result") {
    const sc = scoreAreas(answers);
    const avg = Math.round(sc.reduce((x, y) => x + y, 0) / sc.length);
    const lo = sc.indexOf(Math.min(...sc));
    const hi = sc.indexOf(Math.max(...sc));
    return (
      <section className="result">
        <div className="rhead">
          <div className="wrap">
            <h1>
              Балансът ти е <span>{avg}%</span>
            </h1>
            <p>
              Най-силната ти област е „{areas[hi].name}“ ({sc[hi]}%). Най-голямото ти поле за растеж е „
              {areas[lo].name}“ ({sc[lo]}%).
            </p>
          </div>
        </div>
        <div className="wrap">
          <div className="rgrid">
            <Wheel className="wheel" values={sc.map((v) => v / 100)} labels={areas.map((a) => a.key)} />
            <div className="rows">
              {areas.map((a, i) => (
                <div key={a.key} className={`row${i === lo ? " low" : ""}`}>
                  <span>{a.name}</span>
                  <span className="t">
                    <i style={{ width: `${Math.max(sc[i], 2)}%` }} />
                  </span>
                  <b>{sc[i]}%</b>
                </div>
              ))}
            </div>
          </div>
          <div className="focus">
            <h3>Първа стъпка: {areas[lo].name}</h3>
            <p>{areas[lo].tip}</p>
          </div>
          <div className="book">
            <h3>Искаш ли да поговорим за резултата?</h3>
            <p>Безплатен 20-минутен разговор, в който заедно избираме първата стъпка.</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true); // TODO: записване в Supabase
              }}
            >
              <input name="name" placeholder="Име" autoComplete="name" required />
              <input name="email" type="email" placeholder="Имейл" autoComplete="email" required />
              <button className="cta" type="submit">
                Запиши ме за разговор
              </button>
            </form>
            {sent && <div className="ok">Записването още се изгражда и заявката не е изпратена. Скоро ще работи.</div>}
          </div>
          <div className="center">
            <button className="ghost" onClick={reset}>
              Направи теста отново
            </button>
          </div>
        </div>
      </section>
    );
  }

  const q = questions[cur];
  return (
    <section className="quiz">
      <div className="wrap">
        <div className="bar">
          <i style={{ width: `${(cur / questions.length) * 100}%` }} />
        </div>
        <div className="meta">
          <span>
            Въпрос {cur + 1} от {questions.length}
          </span>
          <span>Използвай и клавиши 1–5</span>
        </div>
        <span className="area">{areas[q.areaIndex].name}</span>
        <h2>{q.text}</h2>
        <div className="opts">
          {answerOptions.map((o, j) => (
            <button key={o} className={`opt${answers[cur] === j + 1 ? " sel" : ""}`} onClick={() => pick(j + 1)}>
              <span className="n">{j + 1}</span>
              {o}
            </button>
          ))}
        </div>
        <div className="nav">
          <button className="ghost" disabled={cur === 0} onClick={() => setCur(cur - 1)}>
            ← Назад
          </button>
          <button className="ghost" onClick={reset}>
            Започни отначало
          </button>
        </div>
      </div>
    </section>
  );
}
