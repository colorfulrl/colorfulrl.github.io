---
title: "ProgPrompt: Generating Situated Robot Task Plans using Large Language Models"
authors: ["Ishika Singh", "Valts Blukis", "Arsalan Mousavian", "Ankit Goyal", "Dan-Fei Xu", "Jonathan Tremblay", "D. Fox", "Jesse Thomason", "Animesh Garg"]
year: 2022
venue: "ICRA 2022"
arxiv: "https://arxiv.org/abs/2209.11302"
abstract: "Task planning can require defining myriad domain knowledge about the world in which a robot needs to act. To ameliorate that effort, large language models (LLMs) can be used to score potential next actions during task planning, and even generate action sequences directly, given an instruction in natural language with no additional domain information. However, such methods either require enumerating all possible next steps for scoring, or generate free-form text that may contain actions not possible on a given robot in its current context. We present a programmatic LLM prompt structure that enables plan generation functional across situated environments, robot capabilities, and tasks. Our key insight is to prompt the LLM with program-like specifications of the available actions and objects in an environment, as well as with example programs that can be executed. We make concrete recommendations about prompt structure and generation constraints through ablation experiments, demonstrate state of the art success rates in VirtualHome household tasks, and deploy our method on a physical robot arm for tabletop tasks. Website at progprompt.github.io"
graphLabel: "ProgPrompt"
graphDescription: "Singh et al. (2022). LLM sinh kế hoạch cho robot dưới dạng chương trình, biết rõ hành động và vật thể có sẵn."
draft: false
---
