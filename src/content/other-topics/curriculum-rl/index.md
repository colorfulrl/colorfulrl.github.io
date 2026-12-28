---
domain: "Curriculum Learning for RL"
description: "Tự động thiết kế lộ trình học — từ dễ đến khó — để agent học nhanh hơn và khái quát tốt hơn. Ba cơ chế: (1) Self-play — Alice đặt ra task, Bob giải (Asymmetric Self-Play); (2) Replay ưu tiên — chọn level theo potential (PLR); (3) Thiết kế môi trường đối nghịch — teacher tạo task khó nhất vừa tầm agent (PAIRED). Giao thoa với Transfer Learning và Exploration. Phần mở rộng: teacher–student, curriculum trên mục tiêu, và open-endedness."
descriptionEn: "Automatically designing a training progression — easy to hard — so agents learn faster and generalize better. Three mechanisms: (1) Self-play — Alice sets tasks, Bob solves; (2) Prioritized replay — select levels by learning potential (PLR); (3) Adversarial environment design — teacher generates hardest feasible tasks (PAIRED). Intersects Transfer Learning and Exploration. Also covered: teacher–student methods, goal curricula and open-endedness."
order: 4
draft: false
stages:
  - id: s0-foundations
    label: "Nền tảng & Bản đồ"
    labelEn: "Foundations & Map"
    items:
      - ref: dqn
      - ref: autocl-survey
        after: [dqn]
      - ref: curriculum-rl-survey
        after: [autocl-survey]

  - id: s1-self-play
    label: "Self-Play: Tự Đặt Ra Thử Thách"
    labelEn: "Self-Play: Setting Your Own Challenges"
    items:
      - ref: asymmetric-self-play
        after: [dqn, autocl-survey]
      - ref: hide-and-seek
        after: [asymmetric-self-play]
      - ref: amigo
        after: [asymmetric-self-play]

  - id: s2-env-design
    label: "Thiết Kế Môi Trường Tự Động"
    labelEn: "Automatic Environment Design"
    items:
      - ref: plr
        after: [asymmetric-self-play]
      - ref: paired
        after: [asymmetric-self-play]
      - ref: robust-plr
        after: [plr, paired]
      - ref: accel
        after: [robust-plr]
      - ref: samplr
        after: [robust-plr]
      - ref: maestro-ued
        after: [robust-plr]
      - ref: no-regrets-sfl
        after: [robust-plr]
      - ref: pace-ued
        after: [accel]
      - ref: degen-ued
        after: [paired]

  - id: s3-teacher-student
    label: "Teacher–Student: Đo Tiến Bộ Để Chọn Bài"
    labelEn: "Teacher–Student: Picking Tasks by Progress"
    items:
      - ref: teacher-student-cl
        after: [autocl-survey]
      - ref: alp-gmm
        after: [teacher-student-cl]
      - ref: self-paced-drl
        after: [teacher-student-cl]
      - ref: teachmyagent
        after: [alp-gmm]
      - ref: causal-paced-drl
        after: [self-paced-drl]

  - id: s4-goal-curricula
    label: "Curriculum Trên Mục Tiêu"
    labelEn: "Goal-Based Curricula"
    items:
      - ref: reverse-curriculum
        after: [autocl-survey]
      - ref: goal-gan
        after: [reverse-curriculum]
      - ref: her
        after: [dqn]
      - ref: curious-modular
        after: [her]
      - ref: value-disagreement
        after: [goal-gan, her]
      - ref: skew-fit
        after: [goal-gan]
      - ref: autotelic-agents
        after: [curious-modular]

  - id: s5-open-ended
    label: "Open-Endedness: Thử Thách Không Có Điểm Dừng"
    labelEn: "Open-Endedness: Challenges Without End"
    items:
      - ref: poet
        after: [autocl-survey]
      - ref: enhanced-poet
        after: [poet]
      - ref: xland-open-ended
        after: [poet]
      - ref: ada-human-timescale
        after: [xland-open-ended]
      - ref: omni
        after: [poet]
      - ref: omni-epic
        after: [omni]
      - ref: eurekaverse
        after: [omni-epic]
      - ref: dreaming-in-code
        after: [omni-epic, craftax]

  - id: s6-tools
    label: "Công Cụ JAX & Đánh Giá Lại"
    labelEn: "JAX Tools & Critical Evaluation"
    items:
      - ref: minimax-ued
        after: [robust-plr]
      - ref: jaxued
        after: [minimax-ued]
      - ref: craftax
        after: [jaxued]
      - ref: kinetix
        after: [jaxued]
      - ref: ued-quadruped-bench
        after: [accel]
---
