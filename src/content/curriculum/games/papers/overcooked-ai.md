---
title: "On the Utility of Learning about Humans for Human-AI Coordination"
authors: ["Micah Carroll", "Rohin Shah", "Mark K. Ho", "Thomas L. Griffiths", "Sanjit A. Seshia", "Pieter Abbeel", "Anca Dragan"]
year: 2019
venue: "NeurIPS 2019"
arxiv: "https://arxiv.org/abs/1910.05789"
abstract: "While we would like agents that can coordinate with humans, current algorithms such as self-play and population-based training create agents that can coordinate with themselves. Agents that assume their partner to be optimal or similar to them can converge to coordination protocols that fail to understand and be understood by humans. To demonstrate this, we introduce a simple environment that requires challenging coordination, based on the popular game Overcooked, and learn a simple model that mimics human play. We evaluate the performance of agents trained via self-play and population-based training. These agents perform very well when paired with themselves, but when paired with our human model, they are significantly worse than agents designed to play with the human model. An experiment with a planning algorithm yields the same conclusion, though only when the human-aware planner is given the exact human model that it is playing with. A user study with real humans shows this pattern as well, though less strongly. Qualitatively, we find that the gains come from having the agent adapt to the human's gameplay. Given this result, we suggest several approaches for designing agents that learn about humans in order to better coordinate with them. Code is available at https://github.com/HumanCompatibleAI/overcooked_ai."
graphLabel: "Overcooked-AI"
graphDescription: "Carroll et al. (2019, NeurIPS). Agent giỏi self-play vẫn phối hợp kém với người, vì nó ngầm coi đồng đội là chính nó. Train cùng model người thật thì tốt hơn. Tạo ra benchmark Overcooked nổi tiếng."
draft: false
---
