---
title: "Constrained Auto-Bidding via Generative Response Modeling"
authors: ["Eunseok Yang", "Xingdong Zuo", "Kyung-Min Kim"]
year: 2026
venue: "KDD 2026"
arxiv: "https://arxiv.org/abs/2605.27811"
abstract: "Auto-bidding systems aim to maximize advertiser value over long horizons under budget constraints and ratio targets such as cost-per-acquisition, yet future traffic and auction dynamics are non-stationary and uncertain. Existing approaches face distinct limitations: control-based pacing reacts to deviations but cannot anticipate future conditions, while RL and generative methods fold constraints into reward signals, obscuring violations and degrading under distribution shift. We shift the learning target from actions to responses with the Generative Response Model (GRM), a history-conditioned sequence model that jointly predicts future traffic volume and horizon-aggregate cost/value curves as functions of a single bid multiplier. We show that under mild monotonicity conditions, the optimality gap relative to full per-tick control is bounded by the dispersion of per-tick marginal value-per-cost. Given predicted responses, a lightweight analytic controller enforces each active constraint via a 1D root-finding step. We prove this controller is exact for the single-multiplier problem and bound constraint violations under receding-horizon replanning in terms of prediction error. Experiments on AuctionNet show that GRM improves constraint stability and overall score compared to existing baselines."
graphLabel: "Response Modelling"
graphDescription: "Yang et al. (2026). Predicts how traffic, cost and value respond to a bid multiplier, then lets a small controller enforce the constraints."
draft: false
---
