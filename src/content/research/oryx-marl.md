---
title: "Oryx: a Scalable Sequence Model for Many-Agent Coordination in Offline MARL"
authors: ["Juan Formanek", "Omayma Mahjoub", "Louay Nessir", "Sasha Abramowitz", "Ruan John de Kock", "Wiem Khlifi", "Daniel Rajaonarivonivelomanantsoa", "Simon Du Toit", "Arnol Fokam", "Siddarth Singh", "Ulrich Armel Mbou Sob", "Felix Chalumeau", "Arnu Pretorius"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=XzXGqoUNUa"
abstract: "A key challenge in offline multi-agent reinforcement learning (MARL) is achieving effective many-agent multi-step coordination in complex environments. In this work, we propose Oryx, a novel algorithm for offline cooperative MARL to directly address this challenge. Oryx adapts the recently proposed retention-based architecture Sable and combines it with a sequential form of implicit constraint Q-learning (ICQ), to develop a novel offline autoregressive policy update scheme. This allows Oryx to solve complex coordination challenges while maintaining temporal coherence over long trajectories. We evaluate Oryx across a diverse set of benchmarks from prior works—SMAC, RWARE, and Multi-Agent MuJoCo—covering tasks of both discrete and continuous control, varying in scale and difficulty. Oryx achieves state-of-the-art performance on more than 80% of the 65 tested datasets, outperforming prior offline MARL methods and demonstrating robust generalisation across domains with many agents and long horizons. Finally, we introduce new datasets to push the limits of many-agent coordination in offline MARL, and demonstrate Oryx's superior ability to scale effectively in such settings."
draft: false
graphLabel: "Oryx"
graphDescription: "Formanek et al. (2025). Combines the Sable architecture with sequential implicit constraint Q-learning, coordinating many agents from offline data."
graphEdges:
  - target: sable-marl
    label: extends
  - target: offline-rl
    label: addresses
  - target: multi-agent-rl
    label: addresses
  - target: smac
    label: evaluated on
---
