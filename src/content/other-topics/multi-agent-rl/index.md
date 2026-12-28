---
domain: "Multi-Agent RL"
description: "Nhiều agent cùng học trong một môi trường: hợp tác, cạnh tranh hoặc cả hai. Mỗi agent làm môi trường của agent khác thay đổi liên tục. Các nhánh: CTDE và phân rã giá trị, policy gradient đa tác tử, giao tiếp, vai trò, và uốn nắn đối thủ."
descriptionEn: "Many agents learning in one environment: cooperating, competing or both. Each agent makes the world non-stationary for the others. Branches: CTDE and value factorisation, multi-agent policy gradients, communication, roles, and opponent shaping."
order: 9
draft: false
stages:
  - id: s0-foundations
    label: "Nền tảng & Bản đồ"
    labelEn: "Foundations & Map"
    items:
      - ref: dqn
      - ref: ppo
        after: [dqn]
      - ref: marl-survey
        after: [dqn]
      - ref: marl-theory-overview
        after: [marl-survey]

  - id: s1-value
    label: "Phân Rã Giá Trị"
    labelEn: "Value Factorisation"
    items:
      - ref: vdn
        after: [dqn]
      - ref: qmix
        after: [vdn]
      - ref: qtran
        after: [qmix]
      - ref: weighted-qmix
        after: [qmix]
      - ref: qplex
        after: [qtran]

  - id: s2-policy
    label: "Policy Gradient Đa Tác Tử"
    labelEn: "Multi-Agent Policy Gradients"
    items:
      - ref: maddpg
        after: [ppo]
      - ref: coma
        after: [maddpg]
      - ref: maac-attention
        after: [maddpg]
      - ref: facmac
        after: [maddpg, qmix]
      - ref: ippo
        after: [ppo]
      - ref: mappo
        after: [ippo]
      - ref: happo
        after: [mappo]
      - ref: multi-agent-transformer
        after: [mappo]
      - ref: seac
        after: [ippo]

  - id: s3-communication
    label: "Giao Tiếp & Ngôn Ngữ"
    labelEn: "Communication & Language"
    items:
      - ref: commnet
        after: [marl-survey]
      - ref: dial
        after: [commnet]
      - ref: emergent-language
        after: [commnet]
      - ref: grounded-language
        after: [dial]
      - ref: ic3net
        after: [commnet]
      - ref: tarmac
        after: [commnet]
      - ref: lmac
        after: [tarmac]

  - id: s4-roles
    label: "Vai Trò & Quy Mô"
    labelEn: "Roles & Scale"
    items:
      - ref: roma
        after: [qmix]
      - ref: rode
        after: [roma]
      - ref: mean-field-marl
        after: [marl-survey]

  - id: s5-social
    label: "Lý Thuyết Trò Chơi & Xã Hội"
    labelEn: "Games & Social Behaviour"
    items:
      - ref: sequential-social-dilemmas
        after: [marl-survey]
      - ref: social-influence
        after: [sequential-social-dilemmas]
      - ref: lola
        after: [sequential-social-dilemmas]
      - ref: m-fos
        after: [lola]
      - ref: psro
        after: [marl-survey]

  - id: s6-benchmarks
    label: "Benchmark & Thư Viện"
    labelEn: "Benchmarks & Libraries"
    items:
      - ref: smac-benchmark
        after: [qmix]
      - ref: smacv2
        after: [smac-benchmark]
      - ref: melting-pot
        after: [sequential-social-dilemmas]
      - ref: pettingzoo
        after: [smac-benchmark]
      - ref: epymarl
        after: [smac-benchmark]
      - ref: jaxmarl
        after: [smacv2]
---
