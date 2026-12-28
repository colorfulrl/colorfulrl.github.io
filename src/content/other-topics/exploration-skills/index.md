---
domain: "Exploration & Skill Discovery"
description: "Khi phần thưởng gần như không có, agent biết đi đâu? Bốn câu trả lời: đếm và thưởng sự mới lạ, tò mò theo sai số dự đoán, nhớ và quay lại (Go-Explore), và tự khám phá kỹ năng không cần phần thưởng."
descriptionEn: "When rewards are almost absent, where should the agent go? Four answers: counting and novelty bonuses, curiosity from prediction error, remembering and returning (Go-Explore), and discovering skills with no reward at all."
order: 10
draft: false
stages:
  - id: s0-foundations
    label: "Nền tảng & Bản đồ"
    labelEn: "Foundations & Map"
    items:
      - ref: dqn
      - ref: exploration-survey
        after: [dqn]
      - ref: exploration-survey-marl
        after: [exploration-survey]

  - id: s1-counts
    label: "Đếm & Sự Mới Lạ"
    labelEn: "Counts & Novelty"
    items:
      - ref: pseudo-count
        after: [dqn]
      - ref: count-pixelcnn
        after: [pseudo-count]
      - ref: hash-exploration
        after: [pseudo-count]
      - ref: rnd
        after: [pseudo-count]
      - ref: drnd
        after: [rnd]
      - ref: ride
        after: [rnd]
      - ref: noveld
        after: [rnd]
      - ref: e3b
        after: [ride]

  - id: s2-curiosity
    label: "Tò Mò & Lợi Ích Thông Tin"
    labelEn: "Curiosity & Information Gain"
    items:
      - ref: icm
        after: [dqn]
      - ref: large-scale-curiosity
        after: [icm]
      - ref: vime
        after: [icm]
      - ref: disagreement
        after: [icm]
      - ref: plan2explore
        after: [disagreement]

  - id: s3-return
    label: "Nhớ, Quay Lại, Khám Phá Tiếp"
    labelEn: "Remember, Return, Explore"
    items:
      - ref: episodic-curiosity
        after: [icm]
      - ref: ngu
        after: [episodic-curiosity, rnd]
      - ref: agent57
        after: [ngu]
      - ref: go-explore
        after: [rnd]
      - ref: first-return-explore
        after: [go-explore]
      - ref: intelligent-go-explore
        after: [first-return-explore]

  - id: s4-skills
    label: "Tự Khám Phá Kỹ Năng"
    labelEn: "Skill Discovery"
    items:
      - ref: vic
        after: [dqn]
      - ref: diayn
        after: [vic]
      - ref: dads
        after: [diayn]
      - ref: edl-skills
        after: [diayn]
      - ref: smerl
        after: [diayn]
      - ref: lsd-skills
        after: [diayn]
      - ref: csd-skills
        after: [lsd-skills]
      - ref: metra
        after: [csd-skills]
      - ref: cic
        after: [diayn]

  - id: s5-benchmarks
    label: "Benchmark & Công Cụ"
    labelEn: "Benchmarks & Tools"
    items:
      - ref: urlb-benchmark
        after: [diayn]
      - ref: nethack-benchmark
        after: [rnd]
      - ref: rlexplore
        after: [rnd]
---
