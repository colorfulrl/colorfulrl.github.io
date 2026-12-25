---
title: "Deep Reinforcement Learning in Large Discrete Action Spaces"
authors: ["Gabriel Dulac-Arnold", "Richard Evans", "Hado van Hasselt", "Peter Sunehag", "Timothy Lillicrap", "Jonathan Hunt", "Timothy Mann", "Theophane Weber", "Thomas Degris", "Ben Coppin"]
year: 2015
venue: "arXiv 2015"
arxiv: "https://arxiv.org/abs/1512.07679"
abstract: "Being able to reason in an environment with a large number of discrete actions is essential to bringing reinforcement learning to a larger class of problems. Recommender systems, industrial plants and language models are only some of the many real-world tasks involving large numbers of discrete actions for which current methods are difficult or even often impossible to apply. An ability to generalize over the set of actions as well as sub-linear complexity relative to the size of the set are both necessary to handle such tasks. Current approaches are not able to provide both of these, which motivates the work in this paper. Our proposed approach leverages prior information about the actions to embed them in a continuous space upon which it can generalize. Additionally, approximate nearest-neighbor methods allow for logarithmic-time lookup complexity relative to the number of actions, which is necessary for time-wise tractable training. This combined approach allows reinforcement learning methods to be applied to large-scale learning problems previously intractable with current methods. We demonstrate our algorithm's abilities on a series of tasks having up to one million actions."
graphLabel: "Wolpertinger"
graphDescription: "Dulac-Arnold et al. (2015). Hệ gợi ý có hàng triệu item là hàng triệu hành động. Policy xuất vector liên tục, tìm item gần nhất rồi để critic chọn, nên chi phí tra cứu chỉ tăng theo logarit."
draft: false
---
