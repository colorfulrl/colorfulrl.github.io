---
title: "AMAGO: Scalable In-Context Reinforcement Learning for Adaptive Agents"
authors: ["Jake Grigsby", "Linxi Fan", "Yuke Zhu"]
year: 2024
venue: "ICLR 2024"
arxiv: "https://arxiv.org/abs/2310.09971"
abstract: "We introduce AMAGO, an in-context Reinforcement Learning (RL) agent that uses sequence models to tackle the challenges of generalization, long-term memory, and meta-learning. Recent works have shown that off-policy learning can make in-context RL with recurrent policies viable. Nonetheless, these approaches require extensive tuning and limit scalability by creating key bottlenecks in agents' memory capacity, planning horizon, and model size. AMAGO revisits and redesigns the off-policy in-context approach to successfully train long-sequence Transformers over entire rollouts in parallel with end-to-end RL. Our agent is scalable and applicable to a wide range of problems, and we demonstrate its strong performance empirically in meta-RL and long-term memory domains. AMAGO's focus on sparse rewards and off-policy data also allows in-context learning to extend to goal-conditioned problems with challenging exploration. When combined with a multi-goal hindsight relabeling scheme, AMAGO can solve a previously difficult category of open-world domains, where agents complete many possible instructions in procedurally generated environments."
draft: false
graphLabel: "AMAGO"
graphDescription: "Grigsby et al. (2024). In-context RL agent that trains long-sequence transformers end to end with off-policy learning. Handles long-term memory, meta-learning and, with hindsight relabeling, sparse goal-conditioned open worlds."
graphEdges:
  - target: in-context-rl
    label: based on
  - target: transformer
    label: uses
  - target: off-policy-learning
    label: uses
  - target: hindsight-relabeling
    label: uses
---
