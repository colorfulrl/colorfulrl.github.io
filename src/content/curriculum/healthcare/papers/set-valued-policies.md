---
title: "Clinician-in-the-Loop Decision Making: Reinforcement Learning with Near-Optimal Set-Valued Policies"
authors: ["Shengpu Tang", "Aditya Modi", "Michael W. Sjoding", "Jenna Wiens"]
year: 2020
venue: "ICML 2020"
arxiv: "https://arxiv.org/abs/2007.12678"
abstract: "Standard reinforcement learning (RL) aims to find an optimal policy that identifies the best action for each state. However, in healthcare settings, many actions may be near-equivalent with respect to the reward (e.g., survival). We consider an alternative objective -- learning set-valued policies to capture near-equivalent actions that lead to similar cumulative rewards. We propose a model-free algorithm based on temporal difference learning and a near-greedy heuristic for action selection. We analyze the theoretical properties of the proposed algorithm, providing optimality guarantees and demonstrate our approach on simulated environments and a real clinical task. Empirically, the proposed algorithm exhibits good convergence properties and discovers meaningful near-equivalent actions. Our work provides theoretical, as well as practical, foundations for clinician/human-in-the-loop decision making, in which humans (e.g., clinicians, patients) can incorporate additional knowledge (e.g., side effects, patient preference) when selecting among near-equivalent actions."
graphLabel: "Clinician-in-the-Loop"
graphDescription: "Tang et al. (2020, ICML). Thay vì ra lệnh một hành động, đưa ra tập các lựa chọn gần tương đương để bác sĩ quyết định theo tác dụng phụ và ý muốn bệnh nhân. Cách triển khai thực tế hơn nhiều."
draft: false
---
