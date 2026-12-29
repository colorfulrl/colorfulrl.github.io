---
title: "Adaptable Safe Policy Learning from Multi-task Data with Constraint Prioritized Decision Transformer"
authors: ["Ruiqi Xue", "Ziqian Zhang", "Lihe Li", "Cong Guan", "Lei Yuan", "Yang Yu"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=HmsEHahtGx"
abstract: "Learning safe reinforcement learning (RL) policies from offline multi-task datasets without direct environmental interaction is crucial for efficient and reliable deployment of RL agents. Benefiting from their scalability and strong in-context learning capabilities, recent approaches attempt to utilize Decision Transformer (DT) architectures for offline safe RL, demonstrating promising adaptability across varying safety budgets. However, these methods primarily focus on single-constraint scenarios and struggle with diverse constraint configurations across multiple tasks. Additionally, their reliance on heuristically defined Return-To-Go (RTG) inputs limits flexibility and reduces learning efficiency, particularly in complex multi-task environments. To address these limitations, we propose CoPDT, a novel DT-based framework designed to enhance adaptability to diverse constraints and varying safety budgets. Specifically, CoPDT introduces a constraint prioritized prompt encoder, which leverages sparse binary cost signals to accurately identify constraints, and a constraint prioritized Return-To-Go (CPRTG) token mechanism, which dynamically generates RTGs based on identified constraints and corresponding safety budgets. Extensive experiments on the OSRL benchmark demonstrate that CoPDT achieves superior efficiency and significantly enhanced safety compliance across diverse multi-task scenarios, surpassing state-of-the-art DT-based methods by satisfying safety constraints in more than twice as many tasks."
draft: false
graphLabel: "CoPDT"
graphDescription: "Xue et al. (2025). A decision transformer that reads constraints from sparse cost signals and sets return-to-go tokens to fit different safety budgets."
graphEdges:
  - target: decision-transformer
    label: extends
  - target: safe-rl
    label: addresses
  - target: offline-rl
    label: addresses
---
