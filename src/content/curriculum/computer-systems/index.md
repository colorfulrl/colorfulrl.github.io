---
domain: "Computer Systems & Compilers"
description: "Bên trong máy tính đầy những quyết định dựa trên kinh nghiệm: nối bảng theo thứ tự nào, giữ gì trong cache, cấp bao nhiêu máy chủ. RL thay các quy tắc viết tay đó, và phần thưởng thì đo được ngay: nhanh hơn bao nhiêu."
descriptionEn: "Computers are full of decisions made by rules of thumb: which join order, what to keep in cache, how many servers to allocate. RL replaces those hand-written rules, and the reward is easy to measure: how much faster it got."
order: 10.5
draft: false
stages:
  - id: s0-foundations
    label: "Nền tảng (Core-RL)"
    labelEn: "Prerequisites (Core-RL)"
    items:
      - ref: dqn
      - ref: ppo
        after: [dqn]
      - ref: deeprm
        after: [dqn]

  - id: s1-query
    label: "Tối Ưu Truy Vấn Database"
    labelEn: "Database Query Optimisation"
    items:
      - ref: rejoin
        after: [ppo]
      - ref: dq-join
        after: [dqn]
      - ref: state-repr-query
        after: [dqn]
      - ref: skinnerdb
        after: [rejoin]
      - ref: neo-optimizer
        after: [rejoin]
      - ref: bao-optimizer
        after: [neo-optimizer]
      - ref: balsa
        after: [neo-optimizer]
      - ref: joingym
        after: [dq-join]

  - id: s2-tuning
    label: "Tự Chỉnh Cấu Hình"
    labelEn: "Self-Tuning"
    items:
      - ref: udo-tuning
        after: [dqn]
      - ref: tuneagent
        after: [ppo]

  - id: s3-memory
    label: "Bộ Nhớ, Cache & Lưu Trữ"
    labelEn: "Memory, Cache & Storage"
    items:
      - ref: parrot-cache
        after: [dagger]
      - ref: dagger
      - ref: pythia-prefetcher
        after: [dqn]
      - ref: sibyl-storage
        after: [dqn]

  - id: s4-cloud
    label: "Cloud & Phân Bổ Tài Nguyên"
    labelEn: "Cloud & Resource Allocation"
    items:
      - ref: decima
        after: [deeprm]
      - ref: firm-microservices
        after: [deeprm]
      - ref: meta-autoscaling
        after: [firm-microservices]
      - ref: serverless-recurrent
        after: [firm-microservices]

  - id: s5-compilers
    label: "Compiler & Phần Cứng"
    labelEn: "Compilers & Hardware"
    items:
      - ref: autophase
        after: [ppo]
      - ref: neurovectorizer
        after: [ppo]
      - ref: compilergym
        after: [autophase]
      - ref: mlgo
        after: [ppo]
      - ref: device-placement
        after: [ppo]

  - id: s6-model-compression
    label: "Nén Mạng Nơ-ron"
    labelEn: "Compressing Neural Networks"
    items:
      - ref: amc-compression
        after: [ddpg]
      - ref: ddpg
        after: [dqn]
      - ref: haq
        after: [amc-compression]
---
