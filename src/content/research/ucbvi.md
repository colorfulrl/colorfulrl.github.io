---
title: "Minimax Regret Bounds for Reinforcement Learning"
authors: ["Mohammad Gheshlaghi Azar", "Ian Osband", "Rémi Munos"]
year: 2017
venue: "ICML 2017"
arxiv: "https://arxiv.org/abs/1703.05449"
abstract: "We consider the problem of provably optimal exploration in reinforcement learning for finite horizon MDPs. We show that an optimistic modification to value iteration achieves a regret bound of O( √(HSAT) + H²S²A+H√(T)) where H is the time horizon, S the number of states, A the number of actions and T the number of time-steps. This result improves over the best previous known bound O(HS √(AT)) achieved by the UCRL2 algorithm of Jaksch et al., 2010. The key significance of our new results is that when Tgeq H³S³A and SAgeq H, it leads to a regret of O(√(HSAT)) that matches the established lower bound of Ω(√(HSAT)) up to a logarithmic factor. Our analysis contains two key insights. We use careful application of concentration inequalities to the optimal value function as a whole, rather than to the transitions probabilities (to improve scaling in S), and we define Bernstein-based \"exploration bonuses\" that use the empirical variance of the estimated values at the next states (to improve scaling in H)."
draft: false
graphLabel: "UCBVI"
graphDescription: "Azar et al. (2017). Optimistic value iteration with Bernstein-style bonuses achieves the minimax regret rate for tabular finite-horizon MDPs, up to lower-order terms. A reference result for provable exploration."
graphEdges:
  - target: rl-theory
    label: based on
  - target: model-based-rl
    label: based on
  - target: count-based-exploration
    label: justifies
---
