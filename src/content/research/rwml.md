---
title: "Reinforcement World Model Learning for LLM-based Agents"
authors: ["Xiao Yu", "Baolin Peng", "Ruize Xu", "Yelong Shen", "Pengcheng He", "Suman Nath", "Nikhil Singh", "Jianfeng Gao", "Zhou Yu"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2602.05842"
abstract: "Large language models (LLMs) have achieved strong performance in language-centric tasks. However, in agentic settings, LLMs often struggle to anticipate action consequences and adapt to environment dynamics, highlighting the need for world-modeling capabilities in LLM-based agents. We propose Reinforcement World Model Learning (RWML), a self-supervised method that learns action-conditioned world models for LLM-based agents on textual states using sim-to-real gap rewards. Our method aligns simulated next states produced by the model with realized next states observed from the environment, encouraging consistency between internal world simulations and actual environment dynamics in a pre-trained embedding space. Unlike next-state token prediction, which prioritizes token-level fidelity (i.e., reproducing exact wording) over semantic equivalence and can lead to model collapse, our method provides a more robust training signal and is empirically less susceptible to reward hacking than LLM-as-a-judge. We evaluate our method on ALFWorld and τ^2 Bench and observe significant gains over the base model, despite using no expert data, task-success rewards, or strong-LLM annotations - only an off-the-shelf embedding model as a distance metric. When combined with task-success rewards, our method outperforms direct task-success reward RL by 6.9 and 5.7 points on ALFWorld and τ^2 Bench respectively; it further outperforms expert-data training on ALFWorld and is comparable to it on τ^2 Bench."
draft: false
graphLabel: "RWML"
graphDescription: "Yu et al. (2026). Trains LLM agents to be action-conditioned world models of textual states, using RL with a sim-to-real gap reward: simulated next states should match the real ones in an embedding space, not token by token. Evaluated on ALFWorld and tau2-Bench."
graphEdges:
  - target: world-models-concept
    label: instance of
  - target: agentic-rl
    label: instance of
  - target: rl-for-llm
    label: uses
  - target: alfworld
    label: evaluated on
---
