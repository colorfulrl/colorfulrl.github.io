---
domain: "LLM / Alignment (RLHF)"
description: "Lộ trình căn chỉnh LLM phân theo NGUỒN reward: từ sở thích con người (RLHF) tới phản hồi AI (RLAIF), reward kiểm chứng được (RLVR), và phổ rich-feedback đang bùng nổ."
descriptionEn: "An LLM alignment path organized by REWARD SOURCE: from human preference (RLHF) to AI feedback (RLAIF), verifiable rewards (RLVR), and the emerging rich-feedback spectrum."
order: 3
draft: false
stages:
  - id: prerequisites
    label: "Nền tảng (Core-RL)"
    labelEn: "Prerequisites (Core-RL)"
    items:
      - ref: deep-rl-human-preferences
      - ref: ppo
      - ref: clip
        after: [ppo]
      - ref: flamingo
        after: [ppo]
      - ref: llava
        after: [ppo]
      - ref: mmlu
        after: [ppo]
  - id: rlhf
    label: "RLHF — phản hồi con người"
    labelEn: "RLHF — human feedback"
    items:
      - ref: summarize-from-feedback
        after: [deep-rl-human-preferences, ppo]
      - ref: instructgpt
        after: [summarize-from-feedback]
      - ref: hh-rlhf
        after: [summarize-from-feedback]
      - ref: rloo
        after: [instructgpt]
      - ref: ft-human-preferences
        after: [deep-rl-human-preferences, ppo]
      - ref: secrets-rlhf-ppo
        after: [instructgpt]
      - ref: rlhf-workflow
        after: [instructgpt]
      - ref: rewardbench
        after: [instructgpt]
      - ref: rl4lms
        after: [instructgpt]
      - ref: pretraining-human-preferences
        after: [instructgpt]
      - ref: length-correlations
        after: [instructgpt]
      - ref: hybridflow
        after: [instructgpt]
      - ref: reward-reasoning
        after: [rewardbench]
  - id: direct-alignment
    label: "Direct Alignment — bỏ reward model"
    labelEn: "Direct Alignment — no reward model"
    items:
      - ref: dpo
        after: [instructgpt]
      - ref: simpo
        after: [dpo]
      - ref: kto
        after: [dpo]
      - ref: ipo
        after: [dpo]
      - ref: orpo
        after: [dpo]
      - ref: rrhf
        after: [dpo]
      - ref: raft
        after: [dpo]
      - ref: dpo-vs-ppo
        after: [dpo]
      - ref: step-dpo
        after: [dpo]
  - id: rlaif
    label: "RLAIF — phản hồi AI"
    labelEn: "RLAIF — AI feedback"
    items:
      - ref: constitutional-ai
        after: [instructgpt]
      - ref: rlaif
        after: [constitutional-ai]
      - ref: self-rewarding
        after: [rlaif, dpo]
      - ref: ultrafeedback
        after: [constitutional-ai]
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
    label: "Reasoning RL"
    labelEn: "Reasoning RL"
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
      - ref: qwen3-report
        after: [grpo]
      - ref: areal
        after: [grpo]
      - ref: high-entropy-tokens
        after: [grpo]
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
  - id: safety
    label: "An toàn & Giới hạn"
    labelEn: "Safety & Limits"
    items:
      - ref: reward-overoptimization
        after: [instructgpt]
      - ref: weak-to-strong
        after: [instructgpt]
      - ref: sycophancy
        after: [instructgpt]
      - ref: rlhf-open-problems
        after: [instructgpt]
      - ref: defining-reward-hacking
      - ref: cot-monitoring
        after: [reward-overoptimization]
      - ref: emergent-misalignment-rh
        after: [cot-monitoring, defining-reward-hacking]
      - ref: debate
        after: [deep-rl-human-preferences]
      - ref: safe-rlhf
        after: [instructgpt]
      - ref: sleeper-agents
        after: [instructgpt]
      - ref: reward-tampering
        after: [sycophancy]
      - ref: alignment-faking
        after: [sleeper-agents]
      - ref: deliberative-alignment
        after: [constitutional-ai]
      - ref: red-teaming-lm
        after: [instructgpt]
      - ref: harmbench
        after: [instructgpt]
      - ref: scalable-oversight-measure
        after: [debate]
      - ref: mech-interp-review
        after: [instructgpt]
  - id: rich-feedback
    label: "Rich Feedback (đang nổi)"
    labelEn: "Rich Feedback (emerging)"
    items:
      # Community signal (mở rộng từ RLHF preference modeling)
      - ref: rlcf-scientific-taste
        after: [instructgpt]
      - ref: rlcf-community-notes
        after: [rlcf-scientific-taste]
      # Checklist signal (mở rộng từ RLAIF)
      - ref: rlcf-checklist
        after: [constitutional-ai]
      - ref: cm2
        after: [rlcf-checklist]
      # Critique signal (mở rộng từ RLAIF)
      - ref: critique-rl
        after: [constitutional-ai]
      - ref: crl
        after: [critique-rl]
      # Self-feedback signal (mở rộng từ Reasoning RL)
      - ref: rlsf
        after: [deepseek-r1]
      - ref: restrain
        after: [rlsf]
      - ref: co-rewarding
        after: [restrain]
      # Self-play signal (mở rộng từ Reasoning RL)
      - ref: spiral
        after: [deepseek-r1]
      - ref: triplay-rl
        after: [spiral]
      # Process / tool-use signal (mở rộng từ RLVR)
      - ref: prl
        after: [grpo]
      - ref: icrl
        after: [grpo]
      # Real-time corrective signal (mở rộng từ Safety)
      - ref: rlbf
        after: [weak-to-strong]
---

RLHF là chiến lược chủ đạo cho post-training LLM. Bản đồ này phân theo **nguồn của
reward** — câu hỏi cốt lõi: *"tín hiệu huấn luyện đến từ đâu?"*

- **RLHF**: con người chấm → reward model → PPO (công thức nền ChatGPT: SFT → RM → PPO).
- **Direct Alignment**: bỏ hẳn reward model rời rạc và RL — **DPO** tối ưu trực tiếp trên
  cặp sở thích bằng một mục tiêu phân loại tương đương (đơn giản, ổn định hơn).
- **RLAIF**: thay nhãn người bằng đánh giá của AI (nhanh, rẻ, mở rộng được).
- **RLVR**: reward **kiểm chứng tự động** (đúng/sai toán, pass unit test) — không qua sở thích.
- **Reasoning RL**: làn sóng dùng RLVR ở quy mô lớn để khơi dậy **suy luận** (GRPO,
  DeepSeek-R1) — về cơ chế dùng verifiable reward, nhưng nổi bật vì năng lực reasoning.
- **An toàn & Giới hạn**: nơi RLHF/RLVR *gãy* — reward over-optimization (Goodhart),
  giám sát yếu-mạnh (weak-to-strong), và xu nịnh (sycophancy).
- **Rich Feedback**: phổ tín hiệu đang bùng nổ ngoài các cái trên — critique, checklist,
  community, self-confidence, process reward, backtracking, self-play... Mỗi hướng dưới
  đây để **một paper tượng trưng**; đây là vùng frontier, thay đổi nhanh.

**Mở rộng (12/2026)**: reasoning RL có thêm công thức mở (**DAPO**, **Dr. GRPO**) và phản biện (**Does RL Really Help?**); tầng an toàn thêm **CoT Monitoring** và **Emergent Misalignment**, hai bằng chứng mới về reward hacking.

**Mở rộng thêm**: thêm tầng **Agentic RL** (**WebGPT** → **Search-R1**, **SWE-RL**, **RAGEN**), nhánh reward theo quá trình (**Math-Shepherd**, **Generative Verifiers**) và các nghiên cứu về lừa dối (**Sleeper Agents**, **Alignment Faking**).

> **Cạm bẫy xuyên suốt**: reward hacking — model tối ưu proxy reward mà bỏ mục tiêu thật
> (xem `reward-hacking` trong [Core-RL graph](/research); paper *Reward Model
> Over-optimization* ở tầng RLHF là bằng chứng thực nghiệm).
>
> **Prerequisite**: Deep RL from Human Preferences, PPO từ [Core-RL graph](/research).
