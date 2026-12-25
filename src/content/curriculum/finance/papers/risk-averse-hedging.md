---
title: "Option Hedging with Risk Averse Reinforcement Learning"
authors: ["Edoardo Vittori", "Michele Trapletti", "Marcello Restelli"]
year: 2020
venue: "ACM ICAIF 2020"
arxiv: "https://arxiv.org/abs/2010.12245"
abstract: "In this paper we show how risk-averse reinforcement learning can be used to hedge options. We apply a state-of-the-art risk-averse algorithm: Trust Region Volatility Optimization (TRVO) to a vanilla option hedging environment, considering realistic factors such as discrete time and transaction costs. Realism makes the problem twofold: the agent must both minimize volatility and contain transaction costs, these tasks usually being in competition. We use the algorithm to train a sheaf of agents each characterized by a different risk aversion, so to be able to span an efficient frontier on the volatility-p&l space. The results show that the derived hedging strategy not only outperforms the Black & Scholes delta hedge, but is also extremely robust and flexible, as it can efficiently hedge options with different characteristics and work on markets with different behaviors than what was used in training."
graphLabel: "Risk-Averse Hedging"
graphDescription: "Vittori et al. (2020, ICAIF). Hedge quyền chọn bằng RL ngại rủi ro (TRVO), điều chỉnh được mức ngại rủi ro để vẽ cả đường biên hiệu quả. Vượt delta hedge Black-Scholes và bền khi thị trường khác lúc train."
draft: false
---
