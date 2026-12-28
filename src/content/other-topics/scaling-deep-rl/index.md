---
domain: "Scaling Deep RL"
description: "Trong thị giác và ngôn ngữ, mạng to hơn thì tốt hơn; trong RL, mạng to hơn thường tệ hơn. Chủ đề này hỏi vì sao, và làm thế nào để sửa: chuẩn hoá, mạng thưa, hàm mất mát phân loại, cùng các hệ thống mô phỏng hàng nghìn môi trường trên một GPU."
descriptionEn: "In vision and language, bigger networks are better; in RL, bigger was often worse. This topic asks why and how to fix it: normalisation, sparsity, classification losses, and systems that simulate thousands of environments on a single GPU."
order: 19
draft: false
stages:
  - id: s0-foundations
    label: "Nền tảng"
    labelEn: "Foundations"
    items:
      - ref: dqn
      - ref: sac
        after: [dqn]
      - ref: ppo
        after: [dqn]

  - id: s1-systems
    label: "Hệ Thống Phân Tán"
    labelEn: "Distributed Systems"
    items:
      - ref: a3c
        after: [dqn]
      - ref: impala
        after: [a3c]
      - ref: apex
        after: [dqn]
      - ref: seed-rl
        after: [impala]
      - ref: sample-factory
        after: [impala, ppo]
      - ref: podracer
        after: [impala]

  - id: s2-simulation
    label: "Mô Phỏng Song Song Trên GPU"
    labelEn: "Massively Parallel Simulation"
    items:
      - ref: envpool
        after: [sample-factory]
      - ref: brax
        after: [ppo]
      - ref: isaac-gym
        after: [ppo]
      - ref: mujoco-playground
        after: [brax]
      - ref: isaac-lab
        after: [isaac-gym]
      - ref: sapg
        after: [isaac-gym]
      - ref: pql-parallel
        after: [isaac-gym, sac]
      - ref: simplifying-deep-td
        after: [dqn]
      - ref: fasttd3
        after: [pql-parallel]

  - id: s3-architecture
    label: "Mạng To Hơn Mà Vẫn Học Được"
    labelEn: "Bigger Networks That Still Learn"
    items:
      - ref: bro
        after: [sac]
      - ref: simba
        after: [sac]
      - ref: simba-v2
        after: [simba]
      - ref: hl-gauss
        after: [dqn]
      - ref: moe-rl
        after: [dqn]
      - ref: tokenize-softmoe
        after: [moe-rl]
      - ref: pruned-network-rl
        after: [dqn]
      - ref: sparsity-scaling
        after: [pruned-network-rl, simba]
      - ref: stable-gradients-scale
        after: [simba]
      - ref: xqc
        after: [bro, hl-gauss]
      - ref: 1000-layer-networks
        after: [sac]

  - id: s4-laws
    label: "Quy Luật Mở Rộng"
    labelEn: "Scaling Laws"
    items:
      - ref: rl-scales-predictably
        after: [bro]
      - ref: compute-optimal-rl
        after: [rl-scales-predictably]
---
