// Тест „Кой съм аз?“ – въпроси и точкуване.
// Източник: документът „Кой съм аз?: платен тест“ (модули 1–7).

export const SCALES = {
  agree: [
    "Изобщо не съм съгласен",
    "Не съм съгласен",
    "По-скоро не съм съгласен",
    "По-скоро съм съгласен",
    "Съгласен съм",
    "Напълно съм съгласен",
  ],
  sat: [
    "Изобщо не съм доволен",
    "Недоволен съм",
    "По-скоро недоволен",
    "По-скоро доволен",
    "Доволен съм",
    "Напълно доволен",
  ],
  imp: [
    "Изобщо не е важна",
    "Слабо важна",
    "Умерено важна",
    "Доста важна",
    "Много важна",
    "Изключително важна",
  ],
  val: ["Изобщо не", "Много слабо", "Слабо", "Донякъде", "В голяма степен", "Напълно"],
  conf: [
    "Изобщо не съм уверен",
    "Почти не съм уверен",
    "По-скоро не съм уверен",
    "По-скоро съм уверен",
    "Уверен съм",
    "Напълно съм уверен",
  ],
} as const;
export type ScaleKey = keyof typeof SCALES;

export const AREAS = [
  { key: "health", name: "Здраве и енергия", short: "Здраве", beh: "През последния месец спях, движих се и се хранех така, както знам, че е добре за мен." },
  { key: "career", name: "Кариера и призвание", short: "Кариера", beh: "Работата ми използва силните ми страни и ми носи смисъл." },
  { key: "money", name: "Финанси", short: "Финанси", beh: "Знам колко харча всеки месец и имам план за спестяванията си." },
  { key: "family", name: "Семейство и близки", short: "Семейство", beh: "Отделям време за близките си, без да съм разсеян от работа или телефон." },
  { key: "friends", name: "Приятелства и общност", short: "Общност", beh: "Имам поне двама души, на които мога да се обадя в труден момент." },
  { key: "growth", name: "Личностно развитие", short: "Развитие", beh: "През последния месец научих нещо ново и го приложих." },
  { key: "spirit", name: "Духовност и смисъл", short: "Смисъл", beh: "Знам защо правя това, което правя, и редовно отделям време за тишина, молитва или размисъл." },
  { key: "joy", name: "Почивка и радост", short: "Радост", beh: "Правя неща само за удоволствие и почивам без чувство за вина." },
] as const;

export const VALUES = [
  "Благодарност", "Вяра", "Влияние", "Дисциплина", "Забавление", "Здраве", "Знание", "Красота",
  "Лоялност", "Любов", "Мир и спокойствие", "Мъдрост", "Наследство", "Независимост", "Общност",
  "Отговорност", "Приключение", "Признание", "Приятелство", "Растеж", "Свобода", "Семейство",
  "Сигурност", "Служене на другите", "Смелост", "Справедливост", "Творчество", "Успех",
  "Финансово благополучие", "Честност",
];

export const STYLES = ["Двигател", "Вдъхновител", "Стабилизатор", "Анализатор"] as const;

// Отговорите са в реда: Двигател, Вдъхновител, Стабилизатор, Анализатор. На екрана се разбъркват.
export const STYLE_QS: { text: string; opts: [string, string, string, string] }[] = [
  { text: "Получаваш нов голям проект. Първо:", opts: ["Определям целта и срока и тръгвам", "Говоря с хората и паля ентусиазма", "Уточнявам кой какво прави, за да няма напрежение", "Събирам информация и правя план"] },
  { text: "При спор в екипа:", opts: ["Казвам прямо мнението си и предлагам решение", "Разведрявам и търся обща идея", "Изслушвам всички и търся компромис", "Проверявам фактите, преди да се изкажа"] },
  { text: "Когато нещо се провали:", opts: ["Бързо минавам към следващия опит", "Споделям с някого и търся нов ъгъл", "Имам нужда от време да се възстановя", "Анализирам какво точно се обърка"] },
  { text: "Идеалната свободна събота:", opts: ["Отмятам задачи и постигам нещо", "Прекарвам я с много хора", "Спокойно с близките", "Задълбочено занимание сам"] },
  { text: "Важните решения взимам:", opts: ["Бързо, с поглед към резултата", "Според това какво ме вдъхновява", "След като се посъветвам с близки", "След като сравня всички варианти"] },
  { text: "Най-много ме дразни у другите:", opts: ["Мудност", "Скука и сухота", "Грубост и конфликти", "Небрежност и грешки"] },
  { text: "Под стрес ставам:", opts: ["Нетърпелив и контролиращ", "Разпилян и емоционален", "Пасивен, отстъпвам", "Критичен, затварям се"] },
  { text: "В работата най-много енергия ми дава:", opts: ["Победа и резултат", "Признание и общуване", "Сигурност и добри отношения", "Добре свършена работа"] },
  { text: "Когато уча нещо ново:", opts: ["Пробвам веднага", "Уча заедно с други", "Стъпка по стъпка, с ясни указания", "Първо чета всичко"] },
  { text: "Хората най-често ме хвалят за:", opts: ["Решителност", "Ентусиазъм", "Търпение и лоялност", "Прецизност"] },
  { text: "Най-трудно ми е:", opts: ["Да чакам", "Да се фокусирам дълго", "Да кажа „не“", "Да действам без пълна информация"] },
  { text: "Девизът ми е най-близо до:", opts: ["„Действай!“", "„Заедно е по-хубаво“", "„Бавно, но сигурно“", "„Направи го както трябва“"] },
];

export const BARRIERS = [
  { key: "procrast", name: "Отлагане", items: ["Отлагам важни неща, докато не станат спешни.", "Започвам с лесните задачи, а трудните остават.", "Често си казвам „от понеделник“."] },
  { key: "fear", name: "Страх от провал", items: ["Не опитвам нещо, ако не съм сигурен, че ще успея.", "Мисълта какво ще кажат другите ме спира.", "Предпочитам сигурното пред възможното."] },
  { key: "perfect", name: "Перфекционизъм", items: ["Трудно довършвам, защото все не е достатъчно добро.", "Критичен съм към себе си, когато сгреша.", "Губя много време в детайли."] },
  { key: "scatter", name: "Разпиляност", items: ["Започвам много неща и довършвам малко.", "Телефонът и прекъсванията изяждат деня ми.", "Нямам ясни приоритети за седмицата."] },
  { key: "bounds", name: "Липса на граници", items: ["Трудно казвам „не“, дори когато съм претоварен.", "Поставям нуждите на другите пред своите, докато се изтощя.", "Чувствам се виновен, когато почивам."] },
  { key: "beliefs", name: "Ограничаващи убеждения", items: ["Мисля, че за хора като мен някои неща не са възможни.", "Вярвам, че е твърде късно за голяма промяна.", "Често си казвам „не съм достатъчно добър“."] },
];

export const STAGES = [
  "Засега не мисля, че трябва да променям нещо",
  "Мисля за промяна, но още не съм решил",
  "Решил съм и се подготвям да започна",
  "Вече правя промени, от по-малко от 6 месеца",
  "Промених се и искам да го задържа",
];

// ---------- Стъпки на теста ----------

export type Step =
  | { id: string; module: number; kind: "choice"; text: string; options: string[] }
  | { id: string; module: number; kind: "scale"; text: string; scale: ScaleKey; area?: string }
  | { id: string; module: number; kind: "text"; text: string; max: number; optional?: boolean }
  | { id: string; module: number; kind: "pick5"; text: string }
  | { id: string; module: number; kind: "rank"; text: string }
  | { id: string; module: number; kind: "style"; text: string; options: string[]; order: number[] };

export const MODULES = [
  "",
  "Отправна точка",
  "Колелото на живота",
  "Ценности",
  "Личен стил",
  "Вътрешни пречки",
  "Готовност за промяна",
  "Визия",
];

export type Answers = Record<string, string | number | string[] | undefined>;

/** Фиксирано разбъркване, за да е еднакво при всяко зареждане. */
function shuffled(n: number, seed: number): number[] {
  const a = Array.from({ length: n }, (_, i) => i);
  let s = seed;
  for (let i = n - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function buildSteps(ans: Answers): Step[] {
  const steps: Step[] = [];
  const m1area = typeof ans.m1_area === "string" ? ans.m1_area : "областта, която избра в началото";

  steps.push(
    { id: "m1_area", module: 1, kind: "choice", text: "Коя област от живота си искаш да промениш най-много сега?", options: AREAS.map((a) => a.name) },
    { id: "m1_why", module: 1, kind: "choice", text: "Какво те накара да направиш теста точно сега?", options: ["Искам яснота", "Пред важно решение съм", "Чувствам се блокиран", "Искам да израсна още", "Нещо се промени в живота ми"] },
    { id: "m1_word", module: 1, kind: "text", text: "С една дума: какъв е животът ти в момента?", max: 30 },
    { id: "m1_role", module: 1, kind: "choice", text: "Каква е основната ти роля в момента?", options: ["Служител", "Предприемач", "Мениджър", "Свободна професия", "Студент", "Родител вкъщи", "Търся работа", "В пенсия"] },
    { id: "m1_hours", module: 1, kind: "choice", text: "Колко часа седмично реално можеш да отделиш за себе си?", options: ["Под 1", "1–3", "3–5", "Над 5"] },
  );

  for (const a of AREAS) {
    steps.push(
      { id: `m2_${a.key}_sat`, module: 2, kind: "scale", area: a.name, text: "Колко си доволен от тази област днес?", scale: "sat" },
      { id: `m2_${a.key}_imp`, module: 2, kind: "scale", area: a.name, text: "Колко важна е тази област за теб през следващите 12 месеца?", scale: "imp" },
      { id: `m2_${a.key}_beh`, module: 2, kind: "scale", area: a.name, text: a.beh, scale: "agree" },
    );
  }

  steps.push(
    { id: "m3_pick", module: 3, kind: "pick5", text: "Избери петте ценности, без които животът ти не би бил твой." },
    { id: "m3_rank", module: 3, kind: "rank", text: "Подреди ги от най-важната към по-малко важната. Докосвай ги по ред." },
  );
  const ranked = Array.isArray(ans.m3_rank) && ans.m3_rank.length === 5 ? ans.m3_rank : Array.isArray(ans.m3_pick) ? ans.m3_pick : [];
  // Винаги 5 стъпки за оценка, за да не скача процентът назад след избора на ценности.
  for (let i = 0; i < 5; i++) {
    const v = typeof ranked[i] === "string" ? ranked[i] : `Ценност ${i + 1}`;
    steps.push({ id: `m3_rate_${i}`, module: 3, kind: "scale", area: v, text: "Доколко животът ти днес отразява тази ценност?", scale: "val" });
  }

  STYLE_QS.forEach((q, i) =>
    steps.push({ id: `m4_${i}`, module: 4, kind: "style", text: q.text, options: [...q.opts], order: shuffled(4, i + 7) }),
  );

  const bOrder = shuffled(18, 42);
  for (const k of bOrder) {
    const b = BARRIERS[Math.floor(k / 3)];
    steps.push({ id: `m5_${b.key}_${k % 3}`, module: 5, kind: "scale", text: b.items[k % 3], scale: "agree" });
  }

  steps.push(
    { id: "m6_stage", module: 6, kind: "choice", text: `Кое описва най-добре отношението ти към промяната в „${m1area}“?`, options: STAGES },
    { id: "m6_conf", module: 6, kind: "scale", text: "Колко си уверен, че можеш да постигнеш тази промяна?", scale: "conf" },
    { id: "m6_imp", module: 6, kind: "scale", text: "Колко важна е тази промяна за теб точно сега?", scale: "imp" },
    { id: "m6_tried", module: 6, kind: "choice", text: "Какво си опитвал досега?", options: ["Нищо", "Сам, без система", "Книги, курсове, видеа", "С коуч, ментор или терапевт"] },
    { id: "m6_support", module: 6, kind: "choice", text: "Кой ще те подкрепя по пътя?", options: ["Никой", "Един човек", "Семейството ми", "Група или общност"] },
    { id: "m7_year", module: 7, kind: "text", max: 500, text: "Представи си, че е след една година и всичко се е получило. Какво е различно в живота ти?" },
    { id: "m7_one", module: 7, kind: "text", max: 500, text: "Ако можеш да промениш само едно нещо през следващите 90 дни, кое би било?" },
    { id: "m7_cost", module: 7, kind: "text", max: 500, text: "Какво ще ти коства, ако нищо не се промени?" },
  );
  return steps;
}

// ---------- Точкуване ----------

const num = (v: unknown) => (typeof v === "number" ? v : 0);

export function score(ans: Answers) {
  const areas = AREAS.map((a) => {
    const sat = num(ans[`m2_${a.key}_sat`]);
    const imp = num(ans[`m2_${a.key}_imp`]);
    const beh = num(ans[`m2_${a.key}_beh`]);
    const R = sat + beh - 2; // 0–10
    let priority = imp * (10 - R);
    if (ans.m1_area === a.name) priority *= 1.15;
    return { ...a, sat, imp, beh, R, priority, overrated: sat - beh >= 3 };
  });
  const priorities = [...areas].sort((x, y) => y.priority - x.priority).slice(0, 3);

  const ranked = (Array.isArray(ans.m3_rank) && ans.m3_rank.length === 5 ? ans.m3_rank : ans.m3_pick) as string[] | undefined;
  const values = (ranked ?? []).map((v, i) => ({ name: v, rating: num(ans[`m3_rate_${i}`]) }));
  const unlived = values.filter((v) => v.rating > 0 && v.rating <= 3);

  const counts = [0, 0, 0, 0];
  STYLE_QS.forEach((_, i) => {
    const v = ans[`m4_${i}`];
    if (typeof v === "number") counts[v]++;
  });
  const byCount = counts.map((c, i) => ({ c, i })).sort((a, b) => b.c - a.c);
  const mainStyle = STYLES[byCount[0].i];
  const mixed = byCount[0].c - byCount[1].c <= 1 ? STYLES[byCount[1].i] : null;

  const barriers = BARRIERS.map((b) => {
    const sum = [0, 1, 2].reduce((s, k) => s + num(ans[`m5_${b.key}_${k}`]), 0);
    const level = sum >= 14 ? "силна" : sum >= 9 ? "умерена" : "слаба";
    return { name: b.name, sum, level };
  }).sort((a, b) => b.sum - a.sum);
  const topBarriers = barriers.slice(0, 2).filter((b) => b.level !== "слаба");

  const stageIdx = STAGES.indexOf(String(ans.m6_stage ?? ""));
  const conf = num(ans.m6_conf);
  const hours = ["Под 1", "1–3", "3–5", "Над 5"].indexOf(String(ans.m1_hours ?? ""));
  const goals = hours <= 0 ? 1 : hours === 1 ? 2 : 3;

  return {
    areas,
    priorities,
    values,
    unlived,
    counts,
    mainStyle,
    mixed,
    barriers,
    topBarriers,
    stageIdx,
    smallSteps: conf > 0 && conf <= 3,
    noSupport: ans.m6_support === "Никой",
    goals,
  };
}
