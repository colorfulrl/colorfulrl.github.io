---
title: "Learning Latent Action World Models in the Wild"
authors: ["Quentin Garrido", "Tushar Nagarajan", "Basile Terver", "Nicolas Ballas", "Yann LeCun", "Michael Rabbat"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=HDf5semiaB"
abstract: "Agents that can reason and plan in the real world must be able to predict the consequences of their actions. World models possess this capability but require action annotations that can be complex to obtain at scale. Latent action models address this issue by learning an action space from videos alone. Our work studies the training of latent action world models on in-the-wild videos, expanding the scope of existing works that focus on simple robotics simulations, video games, or manipulation data. While diverse videos enable modeling richer actions, they introduce challenges of environmental noise and lack of a common embodiment across videos. To address these, we carefully study the design and evaluation of latent actions. We find that constrained continuous latent actions are better suited for complex in-the-wild videos, compared to vector quantization. For example, actions specific to in-the-wild videos such as humans entering the room, can be modeled and then transferred across videos. However, in the absence of a common embodiment, learned latent actions are localized in space, relative to the camera. Nonetheless, we are able to train a controller that maps known actions to latent ones, allowing us to use latent actions as a universal interface to solve planning tasks on par with action-conditioned baselines."
draft: false
graphLabel: "Latent Actions in the Wild"
graphDescription: "Garrido et al. (2026). Trains latent action world models on uncurated real-world videos. Constrained continuous latent actions work better than vector-quantized ones for complex scenes, and the learned actions can be transferred across videos."
graphEdges:
  - target: world-models-concept
    label: instance of
  - target: genie
    label: related to
  - target: why-latent-actions-fail
    label: related to
---
