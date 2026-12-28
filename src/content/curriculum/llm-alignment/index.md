---
domain: "LLM / Alignment (RLHF)"
description: "Lộ trình căn chỉnh LLM phân theo NGUỒN reward: sở thích con người (RLHF, DPO), phản hồi AI (RLAIF), an toàn và phổ rich-feedback đang bùng nổ."
descriptionEn: "An LLM alignment path organized by REWARD SOURCE: human preference (RLHF, DPO), AI feedback (RLAIF), safety, and the emerging rich-feedback spectrum."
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
      - ref: rlcf-scientific-taste
        after: [instructgpt]
      - ref: rlcf-community-notes
        after: [rlcf-scientific-taste]
      - ref: rlcf-checklist
        after: [constitutional-ai]
      - ref: cm2
        after: [rlcf-checklist]
      - ref: critique-rl
        after: [constitutional-ai]
      - ref: crl
        after: [critique-rl]
      - ref: rlbf
        after: [weak-to-strong]
---

RLHF là chiến lược chủ đạo cho post-training LLM. Bản đồ này phân theo **nguồn của
reward** — câu hỏi cốt lõi: *"tín hiệu huấn luyện đến từ đâu?"*

- **RLHF**: con người chấm → reward model → PPO (công thức nền ChatGPT: SFT → RM → PPO).
- **Direct Alignment**: bỏ hẳn reward model rời rạc và RL — **DPO** tối ưu trực tiếp trên
  cặp sở thích bằng một mục tiêu phân loại tương đương (đơn giản, ổn định hơn).
- **RLAIF**: thay nhãn người bằng đánh giá của AI (nhanh, rẻ, mở rộng được).
- **An toàn & Giới hạn**: nơi RLHF/RLVR *gãy* — reward over-optimization (Goodhart),
  giám sát yếu-mạnh (weak-to-strong), và xu nịnh (sycophancy).
- **Rich Feedback**: phổ tín hiệu đang bùng nổ ngoài các cái trên — critique, checklist,
  community, backtracking... Đây là vùng frontier, thay đổi nhanh.

Reward **kiểm chứng tự động** (RLVR), reasoning RL và agent dùng công cụ nằm ở lộ trình
[LLM / Reasoning & Agentic RL](/research/llm-reasoning-agentic), cùng các tín hiệu gắn
với reasoning (self-feedback, self-play, process reward).

**Mở rộng (12/2026)**: tầng an toàn thêm **CoT Monitoring** và **Emergent Misalignment**,
hai bằng chứng mới về reward hacking, cùng các nghiên cứu về lừa dối (**Sleeper Agents**,
**Alignment Faking**).

> **Cạm bẫy xuyên suốt**: reward hacking — model tối ưu proxy reward mà bỏ mục tiêu thật
> (xem `reward-hacking` trong [Core-RL graph](/research); paper *Reward Model
> Over-optimization* ở tầng An toàn là bằng chứng thực nghiệm).
>
> **Prerequisite**: Deep RL from Human Preferences, PPO từ [Core-RL graph](/research).
