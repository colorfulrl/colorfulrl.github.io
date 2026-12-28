---
title: "A General Language Assistant as a Laboratory for Alignment"
authors: ["Amanda Askell", "Yuntao Bai", "Anna Chen", "Dawn Drain", "Deep Ganguli", "T. Henighan", "Andy Jones", "Nicholas Joseph", "B. Mann", "Nova DasSarma", "Nelson Elhage", "Zac Hatfield-Dodds", "Danny Hernandez", "Jackson Kernion", "Kamal Ndousse", "Catherine Olsson", "D. Amodei", "Tom B. Brown", "Jack Clark", "Sam McCandlish", "C. Olah", "Jared Kaplan"]
year: 2021
venue: "arXiv 2021"
arxiv: "https://arxiv.org/abs/2112.00861"
abstract: "Given the broad capabilities of large language models, it should be possible to work towards a general-purpose, text-based assistant that is aligned with human values, meaning that it is helpful, honest, and harmless. As an initial foray in this direction we study simple baseline techniques and evaluations, such as prompting. We find that the benefits from modest interventions increase with model size, generalize to a variety of alignment evaluations, and do not compromise the performance of large models. Next we investigate scaling trends for several training objectives relevant to alignment, comparing imitation learning, binary discrimination, and ranked preference modeling. We find that ranked preference modeling performs much better than imitation learning, and often scales more favorably with model size. In contrast, binary discrimination typically performs and scales very similarly to imitation learning. Finally we study a `preference model pre-training' stage of training, with the goal of improving sample efficiency when finetuning on human preferences."
draft: false
graphLabel: "Lab for Alignment"
graphDescription: "Studies baseline alignment techniques and preference model pretraining on a general language assistant."
graphEdges:
  - target: rlhf
    label: motivates
---
