// Mỗi bài trong Playground gồm: cách thay số cho từng dòng code (rules), cách
// vẽ môi trường (stage) và các biến hiện trong bảng (vars).
// Khóa của rules là phần đầu dòng code trong src/data/sim/*.py.

type Pos = number[];

/** Phần được tô màu trên hình ứng với một dòng code. a = tím, b = xanh ngọc. */
type Marks = {
  at?: Pos;
  next?: Pos;
  a?: [Pos, number];
  b?: [Pos, number | "max"];
  dream?: Pos;
};

type Rule<S> = [
  prefix: string,
  explain: (now: S, before: S) => string[],
  marks?: (now: S) => Marks,
];

type SimDef<S> = {
  vars: string[];
  rules: Rule<S>[];
  stage: (now: S, marks: Marks) => string;
};

export type Snapshot = Record<string, unknown> & { line: number };

export type Sim = {
  vars: string[];
  explain: (
    code: string,
    now: Snapshot,
    before: Snapshot
  ) => string[] | undefined;
  stage: (code: string, now: Snapshot) => string;
};

function define<S>(def: SimDef<S>): Sim {
  const find = (code: string) =>
    def.rules.find(([prefix]) => code.startsWith(prefix));
  return {
    vars: def.vars,
    explain: (code, now, before) => find(code)?.[1](now as S, before as S),
    stage: (code, now) =>
      def.stage(now as S, find(code)?.[2]?.(now as S) ?? {}),
  };
}

// ── Định dạng ────────────────────────────────────────────────────────────────

const ARROWS = ["↑", "→", "↓", "←"];
const DIRS = ["↑ lên", "→ phải", "↓ xuống", "← trái"];
const CELLS = ["A", "B", "C", "D", "E"];

const num = (v: number) => String(Math.round(v * 1000) / 1000);
/** Trong ô lưới: số lớn chỉ giữ 1 chữ số lẻ cho vừa chỗ. */
const short = (v: number) =>
  Math.abs(v) >= 10 ? String(Math.round(v * 10) / 10) : num(v);
const neg = (v: number) => (v < 0 ? `(${num(v)})` : num(v));
const pos = (p: Pos) => `(${p[0]}, ${p[1]})`;
const list = (v: number[]) => `[${v.map(num).join(", ")}]`;
const py = (b: boolean) => (b ? "True" : "False");
const A = (t: string | number) => `<b class="a">${t}</b>`;
const B = (t: string | number) => `<b class="b">${t}</b>`;
const strong = (v: number) => `= <strong>${num(v)}</strong>`;
const same = (a: unknown, b: unknown) =>
  JSON.stringify(a) === JSON.stringify(b);
const cell = (s: number) => `${s} (${CELLS[s] ?? "ra ngoài"})`;

/** Hiện giá trị trong bảng biến. */
export function show(name: string, v: unknown): string {
  if (v === undefined) return "–";
  if (typeof v === "boolean") return py(v);
  if (name === "model")
    return `đã nhớ ${(v as unknown[]).length} cặp (ô, hướng)`;
  if (name === "path")
    return (v as Pos[]).map(([s, r]) => `${CELLS[s]}:${r}`).join(" ") || "[]";
  if (Array.isArray(v)) return v.length === 2 ? pos(v) : list(v);
  return num(v as number);
}

/** mới = cũ + bước × (mục tiêu − cũ) */
const update = (
  name: string,
  old: number,
  rate: string,
  rateName: string,
  goal: number,
  goalName: string,
  now: number
) => [
  name,
  `mới = cũ + ${rateName} × (${goalName} − cũ)`,
  `= ${A(num(old))} + ${rate} × (${B(num(goal))} − ${A(neg(old))})`,
  strong(now),
];

// ── Lưới 3×4 có vực ──────────────────────────────────────────────────────────

const START = 8;
const GOAL = 11;
const idx = (p: Pos) => p[0] * 4 + p[1];
const isCliff = (k: number) => k === 9 || k === 10;
const SIDES = ["up", "right", "down", "left"];
const MOVES = [
  [-1, 0],
  [0, 1],
  [1, 0],
  [0, -1],
];

function move(k: number, a: number) {
  const row = Math.min(Math.max(Math.floor(k / 4) + MOVES[a][0], 0), 2);
  const col = Math.min(Math.max((k % 4) + MOVES[a][1], 0), 3);
  const next = row * 4 + col;
  return isCliff(next) ? { next: START, r: -100 } : { next, r: -1 };
}

// Q càng âm thì càng đỏ (thang log vì -1 và -100 chênh nhau xa).
function heat(v: number, worst = 100) {
  if (v === 0) return "transparent";
  const t = Math.min(Math.log1p(Math.abs(v)) / Math.log1p(worst), 1);
  return `hsl(${Math.round(48 - 48 * t)} 92% 55% / ${(0.18 + 0.5 * t).toFixed(2)})`;
}

function gridCell(k: number, m: Marks, background: string, body: string) {
  if (isCliff(k)) return `<div class="cell cliff">🔥<em>vực -100</em></div>`;
  const is = (p?: Pos) => p !== undefined && idx(p) === k;
  const cls = [
    "cell",
    k === START ? "start" : k === GOAL ? "goal" : "",
    is(m.at) ? "at" : "",
    is(m.next) ? "next" : "",
    is(m.dream) ? "dream" : "",
  ].join(" ");
  const icon = is(m.at)
    ? "🤖"
    : is(m.dream)
      ? "💭"
      : k === START
        ? "S"
        : k === GOAL
          ? "🏁"
          : "";
  return `<div class="${cls}" style="background-image:${background}">
    <small>(${Math.floor(k / 4)},${k % 4})</small>${body}<i>${icon}</i></div>`;
}

/** Đi theo hướng có Q lớn nhất từ S, để xem agent đã học được đường nào. */
function greedyPath(Q: number[][]) {
  let k = START;
  let path = "";
  for (let n = 0; n < 12; n++) {
    const a = Q[k].indexOf(Math.max(...Q[k]));
    path += `${ARROWS[a]} `;
    const to = move(k, a);
    if (to.r === -100) return `${path}rơi vực`;
    if (to.next === GOAL) return `${path}🏁`;
    k = to.next;
  }
  return "chưa tới được đích";
}

function qGrid(Q: number[][], m: Marks) {
  const cells = Q.map((q, k) => {
    const best = Math.max(...q);
    const values = q.map((v, d) => {
      const a = m.a && idx(m.a[0]) === k && m.a[1] === d;
      const b =
        m.b &&
        idx(m.b[0]) === k &&
        (m.b[1] === "max" ? v === best : m.b[1] === d);
      return `<span class="${SIDES[d]} ${a ? "a" : b ? "b" : ""}">${short(v)}</span>`;
    });
    const wedges = q.map(
      (v, d) => `${heat(v)} ${d * 90}deg ${(d + 1) * 90}deg`
    );
    return gridCell(
      k,
      m,
      `conic-gradient(from -45deg, ${wedges.join(", ")})`,
      values.join("")
    );
  });
  return `<div class="sim-grid">${cells.join("")}</div>
    <p class="sim-path">Đường đi theo Q: <b>${greedyPath(Q)}</b></p>`;
}

type GridState = {
  episode: number;
  s: Pos;
  a: number;
  s2: Pos;
  r: number;
  done: boolean;
  target: number;
  alpha: number;
  gamma: number;
  epsilon: number;
  Q: number[][];
};

const q = (n: { Q: number[][] }, s: Pos) => n.Q[idx(s)];
const episodeRule: Rule<{ episode: number }> = [
  "for episode",
  n => [`Bắt đầu episode ${A(n.episode)}`],
  () => ({ at: [2, 0] }),
];
const chosen = (n: GridState, s: Pos, a: number) => {
  const row = q(n, s);
  return row.indexOf(Math.max(...row)) === a
    ? "Đây là hướng có Q lớn nhất."
    : "Không phải hướng có Q lớn nhất: robot đi ngẫu nhiên để khám phá.";
};

const startRule: Rule<GridState> = [
  "s, done",
  n => [`s = ${A(pos(n.s))} &nbsp; done = ${py(n.done)}`],
  n => ({ at: n.s }),
];
const whileRule: Rule<GridState> = [
  "while",
  n => [
    `not done = not ${py(n.done)} = ${py(!n.done)}`,
    n.done ? "Tới đích, kết thúc episode." : "Chưa tới đích, đi tiếp.",
  ],
  n => ({ at: n.s }),
];
const chooseRule: Rule<GridState> = [
  "a = choose(s)",
  n => [
    `Q[s] = Q[${pos(n.s)}] = ${list(q(n, n.s))}`,
    `a = ${A(`${n.a} (${DIRS[n.a]})`)}`,
    chosen(n, n.s, n.a),
  ],
  n => ({ at: n.s, a: [n.s, n.a] }),
];
const moveRule: Rule<GridState> = [
  "s2, r, done",
  n => [
    `step(s, a) = step(${A(pos(n.s))}, ${n.a} ${DIRS[n.a]})`,
    `s2 = ${B(pos(n.s2))} &nbsp; r = ${n.r} &nbsp; done = ${py(n.done)}`,
    n.r === -100 ? "Rơi xuống vực, bị đưa về điểm đầu." : "",
  ],
  n => ({ at: n.s, next: n.s2, a: [n.s, n.a] }),
];
const maxTargetRule: Rule<GridState> = [
  "target = r",
  n => [
    "target = r + gamma * max(Q[s2])",
    `= ${n.r} + ${n.gamma} × max(${B(list(q(n, n.s2)))})`,
    `= ${n.r} + ${n.gamma} × ${B(neg(Math.max(...q(n, n.s2))))}`,
    strong(n.target),
  ],
  n => ({ at: n.s, next: n.s2, b: [n.s2, "max"] }),
];
const writeRule: Rule<GridState> = [
  "Q[s][a] =",
  (n, b) =>
    update(
      `Q[s][a] = Q[${pos(n.s)}][${n.a}]`,
      q(b, n.s)[n.a],
      num(n.alpha),
      "alpha",
      n.target,
      "target",
      q(n, n.s)[n.a]
    ),
  n => ({ at: n.s, next: n.s2, a: [n.s, n.a] }),
];
const arriveRule: Rule<GridState> = [
  "s = s2",
  n => [`s = s2 = ${A(pos(n.s))}`, "Robot chuyển sang ô mới."],
  n => ({ at: n.s }),
];

const qLearning = define<GridState & { x: number }>({
  vars: [
    "episode",
    "s",
    "x",
    "a",
    "s2",
    "r",
    "target",
    "alpha",
    "gamma",
    "epsilon",
  ],
  stage: (n, m) => qGrid(n.Q, m),
  rules: [
    episodeRule,
    startRule,
    whileRule,
    [
      "x =",
      n => [`x = ${A(num(n.x))} &nbsp; (số ngẫu nhiên từ 0 đến 1)`],
      n => ({ at: n.s }),
    ],
    [
      "if x",
      n => [
        `x &lt; epsilon &nbsp;→&nbsp; ${num(n.x)} &lt; ${n.epsilon} &nbsp;→&nbsp; ${py(n.x < n.epsilon)}`,
        n.x < n.epsilon
          ? "Thử một hướng bất kỳ (khám phá)."
          : "Chọn hướng có Q lớn nhất.",
      ],
      n => ({ at: n.s }),
    ],
    [
      "a = random",
      n => [`a = ${A(`${n.a} (${DIRS[n.a]})`)}, chọn ngẫu nhiên`],
      n => ({ at: n.s, a: [n.s, n.a] }),
    ],
    [
      "a = Q",
      n => [
        `Q[s] = Q[${pos(n.s)}] = ${A(list(q(n, n.s)))}`,
        `max(Q[s]) = ${num(Math.max(...q(n, n.s)))}`,
        `a = vị trí đầu tiên của max = ${A(`${n.a} (${DIRS[n.a]})`)}`,
      ],
      n => ({ at: n.s, a: [n.s, n.a] }),
    ],
    moveRule,
    maxTargetRule,
    writeRule,
    arriveRule,
  ],
});

const sarsa = define<GridState & { a2: number }>({
  vars: [
    "episode",
    "s",
    "a",
    "r",
    "s2",
    "a2",
    "target",
    "alpha",
    "gamma",
    "epsilon",
  ],
  stage: (n, m) => qGrid(n.Q, m),
  rules: [
    episodeRule,
    startRule,
    chooseRule,
    whileRule,
    moveRule,
    [
      "a2 = choose",
      n => [
        `Q[s2] = Q[${pos(n.s2)}] = ${list(q(n, n.s2))}`,
        `a2 = ${B(`${n.a2} (${DIRS[n.a2]})`)}`,
        chosen(n, n.s2, n.a2),
      ],
      n => ({ at: n.s, next: n.s2, b: [n.s2, n.a2] }),
    ],
    [
      "target = r",
      n => {
        const row = q(n, n.s2);
        const best = Math.max(...row);
        return [
          "target = r + gamma * Q[s2][a2]",
          `= ${n.r} + ${n.gamma} × Q[${pos(n.s2)}][${n.a2}]`,
          `= ${n.r} + ${n.gamma} × ${B(neg(row[n.a2]))}`,
          strong(n.target),
          best === row[n.a2]
            ? ""
            : `Q-learning sẽ dùng max = ${num(best)} thay cho ${num(row[n.a2])}.`,
        ];
      },
      n => ({ at: n.s, next: n.s2, b: [n.s2, n.a2] }),
    ],
    writeRule,
    [
      "s, a = s2, a2",
      n => [
        `s = s2 = ${A(pos(n.s))}`,
        `a = a2 = ${A(`${n.a} (${DIRS[n.a]})`)}`,
        "Hành động vừa dùng để học cũng là hành động sắp đi.",
      ],
      n => ({ at: n.s, a: [n.s, n.a] }),
    ],
  ],
});

type DynaState = GridState & {
  planning: number;
  model: unknown[];
  i?: number;
  ps: Pos;
  pa: number;
  pr: number;
  ps2: Pos;
};

const dynaQ = define<DynaState>({
  vars: [
    "episode",
    "s",
    "a",
    "r",
    "s2",
    "model",
    "i",
    "ps",
    "pa",
    "pr",
    "ps2",
    "target",
    "alpha",
    "gamma",
    "epsilon",
  ],
  stage: (n, m) => qGrid(n.Q, m),
  rules: [
    episodeRule,
    startRule,
    whileRule,
    chooseRule,
    moveRule,
    maxTargetRule,
    writeRule,
    [
      "model[s, a]",
      (n, b) => [
        `model[${A(pos(n.s))}, ${n.a} ${DIRS[n.a]}] = ${n.r}, ${B(pos(n.s2))}`,
        n.model.length > (b.model?.length ?? 0)
          ? "Ghi thêm một kỷ niệm mới vào trí nhớ."
          : "Cặp này đã có trong trí nhớ, ghi đè lại.",
        `Trí nhớ đang có ${n.model.length} cặp.`,
      ],
      n => ({ at: n.s, next: n.s2, a: [n.s, n.a] }),
    ],
    [
      "for i in",
      (n, b) =>
        n.i === b.i
          ? [`Đã học lại đủ ${n.planning} lần, quay về thực tế.`]
          : [`💭 Học lại lần ${A(n.i! + 1)} trên ${n.planning}`],
      n => ({ at: n.s }),
    ],
    [
      "ps, pa",
      n => [
        `Lấy bừa 1 trong ${n.model.length} cặp đã nhớ:`,
        `ps = ${A(pos(n.ps))} &nbsp; pa = ${A(`${n.pa} (${DIRS[n.pa]})`)}`,
      ],
      n => ({ at: n.s, dream: n.ps, a: [n.ps, n.pa] }),
    ],
    [
      "pr, ps2",
      n => [
        `model[${A(pos(n.ps))}, ${n.pa}] = ${n.pr}, ${B(pos(n.ps2))}`,
        `Lần trước đi vậy được ${n.pr} và tới ô ${B(pos(n.ps2))}.`,
      ],
      n => ({ at: n.s, dream: n.ps, next: n.ps2, a: [n.ps, n.pa] }),
    ],
    [
      "target = pr",
      n => [
        "target = pr + gamma * max(Q[ps2])",
        `= ${n.pr} + ${n.gamma} × max(${B(list(q(n, n.ps2)))})`,
        `= ${n.pr} + ${n.gamma} × ${B(neg(Math.max(...q(n, n.ps2))))}`,
        strong(n.target),
      ],
      n => ({ at: n.s, dream: n.ps, next: n.ps2, b: [n.ps2, "max"] }),
    ],
    [
      "Q[ps][pa] =",
      (n, b) =>
        update(
          `Q[ps][pa] = Q[${pos(n.ps)}][${n.pa}]`,
          q(b, n.ps)[n.pa],
          num(n.alpha),
          "alpha",
          n.target,
          "target",
          q(n, n.ps)[n.pa]
        ),
      n => ({ at: n.s, dream: n.ps, next: n.ps2, a: [n.ps, n.pa] }),
    ],
    arriveRule,
  ],
});

// ── Value Iteration ──────────────────────────────────────────────────────────

type SweepState = {
  sweep: number;
  delta: number;
  s: Pos;
  q: number[];
  a: number;
  s2: Pos;
  r: number;
  done: boolean;
  old: number;
  gamma: number;
  V: number[];
};

function vGrid(n: SweepState, m: Marks) {
  const cells = n.V.map((v, k) => {
    const scores = MOVES.map((_, a) => {
      const to = move(k, a);
      return to.r + n.gamma * n.V[to.next];
    });
    const arrow = v === 0 ? "" : ARROWS[scores.indexOf(Math.max(...scores))];
    const mark =
      m.a && idx(m.a[0]) === k ? "a" : m.b && idx(m.b[0]) === k ? "b" : "";
    const color = heat(v, 12);
    return gridCell(
      k,
      m,
      `linear-gradient(${color}, ${color})`,
      `<span class="up big ${mark}">${num(v)}</span><span class="down big">${arrow}</span>`
    );
  });
  return `<div class="sim-grid">${cells.join("")}</div>`;
}

const valueIteration = define<SweepState>({
  vars: ["sweep", "s", "a", "s2", "r", "q", "old", "delta", "gamma"],
  stage: vGrid,
  rules: [
    ["for sweep", n => [`Bắt đầu lượt quét thứ ${A(n.sweep)}`]],
    [
      "delta = 0",
      () => ["delta = 0", "Để theo dõi thay đổi lớn nhất trong lượt này."],
    ],
    [
      "for s in",
      (n, b) =>
        same(n.s, b.s) ? ["Đã quét hết 12 ô."] : [`Xét ô s = ${A(pos(n.s))}`],
      n => ({ at: n.s }),
    ],
    [
      "if s ==",
      n => {
        const k = idx(n.s);
        return k === GOAL
          ? [`${A(pos(n.s))} là đích`, "V của đích luôn bằng 0, bỏ qua."]
          : isCliff(k)
            ? [`${A(pos(n.s))} là vực`, "Không đứng ở đây được, bỏ qua."]
            : [`${A(pos(n.s))} là ô thường`, "Tính tiếp giá trị cho ô này."];
      },
      n => ({ at: n.s }),
    ],
    ["continue", () => ["Chuyển sang ô kế tiếp."], n => ({ at: n.s })],
    [
      "q = []",
      () => ["q = []", "Nơi ghi điểm của 4 hướng đi từ ô này."],
      n => ({ at: n.s }),
    ],
    [
      "for a in",
      (n, b) =>
        n.a === b.a
          ? ["Đã thử đủ 4 hướng."]
          : [`Thử hướng a = ${A(`${n.a} (${DIRS[n.a]})`)}`],
      n => ({ at: n.s }),
    ],
    [
      "s2, r, done",
      n => [
        `step(${A(pos(n.s))}, ${n.a} ${DIRS[n.a]})`,
        `s2 = ${B(pos(n.s2))} &nbsp; r = ${n.r} &nbsp; done = ${py(n.done)}`,
        "Robot không đi thật, chỉ tra bản đồ.",
      ],
      n => ({ at: n.s, next: n.s2 }),
    ],
    [
      "q.append",
      n => [
        `r + gamma * V[s2] = ${n.r} + ${n.gamma} × V[${pos(n.s2)}]`,
        `= ${n.r} + ${n.gamma} × ${B(neg(n.V[idx(n.s2)]))}`,
        strong(n.q[n.q.length - 1]),
        `q = ${list(n.q)}`,
      ],
      n => ({ at: n.s, next: n.s2, b: [n.s2, 0] }),
    ],
    [
      "old =",
      n => [
        `old = V[${pos(n.s)}] = ${A(num(n.old))}`,
        "Nhớ giá trị cũ để biết đã đổi bao nhiêu.",
      ],
      n => ({ at: n.s, a: [n.s, 0] }),
    ],
    [
      "V[s] =",
      n => [
        `V[${pos(n.s)}] = max(q)`,
        `= max(${B(list(n.q))})`,
        strong(n.V[idx(n.s)]),
        `Tốt nhất là đi ${DIRS[n.q.indexOf(Math.max(...n.q))]}.`,
      ],
      n => ({ at: n.s, a: [n.s, 0] }),
    ],
    [
      "delta = max",
      (n, b) => [
        "delta = max(delta, |V[s] − old|)",
        `= max(${num(b.delta)}, |${num(n.V[idx(n.s)])} − ${neg(n.old)}|)`,
        strong(n.delta),
      ],
      n => ({ at: n.s, a: [n.s, 0] }),
    ],
    [
      "if delta",
      n => [
        `delta &lt; 0.001 &nbsp;→&nbsp; ${num(n.delta)} &lt; 0.001 &nbsp;→&nbsp; ${py(n.delta < 0.001)}`,
        n.delta < 0.001
          ? "Không còn gì thay đổi."
          : "Vẫn còn thay đổi, quét thêm lượt nữa.",
      ],
    ],
    ["break", () => ["Xong. V đã hội tụ, mũi tên là đường đi tốt nhất."]],
  ],
});

// ── Cột giá trị (bandit và hàng 5 ô) ─────────────────────────────────────────

type Bar = {
  label: string;
  sub?: string;
  icon?: string;
  mark?: "a" | "b" | "";
  value?: number;
  truth?: number;
};

function bars(items: Bar[], truthLabel: string) {
  const cols = items.map(it => {
    const plot =
      it.value === undefined
        ? `<div class="plot end"></div>`
        : `<div class="plot"><div class="fill" style="height:${it.value * 100}%"></div>
            <div class="truth" style="bottom:${it.truth! * 100}%"></div>
            <span class="${it.mark}">${num(it.value)}</span></div>`;
    return `<div class="bar ${it.icon ? "at" : ""} ${it.mark === "b" ? "next" : ""}">
      <i>${it.icon ?? ""}</i>${plot}<b>${it.label}</b><small>${it.sub ?? ""}</small></div>`;
  });
  return `<div class="sim-bars" style="--n:${items.length}">${cols.join("")}</div>
    <p class="sim-path">Vạch ngang: <b>${truthLabel}</b></p>`;
}

type BanditState = {
  t: number;
  x: number;
  a: number;
  r: number;
  epsilon: number;
  q_true: number[];
  Q: number[];
  N: number[];
};

const bandit = define<BanditState>({
  vars: ["t", "x", "a", "r", "Q", "N", "epsilon"],
  stage: (n, m) =>
    bars(
      n.Q.map((v, k) => ({
        label: `Máy ${k}`,
        sub: `kéo ${n.N[k]} lần`,
        value: v,
        truth: n.q_true[k],
        icon: m.a?.[1] === k ? "🎰" : "",
        mark: m.a?.[1] === k ? "a" : "",
      })),
      "xác suất trúng thật (agent không biết)"
    ),
  rules: [
    ["for t in", n => [`Lượt kéo thứ ${A(n.t)}`]],
    ["x =", n => [`x = ${A(num(n.x))} &nbsp; (số ngẫu nhiên từ 0 đến 1)`]],
    [
      "if x",
      n => [
        `x &lt; epsilon &nbsp;→&nbsp; ${num(n.x)} &lt; ${n.epsilon} &nbsp;→&nbsp; ${py(n.x < n.epsilon)}`,
        n.x < n.epsilon
          ? "Thử một máy bất kỳ (khám phá)."
          : "Chọn máy có Q lớn nhất (khai thác).",
      ],
    ],
    [
      "a = random",
      n => [`a = ${A(n.a)}, chọn ngẫu nhiên`],
      n => ({ a: [[], n.a] }),
    ],
    [
      "a = Q",
      n => [
        `Q = ${A(list(n.Q))}`,
        `max(Q) = ${num(Math.max(...n.Q))}`,
        `a = vị trí đầu tiên của max = ${A(n.a)}`,
      ],
      n => ({ a: [[], n.a] }),
    ],
    [
      "r = 1 if",
      n => [
        `Máy ${A(n.a)} trúng với xác suất ${n.q_true[n.a]}`,
        `r = ${B(n.r)} &nbsp; ${n.r ? "🎉 Trúng!" : "Trượt."}`,
      ],
      n => ({ a: [[], n.a] }),
    ],
    [
      "N[a] =",
      (n, b) => [`N[${n.a}] = ${b.N[n.a]} + 1`, strong(n.N[n.a])],
      n => ({ a: [[], n.a] }),
    ],
    [
      "Q[a] =",
      (n, b) => [
        `Q[a] = Q[${n.a}]`,
        "mới = cũ + (r − cũ) / N[a]",
        `= ${A(num(b.Q[n.a]))} + (${B(n.r)} − ${A(num(b.Q[n.a]))}) / ${n.N[n.a]}`,
        strong(n.Q[n.a]),
      ],
      n => ({ a: [[], n.a] }),
    ],
  ],
});

type WalkState = {
  episode: number;
  s: number;
  s2: number;
  r: number;
  alpha: number;
  gamma: number;
  V: number[];
};

// Với hàng 5 ô, Pos chỉ có một số: [s].
const walk = (n: WalkState, m: Marks) => {
  const icon = (s: number) => (m.at?.[0] === s ? "🤖" : "");
  const mark = (s: number): Bar["mark"] =>
    m.a?.[0][0] === s ? "a" : m.next?.[0] === s ? "b" : "";
  return bars(
    [
      { label: "Ra trái", sub: "0 điểm", icon: icon(-1), mark: mark(-1) },
      ...n.V.map((v, s) => ({
        label: CELLS[s],
        sub: `s = ${s}`,
        value: v,
        truth: (s + 1) / 6,
        icon: icon(s),
        mark: mark(s),
      })),
      { label: "Ra phải", sub: "1 điểm", icon: icon(5), mark: mark(5) },
    ],
    "đáp án đúng"
  );
};

const walkWhile: Rule<WalkState> = [
  "while",
  n => [
    `0 ≤ ${n.s} ≤ 4 &nbsp;→&nbsp; ${py(n.s >= 0 && n.s <= 4)}`,
    n.s >= 0 && n.s <= 4
      ? "Vẫn còn trong hàng, đi tiếp."
      : "Đã ra ngoài, hết lượt đi.",
  ],
  n => ({ at: [n.s] }),
];
const walkMove: Rule<WalkState> = [
  "s2 =",
  n => [
    `s2 = ${A(n.s)} ${n.s2 > n.s ? "+ 1 (sang phải)" : "− 1 (sang trái)"}`,
    `= ${B(cell(n.s2))}`,
  ],
  n => ({ at: [n.s], next: [n.s2] }),
];
const walkReward: Rule<WalkState> = [
  "r = 1 if",
  n => [
    `s2 == 5 &nbsp;→&nbsp; ${n.s2} == 5 &nbsp;→&nbsp; ${py(n.s2 === 5)}`,
    `r = ${B(n.r)}`,
  ],
  n => ({ at: [n.s], next: [n.s2] }),
];
const walkArrive: Rule<WalkState> = [
  "s = s2",
  n => [`s = s2 = ${A(cell(n.s))}`],
  n => ({ at: [n.s] }),
];
const walkEpisode: Rule<WalkState> = [
  "for episode",
  n => [`Bắt đầu episode ${A(n.episode)}`],
  () => ({ at: [2] }),
];

const monteCarlo = define<WalkState & { path: Pos[]; G: number }>({
  vars: ["episode", "s", "s2", "r", "path", "G", "V", "alpha", "gamma"],
  stage: walk,
  rules: [
    walkEpisode,
    [
      "s, path",
      n => [`s = ${A(cell(n.s))} &nbsp; path = []`, "Bắt đầu lượt đi mới."],
      n => ({ at: [n.s] }),
    ],
    walkWhile,
    walkMove,
    walkReward,
    [
      "path.append",
      n => [
        `Ghi lại (s, r) = (${A(cell(n.s))}, ${B(n.r)})`,
        `path = ${show("path", n.path)}`,
      ],
      n => ({ at: [n.s], next: [n.s2] }),
    ],
    walkArrive,
    ["G = 0", () => ["G = 0", "Hết lượt. Giờ đi ngược từ cuối về đầu."]],
    [
      "for s, r",
      (n, b) =>
        n.s === b.s
          ? ["Đã đi ngược về tới đầu lượt."]
          : [`Nhìn lại: ở ${A(cell(n.s))} nhận r = ${B(n.r)}`],
      n => ({ at: [n.s] }),
    ],
    [
      "G = r",
      (n, b) => [
        "G = r + gamma * G",
        `= ${n.r} + ${n.gamma} × ${num(b.G)}`,
        strong(n.G),
      ],
      n => ({ at: [n.s] }),
    ],
    [
      "V[s] =",
      (n, b) =>
        update(
          `V[s] = V[${cell(n.s)}]`,
          b.V[n.s],
          num(n.alpha),
          "alpha",
          n.G,
          "G",
          n.V[n.s]
        ),
      n => ({ at: [n.s], a: [[n.s], 0] }),
    ],
  ],
});

const tdZero = define<WalkState & { v2: number; target: number }>({
  vars: ["episode", "s", "s2", "r", "v2", "target", "V", "alpha", "gamma"],
  stage: walk,
  rules: [
    walkEpisode,
    ["s = 2", n => [`s = ${A(cell(n.s))}`], n => ({ at: [n.s] })],
    walkWhile,
    walkMove,
    walkReward,
    [
      "v2 =",
      n =>
        CELLS[n.s2]
          ? [
              `v2 = V[${B(cell(n.s2))}] = ${B(num(n.v2))}`,
              "Dự đoán hiện tại của ô kế tiếp.",
            ]
          : [`s2 = ${n.s2} đã ra ngoài`, `v2 = ${B(0)}`],
      n => ({ at: [n.s], next: [n.s2] }),
    ],
    [
      "target =",
      n => [
        "target = r + gamma * v2",
        `= ${n.r} + ${n.gamma} × ${B(num(n.v2))}`,
        strong(n.target),
      ],
      n => ({ at: [n.s], next: [n.s2] }),
    ],
    [
      "V[s] =",
      (n, b) =>
        update(
          `V[s] = V[${cell(n.s)}]`,
          b.V[n.s],
          num(n.alpha),
          "alpha",
          n.target,
          "target",
          n.V[n.s]
        ),
      n => ({ at: [n.s], next: [n.s2], a: [[n.s], 0] }),
    ],
    walkArrive,
  ],
});

export const simDefs: Record<string, Sim> = {
  bandit,
  "value-iteration": valueIteration,
  "monte-carlo": monteCarlo,
  "td-zero": tdZero,
  sarsa,
  "q-learning": qLearning,
  "dyna-q": dynaQ,
};
