---
domain: "LLM / Reasoning & Agentic RL"
description: "Lộ trình RL cho LLM biết suy luận và hành động: reward kiểm chứng được (RLVR), reasoning RL, suy luận lúc chạy và agent dùng công cụ."
descriptionEn: "RL for LLMs that reason and act: verifiable rewards (RLVR), reasoning RL, test-time reasoning and tool-using agents."
order: 3.5
draft: false
stages:
  - id: prerequisites
    label: "Nền tảng (Core-RL + RLHF)"
    labelEn: "Prerequisites (Core-RL + RLHF)"
    items:
      - ref: deep-rl-human-preferences
      - ref: ppo
      - ref: summarize-from-feedback
        after: [deep-rl-human-preferences, ppo]
      - ref: instructgpt
        after: [summarize-from-feedback]
  - id: rlvr
    label: "RLVR — reward kiểm chứng được"
    labelEn: "RLVR — verifiable rewards"
    items:
      - ref: lets-verify
        after: [instructgpt]
      - ref: tulu3
        after: [lets-verify]
      - ref: star-reasoning
        after: [instructgpt]
      - ref: process-outcome-feedback
        after: [instructgpt]
      - ref: math-shepherd
        after: [lets-verify]
      - ref: generative-verifiers
        after: [lets-verify]
      - ref: rubrics-as-rewards
        after: [tulu3]
      - ref: spurious-rewards
        after: [tulu3]
      - ref: rejection-sampling-math
        after: [star-reasoning]
      - ref: rest-em
        after: [star-reasoning]
      - ref: v-star
        after: [star-reasoning]
      - ref: prime
        after: [math-shepherd]
      - ref: gsm8k-verifiers
        after: [lets-verify]
      - ref: math-dataset
        after: [lets-verify]
  - id: reasoning
    label: "Reasoning RL — huấn luyện"
    labelEn: "Reasoning RL — training"
    items:
      - ref: grpo
        after: [tulu3]
      - ref: deepseek-r1
        after: [grpo]
      - ref: kimi-k15
        after: [grpo]
      - ref: dapo
        after: [deepseek-r1]
      - ref: dr-grpo
        after: [deepseek-r1]
      - ref: rl-reasoning-limits
        after: [deepseek-r1]
      - ref: score-self-correct
        after: [tulu3]
      - ref: sft-vs-rl
        after: [grpo]
      - ref: simplerl-zoo
        after: [deepseek-r1]
      - ref: vapo
        after: [dapo]
      - ref: gspo
        after: [grpo]
      - ref: entropy-mechanism
        after: [deepseek-r1]
      - ref: absolute-zero
        after: [deepseek-r1]
      - ref: ttrl
        after: [grpo]
      - ref: qwen3-report
        after: [grpo]
      - ref: areal
        after: [grpo]
      - ref: high-entropy-tokens
        after: [grpo]
  - id: test-time
    label: "Suy luận lúc chạy"
    labelEn: "Test-time reasoning"
    items:
      - ref: tree-of-thoughts
        after: [lets-verify]
      - ref: rap
        after: [lets-verify]
      - ref: quiet-star
        after: [star-reasoning]
      - ref: llm-monkeys
        after: [lets-verify]
      - ref: test-time-compute
        after: [lets-verify]
      - ref: s1-test-time
        after: [deepseek-r1]
      - ref: self-consistency
        after: [lets-verify]
      - ref: self-refine
        after: [star-reasoning]
      - ref: self-debug
        after: [star-reasoning]
      - ref: self-discover
        after: [lets-verify]
  - id: agentic-rl
    label: "Agentic RL — LLM dùng công cụ"
    labelEn: "Agentic RL — LLMs using tools"
    items:
      - ref: webgpt
        after: [summarize-from-feedback]
      - ref: react
      - ref: reflexion
        after: [react]
      - ref: digirl
        after: [webgpt]
      - ref: swe-rl
        after: [deepseek-r1]
      - ref: search-r1
        after: [webgpt, deepseek-r1]
      - ref: ragen
        after: [deepseek-r1]
      - ref: agent-q
        after: [webgpt]
      - ref: search-o1
        after: [webgpt]
      - ref: r1-searcher
        after: [webgpt]
      - ref: toolrl
        after: [webgpt]
      - ref: webagent-r1
        after: [webgpt]
      - ref: toolformer
        after: [webgpt]
      - ref: mrkl
        after: [webgpt]
      - ref: gorilla
        after: [webgpt]
      - ref: toolllm
        after: [webgpt]
      - ref: lats
        after: [webgpt]
      - ref: expel
        after: [webgpt]
      - ref: self-rag
        after: [webgpt]
      - ref: retro
        after: [webgpt]
  - id: agent-benchmarks
    label: "Benchmark cho agent"
    labelEn: "Agent benchmarks"
    items:
      - ref: webarena
        after: [webgpt]
      - ref: osworld
        after: [webgpt]
      - ref: swe-bench
        after: [webgpt]
      - ref: agentbench
        after: [webgpt]
      - ref: gaia-assistants
        after: [webgpt]
  - id: reasoning-signals
    label: "Tín hiệu mới cho reasoning"
    labelEn: "New reasoning signals"
    items:
      - ref: rlsf
        after: [deepseek-r1]
      - ref: restrain
        after: [rlsf]
      - ref: co-rewarding
        after: [restrain]
      - ref: spiral
        after: [deepseek-r1]
      - ref: triplay-rl
        after: [spiral]
      - ref: prl
        after: [grpo]
      - ref: icrl
        after: [grpo]
---

Sau khi đã căn chỉnh theo sở thích, làn sóng tiếp theo dùng RL để làm LLM **suy luận**
và **hành động**. Điểm khác biệt chính là reward: thay vì hỏi "người thích câu nào hơn?",
ta kiểm tra được kết quả đúng hay sai.

- **RLVR**: reward **kiểm chứng tự động** (đúng/sai toán, pass unit test) — không qua sở thích.
- **Reasoning RL**: dùng RLVR ở quy mô lớn để khơi dậy suy luận (**GRPO**, **DeepSeek-R1**),
  cùng các công thức mở (**DAPO**, **Dr. GRPO**) và phản biện (**Does RL Really Help?**).
- **Suy luận lúc chạy**: tiêu thêm compute khi trả lời — tìm kiếm, tự sửa, lấy mẫu nhiều
  lần (**Tree of Thoughts**, **Self-Consistency**, **s1**).
- **Agentic RL**: LLM dùng công cụ qua nhiều bước (**WebGPT** → **Search-R1**, **SWE-RL**,
  **RAGEN**), đo bằng các benchmark môi trường thật (**WebArena**, **OSWorld**, **SWE-bench**).
- **Tín hiệu mới**: self-feedback, self-play và process reward — các hướng frontier còn
  thay đổi nhanh.

Phần RLHF, DPO, RLAIF và an toàn nằm ở lộ trình
[LLM / Alignment (RLHF)](/research/llm-alignment).

> **Prerequisite**: PPO từ [Core-RL graph](/research), và quy trình SFT → reward model →
> PPO của **InstructGPT** (tầng nền tảng ở trên).
