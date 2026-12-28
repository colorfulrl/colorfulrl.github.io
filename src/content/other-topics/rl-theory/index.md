---
domain: "RL Theory"
description: "Cần bao nhiêu mẫu thì học được? Chủ đề này đi từ bài toán bảng với cận trên và cận dưới khớp nhau, đến xấp xỉ hàm và các thước đo độ khó (Bellman rank, eluder, DEC), rồi offline RL với nguyên lý bi quan."
descriptionEn: "How many samples does learning take? This topic goes from tabular problems with matching upper and lower bounds, to function approximation and complexity measures (Bellman rank, eluder dimension, DEC), to offline RL and the principle of pessimism."
order: 20
draft: false
stages:
  - id: s0-foundations
    label: "Nền tảng"
    labelEn: "Foundations"
    items:
      - ref: sutton-barto
      - ref: foundations-decision-making
        after: [sutton-barto]

  - id: s1-tabular
    label: "Bài Toán Bảng"
    labelEn: "The Tabular Case"
    items:
      - ref: rmax
        after: [sutton-barto]
      - ref: generative-model-minimax
        after: [sutton-barto]
      - ref: ucbvi
        after: [rmax]
      - ref: q-learning-ucb
        after: [ucbvi]
      - ref: minimax-lower-bounds
        after: [ucbvi]
      - ref: reward-free-exploration
        after: [ucbvi]

  - id: s2-function-approx
    label: "Xấp Xỉ Hàm"
    labelEn: "Function Approximation"
    items:
      - ref: rlsvi
        after: [sutton-barto]
      - ref: lsvi-ucb
        after: [ucbvi]
      - ref: good-representation-sufficient
        after: [lsvi-ucb]
      - ref: flambe
        after: [lsvi-ucb]

  - id: s3-complexity
    label: "Đo Độ Khó Của Bài Toán"
    labelEn: "Measuring How Hard a Problem Is"
    items:
      - ref: bellman-rank
        after: [lsvi-ucb]
      - ref: bellman-eluder
        after: [bellman-rank]
      - ref: bilinear-classes
        after: [bellman-rank]
      - ref: decision-estimation-coefficient
        after: [bellman-eluder]

  - id: s4-policy-gradient
    label: "Lý Thuyết Policy Gradient"
    labelEn: "Policy Gradient Theory"
    items:
      - ref: policy-gradient-theorem
        after: [sutton-barto]
      - ref: natural-pg
        after: [policy-gradient-theorem]
      - ref: pg-theory
        after: [natural-pg]

  - id: s5-offline
    label: "Lý Thuyết Offline & Hybrid"
    labelEn: "Offline & Hybrid Theory"
    items:
      - ref: pevi
        after: [lsvi-ucb]
      - ref: bellman-consistent-pessimism
        after: [pevi]
      - ref: hybrid-rl
        after: [bellman-consistent-pessimism]
---
