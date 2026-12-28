---
domain: "Multi-Objective RL"
description: "Nhanh hay an toàn, rẻ hay tốt? Bài toán thật hiếm khi có một phần thưởng duy nhất. Thay vì gộp thành một con số từ đầu, MORL tìm cả tập đánh đổi Pareto rồi để người dùng chọn. Nhánh mới áp dụng ý tưởng này cho căn chỉnh LLM."
descriptionEn: "Fast or safe, cheap or good? Real problems rarely have a single reward. Instead of squeezing goals into one number up front, MORL finds the whole Pareto set of trade-offs and lets the user choose. A newer branch applies the idea to LLM alignment."
order: 18
draft: false
stages:
  - id: s0-foundations
    label: "Nền tảng & Bản đồ"
    labelEn: "Foundations & Map"
    items:
      - ref: dqn
      - ref: ppo
        after: [dqn]
      - ref: morl-guide
        after: [dqn]

  - id: s1-single-network
    label: "Một Mạng Cho Mọi Sở Thích"
    labelEn: "One Network for All Preferences"
    items:
      - ref: dynamic-weights-morl
        after: [morl-guide]
      - ref: envelope-q
        after: [dynamic-weights-morl]
      - ref: pd-morl
        after: [envelope-q]
      - ref: pareto-conditioned-nets
        after: [morl-guide]

  - id: s2-pareto
    label: "Tìm Tập Pareto"
    labelEn: "Finding the Pareto Set"
    items:
      - ref: sf-transfer
        after: [dqn]
      - ref: gpi-morl
        after: [envelope-q, sf-transfer]
      - ref: mo-mpo
        after: [mpo]
      - ref: mpo
        after: [ppo]
      - ref: c-morl
        after: [ppo]
      - ref: peda-offline-morl
        after: [pareto-conditioned-nets]

  - id: s3-llm
    label: "Căn Chỉnh LLM Nhiều Mục Tiêu"
    labelEn: "Multi-Objective LLM Alignment"
    items:
      - ref: instructgpt
        after: [ppo]
      - ref: rewarded-soups
        after: [instructgpt, morl-guide]
      - ref: modpo
        after: [rewarded-soups]
      - ref: rewards-in-context
        after: [rewarded-soups]
      - ref: safe-rlhf
        after: [instructgpt]

  - id: s4-applications
    label: "Ứng Dụng & Benchmark"
    labelEn: "Applications & Benchmarks"
    items:
      - ref: morl-water
        after: [morl-guide]
---
