---
domain: "Explainable & Neuro-Symbolic RL"
description: "Vì sao agent làm như vậy? Từ bản đồ nổi bật và phản biện của nó, cây quyết định và chương trình thay cho mạng, chính sách logic, đến việc mở mạng ra để tìm bộ phận lập kế hoạch bên trong."
descriptionEn: "Why did the agent do that? From saliency maps and their critique, through decision trees and programs that replace the network, logic policies, to opening up the network and finding a planner inside."
order: 12
draft: false
stages:
  - id: s0-foundations
    label: "Nền tảng & Bản đồ"
    labelEn: "Foundations & Map"
    items:
      - ref: dqn
      - ref: xrl-survey-milani
        after: [dqn]

  - id: s1-visual
    label: "Nhìn Vào Mạng"
    labelEn: "Looking at the Network"
    items:
      - ref: graying-black-box
        after: [dqn]
      - ref: visualizing-atari
        after: [graying-black-box]
      - ref: saliency-exploratory
        after: [visualizing-atari]

  - id: s2-trees
    label: "Cây Quyết Định & Chương Trình"
    labelEn: "Trees & Programs"
    items:
      - ref: linear-model-u-trees
        after: [dqn]
      - ref: viper
        after: [linear-model-u-trees, dagger]
      - ref: dagger
        after: [dqn]
      - ref: pirl-programmatic
        after: [viper]

  - id: s3-symbolic
    label: "Logic & Quan Hệ"
    labelEn: "Logic & Relations"
    items:
      - ref: relational-drl
        after: [dqn]
      - ref: neural-logic-rl
        after: [relational-drl]
      - ref: nudge-logic
        after: [neural-logic-rl]
      - ref: scobots
        after: [nudge-logic]
      - ref: reward-machines
        after: [dqn]

  - id: s4-causal
    label: "Giải Thích Bằng Nhân Quả & Quỹ Đạo"
    labelEn: "Causal & Trajectory Explanations"
    items:
      - ref: xrl-causal-lens
        after: [xrl-survey-milani]
      - ref: trace-morl
        after: [xrl-survey-milani]

  - id: s5-mechanistic
    label: "Mở Mạng Ra: Mechanistic"
    labelEn: "Opening the Network: Mechanistic"
    items:
      - ref: chess-knowledge-alphazero
        after: [alphazero]
      - ref: alphazero
        after: [dqn]
      - ref: maze-cheese-vector
        after: [visualizing-atari]
      - ref: sokoban-planning-interp
        after: [maze-cheese-vector]
      - ref: goal-misgeneralization
        after: [maze-cheese-vector]
---
