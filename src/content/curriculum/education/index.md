---
domain: "Education & Tutoring"
description: "Một gia sư giỏi biết lúc nào nên gợi ý, lúc nào nên ra bài khó hơn. RL trong giáo dục học chính sách đó: từ bandit chọn bài tập, mô hình hoá kiến thức học sinh, đến gia sư LLM được huấn luyện để dạy thay vì giải hộ."
descriptionEn: "A good tutor knows when to give a hint and when to raise the difficulty. RL in education learns that policy: from bandits choosing exercises, through models of student knowledge, to LLM tutors trained to teach rather than give away the answer."
order: 8.5
draft: false
stages:
  - id: s0-foundations
    label: "Nền tảng & Bản đồ"
    labelEn: "Foundations & Map"
    items:
      - ref: dqn
      - ref: ppo
        after: [dqn]
      - ref: rl-education-opportunities
        after: [dqn]

  - id: s1-student-model
    label: "Mô Hình Hoá Học Sinh"
    labelEn: "Modelling the Student"
    items:
      - ref: deep-knowledge-tracing
      - ref: rltutor
        after: [deep-knowledge-tracing]

  - id: s2-sequencing
    label: "Chọn Bài Học Tiếp Theo"
    labelEn: "Choosing What Comes Next"
    items:
      - ref: mab-tutoring
      - ref: drl-adaptive-learning
        after: [dqn, deep-knowledge-tracing]
      - ref: alpn-path
        after: [deep-knowledge-tracing, ppo]
      - ref: eduqate
        after: [mab-tutoring]

  - id: s3-classroom
    label: "Thử Nghiệm Với Học Sinh Thật"
    labelEn: "Studies with Real Students"
    items:
      - ref: rl-tutor-low-performers
        after: [ppo]
      - ref: metacognitive-drl
        after: [dqn]

  - id: s4-llm-tutors
    label: "Gia Sư LLM"
    labelEn: "LLM Tutors"
    items:
      - ref: dpo
        after: [ppo]
      - ref: valid-feedback-rl
        after: [dpo]
      - ref: llm-tutor-dpo
        after: [dpo, deep-knowledge-tracing]
      - ref: pedagogy-rl-llm
        after: [ppo]
      - ref: pearl-tutor
        after: [pedagogy-rl-llm]

  - id: s5-safety
    label: "An Toàn Sư Phạm"
    labelEn: "Pedagogical Safety"
    items:
      - ref: pedagogical-safety
        after: [rl-education-opportunities]
---
