---
domain: "Generative & Video World Models"
description: "World model sinh ra cả thế giới: từ game engine bằng diffusion, mô hình video tương tác, đến kiến trúc JEPA dự đoán trong không gian biểu diễn. Câu hỏi trung tâm: mô hình tạo video đẹp có thật sự hiểu vật lý không, và dùng nó để huấn luyện agent thế nào?"
descriptionEn: "World models that generate entire worlds: neural game engines built on diffusion, interactive video models, and JEPA architectures that predict in representation space. The central question: does a model that makes good-looking video really understand physics, and how do we train agents inside it?"
order: 5
draft: false
stages:
  - id: s0-foundations
    label: "Nền tảng & Bản đồ"
    labelEn: "Foundations & Map"
    items:
      - ref: world-models-paper
      - ref: dreamerv3
        after: [world-models-paper]
      - ref: world-model-survey
        after: [world-models-paper]
      - ref: sora-world-simulator
        after: [world-model-survey]

  - id: s1-game-engines
    label: "Game Engine Bằng Mạng Nơ-ron"
    labelEn: "Neural Game Engines"
    items:
      - ref: diamond
        after: [world-models-paper]
      - ref: gamengen
        after: [diamond]
      - ref: genie
        after: [world-models-paper]
      - ref: mineworld
        after: [genie]
      - ref: matrix-game
        after: [mineworld]

  - id: s2-video-agents
    label: "Mô Hình Video Cho Robot & Agent"
    labelEn: "Video Models for Robots & Agents"
    items:
      - ref: unipi
        after: [world-model-survey]
      - ref: ivideogpt
        after: [genie]
      - ref: cosmos-wfm
        after: [world-model-survey]
      - ref: navigation-world-model
        after: [cosmos-wfm]
      - ref: gaia-2
        after: [gaia-1]
      - ref: gaia-1
        after: [world-model-survey]
      - ref: dreamgen
        after: [cosmos-wfm]
      - ref: scaling-rl-in-wm
        after: [dreamgen]

  - id: s3-jepa
    label: "JEPA: Dự Đoán Trong Không Gian Biểu Diễn"
    labelEn: "JEPA: Predicting in Representation Space"
    items:
      - ref: i-jepa
        after: [world-models-paper]
      - ref: v-jepa
        after: [i-jepa]
      - ref: v-jepa-2
        after: [v-jepa]
      - ref: dino-wm
        after: [i-jepa]

  - id: s4-understanding
    label: "Mô Hình Có Thật Sự Hiểu Thế Giới?"
    labelEn: "Do They Really Understand the World?"
    items:
      - ref: othello-gpt
        after: [world-models-paper]
      - ref: implicit-world-model-eval
        after: [othello-gpt]
      - ref: video-physical-law
        after: [sora-world-simulator]
      - ref: wm-online-rl-scan
        after: [video-physical-law]
---
