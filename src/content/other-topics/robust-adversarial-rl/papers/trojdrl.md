---
title: "TrojDRL: Trojan Attacks on Deep Reinforcement Learning Agents"
authors: ["Panagiota Kiourti", "Kacper Wardega", "Susmit Jha", "Wenchao Li"]
year: 2019
venue: "arXiv 2019"
arxiv: "https://arxiv.org/abs/1903.06638"
abstract: "Recent work has identified that classification models implemented as neural networks are vulnerable to data-poisoning and Trojan attacks at training time. In this work, we show that these training-time vulnerabilities extend to deep reinforcement learning (DRL) agents and can be exploited by an adversary with access to the training process. In particular, we focus on Trojan attacks that augment the function of reinforcement learning policies with hidden behaviors. We demonstrate that such attacks can be implemented through minuscule data poisoning (as little as 0.025% of the training data) and in-band reward modification that does not affect the reward on normal inputs. The policies learned with our proposed attack approach perform imperceptibly similar to benign policies but deteriorate drastically when the Trojan is triggered in both targeted and untargeted settings. Furthermore, we show that existing Trojan defense mechanisms for classification tasks are not effective in the reinforcement learning setting."
graphLabel: "TrojDRL"
graphDescription: "Kiourti et al. (2019). Backdoor attacks: poisoning a tiny fraction of training data plants a trigger in the policy."
draft: false
---
