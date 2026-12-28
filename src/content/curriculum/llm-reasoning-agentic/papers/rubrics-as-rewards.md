---
title: "Rubrics as Rewards: Reinforcement Learning Beyond Verifiable Domains"
authors: ["Anisha Gunjal", "Anthony Wang", "Elaine Lau", "Vaskar Nath", "Yunzhong He", "Bing Liu", "Sean Hendryx"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://arxiv.org/abs/2507.17746"
abstract: "Reinforcement Learning with Verifiable Rewards (RLVR) has proven effective for complex reasoning tasks with clear correctness signals such as math and coding. However, extending it to real-world reasoning tasks is challenging, as evaluation depends on nuanced, multi-criteria judgments rather than binary correctness. Instance-specific rubrics have recently been used in evaluation benchmarks to capture such judgments, but their potential as reward signals for on-policy post-training remains underexplored. We introduce Rubrics as Rewards (RaR), an on-policy reinforcement learning method that extends RLVR beyond verifiable domains by using rubric-based feedback. Across both medical and science domains, we evaluate multiple strategies for aggregating rubric feedback into rewards. The best RaR variant achieves relative improvements of up to 31% on HealthBench and 7% on GPQA-Diamond over popular LLM-as-judge baselines that rely on direct Likert-based rewards. These results demonstrate that RaR-trained policies adapt well to diverse evaluation formats, performing strongly on both rubric-based and multiple-choice tasks. Moreover, we find that using rubrics as structured reward signals yields better alignment for smaller judges and reduces performance variance across judge scales."
graphLabel: "Rubrics as Rewards"
graphDescription: "Gunjal et al. (2025). Mở rộng RLVR sang lĩnh vực không có đáp án đúng/sai rõ ràng như y khoa, bằng cách chấm theo bảng tiêu chí của từng câu hỏi. Tốt hơn chấm điểm Likert trực tiếp."
draft: false
---
