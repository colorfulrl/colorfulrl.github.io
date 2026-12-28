---
domain: "Continual / Lifelong RL"
description: "Học tuần tự qua nhiều task mà không quên — bài toán cốt lõi của AI dài hạn. Ba nhánh giải pháp: (1) Regularization — bảo vệ trọng số quan trọng (EWC, P&C); (2) Replay — lưu và tái phát kinh nghiệm cũ; (3) Modular — mở rộng kiến trúc theo task. RL là bối cảnh tự nhiên nhất: agent sống trong môi trường non-stationary theo thời gian. Phần mở rộng: mất tính dẻo (plasticity), chuyển giao tri thức và cách đo sự quên."
descriptionEn: "Learning sequentially across tasks without forgetting — the core challenge for long-horizon AI. Three solution branches: (1) Regularization — protect important weights (EWC, P&C); (2) Replay — store and replay past experiences; (3) Modular — expand architecture per task. RL is the most natural setting: agents live in non-stationary environments. Also covered: plasticity loss, knowledge transfer and how to measure forgetting."
order: 3
draft: false
stages:
  - id: s0-foundations
    label: "Nền tảng & Bản đồ"
    labelEn: "Foundations & Map"
    items:
      - ref: dqn
      - ref: ppo
        after: [dqn]
      - ref: continual-rl-review
        after: [dqn]
      - ref: continual-rl-definition
        after: [continual-rl-review]
      - ref: crl-survey-2025
        after: [continual-rl-review]

  - id: s1-regularization
    label: "Regularization: Bảo Vệ Trọng Số Quan Trọng"
    labelEn: "Regularization: Protecting Important Weights"
    items:
      - ref: ewc
        after: [dqn, continual-rl-review]
      - ref: progress-compress
        after: [ewc]
      - ref: lwf
        after: [ewc]
      - ref: synaptic-intelligence
        after: [ewc]
      - ref: mas
        after: [synaptic-intelligence]
      - ref: complex-synapses-rl
        after: [ewc]
      - ref: policy-consolidation
        after: [complex-synapses-rl, ppo]

  - id: s2-replay
    label: "Replay: Tái Phát Kinh Nghiệm Cũ"
    labelEn: "Replay: Replaying Past Experience"
    items:
      - ref: experience-replay-cl
        after: [ewc, ppo]
      - ref: clear
        after: [experience-replay-cl]
      - ref: rece-replay
        after: [clear]
      - ref: world-models-continual
        after: [clear]
      - ref: permanent-transient-repr
        after: [prediction-control-crl]

  - id: s3-modular
    label: "Kiến Trúc: Mở Rộng & Tách Mô-đun"
    labelEn: "Architecture: Growing & Modular Networks"
    items:
      - ref: progressive-nets
        after: [dqn]
      - ref: packnet
        after: [progressive-nets]
      - ref: hat-attention
        after: [packnet]
      - ref: owl-continual
        after: [packnet]
      - ref: sane-ensembles
        after: [owl-continual]
      - ref: modular-lifelong-rl
        after: [progressive-nets]
      - ref: csp-subspace-policies
        after: [packnet]
      - ref: comp-net
        after: [progressive-nets, csp-subspace-policies]

  - id: s4-plasticity
    label: "Mất Tính Dẻo: Vì Sao Mạng Ngừng Học?"
    labelEn: "Plasticity Loss: Why Networks Stop Learning"
    items:
      - ref: primacy-bias
        after: [dqn]
      - ref: loss-of-plasticity-continual-rl
        after: [primacy-bias]
      - ref: dormant-neuron
        after: [primacy-bias]
      - ref: maintaining-plasticity
        after: [loss-of-plasticity-continual-rl]
      - ref: plasticity-injection
        after: [loss-of-plasticity-continual-rl]
      - ref: parseval-reg
        after: [maintaining-plasticity]
      - ref: plasticity-survey
        after: [maintaining-plasticity]

  - id: s5-transfer
    label: "Chuyển Giao Tri Thức Qua Thời Gian"
    labelEn: "Transferring Knowledge Over Time"
    items:
      - ref: prediction-control-crl
        after: [continual-rl-definition]
      - ref: disentangling-transfer-crl
        after: [clear]
      - ref: lifelong-robotic-retaining
        after: [clear]
      - ref: reset-free-lifelong
        after: [continual-rl-definition]

  - id: s6-benchmarks
    label: "Benchmark & Cách Đo Sự Quên"
    labelEn: "Benchmarks & Measuring Forgetting"
    items:
      - ref: continual-world
        after: [ewc]
      - ref: cora-benchmark
        after: [clear]
      - ref: stability-gap-crl
        after: [continual-world]
      - ref: shiftbench
        after: [cora-benchmark]
      - ref: compass-crl
        after: [ewc]
---
