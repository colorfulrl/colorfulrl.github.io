---
title: "RAFT: Reward rAnked FineTuning for Generative Foundation Model Alignment"
authors: ["Hanze Dong", "Wei Xiong", "Deepanshu Goyal", "Yi-Han Zhang", "Winnie Chow", "Rui Pan", "Shizhe Diao", "Jipeng Zhang", "Kashun Shum", "T. Zhang"]
year: 2023
venue: "TMLR 2023"
arxiv: "https://arxiv.org/abs/2304.06767"
abstract: "Generative foundation models are susceptible to implicit biases that can arise from extensive unsupervised training data. Such biases can produce suboptimal samples, skewed outcomes, and unfairness, with potentially serious consequences. Consequently, aligning these models with human ethics and preferences is an essential step toward ensuring their responsible and effective deployment in real-world applications. Prior research has primarily employed Reinforcement Learning from Human Feedback (RLHF) to address this problem, where generative models are fine-tuned with RL algorithms guided by a human-feedback-informed reward model. However, the inefficiencies and instabilities associated with RL algorithms frequently present substantial obstacles to the successful alignment, necessitating the development of a more robust and streamlined approach. To this end, we introduce a new framework, Reward rAnked FineTuning (RAFT), designed to align generative models effectively. Utilizing a reward model and a sufficient number of samples, our approach selects the high-quality samples, discarding those that exhibit undesired behavior, and subsequently enhancing the model by fine-tuning on these filtered samples. Our studies show that RAFT can effectively improve the model performance in both reward learning and other automated metrics in both large language models and diffusion models."
graphLabel: "RAFT"
graphDescription: "Dong et al. (2023). Lọc mẫu theo reward rồi fine-tune lại, không cần vòng RL."
draft: false
---
