---
domain: "Safe RL"
description: "Tối đa phần thưởng nhưng không được vi phạm ràng buộc: robot không được đâm, xe không được vượt vạch. Từ Lagrangian và CPO, qua lớp chắn an toàn (shield, control barrier function), đến safe offline RL và vấn đề tác dụng phụ trong AI safety."
descriptionEn: "Maximising reward without breaking constraints: the robot must not collide, the car must not cross the line. From Lagrangian methods and CPO, through safety filters (shields, control barrier functions), to safe offline RL and the side-effect problem in AI safety."
order: 8
draft: false
stages:
  - id: s0-foundations
    label: "Nền tảng & Bản đồ"
    labelEn: "Foundations & Map"
    items:
      - ref: ppo
      - ref: safe-rl-review
        after: [ppo]
      - ref: concrete-problems-safety
      - ref: safe-learning-robotics
        after: [safe-rl-review]

  - id: s1-constrained
    label: "Tối Ưu Có Ràng Buộc"
    labelEn: "Constrained Optimisation"
    items:
      - ref: cpo
        after: [ppo]
      - ref: rcpo
        after: [cpo]
      - ref: pid-lagrangian
        after: [rcpo]
      - ref: focops
        after: [cpo]
      - ref: cup
        after: [cpo]
      - ref: macpo
        after: [cpo]
      - ref: sgpc
        after: [rcpo]

  - id: s2-filters
    label: "Lớp Chắn An Toàn"
    labelEn: "Safety Filters"
    items:
      - ref: safety-layer
        after: [safe-rl-review]
      - ref: shielding
        after: [safe-rl-review]
      - ref: cbf-rl
        after: [shielding]
      - ref: lyapunov-safe-rl
        after: [cpo]

  - id: s3-safe-exploration
    label: "Khám Phá An Toàn"
    labelEn: "Safe Exploration"
    items:
      - ref: trial-without-error
        after: [concrete-problems-safety]
      - ref: leave-no-trace
        after: [concrete-problems-safety]
      - ref: recovery-rl
        after: [safety-layer]
      - ref: conservative-safety-critics
        after: [recovery-rl]
      - ref: safedreamer
        after: [pid-lagrangian]

  - id: s4-offline-safe
    label: "Safe Offline RL"
    labelEn: "Safe Offline RL"
    items:
      - ref: constrained-dt
        after: [cpo]
      - ref: fisor
        after: [constrained-dt]
      - ref: offline-safe-benchmark
        after: [constrained-dt]

  - id: s5-side-effects
    label: "AI Safety: Tác Dụng Phụ"
    labelEn: "AI Safety: Side Effects"
    items:
      - ref: ai-safety-gridworlds
        after: [concrete-problems-safety]
      - ref: relative-reachability
        after: [ai-safety-gridworlds]
      - ref: attainable-utility
        after: [relative-reachability]

  - id: s6-tools
    label: "Benchmark & Công Cụ"
    labelEn: "Benchmarks & Tools"
    items:
      - ref: benchmarking-safe-exploration
        after: [cpo]
      - ref: safety-gymnasium
        after: [benchmarking-safe-exploration]
      - ref: omnisafe
        after: [safety-gymnasium]
      - ref: safe-control-gym
        after: [safe-learning-robotics]
---
