// Nội dung giới thiệu của từng bài trong Playground, xếp theo chương sách
// Sutton & Barto. Phần thay số và vẽ hình nằm ở src/scripts/sims.ts.

type Pair = [term: string, desc: string];

export type SimInfo = {
  id: string;
  /** Tên file trong thư mục này, không có đuôi. */
  file: string;
  chapter: number;
  emoji: string;
  title: string;
  short: string;
  problem: string[];
  parts: Pair[];
  idea: string;
  formula: string;
  terms: Pair[];
  /** Điều nên để ý khi bấm. */
  watch: string[];
  groupLabel: string;
  /** Nút nhảy tới dòng quan trọng nhất. */
  jump: string;
  legend: "q" | "v" | "bar";
  /** ID YouTube của video cùng chủ đề trong series Foundation RL. */
  youtube?: string;
  /** ID nút trên bản đồ nghiên cứu. */
  node?: string;
};

const GRID_PROBLEM =
  "Một robot 🤖 đứng ở ô <b>S</b> và muốn tới đích 🏁. Giữa hai ô này là <b>vực</b> 🔥.";
const GRID_PARTS: Pair[] = [
  ["Trạng thái s", "ô đang đứng (hàng, cột), bắt đầu ở (2, 0)"],
  [
    "Hành động a",
    "0 ↑ lên, 1 → phải, 2 ↓ xuống, 3 ← trái. Đụng tường thì đứng yên",
  ],
  ["Phần thưởng r", "mỗi bước -1; rơi vực -100 và quay về S"],
];
const WALK_PROBLEM =
  "Robot 🤖 đứng trên một hàng 5 ô <b>A B C D E</b>, bắt đầu ở C. Mỗi bước nó đi trái hoặc phải <b>ngẫu nhiên</b>. Ra khỏi đầu phải được 1 điểm, ra khỏi đầu trái được 0.";
const WALK_PARTS: Pair[] = [
  ["Trạng thái s", "0 đến 4, ứng với A đến E. -1 và 5 là đã ra ngoài"],
  ["Hành động", "không chọn: luôn ngẫu nhiên 50/50"],
  ["Phần thưởng r", "1 nếu ra đầu phải, còn lại 0"],
  ["V(s)", "dự đoán số điểm sẽ được khi đang ở s, ban đầu đều là 0.5"],
];

export const sims: SimInfo[] = [
  {
    id: "bandit",
    file: "bandit",
    chapter: 2,
    emoji: "🎰",
    title: "Multi-armed Bandit",
    short:
      "Bốn máy đánh bạc, máy nào dễ trúng nhất? Vừa thử vừa học bằng ε-greedy.",
    problem: [
      "Có <b>4 máy</b> 🎰, mỗi máy có xác suất trúng khác nhau mà bạn không biết. Bạn được kéo 200 lần và muốn trúng nhiều nhất.",
      "Kéo mãi một máy thì có thể bỏ lỡ máy tốt hơn, còn thử lung tung thì phí lượt. Đây là bài toán <b>khám phá hay khai thác</b>.",
    ],
    parts: [
      ["Hành động a", "chọn máy 0, 1, 2 hoặc 3"],
      ["Phần thưởng r", "1 nếu trúng, 0 nếu trượt"],
      ["q_true", "xác suất trúng thật: 0.2, 0.5, 0.8, 0.4"],
      ["N(a)", "số lần đã kéo máy a"],
    ],
    idea: "<b>Q(a)</b> là trung bình phần thưởng đã nhận từ máy a. Không cần nhớ mọi lần kéo, chỉ cần sửa trung bình cũ một chút:",
    formula: "Q(a) ← Q(a) + (1 / N(a)) [ r − Q(a) ]",
    terms: [
      ["ε = 0.1", "10% số lần chọn máy ngẫu nhiên"],
      ["1 / N(a)", "kéo càng nhiều lần thì mỗi lần sửa càng ít"],
    ],
    watch: [
      "Vạch ngang là xác suất trúng thật. Máy nào được kéo càng nhiều thì cột Q càng sát vạch đó.",
      "Những lượt đầu agent hay bám máy 0 vì các máy khác đều có Q = 0. Nếu ε = 0, nó sẽ kẹt ở đó mãi.",
    ],
    groupLabel: "Lượt kéo",
    jump: "Q[a] =",
    legend: "bar",
    youtube: "jxTmm57_3Z8",
    node: "exploration",
  },
  {
    id: "value-iteration",
    file: "value_iteration",
    chapter: 4,
    emoji: "🗺️",
    title: "Value Iteration",
    short:
      "Khi đã biết trước bản đồ: tính giá trị từng ô mà không cần đi thử bước nào.",
    problem: [
      `${GRID_PROBLEM} Lần này robot <b>biết trước bản đồ</b>: đi hướng nào tới đâu, được bao nhiêu điểm.`,
      "Vì vậy nó không cần đi thử. Nó ngồi tính giá trị của từng ô, quét đi quét lại tới khi không đổi nữa.",
    ],
    parts: [...GRID_PARTS, ["Sweep", "một lượt quét qua tất cả các ô"]],
    idea: "<b>V(s)</b> là tổng điểm tốt nhất có thể đạt được từ ô s. Giá trị của một ô được tính từ các ô bên cạnh:",
    formula: "V(s) ← max_a [ r + γ V(s′) ]",
    terms: [
      ["γ = 0.9", "mức coi trọng phần thưởng về sau"],
      ["max_a", "thử cả 4 hướng, lấy hướng tốt nhất"],
      ["delta", "thay đổi lớn nhất trong một lượt quét; gần 0 thì dừng"],
    ],
    watch: [
      "Mũi tên trong ô là hướng tốt nhất theo V hiện tại. Xem chúng dần chỉ đúng đường về đích.",
      "Lượt 6 không còn gì thay đổi (delta = 0) nên thuật toán dừng.",
    ],
    groupLabel: "Sweep",
    jump: "V[s] =",
    legend: "v",
    youtube: "kUvwyJJHsGc",
    node: "value-based",
  },
  {
    id: "monte-carlo",
    file: "monte_carlo",
    chapter: 5,
    emoji: "🎲",
    title: "Monte Carlo",
    short: "Đi hết một lượt rồi mới nhìn lại: mỗi ô đã đem về bao nhiêu điểm?",
    problem: [
      WALK_PROBLEM,
      "Câu hỏi: đứng ở mỗi ô thì <b>trung bình được bao nhiêu điểm</b>? Đáp án đúng là 1/6, 2/6, 3/6, 4/6, 5/6.",
    ],
    parts: WALK_PARTS,
    idea: "Monte Carlo <b>đợi tới cuối lượt</b>, rồi đi ngược lại để cộng điểm. G là tổng điểm thật sự nhận được từ ô s trở đi:",
    formula: "G ← r + γ G\nV(s) ← V(s) + α [ G − V(s) ]",
    terms: [
      ["α = 0.05", "tốc độ học: mỗi lần chỉ sửa 5% khoảng chênh"],
      ["γ = 1", "không giảm giá trị phần thưởng về sau"],
      ["path", "các cặp (ô, thưởng) đã đi qua trong lượt này"],
    ],
    watch: [
      "Trong lúc đi, V hoàn toàn không đổi. Mọi cập nhật dồn vào cuối lượt.",
      "Cả lượt chỉ có một kết quả 0 hoặc 1, nên mọi ô đi qua đều bị kéo về cùng một phía. So với TD(0) ở bài sau, dùng đúng những lượt đi này.",
    ],
    groupLabel: "Episode",
    jump: "V[s] =",
    legend: "bar",
    youtube: "9R645Ye8oxo",
  },
  {
    id: "td-zero",
    file: "td_zero",
    chapter: 6,
    emoji: "⏱️",
    title: "TD(0)",
    short:
      "Không đợi tới cuối: học ngay sau mỗi bước, dựa vào dự đoán của ô kế tiếp.",
    problem: [
      WALK_PROBLEM,
      "Vẫn là câu hỏi ở bài Monte Carlo, vẫn đúng 100 lượt đi đó, nhưng học <b>ngay sau mỗi bước</b>.",
    ],
    parts: WALK_PARTS,
    idea: "TD không đợi biết kết quả cuối. Nó lấy <b>dự đoán của ô kế tiếp</b> làm mục tiêu để sửa ô hiện tại:",
    formula: "V(s) ← V(s) + α [ r + γ V(s′) − V(s) ]",
    terms: [
      ["α = 0.05", "tốc độ học: mỗi lần chỉ sửa 5% khoảng chênh"],
      ["γ = 1", "không giảm giá trị phần thưởng về sau"],
      ["s′", "ô kế tiếp (trong code là s2); ra ngoài thì V = 0"],
    ],
    watch: [
      "Ở episode 1, mọi bước trừ bước cuối đều không làm V đổi, vì ô nào cũng đang là 0.5. Chỉ bước cuối mới có tin mới.",
      "Chọn episode 100 rồi so với Monte Carlo: các cột ở đây sát vạch đúng hơn. Thử 400 lần khác nhau, sai số trung bình của TD là 0.034, của Monte Carlo là 0.117.",
    ],
    groupLabel: "Episode",
    jump: "V[s] =",
    legend: "bar",
    youtube: "FiW8VZU1auo",
    node: "temporal-difference",
  },
  {
    id: "sarsa",
    file: "sarsa",
    chapter: 6,
    emoji: "🧭",
    title: "SARSA",
    short:
      "Học theo cách mình thật sự đi, kể cả những bước đi bừa. Nên nó chọn đường an toàn.",
    problem: [
      `${GRID_PROBLEM} Robot không biết bản đồ, chỉ đi thử và rút kinh nghiệm.`,
      "SARSA tính cả việc 10% số lần mình sẽ <b>đi bừa</b>, nên đi sát vực là nguy hiểm. Nó học đường vòng <b>↑ ↑ → → → ↓ ↓</b>.",
    ],
    parts: [
      ...GRID_PARTS,
      ["Episode", "một lượt đi, kết thúc khi tới đích. Chạy 500 lượt"],
    ],
    idea: "Tên gọi là 5 thứ dùng trong một lần cập nhật: <b>S, A, R, S′, A′</b>. Mục tiêu dùng đúng hành động a′ sắp đi:",
    formula: "Q(s,a) ← Q(s,a) + α [ r + γ Q(s′,a′) − Q(s,a) ]",
    terms: [
      ["α = 0.1", "tốc độ học: mỗi lần sửa 10% khoảng chênh"],
      ["γ = 0.9", "mức coi trọng phần thưởng về sau"],
      ["ε = 0.1", "10% số lần đi ngẫu nhiên để khám phá"],
      ["a′", "hành động kế tiếp (trong code là a2)"],
    ],
    watch: [
      "Dòng <code>target</code> dùng <code>Q[s2][a2]</code>. Q-learning thay chỗ này bằng <code>max(Q[s2])</code>, đó là khác biệt cốt lõi.",
      "Chọn episode 500 và xem “Đường đi theo Q”. Thử 300 lần khác nhau thì 96% số lần SARSA học đúng đường vòng này.",
    ],
    groupLabel: "Episode",
    jump: "Q[s][a] =",
    legend: "q",
    youtube: "n6izUjFJC2c",
    node: "temporal-difference",
  },
  {
    id: "q-learning",
    file: "q_learning",
    chapter: 6,
    emoji: "🔥",
    title: "Q-learning",
    short:
      "Luôn học theo hành động tốt nhất ở ô kế tiếp. Nên nó chọn đường ngắn nhất, sát mép vực.",
    problem: [
      `${GRID_PROBLEM} Robot không được cho biết bản đồ: nó chỉ đi thử, nhận phần thưởng rồi tự rút ra nên đi hướng nào ở mỗi ô.`,
      "Đường tốt nhất là <b>↑ → → → ↓</b>: 5 bước, tổng thưởng -5.",
    ],
    parts: [
      ...GRID_PARTS,
      ["Episode", "một lượt đi, kết thúc khi tới đích. Chạy 30 lượt"],
    ],
    idea: "<b>Q(s, a)</b> là điểm ước lượng cho việc “ở ô s, đi hướng a”. Ban đầu bằng 0, sau mỗi bước được sửa một chút:",
    formula: "Q(s,a) ← Q(s,a) + α [ r + γ max Q(s′,·) − Q(s,a) ]",
    terms: [
      ["α = 0.5", "tốc độ học: sửa một nửa khoảng chênh"],
      ["γ = 0.9", "mức coi trọng phần thưởng về sau"],
      ["ε = 0.1", "10% số lần đi ngẫu nhiên để khám phá"],
      ["s′", "ô kế tiếp (trong code là s2)"],
    ],
    watch: [
      "Mục tiêu lấy <code>max(Q[s2])</code>, tức là giả sử bước sau sẽ đi hoàn hảo, dù thực tế 10% số lần robot đi bừa.",
      "Chọn episode 30 và xem “Đường đi theo Q”, rồi so với SARSA.",
    ],
    groupLabel: "Episode",
    jump: "Q[s][a] =",
    legend: "q",
    youtube: "n6izUjFJC2c",
    node: "q-learning",
  },
  {
    id: "dyna-q",
    file: "dyna_q",
    chapter: 8,
    emoji: "💭",
    title: "Dyna-Q",
    short:
      "Q-learning biết ôn bài: sau mỗi bước thật, học lại 3 lần từ trí nhớ.",
    problem: [
      `${GRID_PROBLEM} Robot không biết bản đồ, nhưng lần này nó <b>ghi nhớ</b> những gì đã xảy ra.`,
      "Sau mỗi bước đi thật, nó lấy ngẫu nhiên 3 kỷ niệm cũ ra <b>học lại trong đầu</b> 💭 mà không phải đi thêm bước nào.",
    ],
    parts: [
      ...GRID_PARTS,
      ["model", "trí nhớ: ở ô này đi hướng này thì được gì, tới đâu"],
      ["Episode", "một lượt đi, kết thúc khi tới đích. Chạy 10 lượt"],
    ],
    idea: "Công thức giống hệt Q-learning, chỉ là được dùng nhiều hơn: một lần cho bước thật, ba lần cho các <b>bước nhớ lại</b>:",
    formula: "Q(s,a) ← Q(s,a) + α [ r + γ max Q(s′,·) − Q(s,a) ]",
    terms: [
      ["α = 0.5", "tốc độ học: sửa một nửa khoảng chênh"],
      ["γ = 0.9", "mức coi trọng phần thưởng về sau"],
      ["planning = 3", "số lần học lại sau mỗi bước thật"],
      ["ps, pa, ps2", "ô, hướng và ô kế được lấy từ trí nhớ"],
    ],
    watch: [
      "Khi 💭 hiện ra, robot vẫn đứng yên. Q được sửa ở ô nằm trong trí nhớ.",
      "Thử 300 lần khác nhau, 10 lượt đầu trung bình tốn 139 bước, so với 231 bước nếu không học lại.",
    ],
    groupLabel: "Episode",
    jump: "Q[ps][pa] =",
    legend: "q",
    youtube: "izBeM_8WV9c",
    node: "dyna",
  },
];
