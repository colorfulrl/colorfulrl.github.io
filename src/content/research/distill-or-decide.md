---
title: "To Distill or Decide? Understanding the Algorithmic Trade-off in Partially Observable RL"
authors: ["Yuda Song", "Dhruv Rohatgi", "Aarti Singh", "J. Bagnell"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=iEgaS6wbLa"
abstract: "Partial observability is a notorious challenge in reinforcement learning (RL), due to the need to learn complex, history-dependent policies. Recent empirical successes have used privileged expert distillation -- which leverages availability of latent state information during training (e.g., from a simulator) to learn and imitate the optimal latent, Markovian policy -- to disentangle the task of \"learning to see\" from \"learning to act\". While expert distillation is more computationally efficient than RL without latent state information, it also has well-documented failure modes. In this paper -- through a simple but instructive theoretical model called the perturbed Block MDP, and controlled experiments on challenging simulated locomotion tasks -- we investigate the algorithmic trade-off between privileged expert distillation and standard RL without privileged information. Our main findings are: (1) The trade-off empirically hinges on the stochasticity of the latent dynamics, as theoretically predicted by contrasting approximate decodability with belief contraction in the perturbed Block MDP; and (2) The optimal latent policy is not always the best latent policy to distill. Our results suggest new guidelines for effectively exploiting privileged information, potentially advancing the efficiency of policy learning across many practical partially observable domains."
draft: false
graphLabel: "To Distill or Decide"
graphDescription: "Song et al. (2025). Studies when to distill a privileged expert and when to use plain RL under partial observability, and links the answer to dynamics stochasticity."
graphEdges:
  - target: pomdp
    label: analyzes
  - target: block-mdp
    label: related to
  - target: imitation-learning
    label: related to
---
