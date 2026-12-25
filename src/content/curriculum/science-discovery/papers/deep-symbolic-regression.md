---
title: "Deep symbolic regression: Recovering mathematical expressions from data via risk-seeking policy gradients"
authors: ["Brenden K. Petersen", "Mikel Landajuela", "T. Nathan Mundhenk", "Claudio P. Santiago", "Soo K. Kim", "Joanne T. Kim"]
year: 2021
venue: "ICLR 2021"
arxiv: "https://arxiv.org/abs/1912.04871"
abstract: "Discovering the underlying mathematical expressions describing a dataset is a core challenge for artificial intelligence. This is the problem of symbolic regression. Despite recent advances in training neural networks to solve complex tasks, deep learning approaches to symbolic regression are underexplored. We propose a framework that leverages deep learning for symbolic regression via a simple idea: use a large model to search the space of small models. Specifically, we use a recurrent neural network to emit a distribution over tractable mathematical expressions and employ a novel risk-seeking policy gradient to train the network to generate better-fitting expressions. Our algorithm outperforms several baseline methods (including Eureqa, the gold standard for symbolic regression) in its ability to exactly recover symbolic expressions on a series of benchmark problems, both with and without added noise. More broadly, our contributions include a framework that can be applied to optimize hierarchical, variable-length objects under a black-box performance metric, with the ability to incorporate constraints in situ, and a risk-seeking policy gradient formulation that optimizes for best-case performance instead of expected performance."
graphLabel: "Deep Symbolic Regression"
graphDescription: "Petersen et al. (2021, ICLR). RNN sinh biểu thức toán khớp dữ liệu, train bằng risk-seeking policy gradient: tối ưu nhóm kết quả tốt nhất thay vì trung bình. Ý tưởng hợp với mọi bài toán \"chỉ cần một lời giải xuất sắc\"."
draft: false
---
