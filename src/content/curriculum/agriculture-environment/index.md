---
domain: "Agriculture & Environment"
description: "Tưới bao nhiêu nước, bón bao nhiêu đạm, cử kiểm lâm đi đâu, chặn cháy rừng thế nào? Đây là bài toán ra quyết định theo mùa: phản hồi rất chậm, thời tiết bất định, và không thể thử sai trên cánh đồng thật."
descriptionEn: "How much water, how much nitrogen, where to send rangers, how to contain a wildfire? These are seasonal decision problems: feedback is very slow, the weather is uncertain, and trial and error on a real field is not an option."
order: 9.5
draft: false
stages:
  - id: s0-foundations
    label: "Nền tảng (Core-RL)"
    labelEn: "Prerequisites (Core-RL)"
    items:
      - ref: dqn
      - ref: ppo
        after: [dqn]
      - ref: sac
        after: [ppo]

  - id: s1-crop-sims
    label: "Mô Phỏng Cây Trồng"
    labelEn: "Crop Simulators"
    items:
      - ref: cropgym
        after: [ppo]
      - ref: gym-dssat
        after: [ppo]
      - ref: wofostgym
        after: [cropgym]

  - id: s2-crop-control
    label: "Tưới & Bón"
    labelEn: "Irrigation & Fertiliser"
    items:
      - ref: nitrogen-drl
        after: [gym-dssat, dqn]
      - ref: crop-rl-il
        after: [nitrogen-drl]
      - ref: irrigation-field
        after: [dqn]

  - id: s3-greenhouse
    label: "Nhà Kính Tự Động"
    labelEn: "Autonomous Greenhouses"
    items:
      - ref: greenhouse-rl-vs-mpc
        after: [sac]
      - ref: greenhouse-robust-mbrl
        after: [greenhouse-rl-vs-mpc]
      - ref: greenlight-gym
        after: [greenhouse-rl-vs-mpc]
      - ref: grower-in-the-loop
        after: [greenhouse-rl-vs-mpc]

  - id: s4-conservation
    label: "Bảo Tồn & Tài Nguyên Nước"
    labelEn: "Conservation & Water"
    items:
      - ref: conservation-drl
        after: [ppo]
      - ref: dedol-poaching
        after: [dqn]
      - ref: reservoir-drl
        after: [sac]

  - id: s5-wildfire
    label: "Cháy Rừng"
    labelEn: "Wildfire"
    items:
      - ref: wildfire-surveillance
        after: [dqn]
      - ref: simfire-harness
        after: [ppo]
      - ref: jaxwildfire
        after: [simfire-harness]

  - id: s6-climate
    label: "Chính Sách Khí Hậu"
    labelEn: "Climate Policy"
    items:
      - ref: climate-policy-rl
        after: [dqn]
      - ref: rice-n
        after: [ppo]
      - ref: marl-climate-cooperation
        after: [rice-n]
---
