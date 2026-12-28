---
domain: "Games & Strategic Play"
description: "Lộ trình phân theo độ phức tạp thông tin: từ game thông tin hoàn hảo (search + self-play) tới học model, real-time quy mô lớn, game thông tin KHÔNG hoàn hảo (game theory), và game hợp tác + ngôn ngữ."
descriptionEn: "A path organized by information complexity: from perfect-information games (search + self-play) to learned models, real-time large-scale, imperfect-information (game theory), and cooperative + language games."
order: 4
draft: false
stages:
  - id: prerequisites
    label: "Nền tảng (Core-RL)"
    labelEn: "Prerequisites (Core-RL)"
    items:
      - ref: dqn
      - ref: ppo
  - id: search-selfplay
    label: "Search + Self-Play (thông tin hoàn hảo)"
    labelEn: "Search + Self-Play (perfect info)"
    items:
      - ref: alphago
        after: [dqn]
      - ref: alphago-zero
        after: [alphago]
      - ref: alphazero
        after: [alphago-zero]
      - ref: katago
        after: [alphazero]
  - id: learned-models
    label: "Học model thay vì biết luật"
    labelEn: "Learned Models"
    items:
      - ref: muzero
        after: [alphazero]
      - ref: efficientzero
        after: [muzero]
  - id: realtime-scale
    label: "Real-time + quy mô lớn"
    labelEn: "Real-time & Large-scale"
    items:
      - ref: alphastar
        after: [ppo]
      - ref: openai-five
        after: [ppo]
      - ref: ftw-quake
        after: [ppo]
      - ref: sc2le
        after: [dqn]
      - ref: full-moba
        after: [openai-five]
      - ref: gt-sophy
        after: [ppo]
      - ref: sima
        after: [alphastar]
      - ref: deps-minecraft
        after: [sc2le]
      - ref: gitm
        after: [sima]
  - id: imperfect-info
    label: "Thông tin KHÔNG hoàn hảo (Game Theory)"
    labelEn: "Imperfect Information (Game Theory)"
    items:
      - ref: cfr
        after: [alphazero]
      - ref: deepstack
        after: [cfr]
      - ref: libratus
        after: [cfr]
      - ref: pluribus
        after: [libratus]
      - ref: suphx
        after: [ppo]
      - ref: nfsp
        after: [dqn]
      - ref: psro
        after: [nfsp]
      - ref: deep-cfr
        after: [cfr]
      - ref: rebel
        after: [alphazero, deepstack]
      - ref: deepnash
        after: [nfsp]
      - ref: student-of-games
        after: [rebel, alphazero]
      - ref: douzero
        after: [nfsp]
      - ref: openspiel
        after: [cfr]
      - ref: psro-rn
        after: [psro]
      - ref: spinning-tops
        after: [psro-rn]
      - ref: dream-regret
        after: [deep-cfr]
  - id: cooperative-language
    label: "Hợp tác + Ngôn ngữ"
    labelEn: "Cooperative & Language"
    items:
      - ref: hanabi
        after: [openai-five]
      - ref: cicero
        after: [pluribus]
      - ref: overcooked-ai
        after: [ppo]
      - ref: other-play
        after: [hanabi]
      - ref: off-belief-learning
        after: [other-play]
      - ref: fictitious-coplay
        after: [overcooked-ai]
      - ref: no-press-diplomacy
        after: [libratus]
      - ref: diplodocus
        after: [no-press-diplomacy]
---

Games là chiến trường lịch sử của RL — nơi self-play và search sinh ra trí tuệ
siêu nhân. Bản đồ này phân theo **độ phức tạp thông tin**: game khó ở đâu, RL
giải bằng cách nào.

- **Search + Self-Play**: thông tin hoàn hảo (cờ vây/vua/shogi) — MCTS + self-play
  + neural net. **AlphaGo → AlphaGo Zero → AlphaZero**.
- **Học model**: bỏ luật cho sẵn, **MuZero** học model rồi search trong đó — bước
  nhảy gần với world models (lõi của workspace này).
- **Real-time + quy mô lớn**: partial observability, không gian hành động khổng lồ,
  đa-agent, real-time — **AlphaStar** (StarCraft II), **OpenAI Five** (Dota 2, PPO
  quy mô lớn + population self-play).
- **Thông tin KHÔNG hoàn hảo**: poker cần *bluff* và cân bằng Nash — đây **không
  phải RL thuần** mà chủ yếu là **game theory** (Counterfactual Regret Minimization,
  CFR) + search. Cầu nối về Core-RL ở tầng này *yếu hơn* các tầng khác — đó là điểm
  cần nhớ: thông tin không hoàn hảo đòi công cụ khác.
- **Hợp tác + Ngôn ngữ**: theory-of-mind (**Hanabi**) và thương lượng bằng ngôn ngữ
  (**Cicero** chơi Diplomacy — kết hợp RL + LLM), bắc cầu sang domain
  [LLM/Alignment](/research/llm-alignment).

**Mở rộng (12/2026)**: nhánh thông tin ẩn có hai dòng: mở rộng CFR (**Deep CFR**, **ReBeL**, **Student of Games**) và học theo quần thể/động lực học (**NFSP** → **PSRO**, **DeepNash**). **OpenSpiel** là chỗ để thực hành.

**Mở rộng thêm**: nhánh phối hợp với con người có một mạch rõ: **Overcooked-AI** nêu vấn đề, **Other-Play** và **Fictitious Co-Play** đưa lời giải, **Diplodocus** dẫn tới Cicero.

> **Prerequisite**: DQN, PPO từ [Core-RL graph](/research). MuZero/AlphaZero cũng
> nằm trong graph chính (các node xanh có thể click sang).
