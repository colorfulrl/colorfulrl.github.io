---
domain: "Evolutionary RL & Quality-Diversity"
description: "Thay gradient bằng chọn lọc: giữ một quần thể, biến đổi, giữ lại con tốt. Quality-Diversity đi xa hơn, tìm nhiều lời giải vừa tốt vừa khác nhau. Nhánh mới nhất dùng tiến hoá và LLM để tự phát minh thuật toán RL."
descriptionEn: "Replacing gradients with selection: keep a population, mutate it, keep what works. Quality-Diversity goes further and looks for many solutions that are both good and different. The newest branch uses evolution and LLMs to invent RL algorithms."
order: 15
draft: false
stages:
  - id: s0-foundations
    label: "Nền tảng & Bản đồ"
    labelEn: "Foundations & Map"
    items:
      - ref: reinforce
      - ref: evolution-strategies
        after: [reinforce]
      - ref: deep-neuroevolution
        after: [evolution-strategies]
      - ref: evo-rl-survey
        after: [evolution-strategies]

  - id: s1-hybrid
    label: "Lai Ghép Tiến Hoá & Gradient"
    labelEn: "Hybrids of Evolution & Gradients"
    items:
      - ref: erl
        after: [evolution-strategies]
      - ref: cem-rl
        after: [erl]
      - ref: pbt
        after: [evolution-strategies]

  - id: s2-quality-diversity
    label: "Quality-Diversity"
    labelEn: "Quality-Diversity"
    items:
      - ref: novelty-search
      - ref: map-elites
        after: [novelty-search]
      - ref: robots-adapt-animals
        after: [map-elites]
      - ref: ns-es
        after: [novelty-search, evolution-strategies]
      - ref: cma-me
        after: [map-elites]
      - ref: dqd
        after: [cma-me]

  - id: s3-architecture
    label: "Tiến Hoá Cấu Trúc Mạng"
    labelEn: "Evolving Networks"
    items:
      - ref: weight-agnostic
        after: [deep-neuroevolution]

  - id: s4-algorithms
    label: "Tự Phát Minh Thuật Toán"
    labelEn: "Inventing Algorithms"
    items:
      - ref: evolving-rl-algorithms
        after: [evo-rl-survey]
      - ref: discovering-rl
        after: [evolving-rl-algorithms]
      - ref: discovered-policy-optimisation
        after: [discovering-rl]
      - ref: disco-rl
        after: [discovering-rl]
      - ref: eureka
        after: [evo-rl-survey]
      - ref: funsearch
        after: [evolving-rl-algorithms]
      - ref: alphaevolve
        after: [funsearch]

  - id: s5-tools
    label: "Công Cụ"
    labelEn: "Tools"
    items:
      - ref: qdax
        after: [map-elites]
      - ref: evosax
        after: [evolution-strategies]
---
