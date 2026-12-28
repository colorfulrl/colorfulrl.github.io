---
domain: "Diffusion & Flow Policies"
description: "Chính sách Gauss chỉ có một đỉnh, còn hành vi thật có nhiều cách làm đúng. Diffusion và flow matching mô tả được phân phối nhiều đỉnh. Chủ đề này đi từ lập kế hoạch bằng khuếch tán, chính sách diffusion cho offline RL, đến cách tinh chỉnh chúng online."
descriptionEn: "A Gaussian policy has a single peak, while real behaviour often has several right answers. Diffusion and flow matching can represent such multimodal distributions. This topic goes from planning by diffusion, through diffusion policies for offline RL, to fine-tuning them online."
order: 13
draft: false
stages:
  - id: s0-foundations
    label: "Nền tảng: Diffusion & Flow Matching"
    labelEn: "Foundations: Diffusion & Flow Matching"
    items:
      - ref: ddpm
      - ref: flow-matching
        after: [ddpm]
      - ref: sac
      - ref: diffusion-rl-survey
        after: [ddpm, sac]

  - id: s1-planning
    label: "Lập Kế Hoạch Bằng Khuếch Tán"
    labelEn: "Planning by Diffusion"
    items:
      - ref: diffuser
        after: [ddpm]
      - ref: decision-diffuser
        after: [diffuser]
      - ref: adaptdiffuser
        after: [diffuser]

  - id: s2-offline
    label: "Chính Sách Diffusion Offline"
    labelEn: "Offline Diffusion Policies"
    items:
      - ref: diffusion-policy
        after: [ddpm]
      - ref: diffusion-ql
        after: [ddpm, sac]
      - ref: idql
        after: [diffusion-ql]
      - ref: consistency-policy
        after: [diffusion-ql]
      - ref: fql
        after: [flow-matching, diffusion-ql]

  - id: s3-online
    label: "Học Online Với Diffusion"
    labelEn: "Online RL with Diffusion"
    items:
      - ref: dipo
        after: [diffusion-ql]
      - ref: qsm
        after: [diffusion-ql]
      - ref: qvpo
        after: [dipo]
      - ref: dacer
        after: [dipo]
      - ref: sdac
        after: [qsm]
      - ref: dime
        after: [dacer]

  - id: s4-finetune
    label: "Tinh Chỉnh Chính Sách Sinh"
    labelEn: "Fine-Tuning Generative Policies"
    items:
      - ref: dppo
        after: [diffusion-policy]
      - ref: reinflow
        after: [dppo, flow-matching]
      - ref: fpo-flow
        after: [flow-matching]
      - ref: simple-flow-gradient
        after: [fql]
      - ref: flow-steerable-editing
        after: [reinflow]
      - ref: ddpo
        after: [ddpm]
      - ref: flowppo
        after: [ddpo, flow-matching]

  - id: s5-data
    label: "Sinh Dữ Liệu Cho RL"
    labelEn: "Generating Data for RL"
    items:
      - ref: synther
        after: [ddpm]
      - ref: diamond
        after: [ddpm]
---
