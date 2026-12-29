---
title: "Why Latent Actions Fail, and How to Prevent It"
authors: ["Jung Min Lee", "Taehyun Cho", "Li Zhao", "Jungwoo Lee"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2605.20223"
abstract: "Latent action models (LAMs) aim to learn action-like representations from unlabeled videos by compressing frame-to-frame changes. The frames of in-the-wild videos, however, contain not only the agent's own state but exogenous state such as background clutter. Since the exogenous state introduces changes unrelated to actions, it hinders reliable latent action learning. This paper investigates this problem analytically by extending a linear LAM framework to explicitly model exogenous state. Our analysis reveals two insights: (1) minimizing the standard reconstruction objective produces latent actions that encode exogenous information of future observation; and (2) learning in a representation space that focuses on endogenous components is a key to mitigating the interference of noise. We further show that previously proposed auxiliary objectives, such as action-supervision, provably encourage latent actions to be consistent across exogenous states. These findings are validated through experiments on both linear and nonlinear LAMs, providing a unified theoretical analysis of how exogenous state hinders latent action learning and why common remedies work."
draft: false
graphLabel: "Why Latent Actions Fail"
graphDescription: "Lee et al. (2026). Analyzes latent action models learned from raw video. Minimizing reconstruction makes latent actions encode irrelevant background changes; learning in a representation focused on what the agent affects, or adding action supervision, provably helps."
graphEdges:
  - target: latent-dynamics
    label: analyzes
  - target: genie
    label: related to
---
