---
domain: "Process Control & Manufacturing"
description: "Lò phản ứng hoá học, máy lắp ráp, máy in 3D, bảo trì thiết bị. Ngành công nghiệp đã có PID và MPC chạy tốt hàng chục năm, nên câu hỏi không phải là RL có chạy được không, mà là khi nào nó đáng để thay thế."
descriptionEn: "Chemical reactors, assembly robots, 3D printers, equipment maintenance. Industry already has PID and MPC that have worked for decades, so the question is not whether RL can run, but when it is worth the switch."
order: 12.5
draft: false
stages:
  - id: s0-foundations
    label: "Nền tảng & Bản đồ"
    labelEn: "Foundations & Map"
    items:
      - ref: ddpg
      - ref: ppo
      - ref: sac
        after: [ddpg]
      - ref: drl-process-primer
        after: [ddpg]

  - id: s1-environments
    label: "Môi Trường Thử Nghiệm"
    labelEn: "Test Environments"
    items:
      - ref: industrial-benchmark
        after: [ddpg]
      - ref: smpl-env
        after: [drl-process-primer]
      - ref: pc-gym
        after: [drl-process-primer]
      - ref: chemgymrl
        after: [ppo]

  - id: s2-process
    label: "Điều Khiển Quá Trình"
    labelEn: "Process Control"
    items:
      - ref: meta-process-control
        after: [drl-process-primer]
      - ref: pid-tuning-rl
        after: [drl-process-primer]
      - ref: semiconductor-process
        after: [drl-process-primer]

  - id: s3-bio
    label: "Sinh Học & Quá Trình Theo Mẻ"
    labelEn: "Bioprocesses & Batches"
    items:
      - ref: bioprocess-rl
        after: [ppo]
      - ref: chance-constrained-batch
        after: [bioprocess-rl]
      - ref: cell-therapy-rl
        after: [bioprocess-rl]

  - id: s4-assembly
    label: "Lắp Ráp Bằng Robot"
    labelEn: "Robotic Assembly"
    items:
      - ref: precision-assembly
        after: [dqn]
      - ref: dqn
      - ref: industreal
        after: [precision-assembly, ppo]
      - ref: blocks-assemble
        after: [ppo]

  - id: s5-additive
    label: "In 3D"
    labelEn: "Additive Manufacturing"
    items:
      - ref: toolpath-am
        after: [dqn]
      - ref: direct-ink-writing
        after: [ppo]
      - ref: am-defect-mitigation
        after: [toolpath-am]

  - id: s6-maintenance
    label: "Bảo Trì Dự Đoán"
    labelEn: "Predictive Maintenance"
    items:
      - ref: offline-maintenance
        after: [dqn]
      - ref: maintenance-reset-trap
        after: [offline-maintenance]
---
