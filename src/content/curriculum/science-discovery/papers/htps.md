---
title: "HyperTree Proof Search for Neural Theorem Proving"
authors: ["Guillaume Lample", "Marie-Anne Lachaux", "Thibaut Lavril", "Xavier Martinet", "Amaury Hayat", "Gabriel Ebner", "Aurélien Rodriguez", "Timothée Lacroix"]
year: 2022
venue: "NeurIPS 2022"
arxiv: "https://arxiv.org/abs/2205.11491"
abstract: "We propose an online training procedure for a transformer-based automated theorem prover. Our approach leverages a new search algorithm, HyperTree Proof Search (HTPS), inspired by the recent success of AlphaZero. Our model learns from previous proof searches through online training, allowing it to generalize to domains far from the training distribution. We report detailed ablations of our pipeline's main components by studying performance on three environments of increasing complexity. In particular, we show that with HTPS alone, a model trained on annotated proofs manages to prove 65.4% of a held-out set of Metamath theorems, significantly outperforming the previous state of the art of 56.5% by GPT-f. Online training on these unproved theorems increases accuracy to 82.6%. With a similar computational budget, we improve the state of the art on the Lean-based miniF2F-curriculum dataset from 31% to 42% proving accuracy."
graphLabel: "HyperTree Proof Search"
graphDescription: "Lample et al. (2022, NeurIPS). Tìm kiếm kiểu AlphaZero trên siêu cây chứng minh, học online từ các lần thử trước. Đạt 82,6% trên tập Metamath, so với 56,5% của kỷ lục trước đó."
draft: false
---
