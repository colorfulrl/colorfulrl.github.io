---
domain: "Generative Media (Image, Video, Music)"
description: "RLHF không chỉ dành cho chatbot. Lĩnh vực này dùng phần thưởng từ con người để chỉnh mô hình sinh ảnh, video, nhạc và 3D: học mô hình phần thưởng, tối ưu bằng RL, DPO hoặc truyền gradient, và gần đây là đưa GRPO vào flow matching."
descriptionEn: "RLHF is not only for chatbots. This area uses human reward to tune models that generate images, video, music and 3D: learning reward models, optimising with RL, DPO or direct gradients, and recently bringing GRPO to flow matching."
order: 3.7
draft: false
stages:
  - id: s0-foundations
    label: "Nền tảng"
    labelEn: "Foundations"
    items:
      - ref: ppo
      - ref: instructgpt
        after: [ppo]
      - ref: dpo
        after: [instructgpt]
      - ref: grpo
        after: [ppo]

  - id: s1-origins
    label: "Trước Thời Diffusion"
    labelEn: "Before Diffusion"
    items:
      - ref: sequence-tutor
      - ref: spiral-programs
        after: [ppo]
      - ref: learning-to-paint
        after: [spiral-programs]

  - id: s2-reward-models
    label: "Mô Hình Phần Thưởng Thị Giác"
    labelEn: "Visual Reward Models"
    items:
      - ref: t2i-human-feedback
        after: [instructgpt]
      - ref: imagereward
        after: [t2i-human-feedback]
      - ref: pickscore
        after: [imagereward]
      - ref: hpsv2
        after: [imagereward]
      - ref: visionreward
        after: [imagereward]

  - id: s3-rl-diffusion
    label: "RL Cho Diffusion"
    labelEn: "RL for Diffusion"
    items:
      - ref: ddpo
        after: [ppo]
      - ref: dpok
        after: [imagereward]
      - ref: draft
        after: [ddpo]
      - ref: alignprop
        after: [ddpo]
      - ref: large-scale-diffusion-rl
        after: [ddpo]
      - ref: tdpo-r
        after: [ddpo]

  - id: s4-dpo
    label: "Tối Ưu Sở Thích Trực Tiếp"
    labelEn: "Direct Preference Optimisation"
    items:
      - ref: diffusion-dpo
        after: [dpo, pickscore]
      - ref: d3po
        after: [dpo]

  - id: s5-grpo
    label: "Kỷ Nguyên GRPO & Flow Matching"
    labelEn: "The GRPO & Flow Matching Era"
    items:
      - ref: flow-grpo
        after: [grpo, ddpo]
      - ref: dancegrpo
        after: [grpo]
      - ref: mixgrpo
        after: [flow-grpo, dancegrpo]
      - ref: t2i-r1
        after: [grpo]
      - ref: diffusionnft
        after: [flow-grpo]

  - id: s6-beyond
    label: "Video, Nhạc & 3D"
    labelEn: "Video, Music & 3D"
    items:
      - ref: instructvideo
        after: [t2i-human-feedback]
      - ref: videoalign
        after: [diffusion-dpo]
      - ref: musicrl
        after: [instructgpt]
      - ref: dreamreward
        after: [imagereward]
---
