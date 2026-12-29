---
title: "Breaking the Performance Ceiling in Reinforcement Learning requires Inference Strategies"
authors: ["Felix Chalumeau", "Daniel Rajaonarivonivelomanantsoa", "Ruan John de Kock", "Juan Formanek", "Sasha Abramowitz", "Omayma Mahjoub", "Wiem Khlifi", "Simon Du Toit", "Louay Nessir", "Refiloe Shabe", "Arnol Fokam", "Siddarth Singh", "Ulrich Armel Mbou Sob", "Arnu Pretorius"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://arxiv.org/abs/2505.21236"
abstract: "Reinforcement learning (RL) systems have countless applications, from energy-grid management to protein design. However, such real-world scenarios are often extremely difficult, combinatorial in nature, and require complex coordination between multiple agents. This level of complexity can cause even state-of-the-art RL systems, trained until convergence, to hit a performance ceiling which they are unable to break out of with zero-shot inference. Meanwhile, many digital or simulation-based applications allow for an inference phase that utilises a specific time and compute budget to explore multiple attempts before outputting a final solution. In this work, we show that such an inference phase employed at execution time, and the choice of a corresponding inference strategy, are key to breaking the performance ceiling observed in complex multi-agent RL problems. Our main result is striking: we can obtain up to a 126% and, on average, a 45% improvement over the previous state-of-the-art across 17 tasks, using only a couple seconds of extra wall-clock time during execution. We also demonstrate promising compute scaling properties, supported by over 60k experiments, making it the largest study on inference strategies for complex RL to date. We make all of our experimental data and code available."
draft: false
graphLabel: "Inference Strategies"
graphDescription: "Chalumeau et al. (2025). Spending a few seconds of search at execution time breaks the zero-shot performance ceiling, with up to 126% gains across 17 multi-agent tasks."
graphEdges:
  - target: multi-agent-rl
    label: addresses
  - target: sable-marl
    label: related to
---
