---
domain: "Meta-RL & In-Context RL"
description: "Học cách học: agent thích nghi với nhiệm vụ mới chỉ qua vài lần thử. Thế hệ đầu cập nhật trọng số (MAML) hoặc suy luận nhiệm vụ ẩn (PEARL, VariBAD); thế hệ mới giữ nguyên trọng số và học ngay trong ngữ cảnh của Transformer."
descriptionEn: "Learning to learn: the agent adapts to a new task in a few trials. The first generation updates weights (MAML) or infers a hidden task (PEARL, VariBAD); the new one keeps weights frozen and learns inside a Transformer's context."
order: 14
draft: false
stages:
  - id: s0-foundations
    label: "Nền tảng & Bản đồ"
    labelEn: "Foundations & Map"
    items:
      - ref: ppo
      - ref: meta-rl-tutorial
        after: [ppo]
      - ref: icrl-survey
        after: [meta-rl-tutorial]

  - id: s1-memory
    label: "Bộ Nhớ Là Thuật Toán Học"
    labelEn: "Memory as the Learning Algorithm"
    items:
      - ref: rl-squared
        after: [meta-rl-tutorial]
      - ref: l2rl
        after: [meta-rl-tutorial]
      - ref: snail
        after: [rl-squared]

  - id: s2-gradient
    label: "Thích Nghi Bằng Gradient"
    labelEn: "Gradient-Based Adaptation"
    items:
      - ref: maml
        after: [meta-rl-tutorial]
      - ref: promp
        after: [maml]

  - id: s3-inference
    label: "Suy Luận Nhiệm Vụ Ẩn"
    labelEn: "Task Inference"
    items:
      - ref: pearl
        after: [maml]
      - ref: varibad
        after: [pearl]
      - ref: hyperx
        after: [varibad]
      - ref: dream
        after: [varibad]
      - ref: causal-reasoning-meta-rl
        after: [l2rl]

  - id: s4-in-context
    label: "In-Context RL Với Transformer"
    labelEn: "In-Context RL with Transformers"
    items:
      - ref: algorithm-distillation
        after: [rl-squared]
      - ref: dpt
        after: [algorithm-distillation]
      - ref: ad-epsilon
        after: [algorithm-distillation]
      - ref: headless-ad
        after: [algorithm-distillation]
      - ref: amago
        after: [rl-squared]
      - ref: amago-2
        after: [amago]
      - ref: vintix
        after: [algorithm-distillation]
      - ref: recurrent-ad
        after: [algorithm-distillation]
      - ref: safe-ad
        after: [algorithm-distillation]

  - id: s5-analysis-llm
    label: "Hiểu Cơ Chế & LLM"
    labelEn: "Understanding It & LLMs"
    items:
      - ref: icrl-posterior-test
        after: [dpt]
      - ref: llm-explore-in-context
        after: [icrl-survey]
      - ref: llm-in-context-rl
        after: [llm-explore-in-context]

  - id: s6-benchmarks
    label: "Benchmark"
    labelEn: "Benchmarks"
    items:
      - ref: meta-world-benchmark
        after: [meta-rl-tutorial]
      - ref: xland-minigrid
        after: [rl-squared]
      - ref: ada-human-timescale
        after: [rl-squared]
---
