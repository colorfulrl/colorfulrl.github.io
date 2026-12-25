---
title: "STaR: Bootstrapping Reasoning With Reasoning"
authors: ["Eric Zelikman", "Yuhuai Wu", "Jesse Mu", "Noah D. Goodman"]
year: 2022
venue: "NeurIPS 2022"
arxiv: "https://arxiv.org/abs/2203.14465"
abstract: "Generating step-by-step \"chain-of-thought\" rationales improves language model performance on complex reasoning tasks like mathematics or commonsense question-answering. However, inducing language model rationale generation currently requires either constructing massive rationale datasets or sacrificing accuracy by using only few-shot inference. We propose a technique to iteratively leverage a small number of rationale examples and a large dataset without rationales, to bootstrap the ability to perform successively more complex reasoning. This technique, the \"Self-Taught Reasoner\" (STaR), relies on a simple loop: generate rationales to answer many questions, prompted with a few rationale examples; if the generated answers are wrong, try again to generate a rationale given the correct answer; fine-tune on all the rationales that ultimately yielded correct answers; repeat. We show that STaR significantly improves performance on multiple datasets compared to a model fine-tuned to directly predict final answers, and performs comparably to fine-tuning a 30× larger state-of-the-art language model on CommensenseQA. Thus, STaR lets a model improve itself by learning from its own generated reasoning."
graphLabel: "STaR"
graphDescription: "Zelikman et al. (2022, NeurIPS). Model tự sinh lời giải, giữ những lời giải ra đáp án đúng rồi fine-tune lại, lặp nhiều vòng. Ý tưởng tự cải thiện từ reward kiểm chứng được, trước thời R1."
draft: false
---
