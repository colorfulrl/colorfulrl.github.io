---
domain: "Causal RL"
description: "Tương quan không đủ khi agent phải can thiệp vào thế giới. Causal RL xử lý biến nhiễu ẩn trong dữ liệu offline, học cấu trúc nhân quả của môi trường, và dùng lập luận phản thực: nếu lúc đó làm khác thì sao?"
descriptionEn: "Correlation is not enough when an agent must intervene in the world. Causal RL deals with hidden confounders in offline data, learns the causal structure of an environment, and reasons counterfactually: what if I had acted differently?"
order: 16
draft: false
stages:
  - id: s0-foundations
    label: "Nền tảng & Bản đồ"
    labelEn: "Foundations & Map"
    items:
      - ref: ppo
      - ref: causal-rl-survey
        after: [ppo]
      - ref: causal-rl-survey-2023
        after: [causal-rl-survey]
      - ref: causal-rl-intro
        after: [causal-rl-survey]
      - ref: online-rl-is-causal
        after: [causal-rl-survey]

  - id: s1-confounding
    label: "Biến Nhiễu Ẩn"
    labelEn: "Hidden Confounders"
    items:
      - ref: causal-bandit-confounders
        after: [causal-rl-survey]
      - ref: deconfounding-rl
        after: [causal-bandit-confounders]
      - ref: causal-confusion-il
        after: [causal-rl-survey]
      - ref: causal-inference-q
        after: [deconfounding-rl]

  - id: s2-structure
    label: "Học Cấu Trúc Nhân Quả"
    labelEn: "Learning Causal Structure"
    items:
      - ref: causal-discovery-rl
        after: [causal-rl-survey]
      - ref: causal-curiosity
        after: [causal-rl-survey]
      - ref: causal-discovery-visual-mbrl
        after: [causal-curiosity]
      - ref: causal-dynamics-learning
        after: [causal-discovery-visual-mbrl]
      - ref: focus-causal-world-models
        after: [causal-dynamics-learning]

  - id: s3-counterfactual
    label: "Phản Thực: Nếu Làm Khác Thì Sao?"
    labelEn: "Counterfactuals: What If?"
    items:
      - ref: woulda-coulda
        after: [causal-rl-survey]
      - ref: coda-counterfactual-augmentation
        after: [woulda-coulda]
      - ref: counterfactual-credit
        after: [woulda-coulda]

  - id: s4-efficiency
    label: "Nhân Quả Để Khám Phá & Khái Quát"
    labelEn: "Causality for Exploration & Generalisation"
    items:
      - ref: causal-influence-detection
        after: [causal-curiosity]
      - ref: ace-causal-entropy
        after: [causal-influence-detection, sac]
      - ref: sac
        after: [ppo]
      - ref: invariant-causal-block-mdp
        after: [causal-rl-survey]
      - ref: invariant-policy-learning
        after: [invariant-causal-block-mdp]

  - id: s5-benchmarks
    label: "Benchmark"
    labelEn: "Benchmarks"
    items:
      - ref: causalworld-benchmark
        after: [causal-rl-survey]
---
