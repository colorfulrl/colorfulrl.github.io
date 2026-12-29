---
title: "Intentional Updates for Streaming Reinforcement Learning"
authors: ["Arsalan Sharifnassab", "Mohamed Elsayed", "Kris De Asis", "Rupam Mahmood", "Rich Sutton"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=K9lUSMMI0h"
abstract: "In gradient-based learning, a step size chosen in parameter units does not produce a predictable per-step change in function output. This often leads to instability in the streaming setting (i.e., batch size=1), where stochasticity is not averaged out and update magnitudes can momentarily become arbitrarily big or small. Instead, we propose intentional updates: first specify the intended outcome of an update and then solve for the step size that approximately achieves it. This strategy has precedent in online supervised linear regression via Normalized Least Mean Squares (NLMS) algorithm, which selects a step size to yield a specified change in the function output proportional to the current error. We extend this principle to streaming deep reinforcement learning by defining appropriate intended outcomes: Intentional TD aims for a fixed fractional reduction of the TD error, and Intentional Policy Gradient aims for a bounded per-step change in the policy, limiting local KL divergence. We propose practical algorithms combining eligibility traces and diagonal scaling. Empirically, these methods yield state-of-the-art streaming performance, frequently performing on par with batch and replay-buffer approaches."
draft: false
graphLabel: "Intentional Updates"
graphDescription: "Sharifnassab et al. (2026). For learning from one sample at a time: decide first what an update should achieve, such as a fixed fraction of TD-error reduction or a bounded policy change, then solve for the step size that does it."
graphEdges:
  - target: streaming-deep-rl
    label: extends
  - target: adaptive-eligibility-traces
    label: related to
  - target: temporal-difference
    label: uses
---
