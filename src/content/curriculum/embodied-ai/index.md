---
domain: "Robotics & Embodied AI"
description: "Lộ trình điều khiển robot: từ control liên tục nền tảng → học từ demo → world models cho robot → generative policy → sim-to-real → các mô hình vision-language-action. Đối xứng với Games (điều khiển ảo) — đây là điều khiển thế giới vật lý."
descriptionEn: "A robot-control path: from continuous-control foundations to learning from demos, robot world models, generative policies, sim-to-real, and vision-language-action models. The physical-world counterpart to Games (virtual control)."
order: 1
draft: false
stages:
  - id: prerequisites
    label: "Nền tảng (Core-RL)"
    labelEn: "Prerequisites (Core-RL)"
    items:
      - ref: ppo
      - ref: sac
      - ref: td3
  - id: imitation
    label: "Học từ demo"
    labelEn: "Learning from Demos"
    items:
      - ref: dagger
        after: [ppo]
      - ref: gail
        after: [dagger]
      - ref: her
        after: [sac]
      - ref: qt-opt
        after: [sac]
      - ref: visuomotor-policies
        after: [dagger]
      - ref: robomimic
        after: [dagger]
      - ref: serl
        after: [sac, qt-opt]
      - ref: thriftydagger
        after: [dagger]
      - ref: mt-opt
        after: [qt-opt]
      - ref: cliport
        after: [dagger]
      - ref: perceiver-actor
        after: [dagger]
      - ref: umi
        after: [robomimic]
  - id: world-models
    label: "World Models & Model-based"
    labelEn: "World Models & Model-based"
    items:
      - ref: planet
        after: [sac]
      - ref: dreamerv1
        after: [planet]
      - ref: tdmpc
        after: [planet]
      - ref: daydreamer
        after: [dreamerv1]
      - ref: v-jepa-2
        after: [dreamerv1]
      - ref: navigation-world-model
        after: [planet]
  - id: generative-policy
    label: "Generative Policies"
    labelEn: "Generative Policies"
    items:
      - ref: diffusion-policy
        after: [her]
      - ref: implicit-bc
        after: [diffusion-policy]
      - ref: behavior-transformers
        after: [diffusion-policy]
      - ref: act-aloha
        after: [dagger]
      - ref: mobile-aloha
        after: [act-aloha]
      - ref: rdt-1b
        after: [diffusion-policy, mobile-aloha]
      - ref: unipi
        after: [diffusion-policy]
      - ref: dp3
        after: [diffusion-policy]
  - id: sim-to-real
    label: "Sim-to-Real & Scaling"
    labelEn: "Sim-to-Real & Scaling"
    items:
      - ref: domain-randomization
        after: [ppo]
      - ref: mimicgen
        after: [her]
      - ref: dreureka
        after: [domain-randomization]
      - ref: isaac-gym
        after: [ppo]
      - ref: dynamics-randomization
        after: [domain-randomization]
      - ref: target-driven-navigation
        after: [domain-randomization]
      - ref: dd-ppo
        after: [isaac-gym]
      - ref: simpler-env
        after: [domain-randomization]
  - id: locomotion-dexterity
    label: "Di chuyển & Khéo léo"
    labelEn: "Locomotion & Dexterity"
    items:
      - ref: dexterous-in-hand
        after: [ppo, domain-randomization]
      - ref: quadruped-challenging-terrain
        after: [domain-randomization]
      - ref: rma
        after: [quadruped-challenging-terrain]
      - ref: walk-in-minutes
        after: [isaac-gym]
      - ref: rubiks-cube
        after: [dexterous-in-hand]
      - ref: deepmimic
        after: [ppo]
      - ref: amp-motion-priors
        after: [deepmimic, gail]
      - ref: extreme-parkour
        after: [rma, walk-in-minutes]
      - ref: swift-drone-racing
        after: [ppo]
      - ref: emergence-locomotion
        after: [deepmimic]
      - ref: humanoid-locomotion
        after: [rma]
      - ref: humanplus
        after: [amp-motion-priors]
      - ref: hover
        after: [amp-motion-priors]
      - ref: asap
        after: [rma]
      - ref: humanoid-survey
        after: [deepmimic]
  - id: data-representation
    label: "Dữ liệu & Biểu diễn"
    labelEn: "Data & Representations"
    items:
      - ref: r3m
        after: [dagger]
      - ref: libero
        after: [robomimic]
      - ref: droid-dataset
        after: [robomimic]
      - ref: lapa
        after: [r3m]
      - ref: bridge-data
        after: [r3m]
      - ref: vip
        after: [r3m]
      - ref: mvp-motor
        after: [r3m]
      - ref: vc1-cortex
        after: [r3m]
      - ref: rlbench
        after: [r3m]
      - ref: robosuite-bench
        after: [r3m]
  - id: vla-frontier
    label: "Vision-Language-Action (frontier)"
    labelEn: "Vision-Language-Action (frontier)"
    items:
      - ref: saycan
        after: [qt-opt]
      - ref: rt-1
        after: [qt-opt]
      - ref: rt-2
        after: [rt-1]
      - ref: openvla
        after: [rt-2]
      - ref: pi0
        after: [diffusion-policy]
      - ref: open-x-embodiment
        after: [rt-1]
      - ref: hil-serl
        after: [sac, qt-opt]
      - ref: pi05
        after: [pi0, open-x-embodiment]
      - ref: pi06-star
        after: [pi05, hil-serl]
      - ref: palm-e
        after: [saycan]
      - ref: voxposer
        after: [saycan]
      - ref: octo
        after: [open-x-embodiment, diffusion-policy]
      - ref: openvla-oft
        after: [openvla]
      - ref: fast-tokenizer
        after: [pi0, openvla]
      - ref: gr00t-n1
        after: [openvla, pi0]
      - ref: video-language-planning
        after: [palm-e]
      - ref: gr-2
        after: [openvla]
      - ref: progprompt
        after: [saycan]
      - ref: code-as-policies
        after: [saycan]
      - ref: inner-monologue
        after: [saycan]
      - ref: vima
        after: [rt-1]
---

Robotics là nơi RL chạm thế giới vật lý — nhiễu, an toàn, dữ liệu đắt, sim-to-real.
Đối xứng với [Games](/research/games): ở đó điều khiển môi trường ảo sạch, ở đây
điều khiển robot thật.

- **Nền tảng**: điều khiển liên tục (**PPO, SAC, TD3**) — xương sống mọi policy robot.
- **Học từ demo**: dữ liệu thật đắt → học từ người (**DAgger, GAIL**), reward thưa
  (**HER**), và Q-learning quy mô lớn trên robot thật (**QT-Opt**).
- **World Models**: học model của thế giới rồi điều khiển trong tưởng tượng
  (**PlaNet, Dreamer, TD-MPC**) — điểm RL-control gặp world models, lõi của workspace này.
- **Generative Policies**: policy biểu cảm cho manipulation đa-mode
  (**Diffusion Policy, Implicit BC, Behavior Transformer**).
- **Sim-to-Real & Scaling**: vượt khoảng cách mô phỏng↔thực (**Domain Randomization**),
  nhân dữ liệu demo (**MimicGen**), LLM tự thiết kế reward/randomization (**DrEureka**).
- **Vision-Language-Action (frontier)**: foundation model cho robot — đưa tri thức
  web vào hành động (**SayCan, RT-1, RT-2, OpenVLA, π0**). Bắc cầu sang
  [LLM/Alignment](/research/llm-alignment). *Tầng này đang mở rộng nhanh.*

**Mở rộng (12/2026)**: tầng **Di chuyển & Khéo léo** theo mạch mô phỏng song song (**Isaac Gym**) → robot bốn chân (**RMA**) và bàn tay khéo léo; tầng VLA nối tới RL trên robot thật (**HIL-SERL**, **π\*0.6**).

**Mở rộng thêm**: thêm tầng **Dữ liệu & Biểu diễn** (**DROID**, **LIBERO**, **R3M**, **LAPA**), gốc của điều khiển humanoid (**DeepMimic**, **AMP**) và các VLA mới (**Octo**, **OpenVLA-OFT**, **FAST**, **GR00T N1**).

> **Prerequisite**: PPO, SAC, TD3 từ [Core-RL graph](/research). Nhiều node khác
> (PlaNet, Dreamer, Diffusion Policy...) cũng nằm trong graph chính.
