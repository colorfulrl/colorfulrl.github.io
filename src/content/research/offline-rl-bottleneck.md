---
title: "Is Value Learning Really the Main Bottleneck in Offline RL?"
authors: ["Seohong Park", "Kevin Frans", "Sergey Levine", "Aviral Kumar"]
year: 2024
venue: "NeurIPS 2024"
arxiv: "https://arxiv.org/abs/2406.09329"
abstract: "While imitation learning requires access to high-quality data, offline reinforcement learning (RL) should, in principle, perform similarly or better with substantially lower data quality by using a value function. However, current results indicate that offline RL often performs worse than imitation learning, and it is often unclear what holds back the performance of offline RL. Motivated by this observation, we aim to understand the bottlenecks in current offline RL algorithms. While poor performance of offline RL is typically attributed to an imperfect value function, we ask: is the main bottleneck of offline RL indeed in learning the value function, or something else? To answer this question, we perform a systematic empirical study of (1) value learning, (2) policy extraction, and (3) policy generalization in offline RL problems, analyzing how these components affect performance. We make two surprising observations. First, we find that the choice of a policy extraction algorithm significantly affects the performance and scalability of offline RL, often more so than the value learning objective. For instance, we show that common value-weighted behavioral cloning objectives (e.g., AWR) do not fully leverage the learned value function, and switching to behavior-constrained policy gradient objectives (e.g., DDPG+BC) often leads to substantial improvements in performance and scalability. Second, we find that a big barrier to improving offline RL performance is often imperfect policy generalization on test-time states out of the support of the training data, rather than policy learning on in-distribution states. We then show that the use of suboptimal but high-coverage data or test-time policy training techniques can address this generalization issue in practice. Specifically, we propose two simple test-time policy improvement methods and show that these methods lead to better performance."
draft: false
graphLabel: "Offline RL Bottleneck"
graphDescription: "Park et al. (2024). Separates value learning, policy extraction and policy generalization in offline RL. Finds the extraction method often matters more than the value objective, with DDPG+BC beating AWR, and test-time generalization is a major barrier."
graphEdges:
  - target: offline-rl
    label: analyzes
  - target: rigorous-evaluation
    label: instance of
  - target: awr
    label: critiques
  - target: td3bc
    label: supports
  - target: generalization-rl
    label: related to
---
