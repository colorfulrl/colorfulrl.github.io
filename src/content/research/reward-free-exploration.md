---
title: "Reward-Free Exploration for Reinforcement Learning"
authors: ["Chi Jin", "Akshay Krishnamurthy", "Max Simchowitz", "Tiancheng Yu"]
year: 2020
venue: "ICML 2020"
arxiv: "https://arxiv.org/abs/2002.02794"
abstract: "Exploration is widely regarded as one of the most challenging aspects of reinforcement learning (RL), with many naive approaches succumbing to exponential sample complexity. To isolate the challenges of exploration, we propose a new \"reward-free RL\" framework. In the exploration phase, the agent first collects trajectories from an MDP M without a pre-specified reward function. After exploration, it is tasked with computing near-optimal policies under for M for a collection of given reward functions. This framework is particularly suitable when there are many reward functions of interest, or when the reward function is shaped by an external agent to elicit desired behavior. We give an efficient algorithm that conducts O(S²Apoly(H)/ε²) episodes of exploration and returns ε-suboptimal policies for an arbitrary number of reward functions. We achieve this by finding exploratory policies that visit each \"significant\" state with probability proportional to its maximum visitation probability under any possible policy. Moreover, our planning procedure can be instantiated by any black-box approximate planner, such as value iteration or natural policy gradient. We also give a nearly-matching Ω(S²AH²/ε²) lower bound, demonstrating the near-optimality of our algorithm in this setting."
draft: false
graphLabel: "Reward-Free Exploration"
graphDescription: "Jin et al. (2020). Collects data without any reward, then computes near-optimal policies for many rewards given afterwards. Provides a near-optimal algorithm and a matching lower bound."
graphEdges:
  - target: rl-theory
    label: based on
  - target: unsupervised-rl
    label: justifies
  - target: exploration
    label: analyzes
  - target: zero-shot-rl
    label: related to
---
