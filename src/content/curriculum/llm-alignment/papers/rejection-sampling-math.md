---
title: "Scaling Relationship on Learning Mathematical Reasoning with Large Language Models"
authors: ["Zheng Yuan", "Hongyi Yuan", "Cheng Li", "Guanting Dong", "Ke-Ming Lu", "Chuan-Qi Tan", "Chang Zhou", "Jing-Ren Zhou"]
year: 2023
venue: "arXiv 2023"
arxiv: "https://arxiv.org/abs/2308.01825"
abstract: "Mathematical reasoning is a challenging task for large language models (LLMs), while the scaling relationship of it with respect to LLM capacity is under-explored. In this paper, we investigate how the pre-training loss, supervised data amount, and augmented data amount influence the reasoning performances of a supervised LLM. We find that pre-training loss is a better indicator of the model's performance than the model's parameter count. We apply supervised fine-tuning (SFT) with different amounts of supervised data and empirically find a log-linear relation between data amount and model performance, and we find better models improve less with enlarged supervised datasets. To augment more data samples for improving model performances without any human effort, we propose to apply Rejection sampling Fine-Tuning (RFT). RFT uses supervised models to generate and collect correct reasoning paths as augmented fine-tuning datasets. We find with augmented samples containing more distinct reasoning paths, RFT improves mathematical reasoning performance more for LLMs. We also find RFT brings more improvement for less performant LLMs. Furthermore, we combine rejection samples from multiple models which push LLaMA-7B to an accuracy of 49.3\\% on GSM8K which outperforms the supervised fine-tuning (SFT) accuracy of 35.9\\% significantly."
graphLabel: "Scaling Math Reasoning"
graphDescription: "Yuan et al. (2023). Khảo sát hiệu quả dữ liệu khi train toán, đề xuất lọc mẫu bằng đáp án đúng."
draft: false
---
