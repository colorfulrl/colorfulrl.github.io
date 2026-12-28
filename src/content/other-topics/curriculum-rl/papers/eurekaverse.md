---
title: "Eurekaverse: Environment Curriculum Generation via Large Language Models"
authors: ["William Liang", "Sam Wang", "Hung-Ju Wang", "Osbert Bastani", "Dinesh Jayaraman", "Yecheng Jason Ma"]
year: 2024
venue: "CoRL 2024"
arxiv: "https://arxiv.org/abs/2411.01775"
abstract: "Recent work has demonstrated that a promising strategy for teaching robots a wide range of complex skills is by training them on a curriculum of progressively more challenging environments. However, developing an effective curriculum of environment distributions currently requires significant expertise, which must be repeated for every new domain. Our key insight is that environments are often naturally represented as code. Thus, we probe whether effective environment curriculum design can be achieved and automated via code generation by large language models (LLM). In this paper, we introduce Eurekaverse, an unsupervised environment design algorithm that uses LLMs to sample progressively more challenging, diverse, and learnable environments for skill training. We validate Eurekaverse's effectiveness in the domain of quadrupedal parkour learning, in which a quadruped robot must traverse through a variety of obstacle courses. The automatic curriculum designed by Eurekaverse enables gradual learning of complex parkour skills in simulation and can successfully transfer to the real-world, outperforming manual training courses designed by humans."
graphLabel: "Eurekaverse"
graphDescription: "Liang et al. (2024). An LLM writes and evolves terrain code as a curriculum for robot-dog parkour, transferred to a real robot."
draft: false
---
