---
title: "Self-Rewarding Language Models"
authors: ["Weizhe Yuan", "Richard Yuanzhe Pang", "Kyunghyun Cho", "Xian Li", "Sainbayar Sukhbaatar", "Jing Xu", "Jason Weston"]
year: 2024
venue: "ICML 2024"
arxiv: "https://arxiv.org/abs/2401.10020"
abstract: "We posit that to achieve superhuman agents, future models require superhuman feedback in order to provide an adequate training signal. Current approaches commonly train reward models from human preferences, which may then be bottlenecked by human performance level, and secondly these separate frozen reward models cannot then learn to improve during LLM training. In this work, we study Self-Rewarding Language Models, where the language model itself is used via LLM-as-a-Judge prompting to provide its own rewards during training. We show that during Iterative DPO training that not only does instruction following ability improve, but also the ability to provide high-quality rewards to itself. Fine-tuning Llama 2 70B on three iterations of our approach yields a model that outperforms many existing systems on the AlpacaEval 2.0 leaderboard, including Claude 2, Gemini Pro, and GPT-4 0613. While there is much left still to explore, this work opens the door to the possibility of models that can continually improve in both axes."
graphLabel: "Self-Rewarding LMs"
graphDescription: "Yuan et al. (2024, ICML). Model tự chấm điểm câu trả lời của chính mình rồi train tiếp bằng Iterative DPO. Khả năng làm theo chỉ dẫn và khả năng chấm điểm cùng cải thiện qua ba vòng."
draft: false
---
