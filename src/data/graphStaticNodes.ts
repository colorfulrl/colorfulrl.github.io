// Static backbone of the research graph: everything except papers.
// Papers are driven from src/content/research/*.md (see buildResearchGraph.ts).
// Adding a new non-paper node: append to the arrays below.
// Adding a new paper: create src/content/research/<id>.md with graphEdges frontmatter.

// Rainbow order: topic → approach → concept → architecture → algorithm → paper → benchmark
export type NodeType =
  | "topic" // R  broad research area
  | "approach" // O  high-level methodological paradigm
  | "concept" // Y  abstract theoretical idea
  | "architecture" // G  concrete model / neural-net structure
  | "algorithm" // C  specific optimization / planning procedure
  | "paper" // I  academic paper or textbook
  | "benchmark"; // V  evaluation environment / dataset

export interface GraphNode {
  id: string;
  type: NodeType;
  label: string;
  description: string;
  slug?: string;
}

export interface GraphEdge {
  source: string;
  target: string;
  label: string;
}

export const GRAPH_STATIC_NODES: GraphNode[] = [
  // ── Topics (R) ──────────────────────────────────────────────────
  {
    id: "rl",
    type: "topic",
    label: "Reinforcement Learning",
    description:
      "Agent learns to act by maximizing cumulative reward through interaction with an environment.",
  },

  // ── Approaches (O) ──────────────────────────────────────────────
  {
    id: "model-free-rl",
    type: "approach",
    label: "Model-Free RL",
    description:
      "Learns directly from environment interaction without building an explicit model. Simpler but sample-hungry.",
  },
  {
    id: "model-based-rl",
    type: "approach",
    label: "Model-Based RL",
    description:
      "Learns a world model and uses it for planning or synthetic data generation.",
  },
  {
    id: "value-based",
    type: "approach",
    label: "Value-Based",
    description:
      "Learns V(s) or Q(s,a) and derives a policy implicitly. Examples: Q-learning, DQN.",
  },
  {
    id: "policy-gradient",
    type: "approach",
    label: "Policy Gradient",
    description:
      "Directly optimizes policy parameters via gradient of expected return. Foundation of REINFORCE, PPO, SAC.",
  },

  // ── Concepts (Y) ────────────────────────────────────────────────
  {
    id: "world-models-concept",
    type: "concept",
    label: "World Models",
    description:
      "The idea of a learned model that predicts future states in latent space, letting the agent plan or 'dream' without real interaction.",
  },
  {
    id: "latent-dynamics",
    type: "concept",
    label: "Latent Dynamics",
    description:
      "Modeling environment transitions in a compact latent space rather than raw pixels — more efficient and easier to learn.",
  },
  {
    id: "pomdp",
    type: "concept",
    label: "POMDP",
    description:
      "Partially Observable MDP — the agent sees only partial observations, not the true state (e.g. one Atari frame hides velocity). Solving it requires memory or inferring a belief over the hidden state. The formalism behind recurrent policies and world models.",
  },
  {
    id: "belief-state",
    type: "concept",
    label: "Belief State",
    description:
      "The way to solve a POMDP: instead of the unknown true state, the agent maintains a posterior distribution (belief) over states, and acting on this belief is itself an MDP. RSSM's stochastic latent is a learned belief over state; VariBAD's posterior is a belief over the task.",
  },
  {
    id: "contextual-mdp",
    type: "concept",
    label: "Contextual MDP",
    description:
      "A family of MDPs sharing structure but differing by a context variable c that sets the dynamics/reward. When c is hidden it must be inferred — this is exactly meta-RL (context = task) and procedurally-generated environments (context = level seed).",
  },
  {
    id: "bamdp",
    type: "concept",
    label: "Bayes-Adaptive MDP",
    description:
      "Augments the state with a posterior (belief) over the unknown MDP/task, so the Bayes-optimal policy on this augmented state automatically trades off exploration and exploitation. The formal bridge between belief-state (the posterior) and contextual-mdp (the unknown task); VariBAD approximates its solution, BAMCP plans in it.",
  },
  {
    id: "block-mdp",
    type: "concept",
    label: "Block MDP",
    description:
      "Rich, high-dimensional observations emitted from a small set of latent states, where each observation decodes to exactly one latent state (block structure). The formal setting for provably-efficient representation learning and exploration from pixels — more tractable than a general POMDP because observations are decodable.",
  },
  {
    id: "decoder-free",
    type: "concept",
    label: "Decoder-Free",
    description:
      "Learning a latent world model WITHOUT a pixel-reconstruction objective. Reconstruction wastes capacity on task-irrelevant visual detail and breaks under distractors, so decoder-free methods train the latent via self-prediction of value+actions (MuDreamer), redundancy reduction à la Barlow Twins (R2-Dreamer), or JEPA-style continuous-deterministic prediction (Dreamer-CDP) — usually trading reconstruction for an internal regularizer that prevents representation collapse.",
  },
  {
    id: "causal-rl",
    type: "concept",
    label: "Causal RL",
    description:
      "Embedding causal knowledge (structure, confounders, counterfactuals) into RL — formalized as (M, G): an RL setting M (MDP/POMDP/bandit/DTR) plus causal information G. A cross-cutting lens rather than a rival of model-free/based: it spans deconfounded offline RL, causal world models, invariant state abstraction, causal imitation, and causal bandits, targeting sample efficiency, generalization, and interpretability.",
  },
  {
    id: "llm-for-rl",
    type: "concept",
    label: "LLM-Guided RL",
    description:
      "Placing a pre-trained large language model INSIDE the RL loop — as policy/optimizer proposing parameter updates from linguistic + numerical context (ProPS), as a reward designer, as a planner, or as an exploration prior. The opposite direction of RLHF (which uses RL to align an LLM): here the LLM is a component that guides the RL agent, injecting semantic prior knowledge and in-context reasoning beyond scalar rewards.",
  },
  {
    id: "plasticity",
    type: "concept",
    label: "Plasticity Loss",
    description:
      "A network's progressive loss of its ability to fit new targets when trained on the non-stationary data of deep RL — the agent keeps capacity but stops learning. A unifying root cause behind scaling failures, overestimation bias, and weak exploration. Manifests as measurable pathologies: dormant/saturated neurons, feature-rank collapse, growing parameter norms, gradient pathologies. Mitigated by resets (primacy bias, ReDo, plasticity injection), normalization (LayerNorm, SpectralNorm), and categorical losses. The plasticity side of the plasticity-stability dilemma (the stability side is catastrophic forgetting in continual RL).",
  },

  // ── Architectures (G) ───────────────────────────────────────────
  {
    id: "actor-critic",
    type: "architecture",
    label: "Actor-Critic",
    description:
      "Structural pattern combining a policy network (actor) and a value network (critic) to reduce variance while keeping bias low.",
  },
  {
    id: "rssm",
    type: "architecture",
    label: "RSSM",
    description:
      "Recurrent State Space Model — deterministic GRU hidden state plus stochastic Gaussian latent for probabilistic belief over world state.",
  },

  // ── Algorithms (C) ──────────────────────────────────────────────
  {
    id: "cem",
    type: "algorithm",
    label: "CEM",
    description:
      "Cross-Entropy Method — iteratively samples action sequences, selects top-k, and refits a Gaussian. Used for latent-space planning in PlaNet.",
  },
  {
    id: "cma-es",
    type: "algorithm",
    label: "CMA-ES",
    description:
      "Covariance Matrix Adaptation Evolution Strategy — derivative-free optimizer. Used by the original World Models paper to train the controller.",
  },
  {
    id: "sarsa",
    type: "algorithm",
    label: "SARSA",
    description:
      "On-policy TD control, named after the five values in each update: S, A, R, S′, A′. Its target uses the action the agent will actually take next, exploration included, where Q-learning takes the best one. On the cliff-walking task it therefore learns the safer path.",
  },

  // ── Benchmarks (V) ──────────────────────────────────────────────
  {
    id: "atari",
    type: "benchmark",
    label: "Atari",
    description:
      "Atari 2600 game suite — canonical pixel-based benchmark for discrete-action RL algorithms (DQN, PPO, Rainbow…).",
  },
  {
    id: "dm-control",
    type: "benchmark",
    label: "DMControl",
    description:
      "DeepMind Control Suite — continuous control tasks (pixels or proprioceptive state). Standard benchmark for model-based methods.",
  },
  {
    id: "mujoco",
    type: "benchmark",
    label: "MuJoCo",
    description:
      "MuJoCo physics simulator — standard continuous-control benchmark for policy gradient and actor-critic algorithms (DDPG, TD3, SAC, PPO…).",
  },
  {
    id: "d4rl",
    type: "benchmark",
    label: "D4RL",
    description:
      "Datasets for Deep Data-Driven RL — offline RL benchmark with fixed datasets of varying quality (expert, medium, random) across locomotion and manipulation tasks.",
  },
  {
    id: "minecraft",
    type: "benchmark",
    label: "Minecraft",
    description:
      "Open-world survival game used as long-horizon planning benchmark. Dreamer v4 proposes the diamonds-from-offline-data challenge: obtaining diamonds without any environment interaction.",
  },
  {
    id: "crafter",
    type: "benchmark",
    label: "Crafter",
    description:
      "2D survival benchmark (Hafner, 2022) with 22 diverse achievements spanning resource gathering, crafting, and combat. Tests generalization across skills; used by DreamerV3, EMERALD, DyMoDreamer.",
  },
  {
    id: "smac",
    type: "benchmark",
    label: "SMAC",
    description:
      "StarCraft Multi-Agent Challenge — decentralized unit micromanagement scenarios on StarCraft II. The standard cooperative MARL benchmark; used by QMIX, COMA, MAPPO under partial observability.",
  },
  {
    id: "safety-gym",
    type: "benchmark",
    label: "Safety Gym",
    description:
      "OpenAI benchmark suite of constrained robot navigation tasks (Ray et al., 2019) where the agent earns reward but must limit cost from entering hazards. Standard testbed for Safe RL / CMDP algorithms.",
  },
  {
    id: "urlb",
    type: "benchmark",
    label: "URLB",
    description:
      "Unsupervised Reinforcement Learning Benchmark (Laskin et al., 2021) — two phases: reward-free pretraining, then downstream adaptation with extrinsic rewards. 12 continuous-control tasks over 3 DMControl domains; ships 8 unsupervised RL baselines for fair comparison.",
  },
  {
    id: "meta-world",
    type: "benchmark",
    label: "Meta-World",
    description:
      "Benchmark of 50 distinct simulated robotic-manipulation tasks on a Sawyer arm (Yu et al., 2019), with ML1/ML10/ML45 meta-RL splits and MT10/MT50 multi-task splits. The standard testbed for broad-distribution meta-RL and multi-task learning.",
  },
  {
    id: "minigrid",
    type: "benchmark",
    label: "MiniGrid",
    description:
      "Procedurally-generated gridworld navigation tasks with sparse rewards (Chevalier-Boisvert et al.) — each episode gives a fresh layout, so a state is rarely seen twice. The standard testbed for exploration in procedurally-generated environments (RIDE, BeBold, NovelD, RE3); often paired with NetHack/MiniHack.",
  },
  {
    id: "ogbench",
    type: "benchmark",
    label: "OGBench",
    description:
      "Offline Goal-Conditioned RL Benchmark (Park et al., 2025) — diverse, challenging locomotion and manipulation tasks (antmaze, humanoidmaze, cube, scene, puzzle) in state and pixel form, designed to stress trajectory stitching and multimodality where D4RL has saturated. Single-task reward variants are used for standard offline RL (FQL, RQL).",
  },
  {
    id: "procgen",
    type: "benchmark",
    label: "Procgen",
    description:
      "16 procedurally-generated game-like environments (Cobbe et al., 2020) where each episode draws a fresh level from a huge distribution — the standard zero-shot generalization testbed: train on N levels, test on held-out levels from the same distribution.",
  },
  {
    id: "carl",
    type: "benchmark",
    label: "CARL",
    description:
      "Context-Adaptive RL benchmark (Benjamins et al., 2021) — takes classic-control, physics, and game environments and exposes their underlying physical/dynamics parameters (gravity, friction, pole length, ...) as an explicit, controllable context vector, directly instantiating the Contextual MDP formalism for measuring generalization across dynamics, not just across level layouts.",
  },

  // ── New Approaches (O) ──────────────────────────────────────────
  {
    id: "distributional-rl",
    type: "approach",
    label: "Distributional RL",
    description:
      "Models the full distribution of returns Z(s,a) rather than just its expectation, enabling risk-sensitive policies and a richer training signal.",
  },
  {
    id: "exploration",
    type: "approach",
    label: "Exploration",
    description:
      "Methods for visiting under-explored states: count-based bonuses, curiosity, random distillation, or explicit return-to-state strategies.",
  },
  {
    id: "offline-rl",
    type: "approach",
    label: "Offline RL",
    description:
      "Learns effective policies from a fixed, pre-collected dataset without any further environment interaction — requires handling distributional shift.",
  },
  {
    id: "hierarchical-rl",
    type: "approach",
    label: "Hierarchical RL",
    description:
      "Decomposes tasks into multiple levels of abstraction, with higher levels setting subgoals and lower levels executing them over extended time horizons.",
  },
  {
    id: "maximum-entropy-rl",
    type: "approach",
    label: "MaxEnt RL",
    description:
      "Augments the reward with an entropy term H(π), encouraging the policy to be as stochastic as possible while still maximising reward — foundation of SAC.",
  },
  {
    id: "imitation-learning",
    type: "approach",
    label: "Imitation Learning",
    description:
      "Learns behavior from expert demonstrations rather than a reward signal. Includes behavior cloning (supervised), DAgger (interactive), and inverse RL (reward inference) — sidesteps reward engineering when demonstrations are available.",
  },
  {
    id: "inverse-rl",
    type: "approach",
    label: "Inverse RL",
    description:
      "Infers the reward function that best explains observed expert behavior, then optimizes it — instead of being given the reward. Family includes MaxEnt IRL, GAIL, and AIRL. Useful when rewards are hard to specify but demonstrations exist.",
  },
  {
    id: "behavior-cloning",
    type: "approach",
    label: "Behavior Cloning",
    description:
      "The most direct form of imitation learning: supervised regression/classification from observed states to expert actions, no environment interaction or reward. Simple but suffers from compounding error (covariate shift) off the expert distribution — the problem DAgger and energy-based variants address.",
  },
  {
    id: "rlhf",
    type: "approach",
    label: "RLHF",
    description:
      "Reinforcement Learning from Human Feedback — learns a reward model from human preference comparisons between trajectories/outputs, then optimizes a policy against it. Avoids hand-specified rewards; underpins preference-tuned LLMs (InstructGPT, ChatGPT) and earlier control tasks.",
  },
  {
    id: "multi-agent-rl",
    type: "approach",
    label: "Multi-Agent RL",
    description:
      "Multiple agents learning simultaneously in a shared environment — cooperative, competitive, or mixed. Core challenges: non-stationarity (other agents' policies change), multi-agent credit assignment, and scaling with the number of agents.",
  },
  {
    id: "safe-rl",
    type: "approach",
    label: "Safe RL",
    description:
      "Optimizes return while keeping expected cumulative costs within constraints — for settings where unsafe actions are unacceptable (robots, humans nearby). Typically formalized as a Constrained MDP and solved with Lagrangian, trust-region, or Lyapunov methods.",
  },
  {
    id: "unsupervised-rl",
    type: "approach",
    label: "Unsupervised RL",
    description:
      "Reward-free pretraining followed by fast downstream adaptation: the agent explores and learns skills, representations, or a world model without any task reward, then finetunes when an extrinsic reward appears. Spans skill discovery (DIAYN, DADS), pure exploration (Plan2Explore, APT), and is measured by the URLB benchmark.",
  },
  {
    id: "meta-rl",
    type: "approach",
    label: "Meta-RL",
    description:
      "Learning to learn: train across a distribution of tasks so the agent adapts to a new task from very few episodes — i.e. fast adaptation at test time. Two styles: optimization-based (MAML learns an easy-to-finetune init) and context-based (RL², PEARL, VariBAD infer the task from recent experience).",
  },

  // ── New Concepts (Y) ────────────────────────────────────────────
  {
    id: "temporal-difference",
    type: "concept",
    label: "TD Learning",
    description:
      "Bootstraps value estimates from successive predictions rather than waiting for episode end — the unifying mechanism behind Q-learning, SARSA, and all value-based methods.",
  },
  {
    id: "experience-replay",
    type: "concept",
    label: "Experience Replay",
    description:
      "Stores past (s,a,r,s') transitions in a buffer and re-samples them during training, breaking temporal correlations and improving data efficiency.",
  },
  {
    id: "trust-region",
    type: "concept",
    label: "Trust Region",
    description:
      "Constrains policy updates so each step stays within a region where the surrogate objective is reliable — formalised as a KL bound in TRPO, simplified to clipping in PPO.",
  },
  {
    id: "intrinsic-motivation",
    type: "concept",
    label: "Intrinsic Motivation",
    description:
      "Self-generated reward signals derived from novelty, prediction error, or information gain — enables exploration without extrinsic rewards.",
  },
  {
    id: "count-based-exploration",
    type: "concept",
    label: "Count-Based Exploration",
    description:
      "Mechanism: reward rarely-visited states with a bonus that decays in the visit count (~1/√N(s)). Extended from the tabular case to deep RL via pseudo-counts from density models (Pseudo-Count, Count-PixelCNN).",
  },
  {
    id: "curiosity-driven",
    type: "concept",
    label: "Curiosity-Driven",
    description:
      "Mechanism: intrinsic reward from the agent's prediction error about the consequences of its own actions, or information gain about the dynamics — unpredictable, novel transitions are rewarded. ICM, RND, VIME.",
  },
  {
    id: "state-entropy",
    type: "concept",
    label: "State Entropy / Coverage",
    description:
      "Mechanism: explore to maximize the entropy (coverage) of the state-visitation distribution, or match that marginal to a uniform/target distribution — spread visitation as widely as possible rather than chase per-state novelty. State Marginal Matching, RE3, APT, Proto-RL.",
  },
  {
    id: "global-exploration",
    type: "concept",
    label: "Global Exploration",
    description:
      "Timescale: novelty measured over the entire training history (life-long) — a state seen long ago is no longer novel. RND's lifelong signal and the long-term module of NGU/Agent57.",
  },
  {
    id: "episodic-exploration",
    type: "concept",
    label: "Episodic Exploration",
    description:
      "Timescale: novelty measured within the current episode only, reset each episode via episodic memory — encourages visiting many distinct states per episode even if seen before across training. The k-NN memory module in NGU.",
  },
  {
    id: "temporal-abstraction",
    type: "concept",
    label: "Temporal Abstraction",
    description:
      "Acting over extended time horizons by composing primitive actions into options or skills, reducing the effective planning horizon.",
  },
  {
    id: "credit-assignment",
    type: "concept",
    label: "Credit Assignment",
    description:
      "The problem of attributing delayed rewards to the specific past actions that caused them — addressed by eligibility traces, GAE, and hierarchical architectures.",
  },
  {
    id: "sparse-reward",
    type: "concept",
    label: "Sparse Reward",
    description:
      "A task property: reward is non-zero only rarely (e.g. only at success), staying silent for long stretches — the opposite end of the spectrum from dense, shaped reward. The root motivation for exploration, intrinsic motivation, hindsight relabeling, and reward shaping.",
  },
  {
    id: "reward-shaping",
    type: "concept",
    label: "Reward Shaping",
    description:
      "A technique: add an auxiliary reward term to guide learning on sparse tasks. Potential-based shaping F = γΦ(s′) − Φ(s) is provably policy-invariant (Ng et al. 1999) — it speeds learning without changing the optimal policy, unlike naive shaping which can be hacked.",
  },
  {
    id: "reward-hacking",
    type: "concept",
    label: "Reward Hacking",
    description:
      "A failure mode: the agent exploits gaps in a misspecified reward to score high proxy reward while failing the intended task (specification gaming). The core motivation for inferring rewards (inverse RL) or learning them from human feedback (RLHF) rather than hand-coding them.",
  },
  {
    id: "non-markovian-reward",
    type: "concept",
    label: "Non-Markovian Reward",
    description:
      "Reward that depends on the history of states/actions, not just the current state — e.g. 'reach A then B'. Made Markovian by augmenting the state with an automaton (reward machine) or temporal-logic monitor, mirroring how belief state augments for partial observability.",
  },
  {
    id: "scaling-rl",
    type: "concept",
    label: "Scaling Deep RL",
    description:
      "Deep RL networks notoriously fail to improve — or even collapse — when naively scaled up, unlike supervised learning, because of non-stationary, noisy bootstrap targets. This is the study of architectures, normalizations, regularizers, high replay ratios, and losses (e.g. classification instead of regression) that let value/actor networks scale in parameters and compute while staying sample-efficient. BBF, SimBa, BRO, HL-Gauss.",
  },

  {
    id: "epistemic-uncertainty",
    type: "concept",
    label: "Epistemic Uncertainty",
    description:
      "Uncertainty about model parameters due to limited data — distinct from aleatoric (environment) randomness. Applied in two ways: as exploration bonus (VIME) and as model safety signal to detect OOD regions and prevent model exploitation (uncertainty-aware MBRL).",
  },
  {
    id: "aleatoric-uncertainty",
    type: "concept",
    label: "Aleatoric Uncertainty",
    description:
      "Irreducible randomness inherent in the environment — stochastic transitions and rewards that more data cannot remove, unlike epistemic uncertainty. Distributional RL captures it by learning the full return distribution Z(s,a) instead of just its mean, enabling risk-sensitive behaviour.",
  },
  {
    id: "goal-conditioned-rl",
    type: "concept",
    label: "Goal-Conditioned RL",
    description:
      "Policies and value functions conditioned on a goal state g, learning to reach arbitrary goals rather than maximize a single reward. Underpins hindsight relabeling (HER), recursive classification (C-Learning), and contrastive goal-reaching.",
  },
  {
    id: "sequence-modeling",
    type: "concept",
    label: "Sequence Modeling",
    description:
      "Casts RL/decision-making as modeling a sequence of (state, action, return) tokens — predict the next action like a language model predicts the next word, sidestepping value functions and dynamic programming. Realized with transformers (Decision/Trajectory Transformer) or diffusion over whole trajectories (Diffuser, Decision Diffuser).",
  },
  {
    id: "expanded-mdp",
    type: "concept",
    label: "Expanded MDP",
    description:
      "Treats each refinement step of an iterative generative policy (a diffusion denoising step, or a flow Euler step) as a separate action in an augmented MDP — so generation can be trained with standard RL, avoiding backpropagation-through-time and using value gradients. Introduced for diffusion generation (DDPO), extended to control (DPPO), offline RL (BDPO), and reversible flows (RQL).",
  },
  {
    id: "skill-discovery",
    type: "concept",
    label: "Skill Discovery",
    description:
      "Learning a set of diverse, reusable skills with no reward — typically by maximizing the mutual information I(z; s) between a latent skill code z and the states it visits, so different z lead to distinguishable, predictable behaviors. The core mechanism of unsupervised skill-based RL (DIAYN, DADS).",
  },
  {
    id: "task-inference",
    type: "concept",
    label: "Task Inference",
    description:
      "Inferring which task/MDP the agent currently faces from recent experience, usually as a latent context variable, so a single policy conditioned on it adapts instantly. Implicit in RL²'s RNN hidden state; explicit and probabilistic in PEARL and VariBAD, where posterior uncertainty drives exploration.",
  },
  {
    id: "meta-exploration",
    type: "concept",
    label: "Meta-Exploration",
    description:
      "Exploration in the meta-RL setting whose purpose is to quickly identify the task — gathering the task-relevant information a separate exploitation policy then uses. Often decoupled from exploitation (DREAM) and driven by information gain / empowerment (MetaCURE).",
  },
  {
    id: "successor-features",
    type: "concept",
    label: "Successor Features",
    description:
      "A value-function representation that decouples environment dynamics from rewards: ψ(s,a) is the expected discounted sum of future state-features, so Q = ψ · w for any reward weights w. Lets value transfer instantly when only the reward changes, and pairs with generalized policy improvement (GPI). Generalizes Dayan's successor representation.",
  },
  {
    id: "ctde",
    type: "concept",
    label: "CTDE",
    description:
      "Centralized Training, Decentralized Execution — agents are trained with access to global state/other agents' info (e.g. a centralized critic), but execute using only local observations at test time. The dominant paradigm in cooperative MARL.",
  },
  {
    id: "value-decomposition",
    type: "concept",
    label: "Value Decomposition",
    description:
      "Factorizes a team's joint action-value into per-agent utilities so decentralized greedy actions stay consistent with the centralized argmax. VDN sums them; QMIX uses a monotonic mixing network. A specific realization of CTDE for value-based MARL.",
  },
  {
    id: "constrained-mdp",
    type: "concept",
    label: "Constrained MDP",
    description:
      "An MDP augmented with constraints on expected cumulative costs, separate from the reward. The standard formalism for Safe RL: maximize return subject to E[cost] ≤ threshold, solved via Lagrangian duality, trust regions, or Lyapunov functions.",
  },
  {
    id: "contrastive-rl",
    type: "concept",
    label: "Contrastive RL",
    description:
      "Uses contrastive (InfoNCE-style) objectives to learn representations whose inner products encode future-state reachability or similarity. Frames goal-conditioned RL as classification: C-Learning, Contrastive Learning as GCRL, and TD InfoNCE belong to this lineage; CURL applies it as a pixel auxiliary loss.",
  },

  // ── New Architectures (G) ────────────────────────────────────────
  {
    id: "transformer",
    type: "architecture",
    label: "Transformer",
    description:
      "Self-attention based sequence model — adapted for RL in Decision Transformer (return-conditioned) and Trajectory Transformer (sequence modelling over states/actions).",
  },
  {
    id: "diffusion-model",
    type: "architecture",
    label: "Diffusion Model",
    description:
      "Generative model that samples by iteratively denoising from noise, learning the score (gradient of log-density) of the data. In RL it represents highly-expressive, multimodal distributions over actions (Diffusion Policy, Diffusion-QL) or whole trajectories (Diffuser, Decision Diffuser), and serves as a pixel-space world model (DIAMOND).",
  },
  {
    id: "flow-matching",
    type: "architecture",
    label: "Flow Matching",
    description:
      "Generative technique that learns a continuous-time velocity field whose ODE deterministically transports a simple prior (Gaussian) to the data distribution. Unlike diffusion's stochastic denoising, the flow is deterministic and exactly reversible — a property RQL exploits to do off-policy RL. Used as an expressive, multimodal policy class for offline RL.",
  },

  // ── New Algorithms (C) ──────────────────────────────────────────
  {
    id: "mcts",
    type: "algorithm",
    label: "MCTS",
    description:
      "Monte Carlo Tree Search — builds a search tree via repeated simulation (select → expand → rollout → backprop). Used by MuZero with a learned model.",
  },
  {
    id: "trajectory-optimization",
    type: "algorithm",
    label: "Traj Opt",
    description:
      "Optimises a sequence of actions over a receding horizon using a learned model — decoder-free in TD-MPC, CEM-based in PlaNet.",
  },
  {
    id: "auxiliary-tasks",
    type: "concept",
    label: "Auxiliary Tasks",
    description:
      "Extra self-supervised prediction/control objectives (predict reward, control pixel change, replay the value function) trained jointly with the main RL loss on a shared representation, so that representation matures even when extrinsic reward is sparse. Introduced by UNREAL; conceptually a precursor to reward-free unsupervised RL.",
  },
  {
    id: "rigorous-evaluation",
    type: "concept",
    label: "Rigorous Evaluation",
    description:
      "Statistically sound comparison of RL algorithms under a small number of training runs — interval estimates, performance profiles, and outlier-robust aggregates (interquartile mean) in place of raw mean/median point estimates, which routinely produce reversed rankings. Formalized and popularized by Rliable.",
  },
  {
    id: "generalization-rl",
    type: "approach",
    label: "Generalization in RL",
    description:
      "Zero-shot generalization: train on a distribution of contexts/levels and measure return on held-out ones, with no further adaptation at test time (contrast with meta-RL, which allows a few adaptation steps). Formalized by Kirk et al.'s survey; contextual MDPs (Hallak et al.) are the underlying formalism; CARL and Procgen are the standard benchmarks.",
  },
  {
    id: "bisimulation-metric",
    type: "concept",
    label: "Bisimulation Metric",
    description:
      "A continuous notion of state similarity: two states are close if their immediate rewards match and their next-state distributions are close (recursively, via a Wasserstein/optimal-transport term) — 'behaviorally equivalent' states collapse together regardless of surface appearance. Originates from exact bisimulation in process algebra (Givan, Dean & Greig), turned into a metric by Ferns, Panangaden & Precup, and made trainable at deep-RL scale by DBC. Used to build representations invariant to task-irrelevant visual/dynamics detail for zero-shot generalization.",
  },
  {
    id: "unsupervised-environment-design",
    type: "concept",
    label: "Unsupervised Environment Design",
    description:
      "Auto-curriculum for generalization: instead of a fixed training distribution, a level generator (adversary, regret-based sampler, or edit-based mutator) is trained to keep proposing levels at the frontier of the current policy's ability, so the policy sees a curriculum that tracks its own weaknesses. Instances: PAIRED (adversarial minimax regret), PLR (prioritizes high-regret levels from a fixed pool by replay), ACCEL (evolves levels via edits + PLR-style prioritization).",
  },

  // ── HRL for language / LLM fine-tuning ──────────────────────────
  {
    id: "rl-for-llm",
    type: "approach",
    label: "RL for LLM",
    description:
      "Using RL to train a language model: alignment from preferences (RLHF), offline utility maximization (ILQL), multi-turn agents (ArCHer, GLIDER), and reasoning RL with verifiable rewards (GRPO, ReMA, HICRA). The opposite direction of LLM-Guided RL, where the LLM is a component inside an RL agent's loop; here RL is the tool that shapes the LLM.",
  },
  {
    id: "options-framework",
    type: "concept",
    label: "Options Framework",
    description:
      "Formalizes temporally extended actions as options o = (initiation set, intra-option policy, termination condition), turning an MDP into a semi-MDP over skills. The concrete unit of temporal abstraction that eigenoptions discover, that HAL's language instructions play the role of, and that Voyager's stored programs mimic.",
  },
  {
    id: "proto-value-functions",
    type: "concept",
    label: "Proto-Value Functions",
    description:
      "Basis functions for value approximation given by the smoothest eigenvectors of the state-graph Laplacian — they capture the global geometry (bottlenecks, diffusive flow) of the environment independent of any reward. Machado et al. show they implicitly define options (eigenoptions); in the non-tabular case they coincide with the span of the successor representation.",
  },
  {
    id: "language-as-abstraction",
    type: "concept",
    label: "Language as Abstraction",
    description:
      "Using natural language as the interface between levels of a hierarchy: the high-level policy emits instructions, subtasks, or meta-thoughts as text, and the low-level policy conditions on them. Language is compositional, so it generalizes zero-shot to unseen instruction combinations — HAL (instructions), GLIDER (subtask plans), ReMA (meta-thoughts).",
  },
  {
    id: "hindsight-relabeling",
    type: "concept",
    label: "Hindsight Relabeling",
    description:
      "Turning failures into supervision: relabel a trajectory with the goal it actually achieved so a sparse-reward episode still yields a positive training signal. HER relabels with goal states; HAL's hindsight instruction relabeling (HIR) extends it to language statements describing the reached state.",
  },
  {
    id: "token-level-mdp",
    type: "concept",
    label: "Token-Level MDP",
    description:
      "Casts text generation as an MDP in which each token is an action and the history is the state, so RL can be applied to language models — with a coarser utterance-level (turn-level) MDP above it for multi-turn tasks. ILQL does Q-learning at the token level; ArCHer and GLIDER put a critic at the utterance level to shorten the effective horizon.",
  },
  {
    id: "hierarchical-llm-agent",
    type: "concept",
    label: "Hierarchical LLM Agent",
    description:
      "Splitting an LLM policy into a high-level part that plans (subtasks, strategies, meta-thoughts) and a low-level part that executes (tokens, primitive actions), often sharing one backbone and distinguished by prompts or adapters. ArCHer (utterance critic + token actor), GLIDER (planner + controller), ReMA (meta-thinker + reasoner), HICRA (planning vs execution tokens).",
  },
  {
    id: "planning-execution-tokens",
    type: "concept",
    label: "Planning vs Execution Tokens",
    description:
      "The observation that RL-trained reasoning traces mix a small set of high-leverage planning tokens (strategic phrases like 'let me try a different approach') with many low-level execution tokens. Learning first consolidates execution, then the bottleneck moves to planning; uniform GRPO credit dilutes the planning signal. Measured via Strategic Grams and semantic entropy, exploited by HICRA.",
  },
  {
    id: "ai-feedback-reward",
    type: "concept",
    label: "AI Feedback Reward",
    description:
      "Using an LLM's judgments (preferences, scores) instead of humans' or hand-coded rewards as the training signal. Motif asks an LLM to compare pairs of in-game captions and distills the preferences into an intrinsic reward — easier to evaluate than to generate. Close kin to RLAIF; shares reward-hacking risks with RLHF.",
  },
  {
    id: "automatic-curriculum",
    type: "concept",
    label: "Automatic Curriculum",
    description:
      "The agent (or a model) picks its own next task so difficulty tracks current ability, with no hand-designed schedule. Voyager has GPT-4 propose the next Minecraft task from the agent's state and progress — an LLM-driven counterpart of unsupervised environment design, aimed at open-ended novelty-seeking.",
  },
  {
    id: "skill-library",
    type: "concept",
    label: "Skill Library",
    description:
      "A growing, retrievable store of reusable skills. In Voyager each verified program is saved with an embedding of its description and retrieved for related tasks, letting complex skills compose simpler ones and avoiding catastrophic forgetting — code as the action space, a non-parametric analogue of learned options.",
  },
  {
    id: "grpo",
    type: "algorithm",
    label: "GRPO",
    description:
      "Group Relative Policy Optimization — PPO-style update without a value network: sample a group of responses per prompt and use the group-normalized reward as the advantage for every token. The workhorse of RL with verifiable rewards for LLM reasoning; the baseline ReMA's multi-turn variant and HICRA build on.",
  },

  // ── Benchmarks for language agents / LLM RL ─────────────────────
  {
    id: "nethack",
    type: "benchmark",
    label: "NetHack",
    description:
      "NetHack Learning Environment — a procedurally generated, extremely long-horizon roguelike with sparse rewards and rich text messages. Motif's testbed: score, staircase-descent, and Oracle tasks where extrinsic-only and curiosity baselines stall.",
  },
  {
    id: "scienceworld",
    type: "benchmark",
    label: "ScienceWorld",
    description:
      "Text-based interactive science-experiment environment with 30 task types and dense per-step rewards, requiring multi-step planning from language. GLIDER's main testbed, with seen and unseen task splits.",
  },
  {
    id: "alfworld",
    type: "benchmark",
    label: "ALFWorld",
    description:
      "Text-aligned household-manipulation environment (find, move, heat, clean objects) with sparse binary success rewards over long horizons. Used with ScienceWorld to evaluate LLM agents such as GLIDER.",
  },
  {
    id: "webshop",
    type: "benchmark",
    label: "WebShop",
    description:
      "Simulated e-commerce website where an agent searches, browses, and buys a product matching a natural-language request. Multi-turn, with dense partial-match rewards; used by ArCHer to compare against prompted GPT-3.5 agents.",
  },
  {
    id: "lmrl-gym",
    type: "benchmark",
    label: "LMRL Gym",
    description:
      "Suite of multi-turn language tasks for evaluating RL on LLMs (Abdulhai et al., 2023): Twenty Questions, Guess My City, and others that require information-seeking and credit assignment across turns. Used by ArCHer; Visual Dialogue and Wordle play the same role for ILQL.",
  },
  {
    id: "clevr-robot",
    type: "benchmark",
    label: "CLEVR-Robot",
    description:
      "MuJoCo robot-arm environment with CLEVR-style objects, introduced with HAL (Jiang et al., 2019): tasks like moving, ordering, and sorting objects are specified by language statements, probing compositional generalization of language-conditioned hierarchical policies.",
  },
  {
    id: "math-reasoning",
    type: "benchmark",
    label: "Math Reasoning",
    description:
      "Verifiable-reward reasoning benchmarks for LLM RL: MATH500, GSM8K, AIME24/25, AMC23, OlympiadBench, Minerva. ReMA and HICRA train on MATH/DAPO-style data and report in-distribution and out-of-distribution accuracy here.",
  },

  // ── Deadly triad & off-policy TD stability ──────────────────────
  {
    id: "stable-off-policy-td",
    type: "approach",
    label: "Stable Off-Policy TD",
    description:
      "Families of fixes that keep TD learning from diverging when function approximation, bootstrapping and off-policy data meet: true-gradient methods (GTD2, TDC), emphatic reweighting (ETD), frozen target networks, regularization, and normalization layers (LayerNorm). Each attacks a different corner of the deadly triad.",
  },
  {
    id: "deadly-triad",
    type: "concept",
    label: "Deadly Triad",
    description:
      "Sutton & Barto (ch. 11): combining function approximation, bootstrapping and off-policy training can make value estimates diverge to infinity, even though any two of the three are safe. Deep RL (DQN with replay) routinely uses all three yet often works, so the open question is when and why it breaks. Surfaces as Q-value divergence in offline RL and as instability when scaling networks.",
  },
  {
    id: "off-policy-learning",
    type: "concept",
    label: "Off-Policy Learning",
    description:
      "Learning the value of a target policy from data generated by a different behavior policy, corrected with importance ratios or by Q-learning's max backup. Enables replay and offline data reuse, but the state-visitation distribution no longer matches the policy being evaluated — the distribution mismatch that powers the deadly triad.",
  },
  {
    id: "bootstrapping",
    type: "concept",
    label: "Bootstrapping",
    description:
      "Updating a value estimate toward a target that itself contains value estimates (TD, Q-learning) instead of full Monte-Carlo returns. Lowers variance and enables online learning, but couples errors across states — the second ingredient of the deadly triad.",
  },
  {
    id: "semi-gradient-td",
    type: "concept",
    label: "Semi-Gradient TD",
    description:
      "The standard TD update that treats the bootstrapped target as a constant and differentiates only the prediction. It is not the gradient of any objective, so it can fail to converge off-policy with function approximation; its expected update has no stability guarantee outside the on-policy case. The target of gradient-TD and emphatic fixes.",
  },
  {
    id: "projected-bellman-error",
    type: "concept",
    label: "Projected Bellman Error",
    description:
      "The distance between the value function and the Bellman backup of it projected back into the approximator's span (MSPBE). Minimizing it has a true stochastic gradient that is stable off-policy; GTD2 and TDC do exactly this, and the TD fixed point is its zero.",
  },
  {
    id: "emphatic-weighting",
    type: "concept",
    label: "Emphatic Weighting",
    description:
      "Reweights each TD update by a 'follow-on trace' that accumulates how much the current state is influenced by earlier states under the behavior policy, restoring the on-policy-like update distribution. Makes the expected linear TD update stable off-policy with one extra scalar trace rather than a second weight vector.",
  },
  {
    id: "target-network",
    type: "concept",
    label: "Target Network",
    description:
      "A slowly-updated or periodically-copied snapshot of the Q-network used to compute bootstrap targets, so the target stops moving with every gradient step. Introduced in DQN as a heuristic; analyses show it can restore convergence under the triad, mitigate poor conditioning of the TD Jacobian, and be replaced by LayerNorm in some settings.",
  },
  {
    id: "q-value-divergence",
    type: "concept",
    label: "Q-Value Divergence",
    description:
      "Q estimates growing without bound during training, most visible in offline RL where no fresh data corrects errors. Classically blamed on out-of-distribution action queries; recent analysis traces it to self-excitation (the NTK of the Q-network feeding its own error back through bootstrapping) and shows LayerNorm suppresses it.",
  },
  {
    id: "gradient-td",
    type: "algorithm",
    label: "Gradient TD",
    description:
      "GTD, GTD2 and TDC: true stochastic-gradient methods on the projected Bellman error with a secondary weight vector. Provably convergent off-policy with linear function approximation at linear cost; TDC keeps the usual TD update plus a correction term.",
  },
  {
    id: "etd",
    type: "algorithm",
    label: "Emphatic TD",
    description:
      "ETD(λ): linear TD whose per-step update is scaled by the emphatic weighting, with a user-specified 'interest' in each state. Stable off-policy with a single weight vector; high variance in practice, which deep variants (Emphatic Algorithms for Deep RL) address.",
  },

  // ── Training-recipe concepts (sample efficiency, data reuse) ─────
  {
    id: "data-augmentation",
    type: "concept",
    label: "Data Augmentation for RL",
    description:
      "Applies label-preserving transforms (random shift, crop, color jitter) to observations so the encoder and critic generalize across views. A cheap route to sample-efficient pixel-based RL (RAD, DrQ, DrQ-v2) and better generalization to unseen levels (UCB-DrAC).",
  },
  {
    id: "replay-ratio",
    type: "concept",
    label: "Replay Ratio / High UTD",
    description:
      "Number of gradient updates per environment step (update-to-data ratio). Raising it trades compute for sample efficiency, but amplifies overestimation, overfitting to early data and plasticity loss, so it needs ensembles (REDQ), dropout and layer norm (DroQ) or resets (SR-SPR, BBF).",
  },
  {
    id: "offline-to-online",
    type: "concept",
    label: "Offline-to-Online RL",
    description:
      "Uses an offline dataset to accelerate online learning, either by pretraining then fine-tuning (AWAC, Cal-QL) or by mixing offline data into the replay buffer (RLPD). The main difficulty is the performance drop when conservative offline values meet fresh online data.",
  },
  {
    id: "control-as-inference",
    type: "concept",
    label: "Control as Inference",
    description:
      "Recasts optimal control as probabilistic inference by treating reward as evidence for optimality. Yields the maximum-entropy objective and explains soft Q-learning, SAC, MPO and advantage-weighted policy updates within one framework.",
  },
  {
    id: "value-expansion",
    type: "concept",
    label: "Model-Based Value Expansion",
    description:
      "Uses short rollouts of a learned model to build multi-step value targets for a model-free critic. The horizon balances bootstrapping error against model error: MVE fixes the depth, STEVE weights horizons by ensemble uncertainty.",
  },

  // ── Theory, adaptation and generative-policy concepts ───────────
  {
    id: "rl-theory",
    type: "concept",
    label: "RL Theory (Sample Complexity)",
    description:
      "Studies how many samples RL needs, through regret and PAC bounds. Covers tabular MDPs (UCBVI, Q-learning with UCB), linear function approximation (LSVI-UCB), general complexity measures (Bellman rank, decision-estimation coefficient) and offline guarantees based on pessimism.",
  },
  {
    id: "in-context-rl",
    type: "concept",
    label: "In-Context RL",
    description:
      "A pretrained sequence model improves its behaviour from the interaction history in its context, without weight updates. Trained by imitating learning histories (Algorithm Distillation), predicting optimal actions (DPT) or by meta-RL at scale (AdA, AMAGO).",
  },
  {
    id: "zero-shot-rl",
    type: "concept",
    label: "Zero-Shot RL",
    description:
      "After a reward-free pretraining phase, the agent returns a good policy for any reward function given at test time, with no further learning or planning. Main families: successor features, forward-backward representations, Hilbert representations and functional reward encodings.",
  },
  {
    id: "continual-rl",
    type: "concept",
    label: "Continual RL",
    description:
      "The agent never stops learning because tasks or dynamics keep changing. Central tensions are catastrophic forgetting against loss of plasticity, and transfer forward to new tasks.",
  },
  {
    id: "robust-rl",
    type: "concept",
    label: "Robust RL",
    description:
      "Optimizes performance under worst-case or perturbed dynamics, observations or actions, often as a game against an adversary. Relevant to sim-to-real transfer and to attacks on learned policies.",
  },
  {
    id: "value-equivalence",
    type: "concept",
    label: "Value Equivalence",
    description:
      "A model only has to produce the same value updates as the real environment, not the same observations. This principle underlies the Predictron, value prediction networks, TreeQN and MuZero, and is the answer to objective mismatch.",
  },
  {
    id: "dice",
    type: "concept",
    label: "DICE (Distribution Correction)",
    description:
      "Estimates the ratio between the stationary distributions of a target policy and the data, using convex duality instead of products of importance weights. Applied to off-policy evaluation, offline RL (OptiDICE) and imitation (ValueDICE, SMODICE).",
  },
  {
    id: "social-dilemmas",
    type: "concept",
    label: "Social Dilemmas",
    description:
      "Multi-agent settings where individual incentives conflict with collective welfare. Studied with sequential Markov games, opponent-aware learning (LOLA) and influence rewards, and evaluated in Melting Pot.",
  },
  {
    id: "generative-policy",
    type: "concept",
    label: "Generative Policies (Diffusion / Flow)",
    description:
      "Represents the policy with a diffusion or flow model so it can capture multimodal action distributions that a Gaussian cannot. The challenge is improving it with RL: by Q-guidance, Q-weighted losses, score matching or policy gradients through the denoising process.",
  },
  {
    id: "agentic-rl",
    type: "concept",
    label: "Agentic RL (LLM Agents)",
    description:
      "Trains language model agents over multi-turn interaction with tools, the web, code or devices. Harder than single-turn RLHF or math reasoning because of stochastic feedback, long horizons and credit assignment across turns.",
  },
];

// Edges between non-paper nodes.
// Edges from papers are declared in each paper's graphEdges frontmatter.
export const GRAPH_STATIC_EDGES: GraphEdge[] = [
  // topic → approaches
  { source: "rl", target: "model-free-rl", label: "includes" },
  { source: "rl", target: "model-based-rl", label: "includes" },

  // approach internals
  { source: "model-free-rl", target: "value-based", label: "includes" },
  { source: "model-free-rl", target: "policy-gradient", label: "includes" },
  { source: "policy-gradient", target: "actor-critic", label: "uses" },

  // model-based → concepts → architectures
  {
    source: "model-based-rl",
    target: "world-models-concept",
    label: "includes",
  },
  { source: "world-models-concept", target: "latent-dynamics", label: "uses" },
  { source: "latent-dynamics", target: "rssm", label: "implements" },
  {
    source: "latent-dynamics",
    target: "decoder-free",
    label: "variant: no recon",
  },
  { source: "rl", target: "causal-rl", label: "lens" },
  { source: "rl", target: "llm-for-rl", label: "lens" },
  { source: "rl", target: "rigorous-evaluation", label: "lens" },
  { source: "unsupervised-rl", target: "auxiliary-tasks", label: "includes" },
  { source: "rl", target: "generalization-rl", label: "includes" },
  {
    source: "contextual-mdp",
    target: "generalization-rl",
    label: "formalizes",
  },
  { source: "generalization-rl", target: "bisimulation-metric", label: "uses" },
  {
    source: "generalization-rl",
    target: "unsupervised-environment-design",
    label: "includes",
  },
  { source: "generalization-rl", target: "carl", label: "evaluated on" },
  { source: "generalization-rl", target: "procgen", label: "evaluated on" },
  { source: "causal-rl", target: "bisimulation-metric", label: "related" },
  { source: "scaling-rl", target: "plasticity", label: "bottleneck" },

  // MDP formalisms (problem-formulation axis)
  { source: "rl", target: "pomdp", label: "includes" },
  { source: "rl", target: "contextual-mdp", label: "includes" },
  { source: "pomdp", target: "belief-state", label: "solved via" },
  { source: "belief-state", target: "rssm", label: "realized by" },
  { source: "world-models-concept", target: "pomdp", label: "addresses" },
  { source: "meta-rl", target: "contextual-mdp", label: "based on" },
  { source: "contextual-mdp", target: "bamdp", label: "hidden context →" },
  { source: "belief-state", target: "bamdp", label: "over task →" },
  { source: "rl", target: "block-mdp", label: "includes" },
  { source: "block-mdp", target: "latent-dynamics", label: "decodes to" },

  // rl → new approaches
  { source: "rl", target: "hierarchical-rl", label: "includes" },
  { source: "rl", target: "offline-rl", label: "includes" },

  // model-free branches
  { source: "model-free-rl", target: "distributional-rl", label: "includes" },
  {
    source: "distributional-rl",
    target: "aleatoric-uncertainty",
    label: "models",
  },
  {
    source: "epistemic-uncertainty",
    target: "aleatoric-uncertainty",
    label: "contrasts with",
  },
  { source: "model-free-rl", target: "exploration", label: "includes" },
  { source: "model-free-rl", target: "maximum-entropy-rl", label: "includes" },

  // value-based concepts
  { source: "value-based", target: "temporal-difference", label: "uses" },
  { source: "value-based", target: "experience-replay", label: "uses" },
  { source: "value-based", target: "sarsa", label: "includes" },
  { source: "sarsa", target: "temporal-difference", label: "based on" },
  { source: "sarsa", target: "q-learning", label: "on-policy variant of" },
  { source: "value-based", target: "successor-features", label: "uses" },

  // policy-gradient → trust region
  { source: "policy-gradient", target: "trust-region", label: "uses" },

  // hierarchical → temporal abstraction
  {
    source: "hierarchical-rl",
    target: "temporal-abstraction",
    label: "based on",
  },

  // exploration → intrinsic motivation
  { source: "exploration", target: "intrinsic-motivation", label: "uses" },

  // exploration sub-branches: mechanism (under intrinsic-motivation) vs timescale (under exploration)
  {
    source: "intrinsic-motivation",
    target: "count-based-exploration",
    label: "includes",
  },
  {
    source: "intrinsic-motivation",
    target: "curiosity-driven",
    label: "includes",
  },
  {
    source: "intrinsic-motivation",
    target: "state-entropy",
    label: "includes",
  },
  { source: "exploration", target: "global-exploration", label: "includes" },
  { source: "exploration", target: "episodic-exploration", label: "includes" },

  // reward design axis
  { source: "exploration", target: "sparse-reward", label: "addresses" },
  { source: "reward-shaping", target: "sparse-reward", label: "mitigates" },
  { source: "reward-shaping", target: "credit-assignment", label: "eases" },
  { source: "reward-hacking", target: "inverse-rl", label: "motivates" },
  { source: "reward-hacking", target: "rlhf", label: "motivates" },
  {
    source: "non-markovian-reward",
    target: "temporal-abstraction",
    label: "structures",
  },
  { source: "non-markovian-reward", target: "pomdp", label: "related to" },

  // scaling deep RL
  { source: "rl", target: "scaling-rl", label: "includes" },

  // generative-policy families
  { source: "flow-matching", target: "diffusion-model", label: "related to" },
  { source: "expanded-mdp", target: "diffusion-model", label: "expands" },
  { source: "expanded-mdp", target: "flow-matching", label: "expands" },

  // model-based → planning algorithms
  { source: "model-based-rl", target: "mcts", label: "uses" },
  {
    source: "model-based-rl",
    target: "trajectory-optimization",
    label: "uses",
  },
  { source: "trajectory-optimization", target: "cem", label: "solved with" },
  { source: "trajectory-optimization", target: "cma-es", label: "solved with" },
  { source: "cem", target: "cma-es", label: "related to" },

  // model-based → epistemic uncertainty
  {
    source: "model-based-rl",
    target: "epistemic-uncertainty",
    label: "considers",
  },

  // goal-conditioned & contrastive RL lineage
  { source: "rl", target: "goal-conditioned-rl", label: "includes" },
  { source: "goal-conditioned-rl", target: "contrastive-rl", label: "uses" },

  // RL as sequence modeling (transformer + diffusion trajectory generation)
  { source: "offline-rl", target: "sequence-modeling", label: "uses" },
  { source: "sequence-modeling", target: "transformer", label: "uses" },

  // imitation learning & inverse RL
  { source: "rl", target: "imitation-learning", label: "includes" },
  { source: "imitation-learning", target: "inverse-rl", label: "includes" },
  {
    source: "imitation-learning",
    target: "behavior-cloning",
    label: "includes",
  },

  // RLHF — learns a reward model from human preferences
  { source: "rl", target: "rlhf", label: "includes" },
  { source: "rlhf", target: "inverse-rl", label: "related to" },

  // Multi-agent RL
  { source: "rl", target: "multi-agent-rl", label: "includes" },
  { source: "multi-agent-rl", target: "ctde", label: "uses" },
  { source: "ctde", target: "value-decomposition", label: "includes" },

  // Safe / Constrained RL
  { source: "rl", target: "safe-rl", label: "includes" },
  { source: "safe-rl", target: "constrained-mdp", label: "based on" },

  // Unsupervised RL — reward-free pretraining + transfer
  { source: "rl", target: "unsupervised-rl", label: "includes" },
  { source: "unsupervised-rl", target: "exploration", label: "uses" },
  { source: "unsupervised-rl", target: "intrinsic-motivation", label: "uses" },
  { source: "unsupervised-rl", target: "skill-discovery", label: "includes" },

  // Meta-RL — learning to adapt fast at test time
  { source: "rl", target: "meta-rl", label: "includes" },
  { source: "meta-rl", target: "task-inference", label: "includes" },
  { source: "meta-rl", target: "meta-exploration", label: "includes" },

  // Hierarchical RL: options, language, LLM agents
  {
    source: "temporal-abstraction",
    target: "options-framework",
    label: "formalized by",
  },
  {
    source: "options-framework",
    target: "proto-value-functions",
    label: "discovered via",
  },
  {
    source: "proto-value-functions",
    target: "successor-features",
    label: "equivalent to",
  },
  {
    source: "hierarchical-rl",
    target: "language-as-abstraction",
    label: "includes",
  },
  {
    source: "language-as-abstraction",
    target: "goal-conditioned-rl",
    label: "extends",
  },
  {
    source: "language-as-abstraction",
    target: "hindsight-relabeling",
    label: "uses",
  },
  {
    source: "goal-conditioned-rl",
    target: "hindsight-relabeling",
    label: "uses",
  },
  {
    source: "hierarchical-rl",
    target: "hierarchical-llm-agent",
    label: "includes",
  },
  {
    source: "hierarchical-llm-agent",
    target: "language-as-abstraction",
    label: "uses",
  },
  {
    source: "hierarchical-llm-agent",
    target: "credit-assignment",
    label: "addresses",
  },
  {
    source: "hierarchical-llm-agent",
    target: "planning-execution-tokens",
    label: "includes",
  },
  {
    source: "planning-execution-tokens",
    target: "credit-assignment",
    label: "reweights",
  },

  // RL for LLM
  { source: "rl", target: "rl-for-llm", label: "includes" },
  { source: "rl-for-llm", target: "rlhf", label: "includes" },
  { source: "rl-for-llm", target: "token-level-mdp", label: "based on" },
  { source: "rl-for-llm", target: "hierarchical-llm-agent", label: "includes" },
  { source: "rl-for-llm", target: "grpo", label: "uses" },
  { source: "rl-for-llm", target: "offline-rl", label: "uses" },
  { source: "rl-for-llm", target: "llm-for-rl", label: "reverse of" },
  { source: "token-level-mdp", target: "pomdp", label: "special case of" },
  { source: "policy-gradient", target: "grpo", label: "uses" },
  { source: "grpo", target: "math-reasoning", label: "evaluated on" },

  // LLM-guided RL: AI feedback, curriculum, skills
  { source: "llm-for-rl", target: "ai-feedback-reward", label: "includes" },
  {
    source: "ai-feedback-reward",
    target: "intrinsic-motivation",
    label: "provides",
  },
  { source: "ai-feedback-reward", target: "rlhf", label: "variant of" },
  { source: "ai-feedback-reward", target: "reward-hacking", label: "risks" },
  { source: "llm-for-rl", target: "automatic-curriculum", label: "includes" },
  {
    source: "automatic-curriculum",
    target: "unsupervised-environment-design",
    label: "related to",
  },
  { source: "llm-for-rl", target: "skill-library", label: "includes" },
  {
    source: "skill-library",
    target: "options-framework",
    label: "analogue of",
  },
  { source: "skill-library", target: "skill-discovery", label: "related to" },
  { source: "automatic-curriculum", target: "exploration", label: "drives" },

  // Benchmarks
  { source: "ai-feedback-reward", target: "nethack", label: "evaluated on" },
  {
    source: "hierarchical-llm-agent",
    target: "scienceworld",
    label: "evaluated on",
  },
  {
    source: "hierarchical-llm-agent",
    target: "alfworld",
    label: "evaluated on",
  },
  {
    source: "hierarchical-llm-agent",
    target: "webshop",
    label: "evaluated on",
  },
  {
    source: "hierarchical-llm-agent",
    target: "lmrl-gym",
    label: "evaluated on",
  },
  {
    source: "hierarchical-llm-agent",
    target: "math-reasoning",
    label: "evaluated on",
  },
  {
    source: "language-as-abstraction",
    target: "clevr-robot",
    label: "evaluated on",
  },

  // Deadly triad & stable off-policy TD
  { source: "value-based", target: "deadly-triad", label: "suffers from" },
  { source: "value-based", target: "stable-off-policy-td", label: "includes" },
  { source: "temporal-difference", target: "bootstrapping", label: "uses" },
  {
    source: "temporal-difference",
    target: "semi-gradient-td",
    label: "standard form",
  },
  { source: "deadly-triad", target: "bootstrapping", label: "ingredient" },
  {
    source: "deadly-triad",
    target: "off-policy-learning",
    label: "ingredient",
  },
  { source: "model-free-rl", target: "off-policy-learning", label: "includes" },
  {
    source: "off-policy-learning",
    target: "experience-replay",
    label: "enables",
  },
  { source: "deadly-triad", target: "experience-replay", label: "worsened by" },
  { source: "deadly-triad", target: "semi-gradient-td", label: "root cause" },
  { source: "deadly-triad", target: "offline-rl", label: "amplified in" },
  {
    source: "deadly-triad",
    target: "q-value-divergence",
    label: "manifests as",
  },
  { source: "q-value-divergence", target: "offline-rl", label: "plagues" },
  { source: "scaling-rl", target: "deadly-triad", label: "bottleneck" },
  {
    source: "stable-off-policy-td",
    target: "deadly-triad",
    label: "mitigates",
  },
  { source: "stable-off-policy-td", target: "gradient-td", label: "includes" },
  { source: "stable-off-policy-td", target: "etd", label: "includes" },
  {
    source: "stable-off-policy-td",
    target: "target-network",
    label: "includes",
  },
  {
    source: "gradient-td",
    target: "projected-bellman-error",
    label: "minimizes",
  },
  { source: "gradient-td", target: "semi-gradient-td", label: "fixes" },
  { source: "etd", target: "emphatic-weighting", label: "uses" },
  { source: "etd", target: "semi-gradient-td", label: "fixes" },
  { source: "target-network", target: "semi-gradient-td", label: "stabilizes" },
  {
    source: "target-network",
    target: "q-value-divergence",
    label: "mitigates",
  },

  // ── Training-recipe concepts ─────────────────────────────────────
  { source: "model-free-rl", target: "data-augmentation", label: "uses" },
  {
    source: "data-augmentation",
    target: "generalization-rl",
    label: "improves",
  },
  { source: "replay-ratio", target: "experience-replay", label: "based on" },
  { source: "replay-ratio", target: "plasticity", label: "worsens" },
  { source: "replay-ratio", target: "scaling-rl", label: "related to" },
  { source: "offline-rl", target: "offline-to-online", label: "includes" },
  { source: "offline-to-online", target: "q-value-divergence", label: "risks" },
  {
    source: "control-as-inference",
    target: "maximum-entropy-rl",
    label: "explains",
  },
  { source: "model-based-rl", target: "value-expansion", label: "includes" },
  {
    source: "value-expansion",
    target: "temporal-difference",
    label: "extends",
  },
  {
    source: "value-expansion",
    target: "bootstrapping",
    label: "reduces error of",
  },

  // ── Theory, adaptation and generative-policy concepts ───────────
  { source: "rl", target: "rl-theory", label: "includes" },
  { source: "meta-rl", target: "in-context-rl", label: "includes" },
  { source: "in-context-rl", target: "sequence-modeling", label: "uses" },
  { source: "unsupervised-rl", target: "zero-shot-rl", label: "includes" },
  { source: "zero-shot-rl", target: "successor-features", label: "uses" },
  { source: "rl", target: "continual-rl", label: "includes" },
  { source: "plasticity", target: "continual-rl", label: "bottleneck" },
  { source: "rl", target: "robust-rl", label: "includes" },
  { source: "robust-rl", target: "safe-rl", label: "related to" },
  { source: "robust-rl", target: "generalization-rl", label: "related to" },
  { source: "model-based-rl", target: "value-equivalence", label: "includes" },
  { source: "value-equivalence", target: "decoder-free", label: "related to" },
  { source: "off-policy-learning", target: "dice", label: "includes" },
  { source: "offline-rl", target: "dice", label: "uses" },
  { source: "imitation-learning", target: "dice", label: "uses" },
  { source: "multi-agent-rl", target: "social-dilemmas", label: "includes" },
  { source: "model-free-rl", target: "generative-policy", label: "includes" },
  { source: "generative-policy", target: "diffusion-model", label: "uses" },
  { source: "generative-policy", target: "flow-matching", label: "uses" },
  { source: "rl-for-llm", target: "agentic-rl", label: "includes" },
  {
    source: "agentic-rl",
    target: "hierarchical-llm-agent",
    label: "related to",
  },
];
