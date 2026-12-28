---
domain: "Hierarchical RL"
description: "Chia bài toán dài thành nhiều tầng: tầng cao chọn mục tiêu hoặc kỹ năng, tầng thấp thực hiện. Từ options và MAXQ cổ điển, học mục tiêu con (FeUdal, HIRO), rút kỹ năng từ dữ liệu offline (OPAL, SPiRL), đến dùng LLM làm tầng lập kế hoạch."
descriptionEn: "Splitting long problems into levels: a high level picks goals or skills, a low level executes them. From classic options and MAXQ, through subgoal learning (FeUdal, HIRO) and skills mined from offline data (OPAL, SPiRL), to LLMs acting as the planning layer."
order: 6
draft: false
stages:
  - id: s0-foundations
    label: "Nền tảng: Options & MAXQ"
    labelEn: "Foundations: Options & MAXQ"
    items:
      - ref: options
      - ref: maxq
        after: [options]
      - ref: reward-machines
        after: [options]
      - ref: discovering-temporal-structure
        after: [options]

  - id: s1-option-discovery
    label: "Tự Học Options"
    labelEn: "Learning Options End-to-End"
    items:
      - ref: option-critic
        after: [options]
      - ref: deliberation-cost
        after: [option-critic]
      - ref: termination-critic
        after: [option-critic]
      - ref: eigenoption-laplacian
        after: [options]
      - ref: eigenoption-deep-sr
        after: [eigenoption-laplacian]
      - ref: covering-options
        after: [eigenoption-laplacian]
      - ref: learning-abstract-options
        after: [option-critic]

  - id: s2-subgoals
    label: "Mục Tiêu Con: Manager & Worker"
    labelEn: "Subgoals: Manager & Worker"
    items:
      - ref: h-dqn
        after: [options]
      - ref: feudal-networks
        after: [h-dqn]
      - ref: hiro
        after: [feudal-networks]
      - ref: hac
        after: [hiro]
      - ref: near-optimal-repr-hrl
        after: [hiro]
      - ref: straw
        after: [h-dqn]

  - id: s3-skills
    label: "Kỹ Năng Chuyển Giao Được"
    labelEn: "Transferable Skills"
    items:
      - ref: diayn
        after: [options]
      - ref: mlsh
        after: [options]
      - ref: minecraft-lifelong
        after: [h-dqn]
      - ref: hippo-subpolicy
        after: [option-critic]

  - id: s4-offline-skills
    label: "Kỹ Năng Từ Dữ Liệu Offline"
    labelEn: "Skills from Offline Data"
    items:
      - ref: opal-primitives
        after: [diayn]
      - ref: spirl
        after: [opal-primitives]
      - ref: relay-policy-learning
        after: [hiro]
      - ref: hiql
        after: [relay-policy-learning]

  - id: s5-analysis-llm
    label: "Vì Sao Phân Cấp Hiệu Quả? & LLM"
    labelEn: "Why Does Hierarchy Work? & LLMs"
    items:
      - ref: why-hierarchy-works
        after: [hiro]
      - ref: hal-language-abstraction
        after: [hiro]
      - ref: saycan
        after: [options]
      - ref: maestromotif
        after: [option-critic]
      - ref: targeted-causal-hrl
        after: [h-dqn]
      - ref: skill-latent-rewards
        after: [hal-language-abstraction]
---
