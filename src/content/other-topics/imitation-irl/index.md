---
domain: "Imitation & Inverse RL"
description: "Học từ người hướng dẫn thay vì từ phần thưởng. Behavior cloning đơn giản nhưng lỗi cộng dồn; DAgger hỏi lại chuyên gia; inverse RL suy ra phần thưởng ẩn; GAIL khớp phân phối; và học chỉ từ video khi không thấy hành động."
descriptionEn: "Learning from a teacher instead of a reward. Behaviour cloning is simple but errors compound; DAgger asks the expert again; inverse RL infers the hidden reward; GAIL matches distributions; and some methods learn from video alone, without seeing actions."
order: 11
draft: false
stages:
  - id: s0-foundations
    label: "Nền tảng & Bản đồ"
    labelEn: "Foundations & Map"
    items:
      - ref: alvinn
      - ref: il-algorithmic-perspective
        after: [alvinn]
      - ref: irl-survey
        after: [il-algorithmic-perspective]

  - id: s1-bc
    label: "Behavior Cloning & Lỗi Cộng Dồn"
    labelEn: "Behaviour Cloning & Compounding Error"
    items:
      - ref: dagger
        after: [alvinn]
      - ref: hg-dagger
        after: [dagger]
      - ref: feedback-in-il
        after: [dagger]
      - ref: causal-confusion-il
        after: [dagger]
      - ref: implicit-bc
        after: [dagger]
      - ref: diffusion-policy
        after: [implicit-bc]
      - ref: one-shot-imitation
        after: [dagger]

  - id: s2-irl
    label: "Suy Ra Phần Thưởng Ẩn"
    labelEn: "Inferring the Hidden Reward"
    items:
      - ref: algorithms-for-irl
        after: [irl-survey]
      - ref: apprenticeship-learning
        after: [algorithms-for-irl]
      - ref: maxent-irl
        after: [apprenticeship-learning]
      - ref: guided-cost-learning
        after: [maxent-irl]
      - ref: d-rex
        after: [t-rex]
      - ref: t-rex
        after: [maxent-irl]
      - ref: f-irl
        after: [maxent-irl]

  - id: s3-adversarial
    label: "Khớp Phân Phối: GAIL Và Họ Hàng"
    labelEn: "Distribution Matching: GAIL & Family"
    items:
      - ref: gail
        after: [maxent-irl]
      - ref: airl
        after: [gail]
      - ref: infogail
        after: [gail]
      - ref: vail
        after: [gail]
      - ref: valuedice
        after: [gail]
      - ref: sqil
        after: [gail]
      - ref: iq-learn
        after: [sqil, valuedice]
      - ref: ls-iq
        after: [iq-learn]
      - ref: pwil
        after: [gail]
      - ref: rot
        after: [pwil]

  - id: s4-observation
    label: "Học Từ Video, Không Thấy Hành Động"
    labelEn: "Learning from Video, Without Actions"
    items:
      - ref: tcn-video
        after: [il-algorithmic-perspective]
      - ref: imitation-from-observation
        after: [tcn-video]
      - ref: bco
        after: [dagger]
      - ref: gaifo
        after: [gail, bco]
      - ref: xirl
        after: [tcn-video]
      - ref: vpt
        after: [bco]
---
