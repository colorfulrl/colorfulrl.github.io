---
domain: "Operations & Scheduling"
description: "Lộ trình RL cho tối ưu tổ hợp NP-khó: HỌC heuristic thay vì viết solver thủ công. Từ survey ML-cho-CO, qua neural combinatorial optimization (TSP/graphs), định tuyến phương tiện, lập lịch job-shop, tới chuỗi cung ứng."
descriptionEn: "An RL-for-combinatorial-optimization path: LEARNING heuristics for NP-hard problems instead of hand-coding solvers. From an ML-for-CO survey, through neural combinatorial optimization (TSP/graphs), vehicle routing, job-shop scheduling, to supply chain."
order: 12
draft: false
stages:
  - id: survey
    label: "Survey & Nền tảng"
    labelEn: "Survey & Foundations"
    items:
      - ref: dqn
      - ref: ppo
      - ref: reinforce
      - ref: bengio-survey
        after: [dqn]
      - ref: rl4co-survey
        after: [bengio-survey]
  - id: neural-co
    label: "Neural Combinatorial Optimization"
    labelEn: "Neural Combinatorial Optimization"
    items:
      - ref: bello-nco
        after: [reinforce]
      - ref: dai-s2v
        after: [dqn]
      - ref: kool-attention
        after: [bello-nco]
      - ref: pomo
        after: [kool-attention]
      - ref: bin-packing-3d
        after: [bello-nco]
      - ref: pointer-networks
        after: [reinforce]
      - ref: matnet
        after: [pomo]
      - ref: efficient-active-search
        after: [pomo]
      - ref: sym-nco
        after: [pomo]
      - ref: lehd
        after: [pomo]
      - ref: difusco
        after: [kool-attention]
  - id: routing
    label: "Định tuyến Phương tiện (VRP)"
    labelEn: "Vehicle Routing (VRP)"
    items:
      - ref: nazari-vrp
        after: [kool-attention]
      - ref: neurewriter
        after: [dai-s2v]
      - ref: improvement-heuristics
        after: [neurewriter, kool-attention]
      - ref: tsp-generalization
        after: [kool-attention]
      - ref: dact
        after: [improvement-heuristics]
      - ref: mvmoe
        after: [pomo]
      - ref: routefinder
        after: [mvmoe]
  - id: job-shop
    label: "Lập lịch Job-Shop"
    labelEn: "Job-Shop Scheduling"
    items:
      - ref: zhang-l2d
        after: [dai-s2v]
      - ref: park-jssp
        after: [zhang-l2d]
      - ref: fjsp-hgnn
        after: [zhang-l2d]
      - ref: dqn-new-job-insertion
        after: [zhang-l2d]
      - ref: drl-dynamic-fjsp
        after: [zhang-l2d]
      - ref: multiclass-dqn-jsp
        after: [zhang-l2d]
      - ref: actor-critic-jssp
        after: [park-jssp]
      - ref: dual-attention-fjsp
        after: [fjsp-hgnn]
      - ref: no-wait-fjsp
        after: [fjsp-hgnn]
      - ref: energy-aware-dhfjs
        after: [fjsp-hgnn]
      - ref: fjsp-crane
        after: [zhang-l2d]
  - id: supply-chain
    label: "Chuỗi Cung ứng & Tồn kho"
    labelEn: "Supply Chain & Inventory"
    items:
      - ref: supply-chain-rl
        after: [ppo]
      - ref: beer-game-dqn
        after: [dqn]
      - ref: deep-inventory
        after: [beer-game-dqn]
      - ref: or-gym
        after: [ppo]
      - ref: shared-resource-inventory
        after: [beer-game-dqn, ppo]
      - ref: rl-supply-chain-review
        after: [supply-chain-rl]
      - ref: inventory-drl-roadmap
        after: [supply-chain-rl]
      - ref: drl-inventory-performance
        after: [deep-inventory]
      - ref: reward-shaping-inventory
        after: [deep-inventory]
  - id: exact-solvers
    label: "Tăng tốc Solver Chính xác"
    labelEn: "Accelerating Exact Solvers"
    items:
      - ref: gasse-branching
        after: [bengio-survey]
      - ref: neural-mip
        after: [gasse-branching]
  - id: tools-frontier
    label: "Công cụ & Frontier"
    labelEn: "Tools & Frontier"
    items:
      - ref: rl4co
        after: [pomo]
      - ref: reevo
        after: [pomo]
---

Tối ưu tổ hợp (combinatorial optimization, CO) là mảng RL **học heuristic** cho các
bài toán NP-khó (TSP, VRP, job-shop, bin packing) thay vì viết solver thủ công.
Ý tưởng cốt lõi: coi mỗi instance bài toán như một *data point*, học policy xây lời
giải tuần tự (từng bước chọn thành phần tiếp theo), reward = chất lượng lời giải.

Lineage rõ ràng:

- **Neural CO** (Bello 2016): pointer network + REINFORCE giải TSP, reward = -độ dài
  tour. Paper khai mở "học để giải CO".
- **Graphs** (Dai/Khalil 2017, S2V-DQN): graph embedding + DQN xây greedy policy cho
  bài toán trên đồ thị (Min Vertex Cover, Max Cut, TSP).
- **Attention** (Kool 2019): thay pointer network bằng attention model + REINFORCE với
  greedy-rollout baseline — SOTA cho TSP/VRP/OP.
- **VRP** (Nazari 2018): vượt heuristic cổ điển và Google OR-Tools trên capacitated VRP.
- **Job-shop** (Zhang 2020, L2D): disjunctive graph + GNN học priority dispatching rule,
  tổng quát hóa lên instance lớn hơn lúc train.

Production thật dùng dòng này cho logistics (Amazon, Google). Nối thẳng
`alphachip` trong [Science & Discovery](/research/science-discovery) (cũng là CO bằng RL).

**Mở rộng (12/2026)**: **POMO** là backbone mới của nhánh dựng lời giải, **NeuRewriter** mở nhánh sửa dần lời giải; chuỗi cung ứng có **Beer Game DQN** và **Deep Inventory**. Mục "paper đại diện" vẫn giữ nguyên chờ Khoa chọn.

**Mở rộng thêm**: thêm tầng **Tăng tốc Solver Chính xác** (**GCN Branching**, **Neural MIP**) và hướng một model cho nhiều biến thể định tuyến (**MVMoE**, **RouteFinder**).

> **Prerequisite**: DQN, PPO, REINFORCE từ [Core-RL graph](/research). *Bốn paper
> lõi đã verified; tầng chuỗi cung ứng đang stub — metadata chờ Khoa cung cấp.*
