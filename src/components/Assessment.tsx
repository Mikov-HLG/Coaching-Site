"use client";

import { useEffect, useMemo, useState } from "react";
import Wheel from "./Wheel";
import { buildSteps, MODULES, SCALES, score, STAGES, VALUES, type Answers } from "@/data/koi-sam-az";

const KEY = "koi-sam-az-v1";

export default function Assessment() {
  const [ans, setAns] = useState<Answers>({});
  const [cur, setCur] = useState(0);
  const [done, setDone] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  // Пазим прогреса в браузъра, за да може човек да продължи по-късно.
  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || "null");
      if (s) {
        // Зареждане на запазен прогрес от браузъра (само веднъж при отваряне).
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setAns(s.ans || {});
        setCur(s.cur || 0);
        setDone(!!s.done);
      }
    } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ ans, cur, done }));
    } catch {}
  }, [ans, cur, done, loaded]);

  const steps = useMemo(() => buildSteps(ans), [ans]);
  const step = steps[Math.min(cur, steps.length - 1)];

  function set(id: string, v: Answers[string], advance = true) {
    setAns((a) => ({ ...a, [id]: v }));
    if (advance) setTimeout(next, 200);
  }
  function next() {
    setCur((c) => {
      if (c + 1 >= steps.length) {
        setDone(true);
        window.scrollTo(0, 0);
        return c;
      }
      return c + 1;
    });
  }
  function reset() {
    setConfirmReset(false);
    setAns({});
    setCur(0);
    setDone(false);
    window.scrollTo(0, 0);
  }

  if (!loaded) return null;
  if (done) return <Result ans={ans} onReset={reset} />;

  const val = ans[step.id];
  const pct = Math.round((cur / steps.length) * 100);

  return (
    <section className="quiz">
      <div className="wrap">
        <div className="bar">
          <i style={{ width: `${pct}%` }} />
        </div>
        <div className="meta">
          <span>
            Модул {step.module} от 7 · {MODULES[step.module]}
          </span>
          <span>{pct}%</span>
        </div>
        {confirmReset && (
          <div className="confirm" role="alertdialog">
            <p>Сигурен ли си? Всички отговори досега ще бъдат изтрити.</p>
            <div>
              <button className="ghost" onClick={() => setConfirmReset(false)}>
                Не, продължавам
              </button>
              <button className="danger" onClick={reset}>
                Да, започни отначало
              </button>
            </div>
          </div>
        )}
        {"area" in step && step.area && <span className="area">{step.area}</span>}
        <h2>{step.text}</h2>

        {step.kind === "choice" && (
          <div className="opts">
            {step.options.map((o) => (
              <button key={o} className={`opt${val === o ? " sel" : ""}`} onClick={() => set(step.id, o)}>
                {o}
              </button>
            ))}
          </div>
        )}

        {step.kind === "scale" && (
          <div className="opts">
            {SCALES[step.scale].map((o, j) => (
              <button key={o} className={`opt${val === j + 1 ? " sel" : ""}`} onClick={() => set(step.id, j + 1)}>
                <span className="n">{j + 1}</span>
                {o}
              </button>
            ))}
          </div>
        )}

        {step.kind === "style" && (
          <div className="opts">
            {step.order.map((k) => (
              <button key={k} className={`opt${val === k ? " sel" : ""}`} onClick={() => set(step.id, k)}>
                {step.options[k]}
              </button>
            ))}
          </div>
        )}

        {step.kind === "text" && (
          <TextStep
            key={step.id}
            initial={typeof val === "string" ? val : ""}
            max={step.max}
            onDone={(t) => set(step.id, t)}
          />
        )}

        {step.kind === "pick5" && (
          <ChipsStep
            key={step.id}
            items={VALUES}
            initial={Array.isArray(val) ? val : []}
            limit={5}
            onDone={(v) => {
              setAns((a) => ({ ...a, m3_pick: v, m3_rank: undefined }));
              setTimeout(next, 100);
            }}
          />
        )}

        {step.kind === "rank" && (
          <RankStep
            key={step.id}
            items={(ans.m3_pick as string[]) || []}
            onDone={(v) => set(step.id, v)}
          />
        )}

        <div className="nav">
          <button className="ghost" disabled={cur === 0} onClick={() => setCur(cur - 1)}>
            ← Назад
          </button>
        </div>
        <div className="restart">
          <button className="link" onClick={() => setConfirmReset(true)}>
            Започни теста отначало
          </button>
        </div>
      </div>
    </section>
  );
}

function TextStep({ initial, max, onDone }: { initial: string; max: number; onDone: (t: string) => void }) {
  const [t, setT] = useState(initial);
  return (
    <div className="txtstep">
      {max <= 40 ? (
        <input value={t} maxLength={max} onChange={(e) => setT(e.target.value)} placeholder="Твоят отговор" />
      ) : (
        <textarea value={t} maxLength={max} rows={5} onChange={(e) => setT(e.target.value)} placeholder="Пиши свободно" />
      )}
      <div className="txtfoot">
        <span>
          {t.length}/{max}
        </span>
        <button className="cta" disabled={!t.trim()} onClick={() => onDone(t.trim())}>
          Напред
        </button>
      </div>
    </div>
  );
}

function ChipsStep({ items, initial, limit, onDone }: { items: string[]; initial: string[]; limit: number; onDone: (v: string[]) => void }) {
  const [sel, setSel] = useState<string[]>(initial);
  const toggle = (v: string) =>
    setSel((s) => (s.includes(v) ? s.filter((x) => x !== v) : s.length < limit ? [...s, v] : s));
  return (
    <div>
      <div className="chips">
        {items.map((v) => (
          <button key={v} className={`chip${sel.includes(v) ? " sel" : ""}`} onClick={() => toggle(v)}>
            {v}
          </button>
        ))}
      </div>
      <div className="txtfoot">
        <span>
          Избрани: {sel.length} от {limit}
        </span>
        <button className="cta" disabled={sel.length !== limit} onClick={() => onDone(sel)}>
          Напред
        </button>
      </div>
    </div>
  );
}

function RankStep({ items, onDone }: { items: string[]; onDone: (v: string[]) => void }) {
  const [order, setOrder] = useState<string[]>([]);
  return (
    <div>
      <div className="chips">
        {items.map((v) => {
          const i = order.indexOf(v);
          return (
            <button
              key={v}
              className={`chip${i >= 0 ? " sel" : ""}`}
              onClick={() => setOrder((o) => (o.includes(v) ? o.filter((x) => x !== v) : [...o, v]))}
            >
              {i >= 0 && <b>{i + 1}. </b>}
              {v}
            </button>
          );
        })}
      </div>
      <div className="txtfoot">
        <span>Подредени: {order.length} от {items.length}</span>
        <button className="cta" disabled={order.length !== items.length} onClick={() => onDone(order)}>
          Напред
        </button>
      </div>
    </div>
  );
}

function Result({ ans, onReset }: { ans: Answers; onReset: () => void }) {
  const [ask, setAsk] = useState(false);
  const s = score(ans);
  return (
    <section className="result">
      <div className="rhead">
        <div className="wrap">
          <h1>
            „{String(ans.m1_word || "Кой съм аз?")}“ <span>· твоят профил</span>
          </h1>
          <p>
            Приоритетите ти са {s.priorities.map((p) => `„${p.name}“`).join(", ")}. Основният ти стил е{" "}
            {s.mainStyle}
            {s.mixed ? ` с много от ${s.mixed}` : ""}.
          </p>
        </div>
      </div>
      <div className="wrap">
        <div className="rgrid">
          <Wheel
            className="wheel"
            values={s.areas.map((a) => a.R / 10)}
            labels={s.areas.map((a) => a.short)}
            highlight={s.areas.flatMap((a, i) => (s.priorities.some((p) => p.key === a.key) ? [i] : []))}
          />
          <div className="rows">
            {s.areas.map((a) => {
              const top = s.priorities.some((p) => p.key === a.key);
              return (
                <div key={a.key} className={`row${top ? " low" : ""}`}>
                  <span>{a.name}</span>
                  <span className="t">
                    <i style={{ width: `${Math.max(a.R * 10, 2)}%` }} />
                  </span>
                  <b>{a.R}/10</b>
                </div>
              );
            })}
          </div>
        </div>

        <div className="cards">
          <div className="focus">
            <h3>Твоите ценности</h3>
            <p>{s.values.map((v) => v.name).join(" · ")}</p>
            {s.unlived.length > 0 && (
              <p>Ценности, които днес не живееш достатъчно: {s.unlived.map((v) => v.name).join(", ")}.</p>
            )}
          </div>
          <div className="focus">
            <h3>Какво те спира</h3>
            {s.topBarriers.length ? (
              <p>{s.topBarriers.map((b) => `${b.name} (${b.level})`).join(" · ")}</p>
            ) : (
              <p>Нито една от шестте пречки не е силно изразена.</p>
            )}
          </div>
          <div className="focus">
            <h3>Къде си по пътя</h3>
            <p>{s.stageIdx >= 0 ? STAGES[s.stageIdx] : "—"}</p>
            <p>
              Планът ти ще има {s.goals} {s.goals === 1 ? "цел" : "цели"}
              {s.smallSteps ? ", започващи с много малки стъпки" : ""}.
            </p>
          </div>
        </div>

        <div className="book">
          <h3>Личният ти доклад и 20 минути с Момчил</h3>
          <p>
            В пълната версия тук ще се генерира подробният ти доклад с 90-дневен план и ще можеш да запазиш час за
            личния си коучинг.
          </p>
        </div>
        <div className="center">
          {ask ? (
            <div className="confirm">
              <p>Резултатът ще бъде изтрит. Сигурен ли си?</p>
              <div>
                <button className="ghost" onClick={() => setAsk(false)}>
                  Не
                </button>
                <button className="danger" onClick={onReset}>
                  Да, направи теста отново
                </button>
              </div>
            </div>
          ) : (
            <button className="link" onClick={() => setAsk(true)}>
              Направи теста отново
            </button>
          )}
        </div>
        <p className="note">Тестова версия. Плащането и докладът с AI предстоят.</p>
      </div>
    </section>
  );
}
