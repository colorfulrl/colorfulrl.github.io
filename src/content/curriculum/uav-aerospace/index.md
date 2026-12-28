---
domain: "UAV & Aerospace"
description: "RL cho mọi thứ biết bay: quadrotor, đua drone, máy bay cánh cố định, quản lý không lưu và vệ tinh. Thử thách riêng: sai một lần là rơi, nên hầu hết đều học trong mô phỏng rồi chuyển sang máy bay thật."
descriptionEn: "RL for everything that flies: quadrotors, drone racing, fixed-wing aircraft, air traffic control and satellites. The special challenge: one mistake means a crash, so nearly all of it is learned in simulation and then transferred to the real vehicle."
order: 2.5
draft: false
stages:
  - id: s0-foundations
    label: "Nền tảng (Core-RL)"
    labelEn: "Prerequisites (Core-RL)"
    items:
      - ref: ppo
      - ref: sac
        after: [ppo]
      - ref: domain-randomization
        after: [ppo]

  - id: s1-simulators
    label: "Mô Phỏng & Môi Trường"
    labelEn: "Simulators & Environments"
    items:
      - ref: flightmare
        after: [ppo]
      - ref: gym-pybullet-drones
        after: [ppo]
      - ref: gymfc
        after: [ppo]

  - id: s2-low-level
    label: "Điều Khiển Bay Cấp Thấp"
    labelEn: "Low-Level Flight Control"
    items:
      - ref: quadrotor-rl
        after: [ppo]
      - ref: sim-to-multi-real
        after: [quadrotor-rl, domain-randomization]
      - ref: fly-in-seconds
        after: [quadrotor-rl]
      - ref: neural-fly
        after: [quadrotor-rl]
      - ref: fixed-wing-ppo
        after: [gymfc]
      - ref: fixed-wing-field
        after: [fixed-wing-ppo, sac]

  - id: s3-agile
    label: "Bay Nhanh & Đua Drone"
    labelEn: "Agile Flight & Racing"
    items:
      - ref: drone-racing-drl
        after: [quadrotor-rl, flightmare]
      - ref: high-speed-wild
        after: [flightmare]
      - ref: swift-drone-racing
        after: [drone-racing-drl]
      - ref: racing-oc-vs-rl
        after: [swift-drone-racing]
      - ref: agile-flight-pixels
        after: [swift-drone-racing]

  - id: s4-navigation
    label: "Điều Hướng & Bầy Đàn"
    labelEn: "Navigation & Swarms"
    items:
      - ref: cad2rl
        after: [domain-randomization]
      - ref: learning-fly-crashing
        after: [cad2rl]
      - ref: quadrotor-swarms
        after: [sim-to-multi-real]

  - id: s5-air-traffic
    label: "Không Chiến & Không Lưu"
    labelEn: "Air Combat & Air Traffic"
    items:
      - ref: alphadogfight-hrl
        after: [sac]
      - ref: autonomous-atc
        after: [ppo]
      - ref: atc-deep-ensemble
        after: [autonomous-atc]

  - id: s6-space
    label: "Vũ Trụ"
    labelEn: "Space"
    items:
      - ref: planetary-landing
        after: [ppo]
      - ref: satellite-attitude
        after: [ppo]
      - ref: earth-observation-scheduling
        after: [dqn]
      - ref: satellite-routing-marl
        after: [dqn]
      - ref: dqn
      - ref: stratospheric-balloon
        after: [dqn]
---
