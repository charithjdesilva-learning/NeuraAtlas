import { KnowledgeNode } from '../types/knowledge';

export const CORE_NODES: KnowledgeNode[] = [
  // ===================== TIER 0: FOUNDATIONS =====================
  {
    id: 'artificial-intelligence',
    label: 'Artificial Intelligence',
    shortLabel: 'AI',
    category: 'field',
    domains: ['foundations'],
    year: 1956,
    tagline: 'The science and engineering of building machines that perceive, reason, learn, and act.',
    puzzleTier: 0,
    prerequisites: [],
    isStarterNode: true,
    beginnerSummary:
      'Artificial Intelligence (AI) is the broad umbrella for any computer system that performs tasks normally requiring human intelligence — like recognizing speech, translating languages, playing strategy games, or spotting patterns in medical scans.',
    analogy:
      'If traditional software is a strict recipe book that only follows exact instructions, AI is an apprentice chef who tastes dishes, learns patterns, and figures out how to cook new meals.',
    whyItExists:
      'Humans cannot manually write if-then rules for messy real-world problems like recognizing every possible dog photo or understanding slang. AI lets machines handle ambiguity and complexity.',
    realWorldExample:
      'Navigation apps predicting traffic jams, voice assistants transcribing speech, and medical tools flagging anomalies in X-rays.',
    technicalSummary:
      'Encompasses symbolic reasoning, search and planning, probabilistic inference, statistical machine learning, connectionist neural networks, and autonomous multi-agent systems.',
    technical: {
      keyProperties: [
        'Spans symbolic (logic/search) and sub-symbolic (statistical/neural) paradigms',
        'Evaluated on generalization, reasoning, perception, and decision-making under uncertainty',
        'Coined at the 1956 Dartmouth Summer Research Project by John McCarthy et al.',
      ],
      limitations: [
        'Narrow AI excels at specific tasks but lacks robust common-sense reasoning',
        'Data efficiency still lags far behind biological learning',
      ],
    },
    history: [
      { year: 1950, title: 'Turing asks "Can machines think?"', detail: 'Alan Turing proposes the Imitation Game in Mind.' },
      { year: 1956, title: 'Dartmouth Workshop', detail: 'John McCarthy, Marvin Minsky, Nathaniel Rochester, and Claude Shannon formalize "Artificial Intelligence".' },
      { year: 1974, title: 'First AI Winter', detail: 'Funding drops after early symbolic systems struggle with real-world combinatorial explosion.' },
      { year: 2012, title: 'Deep Learning Era', detail: 'GPU-trained neural networks dramatically outperform hand-engineered pipelines.' },
    ],
    learningObjectives: [
      'Distinguish AI (the broad goal) from Machine Learning (a method to reach it)',
      'Understand why hard-coded rules break down on perceptual tasks',
    ],
    quiz: {
      prompt: 'Why did researchers move beyond purely hand-written rules for tasks like recognizing photos?',
      options: [
        'Computers became too slow to execute if-then statements',
        'Real-world visual patterns have too many variations to write explicit rules for every case',
        'Hand-written rules cannot run on modern GPUs',
      ],
      correctIndex: 1,
      explanation:
        'Lighting, angles, and shapes vary endlessly in the real world—so instead of listing every rule manually, AI systems learn patterns directly from data.',
    },
  },
  {
    id: 'machine-learning',
    label: 'Machine Learning',
    shortLabel: 'Machine Learning',
    category: 'subfield',
    domains: ['foundations', 'machine-learning'],
    year: 1959,
    tagline: 'Algorithms that improve automatically through experience and data rather than explicit programming.',
    puzzleTier: 0,
    prerequisites: ['artificial-intelligence'],
    isStarterNode: true,
    beginnerSummary:
      'Machine Learning is the most successful branch of AI. Instead of telling a computer step-by-step how to solve a problem, you show it thousands of examples and let it discover the mathematical patterns on its own.',
    analogy:
      'Instead of handing a child a 500-page geometry manual describing what a cat looks like, you point at 50 cats and 50 dogs until they naturally learn the difference.',
    whyItExists:
      'Writing rules for spam detection, credit fraud, or voice recognition is brittle. Learning from labeled or unlabeled data produces systems that adapt and generalize.',
    realWorldExample:
      'Email spam filters learning from millions of messages users mark as junk, or music streaming recommendations adapting to your listening history.',
    technicalSummary:
      'Formalizes learning as empirical risk minimization over a hypothesis space H, balancing bias and variance across supervised, unsupervised, self-supervised, and reinforcement paradigms.',
    technical: {
      formula: '\\theta^* = \\arg\\min_{\\theta}\\; \\frac{1}{N} \\sum_{i=1}^{N} \\mathcal{L}\\bigl(f_{\\theta}(x_i),\\, y_i\\bigr) + \\lambda R(\\theta)',
      formulaCaption: 'Empirical risk minimization with loss L and regularization R(θ).',
      keyProperties: [
        'Supervised learning maps inputs x to target labels y',
        'Unsupervised learning discovers latent structure or clusters without labels',
        'Generalization on unseen test data is the true measure of success',
      ],
      limitations: [
        'Sensitive to dataset bias, distribution shift, and spurious correlations',
        'Classical ML often requires manual feature engineering',
      ],
    },
    history: [
      { year: 1959, title: 'Arthur Samuel coins "Machine Learning"', detail: 'Builds a self-improving checkers program at IBM.' },
      { year: 1995, title: 'Support Vector Machines & Ensembles', detail: 'Kernel methods and boosting dominate statistical ML.' },
      { year: 2010, title: 'Representation Learning', detail: 'Shift from hand-crafted features to end-to-end deep neural networks.' },
    ],
    learningObjectives: [
      'Explain the difference between traditional programming and machine learning',
      'Recognize supervised, unsupervised, and reinforcement learning setups',
    ],
    quiz: {
      prompt: 'What is the core shift in Machine Learning compared to traditional programming?',
      options: [
        'You provide data and desired answers, and the algorithm discovers the rules',
        'You remove all math and rely purely on random guessing',
        'You hard-code every edge case manually',
      ],
      correctIndex: 0,
      explanation:
        'In traditional programming, humans supply rules + data to get answers. In supervised ML, humans supply data + answers so the system learns the rules (parameters).',
    },
  },
  {
    id: 'deep-learning',
    label: 'Deep Learning',
    shortLabel: 'Deep Learning',
    category: 'subfield',
    domains: ['deep-learning', 'machine-learning'],
    year: 2006,
    tagline: 'Machine learning using multi-layered neural networks that automatically build hierarchies of features.',
    puzzleTier: 0,
    prerequisites: ['machine-learning'],
    isStarterNode: true,
    beginnerSummary:
      'Deep Learning is a specialized type of Machine Learning that stacks many layers of simple mathematical units ("neurons"). Early layers spot simple clues (like edges or letters), and deeper layers combine them into rich concepts (like faces or meaning).',
    analogy:
      'Think of an assembly line of detectives: the first desk spots raw pixels, the next spots shapes, the next spots objects, and the chief detective understands the entire scene.',
    whyItExists:
      'Classical ML required human experts to manually design features (like edge detectors or grammar rules). Deep Learning learns those representations automatically from raw pixels, audio, or text.',
    realWorldExample:
      'Face unlock on smartphones, real-time speech translation, autonomous perception, and modern chatbots.',
    technicalSummary:
      'Composes parameterized differentiable transformations f = f_L ∘ ... ∘ f_1 trained end-to-end via reverse-mode automatic differentiation (backpropagation) and stochastic gradient optimization on parallel hardware.',
    technical: {
      formula: 'h^{(l)} = \\sigma\\!\\left(W^{(l)} h^{(l-1)} + b^{(l)}\\right)',
      formulaCaption: 'Layer-wise composition of affine transformations and nonlinear activations σ.',
      keyProperties: [
        'Learns hierarchical distributed representations automatically',
        'Performance scales predictably with data, parameters, and compute',
        'Unlocked by GPUs, large datasets (ImageNet), ReLU, and residual connections',
      ],
      limitations: [
        'Data-hungry and compute-intensive to train',
        'Internal representations are difficult to interpret directly',
      ],
    },
    history: [
      { year: 2006, title: 'Deep Belief Networks', detail: 'Geoffrey Hinton et al. demonstrate effective training of deep architectures.' },
      { year: 2012, title: 'ImageNet Inflection Point', detail: 'AlexNet cuts ImageNet top-5 error nearly in half using GPUs.' },
      { year: 2017, title: 'Transformer Unification', detail: 'Deep learning converges on attention-based architectures across modalities.' },
    ],
    learningObjectives: [
      'Understand what makes Deep Learning "deep" (hierarchical layers of representation)',
      'Explain why automatic feature learning beat hand-crafted features',
    ],
    quiz: {
      prompt: 'What does the word "Deep" in Deep Learning refer to?',
      options: [
        'Philosophical consciousness inside the software',
        'Stacking many layers of neural transformations that learn progressively higher-level features',
        'Storing files deep inside a cloud database',
      ],
      correctIndex: 1,
      explanation:
        '"Deep" refers to the depth (number of sequential layers) in a neural network, allowing simple features to compose into complex concepts.',
    },
  },
  {
    id: 'nlp',
    label: 'Natural Language Processing',
    shortLabel: 'NLP',
    category: 'subfield',
    domains: ['nlp'],
    year: 1954,
    tagline: 'Teaching machines to read, represent, translate, and generate human language.',
    puzzleTier: 0,
    prerequisites: ['artificial-intelligence', 'machine-learning'],
    isStarterNode: true,
    beginnerSummary:
      'Natural Language Processing (NLP) focuses on the bridge between human language and computers — helping machines understand grammar, context, sarcasm, translation, and summarization.',
    analogy:
      'Like turning spoken poetry into coordinates on a map so that words with similar meanings live in the same neighborhood.',
    whyItExists:
      'Most of humanity’s knowledge lives in unstructured text. Computers naturally understand numbers, not sentences, so NLP converts language into meaningful mathematical representations.',
    realWorldExample:
      'Google Translate, voice assistants, document search, and large language models writing code or summaries.',
    technicalSummary:
      'Evolved from rule-based parsers and n-gram language models to distributed embeddings (Word2Vec), recurrent seq2seq models, and self-supervised Transformer foundation models.',
    history: [
      { year: 1954, title: 'Georgetown-IBM Experiment', detail: 'Early rule-based machine translation of Russian sentences.' },
      { year: 2013, title: 'Word2Vec', detail: 'Dense semantic word vectors capture analogies like king - man + woman ≈ queen.' },
      { year: 2018, title: 'Pretrain-and-Finetune Revolution', detail: 'BERT and GPT reshape nearly every NLP benchmark.' },
    ],
    quiz: {
      prompt: 'What is the fundamental challenge NLP solves for computers?',
      options: [
        'Converting unstructured, context-dependent human language into mathematical representations machines can reason over',
        'Making keyboards type faster',
        'Compressing video files',
      ],
      correctIndex: 0,
      explanation:
        'Human language is ambiguous and context-rich ("bank" of a river vs. a financial "bank"); NLP maps words and context into structured numerical spaces.',
    },
  },
  {
    id: 'computer-vision',
    label: 'Computer Vision',
    shortLabel: 'Computer Vision',
    category: 'subfield',
    domains: ['computer-vision'],
    year: 1966,
    tagline: 'Enabling machines to extract meaning, structure, and objects from images and video.',
    puzzleTier: 0,
    prerequisites: ['artificial-intelligence', 'machine-learning'],
    isStarterNode: true,
    beginnerSummary:
      'Computer Vision gives machines the sense of sight. To a computer, an image is just a giant grid of numbers (pixel brightness). Computer Vision turns that grid into "there is a golden retriever sitting on a couch."',
    analogy:
      'Imagine trying to identify a painting when someone only reads you a spreadsheet of 3 million RGB color codes—Computer Vision is learning to see the picture hidden in those numbers.',
    whyItExists:
      'Robots, self-driving cars, medical diagnostics, and visual search all need reliable interpretation of raw camera pixels.',
    realWorldExample:
      'Self-driving cars detecting pedestrians, smartphone portrait mode separating backgrounds, and radiologists using AI tumor detection.',
    technicalSummary:
      'Covers classification, object detection, semantic segmentation, pose estimation, and 3D reconstruction—powered primarily by Convolutional Neural Networks and Vision Transformers.',
    history: [
      { year: 1966, title: 'Summer Vision Project at MIT', detail: 'Early optimism underestimated the difficulty of visual perception.' },
      { year: 2009, title: 'ImageNet Released', detail: 'Fei-Fei Li’s team launches 14M+ labeled images, transforming vision evaluation.' },
      { year: 2012, title: 'CNN Breakthrough', detail: 'AlexNet triggers the deep vision revolution.' },
    ],
    quiz: {
      prompt: 'How does a raw digital image appear to a computer before Computer Vision processes it?',
      options: [
        'As a list of English captions',
        'As a multi-dimensional grid of numbers representing pixel colors and intensities',
        'As pre-labeled 3D geometric objects',
      ],
      correctIndex: 1,
      explanation:
        'Every image is an array of numeric pixel values (e.g., Height × Width × 3 RGB channels). Vision models learn hierarchical patterns from these raw numbers.',
    },
  },
  {
    id: 'reinforcement-learning',
    label: 'Reinforcement Learning',
    shortLabel: 'RL',
    category: 'subfield',
    domains: ['reinforcement-learning'],
    year: 1989,
    tagline: 'Learning optimal sequences of actions through trial, error, and environmental rewards.',
    puzzleTier: 0,
    prerequisites: ['machine-learning'],
    beginnerSummary:
      'Unlike supervised learning where a teacher gives the exact answer, Reinforcement Learning puts an agent in an environment to try actions, earn rewards or penalties, and discover winning strategies on its own.',
    analogy:
      'Training a puppy with treats—or learning a video game without a manual by discovering which moves raise your score and which lose a life.',
    whyItExists:
      'In robotics, strategy games, and aligning AI assistants, nobody knows the exact best move at every millisecond—only what a good final outcome looks like.',
    realWorldExample:
      'AlphaGo beating world Go champions, robotic arms learning to grasp objects, and RLHF making chatbots helpful and polite.',
    technicalSummary:
      'Formulated via Markov Decision Processes (MDP: S, A, P, R, γ). Algorithms estimate value functions V(s)/Q(s,a) or optimize policies π_θ(a|s) to maximize expected discounted return.',
    technical: {
      formula: 'J(\\pi) = \\mathbb{E}_{\\tau \\sim \\pi}\\!\\left[ \\sum_{t=0}^{\\infty} \\gamma^{t}\\, r(s_t, a_t) \\right]',
      formulaCaption: 'Expected discounted cumulative reward objective.',
      keyProperties: [
        'Balances exploration (trying new actions) vs. exploitation (using known high-reward actions)',
        'Solves delayed credit assignment across long horizons',
      ],
      limitations: [
        'Reward hacking if the reward signal is poorly specified',
        'Can require millions of environment interactions',
      ],
    },
    history: [
      { year: 1957, title: 'Bellman Equations', detail: 'Richard Bellman formulates dynamic programming for sequential decisions.' },
      { year: 1989, title: 'Q-Learning', detail: 'Chris Watkins introduces model-free value iteration.' },
      { year: 2016, title: 'AlphaGo defeats Lee Sedol', detail: 'Deep RL + Monte Carlo Tree Search masters Go.' },
    ],
    quiz: {
      prompt: 'How does a Reinforcement Learning agent figure out what actions to take?',
      options: [
        'By interacting with an environment and maximizing cumulative reward signals over time',
        'By memorizing a static textbook of labeled answers',
        'By copying another computer’s RAM',
      ],
      correctIndex: 0,
      explanation:
        'RL learns from feedback (rewards/penalties) over sequences of actions rather than direct input-output labels for every step.',
    },
  },
  {
    id: 'generative-ai',
    label: 'Generative AI',
    shortLabel: 'Generative AI',
    category: 'subfield',
    domains: ['generative-ai', 'deep-learning'],
    year: 2014,
    tagline: 'Models that learn data distributions deeply enough to synthesize brand-new text, images, code, or audio.',
    puzzleTier: 0,
    prerequisites: ['deep-learning'],
    beginnerSummary:
      'While earlier AI mostly classified things ("is this a cat or a dog?"), Generative AI creates brand-new things ("draw a cat wearing an astronaut helmet in watercolor").',
    analogy:
      'Moving from an art critic who identifies painting styles to an artist who can paint original works in any style.',
    whyItExists:
      'Learning how to generate realistic data forces a model to capture deep underlying structure, enabling creative tools, assistants, and scientific discovery.',
    realWorldExample:
      'ChatGPT drafting code and essays, Stable Diffusion synthesizing concept art, and AlphaFold-style models designing novel proteins.',
    technicalSummary:
      'Models the joint or conditional probability distribution p(x) or p(x|c) via autoregressive Transformers, variational autoencoders (VAEs), GANs, or score-based diffusion models.',
    history: [
      { year: 2013, title: 'Variational Autoencoders (VAEs)', detail: 'Kingma & Welling introduce probabilistic latent generation.' },
      { year: 2014, title: 'GANs', detail: 'Ian Goodfellow introduces adversarial generator-discriminator training.' },
      { year: 2020, title: 'Diffusion & Scaling LLMs', detail: 'DDPM and GPT-3 unlock photorealistic images and fluent general text.' },
    ],
  },
  {
    id: 'ai-safety',
    label: 'AI Safety & Alignment',
    shortLabel: 'AI Safety',
    category: 'subfield',
    domains: ['ai-safety'],
    year: 2014,
    tagline: 'Ensuring increasingly capable AI systems remain reliable, truthful, steerable, and aligned with human values.',
    puzzleTier: 4,
    prerequisites: ['reinforcement-learning', 'gpt-3'],
    beginnerSummary:
      'As AI systems get more powerful, making sure they actually do what humans intend—without hallucinating, causing harm, or exploiting loopholes—becomes just as important as making them smarter.',
    analogy:
      'Building a rocket engine isn’t enough; you also need guidance, heat shields, and reliable steering so it reaches the right destination safely.',
    whyItExists:
      'A model trained purely to predict internet text or maximize a naive score can produce toxic, fabricated, or unintended behavior unless explicitly aligned and evaluated.',
    realWorldExample:
      'RLHF safety tuning, red-teaming models before release, and mechanistic interpretability research inspecting what neurons represent.',
    technicalSummary:
      'Encompasses alignment (RLHF, Constitutional AI, DPO), robustness against adversarial inputs, mechanistic interpretability, scalable oversight, and evaluation benchmarks.',
    history: [
      { year: 2014, title: 'Superintelligence & Value Alignment', detail: 'Broader academic focus on long-term alignment challenges.' },
      { year: 2016, title: 'Concrete Problems in AI Safety', detail: 'Amodei et al. formalize reward hacking, side effects, and distributional shift.' },
      { year: 2022, title: 'InstructGPT / RLHF', detail: 'Human feedback alignment becomes standard for frontier assistants.' },
    ],
  },

  // ===================== TIER 1: HOW MACHINES LEARN (BOTTOM-UP ENGINE) =====================
  {
    id: 'perceptron',
    label: 'Perceptron & Artificial Neuron',
    shortLabel: 'Artificial Neuron',
    category: 'concept',
    domains: ['foundations', 'deep-learning'],
    year: 1958,
    tagline: 'The atomic building block of neural networks: weighted inputs, a bias, and a firing threshold.',
    puzzleTier: 1,
    prerequisites: ['machine-learning'],
    isStarterNode: true,
    interactiveLab: 'neuron-sandbox',
    beginnerSummary:
      'An artificial neuron is a tiny decision maker. It takes a few input clues, multiplies each clue by how important it is (a "weight"), adds them up with a baseline offset ("bias"), and fires if the total crosses a threshold.',
    analogy:
      'Deciding whether to carry an umbrella: you weigh "dark clouds" heavily (+0.8), "weather app says rain" heavily (+0.9), and "it’s summer" slightly negative (-0.3). If the weighted vote beats your laziness threshold, you grab the umbrella!',
    whyItExists:
      'Frank Rosenblatt proved that a single simple mathematical unit could automatically adjust its own weights from mistakes to separate patterns.',
    realWorldExample:
      'Every modern deep network—including GPT-4—is built out of millions or billions of variations of this single weighted-sum + activation building block.',
    technicalSummary:
      'Computes an affine combination z = w·x + b followed by a nonlinear activation y = σ(z). A single perceptron is a linear classifier capable of learning linearly separable functions.',
    technical: {
      formula: 'y = \\sigma\\!\\left(\\sum_{i=1}^{n} w_i x_i + b\\right)',
      formulaCaption: 'Weighted sum of inputs xᵢ with weights wᵢ, bias b, and activation σ.',
      pseudocode: `function neuron(inputs, weights, bias):
  z = dot(inputs, weights) + bias
  return sigmoid(z)`,
      keyProperties: [
        'Weights w_i determine the importance and sign of each input feature',
        'Bias b shifts the decision boundary away from the origin',
        'Single perceptron cannot solve non-linearly separable problems like XOR',
      ],
      limitations: [
        'Alone, can only draw a single straight line (hyperplane) to separate classes',
        'Minsky & Papert (1969) highlighted the XOR limitation, spurring multi-layer networks',
      ],
    },
    history: [
      { year: 1943, title: 'McCulloch-Pitts Neuron', detail: 'First mathematical model of a binary threshold biological neuron.' },
      { year: 1958, title: 'Rosenblatt’s Perceptron', detail: 'Adds learnable weights and builds the Mark I Perceptron hardware at Cornell.' },
      { year: 1969, title: 'Perceptrons Book', detail: 'Minsky & Papert prove single-layer limitations (XOR), motivating multi-layer MLPs.' },
    ],
    learningObjectives: [
      'Understand the role of inputs, weights, and bias inside a single neuron',
      'Experiment with turning weights up or down to flip a neuron’s decision',
    ],
    quiz: {
      prompt: 'In an artificial neuron, what does increasing a weight w_i do?',
      options: [
        'Makes that specific input clue have a stronger influence on the neuron’s output',
        'Deletes the input from the dataset',
        'Slows down the computer’s CPU',
      ],
      correctIndex: 0,
      explanation:
        'Weights act like importance dials: a large positive weight makes an input strongly push the neuron to fire, while a negative weight suppresses it.',
    },
  },
  {
    id: 'activation-function',
    label: 'Activation Functions',
    shortLabel: 'Activations',
    category: 'concept',
    domains: ['deep-learning'],
    year: 1986,
    tagline: 'Nonlinear bends (like ReLU, Sigmoid, GELU) that let stacked neurons learn curves instead of flat lines.',
    puzzleTier: 1,
    prerequisites: ['perceptron'],
    beginnerSummary:
      'Without an activation function, stacking 100 neural layers is mathematically no smarter than a single straight line! Activation functions add a bend or curve at each neuron so networks can mold themselves around complex shapes.',
    analogy:
      'Think of folding paper: a straight ruler can only make flat lines, but adding creases (nonlinearities) lets you fold origami into any 3D shape.',
    whyItExists:
      'A linear function of a linear function is still just a linear function. Nonlinearity is what unlocks universal function approximation in deep networks.',
    realWorldExample:
      'ReLU (max(0, x)) powers classic CNNs; GELU and SwiGLU power modern Transformers like GPT and Llama.',
    technicalSummary:
      'Elementwise nonlinear maps applied after affine layers. Modern architectures moved from saturating functions (Sigmoid, Tanh) to ReLU, GELU, and SiLU/SwiGLU to mitigate vanishing gradients.',
    technical: {
      formula: '\\operatorname{ReLU}(x) = \\max(0, x), \\qquad \\sigma(x) = \\frac{1}{1 + e^{-x}}',
      formulaCaption: 'Most iconic modern (ReLU) and classical (Sigmoid) activation functions.',
      keyProperties: [
        'Breaks linearity so deep networks become universal function approximators',
        'ReLU maintains constant gradient 1 for x > 0, accelerating deep training',
        'GELU provides smooth probabilistic gating preferred in Transformers',
      ],
      limitations: [
        'Sigmoid/Tanh saturate at extremes, causing vanishing gradients',
        'ReLU can suffer from "dying neurons" if weights push activations permanently negative',
      ],
    },
    history: [
      { year: 1986, title: 'Sigmoid in Backprop', detail: 'Smooth differentiability enabled gradient-based multilayer training.' },
      { year: 2010, title: 'ReLU Revolution', detail: 'Nair & Hinton show Rectified Linear Units dramatically accelerate deep learning.' },
      { year: 2016, title: 'GELU Introduced', detail: 'Hendrycks & Gimpel introduce Gaussian Error Linear Units, later standard in BERT & GPT.' },
    ],
    quiz: {
      prompt: 'What happens if you build a 50-layer neural network with NO nonlinear activation functions?',
      options: [
        'It becomes 50x smarter and trains instantly',
        'All 50 layers collapse mathematically into a single simple linear transformation',
        'It automatically invents its own language',
      ],
      correctIndex: 1,
      explanation:
        'Multiplying linear matrices together always produces another linear matrix—nonlinear activations are essential for deep layers to learn curved, complex boundaries.',
    },
  },
  {
    id: 'loss-function',
    label: 'Loss Function',
    shortLabel: 'Loss Function',
    category: 'concept',
    domains: ['machine-learning', 'deep-learning'],
    year: 1805,
    tagline: 'A mathematical scoreboard measuring exactly how wrong a model’s prediction currently is.',
    puzzleTier: 1,
    prerequisites: ['perceptron'],
    beginnerSummary:
      'Before a machine can improve, it needs a clear score telling it how badly it missed. A Loss Function compares the model’s guess against the true answer and outputs a single "mistake number" — lower is better!',
    analogy:
      'Playing the game "Hot or Cold": the loss function is the friend shouting how many feet away you still are from the hidden treasure.',
    whyItExists:
      'Learning is an optimization problem. You cannot ask math to "get smarter"—you have to give it a concrete error number to minimize.',
    realWorldExample:
      'Mean Squared Error measures how far off a house-price prediction is; Cross-Entropy measures how surprised a language model was by the true next word.',
    technicalSummary:
      'A differentiable scalar objective L(ŷ, y) quantifying prediction discrepancy. Minimizing cross-entropy is equivalent to maximum likelihood estimation under a categorical distribution.',
    technical: {
      formula: '\\mathcal{L}_{\\text{CE}}(y, p) = -\\sum_{c} y_c \\log(p_c)',
      formulaCaption: 'Cross-Entropy loss used in classification and next-token LLM prediction.',
      keyProperties: [
        'Must be differentiable (almost everywhere) for gradient-based optimization',
        'Shape of the loss landscape governs training stability and convergence',
      ],
      limitations: [
        'Optimizing a proxy loss can diverge from true human preferences (Goodhart’s Law)',
      ],
    },
    history: [
      { year: 1805, title: 'Method of Least Squares', detail: 'Legendre & Gauss formalize squared error minimization.' },
      { year: 1948, title: 'Information Theory & Cross-Entropy', detail: 'Claude Shannon’s entropy underpins modern classification & LLM losses.' },
    ],
    quiz: {
      prompt: 'During training, what is the neural network trying to do to its Loss Function value?',
      options: [
        'Make the loss as small as possible (reduce prediction mistakes)',
        'Make the loss as large as possible',
        'Keep the loss frozen at 100',
      ],
      correctIndex: 0,
      explanation:
        'Loss measures error—the closer the loss gets to zero, the closer the model’s predictions match the true targets.',
    },
  },
  {
    id: 'gradient-descent',
    label: 'Gradient Descent',
    shortLabel: 'Gradient Descent',
    category: 'algorithm',
    domains: ['machine-learning', 'deep-learning'],
    year: 1847,
    tagline: 'The optimization engine that iteratively nudges weights downhill toward lower prediction error.',
    puzzleTier: 1,
    prerequisites: ['loss-function'],
    isStarterNode: true,
    interactiveLab: 'gradient-descent',
    beginnerSummary:
      'Imagine standing blindfolded on a foggy mountain where altitude equals "how wrong your AI is." Gradient Descent feels the slope under your feet and takes a small step downhill—repeating thousands of times until you reach the lowest valley.',
    analogy:
      'Rolling a marble down a bowl: gravity (the gradient) always pulls the marble downhill, and the step size (learning rate) decides whether it settles smoothly at the bottom or overshoots wildly.',
    whyItExists:
      'Modern neural networks have billions of weights—you can never try every combination by brute force. Following the downhill slope finds great weights efficiently.',
    realWorldExample:
      'Every training run of ResNet, Whisper, or GPT uses a variant of Stochastic Gradient Descent (like AdamW) to tune billions of parameters.',
    technicalSummary:
      'First-order iterative optimization updating parameters θ ← θ - η ∇_θ L(θ). In deep learning, mini-batch SGD and adaptive optimizers (Adam/AdamW) compute noisy gradient estimates for speed and better generalization.',
    technical: {
      formula: '\\theta_{t+1} = \\theta_t - \\eta\\,\\nabla_{\\theta}\\mathcal{L}(\\theta_t)',
      formulaCaption: 'Parameter update using learning rate η and loss gradient ∇L.',
      pseudocode: `for step in range(num_steps):
  loss = compute_loss(model(x_batch), y_batch)
  grads = backward(loss)
  params = params - learning_rate * grads`,
      keyProperties: [
        'Learning rate η controls step size: too small is slow, too large diverges',
        'Mini-batch stochasticity helps escape sharp poor minima and fits in GPU memory',
      ],
      limitations: [
        'Sensitive to learning rate schedules and poorly conditioned loss landscapes',
        'Can oscillate in narrow ravines without momentum or adaptive scaling (Adam)',
      ],
    },
    history: [
      { year: 1847, title: 'Cauchy introduces Steepest Descent', detail: 'Augustin-Louis Cauchy publishes gradient-based optimization for astronomy.' },
      { year: 1951, title: 'Stochastic Approximation', detail: 'Robbins & Monro lay foundations for Stochastic Gradient Descent.' },
      { year: 2014, title: 'Adam Optimizer', detail: 'Kingma & Ba combine momentum and adaptive per-parameter learning rates.' },
    ],
    learningObjectives: [
      'Visualize how learning rate affects convergence on a loss curve',
      'Explain why we step in the negative direction of the gradient',
    ],
    quiz: {
      prompt: 'What happens if the Learning Rate (step size) in Gradient Descent is set way too high?',
      options: [
        'The optimizer overshoots the valley and can bounce wildly or diverge',
        'The model automatically reaches zero error in one step',
        'The dataset becomes larger',
      ],
      correctIndex: 0,
      explanation:
        'Just like taking giant leaps across a narrow valley, an oversized learning rate jumps right past the minimum and causes the loss to explode.',
    },
  },
  {
    id: 'backpropagation',
    label: 'Backpropagation',
    shortLabel: 'Backprop',
    category: 'algorithm',
    domains: ['deep-learning'],
    year: 1986,
    tagline: 'The chain-rule algorithm that traces blame backward from the final error to every weight in a deep network.',
    puzzleTier: 1,
    prerequisites: ['activation-function', 'gradient-descent'],
    isStarterNode: true,
    beginnerSummary:
      'When a deep network with 100 layers makes a mistake, how does a neuron in Layer 2 know whether to nudge its weight up or down? Backpropagation sends the error signal backward from the output to the input, assigning each weight its exact share of the blame.',
    analogy:
      'If a restaurant dish comes out too salty, the head chef traces backward through the kitchen—sauce chef, prep cook, seasoning—telling each person precisely how much to adjust next time.',
    whyItExists:
      'Before backpropagation was popularized in 1986, researchers had no practical way to train hidden layers inside multi-layer networks.',
    realWorldExample:
      'PyTorch’s `loss.backward()` executes backpropagation automatically across graphs with hundreds of billions of parameters.',
    technicalSummary:
      'Reverse-mode automatic differentiation applying the multivariable chain rule efficiently in O(forward pass) time by caching intermediate activations.',
    technical: {
      formula: '\\frac{\\partial \\mathcal{L}}{\\partial w_{ij}} = \\frac{\\partial \\mathcal{L}}{\\partial a_j} \\cdot \\frac{\\partial a_j}{\\partial z_j} \\cdot \\frac{\\partial z_j}{\\partial w_{ij}}',
      formulaCaption: 'Multivariable chain rule propagating local sensitivities backward.',
      keyProperties: [
        'Computes exact gradients for all millions of weights in a single backward pass',
        'Requires storing forward activations in memory (hence GPU VRAM limits)',
      ],
      limitations: [
        'Vanishing and exploding gradients in very deep or recurrent networks',
        'Biologically debated—brains may not send exact symmetric weight-transposed error signals',
      ],
    },
    history: [
      { year: 1970, title: 'Reverse-Mode AutoDiff', detail: 'Seppo Linnainmaa describes reverse accumulation in his master’s thesis.' },
      { year: 1986, title: 'Rumelhart, Hinton & Williams (Nature)', detail: 'Demonstrates backprop learns rich internal representations in hidden layers.' },
    ],
    quiz: {
      prompt: 'What exact problem does Backpropagation solve in a multi-layer neural network?',
      options: [
        'It downloads training images from the web',
        'It efficiently computes how much every single weight across all layers contributed to the final error',
        'It replaces the need for training data',
      ],
      correctIndex: 1,
      explanation:
        'Using the calculus chain rule, backpropagation calculates the exact gradient (blame) for every hidden weight in one backward sweep.',
    },
  },
  {
    id: 'mlp',
    label: 'Multilayer Perceptron (MLP)',
    shortLabel: 'MLP',
    category: 'architecture',
    domains: ['deep-learning'],
    year: 1986,
    tagline: 'The classic feedforward neural network connecting input, hidden, and output layers densely.',
    puzzleTier: 1,
    prerequisites: ['backpropagation'],
    beginnerSummary:
      'An MLP is what you get when you connect multiple layers of artificial neurons in a stack: every neuron in one layer talks to every neuron in the next. It solved the famous XOR puzzle that defeated single perceptrons.',
    analogy:
      'A committee of committees: the first panel examines raw facts, passes summaries to a middle panel that spots combinations, and a final panel makes the decision.',
    whyItExists:
      'Proved that stacking hidden layers with nonlinearities allows neural networks to approximate almost any continuous pattern.',
    realWorldExample:
      'Still used inside every Transformer block (the Feed-Forward Network / FFN layer!) and for tabular data predictions.',
    technicalSummary:
      'Fully connected feedforward network with one or more hidden layers. By the Universal Approximation Theorem (Cybenko 1989, Hornik 1991), even a single sufficiently wide hidden layer can approximate any continuous function on compact subsets of ℝⁿ.',
    technical: {
      formula: 'f(x) = W_2\\,\\sigma(W_1 x + b_1) + b_2',
      formulaCaption: 'Two-layer MLP (also the core FFN sublayer inside every Transformer).',
      keyProperties: [
        'Universal function approximator given sufficient width and nonlinearity',
        'Forms the per-token Feed-Forward Network (FFN) in modern LLMs',
      ],
      limitations: [
        'Parameter count explodes on high-resolution images (no spatial weight sharing)',
        'Does not natively preserve sequence order or spatial grid structure',
      ],
    },
    history: [
      { year: 1986, title: 'Backprop trains MLPs', detail: 'Multi-layer networks crack nonlinear benchmarks like XOR.' },
      { year: 1989, title: 'Universal Approximation Theorem', detail: 'Theoretical proof of MLP expressive power.' },
    ],
  },
  {
    id: 'adam-optimizer',
    label: 'Adam Optimizer',
    shortLabel: 'Adam',
    category: 'algorithm',
    domains: ['deep-learning'],
    year: 2014,
    tagline: 'Adaptive Moment Estimation: gives every single weight its own momentum and smart step size.',
    puzzleTier: 1,
    prerequisites: ['gradient-descent'],
    beginnerSummary:
      'Plain Gradient Descent uses the exact same step size for every single weight. Adam remembers each weight’s recent direction (momentum) and adjusts its step size individually—making deep networks train dramatically faster and more reliably.',
    analogy:
      'A heavy bowling ball rolling downhill (momentum) that automatically slows down on steep cliffs and speeds up across flat plains.',
    whyItExists:
      'Deep networks have parameters whose gradients vary by orders of magnitude; adaptive per-parameter updates stabilized training of Transformers and GANs.',
    realWorldExample:
      'AdamW (Adam with decoupled weight decay) is the default workhorse optimizer behind BERT, GPT, ViT, and Stable Diffusion.',
    technicalSummary:
      'Maintains exponential moving averages of first moments (mean m_t) and second raw moments (uncentered variance v_t) with bias correction.',
    technical: {
      formula: '\\theta_t = \\theta_{t-1} - \\eta\\,\\frac{\\hat{m}_t}{\\sqrt{\\hat{v}_t} + \\epsilon}',
      formulaCaption: 'Bias-corrected adaptive parameter update rule.',
      keyProperties: [
        'Combines RMSProp (adaptive scaling) with Momentum',
        'Invariant to diagonal rescaling of gradients',
      ],
      limitations: [
        'Stores 2 extra float states per parameter, increasing optimizer GPU memory usage',
      ],
    },
    history: [
      { year: 2014, title: 'Kingma & Ba publish Adam', detail: 'Becomes one of the most cited papers in all of computer science.' },
      { year: 2017, title: 'AdamW', detail: 'Loshchilov & Hutter decouple weight decay, now standard for Transformers.' },
    ],
  },

  // ===================== TIER 2: DEEP ARCHITECTURES & SENSES =====================
  {
    id: 'cnn',
    label: 'Convolutional Neural Network (CNN)',
    shortLabel: 'CNN',
    category: 'architecture',
    domains: ['computer-vision', 'deep-learning'],
    year: 1989,
    tagline: 'Neural networks that slide small pattern-detecting filters across images to see edges, textures, and objects.',
    puzzleTier: 2,
    prerequisites: ['mlp', 'computer-vision'],
    isStarterNode: true,
    interactiveLab: 'convolution-filter',
    beginnerSummary:
      'Instead of connecting every pixel to every neuron, a CNN slides a tiny magnifying glass ("filter") across the image looking for local patterns—first edges, then corners, then eyes and ears, and finally whole objects—no matter where in the photo they appear.',
    analogy:
      'Scanning a "Where’s Waldo?" poster with a small window: once you know what a red-and-white stripe looks like, you use the same detector across the entire page.',
    whyItExists:
      'A standard MLP on a 1000×1000 photo needs billions of weights just in layer one and breaks if an object shifts 5 pixels left. CNNs share weights across space (translation equivariance).',
    realWorldExample:
      'Medical scan diagnostics, real-time object detection in self-driving cars, and barcode/face recognition on phones.',
    technicalSummary:
      'Stacks learned 2D convolutional kernels (local receptive fields + parameter sharing), nonlinearities, and spatial pooling/strided convolutions to build translation-equivariant visual hierarchies.',
    technical: {
      formula: '(I * K)(i, j) = \\sum_{m} \\sum_{n} I(i + m,\\, j + n)\\, K(m, n)',
      formulaCaption: 'Discrete 2D cross-correlation (convolution) of image I with learned kernel K.',
      keyProperties: [
        'Strong visual inductive bias: locality and translation equivariance',
        'Dramatically fewer parameters than dense MLPs for spatial data',
      ],
      limitations: [
        'Small local receptive fields struggle to relate distant image regions without many layers',
        'Challenged at massive scale by Vision Transformers (ViT)',
      ],
    },
    history: [
      { year: 1980, title: 'Neocognitron', detail: 'Kunihiko Fukushima proposes hierarchical visual cells inspired by Hubel & Wiesel.' },
      { year: 1989, title: 'LeNet', detail: 'Yann LeCun trains CNNs with backprop to read handwritten ZIP codes.' },
      { year: 2012, title: 'AlexNet on ImageNet', detail: 'Deep GPU CNNs dominate Computer Vision.' },
    ],
    quiz: {
      prompt: 'Why do CNNs work so much better than plain MLPs on images?',
      options: [
        'They reuse small local pattern-detectors across the entire image, exploiting spatial structure',
        'They ignore color and only read image filenames',
        'They require zero training examples',
      ],
      correctIndex: 0,
      explanation:
        'Weight sharing via sliding filters means a CNN detects a cat ear whether it appears in the top-left or bottom-right corner using far fewer parameters.',
    },
  },
  {
    id: 'rnn',
    label: 'Recurrent Neural Network (RNN)',
    shortLabel: 'RNN',
    category: 'architecture',
    domains: ['nlp', 'deep-learning'],
    year: 1986,
    tagline: 'Sequence-processing networks with a feedback loop that carries a rolling memory from word to word.',
    puzzleTier: 2,
    prerequisites: ['mlp', 'nlp'],
    isStarterNode: true,
    beginnerSummary:
      'When you read a sentence, you don’t forget the first word by the time you reach the last. An RNN reads one word at a time and passes a summary ("hidden state") forward to itself at the next step.',
    analogy:
      'Reading a novel through a keyhole one word at a time while keeping a single sticky-note summary in your hand that you rewrite after every word.',
    whyItExists:
      'Standard feedforward networks require fixed-size inputs and have no memory across time. Text, speech, and stock prices are variable-length sequences.',
    realWorldExample:
      'Early neural machine translation, speech recognition, and sensor time-series forecasting.',
    technicalSummary:
      'Applies the same recurrence relation h_t = tanh(W_hh h_{t-1} + W_xh x_t + b) across time steps, trained via Backpropagation Through Time (BPTT).',
    technical: {
      formula: 'h_t = \\tanh\\!\\left(W_{hh} h_{t-1} + W_{xh} x_t + b\\right)',
      formulaCaption: 'Recurrent hidden state update carrying sequential context.',
      keyProperties: [
        'Processes arbitrary-length sequences with shared parameters across time',
        'Natural inductive bias for temporal causality',
      ],
      limitations: [
        'Vanishing gradients erase long-range memory after ~10-20 steps',
        'Strictly sequential computation prevents parallel GPU training across tokens',
      ],
    },
    history: [
      { year: 1982, title: 'Hopfield Networks', detail: 'Recurrent associative memory networks.' },
      { year: 1986, title: 'Jordan & Elman RNNs', detail: 'Sequential context units trained with BPTT.' },
      { year: 2017, title: 'Superseded in NLP by Transformers', detail: 'Parallelizable self-attention solves the sequential bottleneck.' },
    ],
    quiz: {
      prompt: 'What are the two biggest bottlenecks of classic RNNs that motivated LSTMs and later Transformers?',
      options: [
        'They forget long-range context (vanishing gradients) and must process words sequentially one-by-one',
        'They can only process images and never text',
        'They have too much memory and refuse to forget',
      ],
      correctIndex: 0,
      explanation:
        'Passing everything through one tiny hidden vector loses early information, and waiting for step t-1 before computing step t prevents massive GPU parallelism.',
    },
  },
  {
    id: 'lstm',
    label: 'Long Short-Term Memory (LSTM)',
    shortLabel: 'LSTM',
    category: 'architecture',
    domains: ['nlp', 'deep-learning'],
    year: 1997,
    tagline: 'A gated recurrent architecture with a protected "memory highway" that remembers clues across long sequences.',
    puzzleTier: 2,
    prerequisites: ['rnn'],
    isStarterNode: true,
    beginnerSummary:
      'Standard RNNs had short-term memory loss. LSTM solved this by adding a dedicated memory conveyor belt ("cell state") protected by three smart gates: what to forget, what new info to write, and what to output right now.',
    analogy:
      'Upgrade from a tiny sticky note to a binder with an eraser (Forget Gate), a highlighter (Input Gate), and bookmarks (Output Gate).',
    whyItExists:
      'To remember the subject of a paragraph ("She grew up in France... [50 words later] ...she speaks fluent ___") without the gradient vanishing to zero.',
    realWorldExample:
      'Powered Google Translate (2016), Siri speech models, and early handwriting recognition before Transformers took over.',
    technicalSummary:
      'Introduces an additive cell state c_t = f_t ⊙ c_{t-1} + i_t ⊙ c̃_t (the Constant Error Carousel) allowing gradients to flow unchanged across hundreds of time steps.',
    technical: {
      formula: 'c_t = f_t \\odot c_{t-1} + i_t \\odot \\tanh\\!\\left(W_c [h_{t-1}, x_t] + b_c\\right)',
      formulaCaption: 'Gated additive cell-state update preventing vanishing gradients.',
      keyProperties: [
        'Forget, input, and output sigmoid gates learn dynamically what to keep',
        'Dramatically mitigates vanishing gradients compared to vanilla RNNs',
      ],
      limitations: [
        'Still sequential O(T) across sequence length—cannot parallelize training across tokens',
        'Information bottleneck when compressing long documents into a fixed vector',
      ],
    },
    history: [
      { year: 1997, title: 'Hochreiter & Schmidhuber', detail: 'Publish the seminal LSTM paper in Neural Computation.' },
      { year: 2000, title: 'Forget Gate Added', detail: 'Gers et al. add the forget gate, completing the modern LSTM cell.' },
      { year: 2016, title: 'Google Neural Machine Translation', detail: '8-layer LSTM seq2seq with attention transforms Google Translate.' },
    ],
  },
  {
    id: 'residual-connections',
    label: 'Residual Connections (Skip Connections)',
    shortLabel: 'Residual Skip',
    category: 'concept',
    domains: ['deep-learning', 'computer-vision'],
    year: 2015,
    tagline: 'Simple shortcut wires (y = F(x) + x) that let signals and gradients bypass layers unscathed.',
    puzzleTier: 2,
    prerequisites: ['backpropagation', 'cnn'],
    beginnerSummary:
      'Weirdly, making neural networks deeper than ~20 layers used to make them perform WORSE! Residual connections add a direct bypass wire around every block so a layer only has to learn the small adjustment (residual) instead of rebuilding the whole signal from scratch.',
    analogy:
      'Editing a draft with Track Changes instead of retyping the entire book from memory at every revision—if a layer isn’t needed, it simply contributes zero.',
    whyItExists:
      'Without skip connections, gradients degrade through dozens of matrix multiplications. Skip connections create an unobstructed gradient superhighway.',
    realWorldExample:
      'Used in virtually EVERY modern deep architecture: ResNet, Transformers, GPT, Stable Diffusion U-Nets, and AlphaFold.',
    technicalSummary:
      'Reparameterizes a block to compute H(x) = F(x) + x. During backpropagation, ∂H/∂x = ∂F/∂x + I guarantees an unimpeded identity gradient path.',
    technical: {
      formula: 'y = \\mathcal{F}\\bigl(x,\\, \\{W_i\\}\\bigr) + x',
      formulaCaption: 'Residual block adding original input x directly to transformed residual F(x).',
      keyProperties: [
        'Enables stable training of 100+ and even 1,000+ layer networks',
        'Smooths the loss landscape dramatically (Li et al., 2018)',
      ],
      limitations: [
        'Requires matching dimensions (or a lightweight linear projection) between x and F(x)',
      ],
    },
    history: [
      { year: 2015, title: 'Highway Networks & ResNet', detail: 'Srivastava et al. (Highway) and He et al. (ResNet) unlock ultra-deep networks.' },
      { year: 2017, title: 'Adopted in Transformer', detail: 'Every Attention and FFN sublayer uses residual "Add & Norm" pathways.' },
    ],
  },
  {
    id: 'tokenization',
    label: 'Tokenization & Embeddings',
    shortLabel: 'Embeddings',
    category: 'concept',
    domains: ['nlp', 'deep-learning'],
    year: 2013,
    tagline: 'Chopping text into subword pieces ("tokens") and mapping each piece to a rich list of numbers capturing meaning.',
    puzzleTier: 2,
    prerequisites: ['nlp', 'deep-learning'],
    beginnerSummary:
      'Neural networks can’t read letters directly. First, a tokenizer splits text into common word chunks ("unbelievable" → "un", "believ", "able"). Then an embedding turns each chunk into coordinates in meaning-space where "king" and "queen" sit close together.',
    analogy:
      'Assigning every concept a GPS coordinate in a multi-dimensional library: similar ideas sit on the same shelf, and directions represent relationships like male→female or singular→plural.',
    whyItExists:
      'One-hot IDs treat "cat" and "kitten" as completely unrelated numbers. Learned dense embeddings encode semantic similarity geometrically.',
    realWorldExample:
      'Byte-Pair Encoding (BPE) tokenizers in GPT and Claude, plus semantic vector databases powering modern AI search.',
    technicalSummary:
      'Maps discrete vocabulary tokens into continuous dense embedding vectors via a learned lookup table, initialized via self-supervised co-occurrence or end-to-end language-model training.',
    technical: {
      formula: '\\operatorname{sim}(u, v) = \\frac{u \\cdot v}{\\|u\\|\\,\\|v\\|}',
      formulaCaption: 'Cosine similarity measuring semantic closeness in embedding space.',
      keyProperties: [
        'Subword tokenization (BPE / WordPiece) handles rare and unseen words gracefully',
        'Captures linear semantic analogies and syntactic clusters',
      ],
      limitations: [
        'Tokenization quirks explain why LLMs sometimes struggle to count letters in a word',
      ],
    },
    history: [
      { year: 2003, title: 'Neural Probabilistic Language Model', detail: 'Yoshua Bengio et al. pioneer learned distributed word features.' },
      { year: 2013, title: 'Word2Vec', detail: 'Mikolov et al. scale fast skip-gram/CBOW embeddings.' },
      { year: 2016, title: 'BPE Subword Tokenization', detail: 'Sennrich et al. adapt Byte-Pair Encoding for open-vocabulary NLP.' },
    ],
  },

  // ===================== TIER 3: THE ATTENTION BREAKTHROUGH =====================
  {
    id: 'attention-mechanism',
    label: 'Attention Mechanism',
    shortLabel: 'Attention',
    category: 'concept',
    domains: ['nlp', 'deep-learning'],
    year: 2014,
    tagline: 'Allowing a model to dynamically look back and focus on the most relevant parts of its input at each step.',
    puzzleTier: 3,
    prerequisites: ['lstm', 'tokenization'],
    isStarterNode: true,
    beginnerSummary:
      'Early translators tried to cram an entire 40-word sentence into a single fixed-size summary before translating word 1. Attention let the translator glance back at the exact source word it needed at every moment.',
    analogy:
      'Translating a paragraph while keeping the original page open beside you and pointing your finger at each phrase as you translate it, rather than memorizing the whole page first.',
    whyItExists:
      'Eliminated the "information bottleneck" of seq2seq RNNs, where long sentences degraded sharply in translation quality.',
    realWorldExample:
      'Aligning English and French phrases during translation, or highlighting the exact region of an image when generating a caption.',
    technicalSummary:
      'Computes a dynamic context vector c_t = Σ_j α_{t,j} h_j as a weighted average over all encoder states, where softmax alignment weights α_{t,j} measure compatibility between decoder state and source positions.',
    technical: {
      formula: 'c_t = \\sum_{j} \\alpha_{t,j}\\, h_j, \\qquad \\alpha_{t,j} = \\operatorname{softmax}\\bigl(\\operatorname{score}(s_{t-1}, h_j)\\bigr)',
      formulaCaption: 'Soft alignment weights dynamically spotlight relevant source states.',
      keyProperties: [
        'Breaks the fixed-length context vector bottleneck',
        'Creates direct differentiable paths between distant words',
      ],
      limitations: [
        'Original Bahdanau (2014) attention still sat on top of slow sequential RNNs',
      ],
    },
    history: [
      { year: 2014, title: 'Bahdanau Attention', detail: 'Bahdanau, Cho & Bengio introduce additive attention for Neural Machine Translation.' },
      { year: 2015, title: 'Luong Attention', detail: 'Introduces multiplicative (dot-product) attention variants.' },
      { year: 2017, title: 'Self-Attention replaces recurrence', detail: 'Transformer drops RNNs completely in favor of pure attention.' },
    ],
  },
  {
    id: 'self-attention',
    label: 'Self-Attention',
    shortLabel: 'Self-Attention',
    category: 'concept',
    domains: ['nlp', 'deep-learning', 'generative-ai'],
    year: 2017,
    tagline: 'Every token in a sequence directly attends to every other token to understand context in parallel.',
    puzzleTier: 3,
    prerequisites: ['attention-mechanism'],
    isStarterNode: true,
    interactiveLab: 'attention-visualizer',
    beginnerSummary:
      'Read this sentence: "The animal didn’t cross the street because it was too tired." How do you know "it" means the animal, not the street? Self-Attention lets every word ask every other word in the sentence: "Are you relevant to me?"—all at the exact same instant!',
    analogy:
      'A detective room where every piece of evidence has red strings connecting directly to every other relevant clue simultaneously, instead of reading one index card at a time.',
    whyItExists:
      'By relating all positions directly in O(1) path length, Self-Attention captures long-range meaning AND runs massively in parallel on GPUs.',
    realWorldExample:
      'Resolving pronouns, matching opening/closing code brackets 500 lines apart, and connecting image patches in Vision Transformers.',
    technicalSummary:
      'Intra-sequence attention mapping a sequence of token vectors to contextualized representations by projecting inputs into Queries (Q), Keys (K), and Values (V) and computing pairwise compatibility.',
    technical: {
      formula: '\\operatorname{SelfAttention}(X) = \\operatorname{softmax}\\!\\left(\\frac{(X W_Q)(X W_K)^{\\top}}{\\sqrt{d_k}}\\right)(X W_V)',
      formulaCaption: 'Every token attends to every token via learned Q, K, V projections.',
      keyProperties: [
        'O(1) maximum path length between any two tokens in the sequence',
        'Fully parallelizable across sequence length during training',
      ],
      limitations: [
        'Quadratic O(n²) memory and compute complexity with sequence length n',
        'Permutation-equivariant by default—requires Positional Encoding to know word order',
      ],
    },
    history: [
      { year: 2016, title: 'Intra-Attention', detail: 'Cheng et al. and Lin et al. explore self-attentive sentence representations.' },
      { year: 2017, title: 'Attention Is All You Need', detail: 'Vaswani et al. make multi-head self-attention the sole sequence mixer in Transformers.' },
    ],
    learningObjectives: [
      'See how a word dynamically shifts attention weights to disambiguate meaning',
      'Expand Self-Attention on the board to uncover Q/K/V, Scaled Dot-Product, and Multi-Head Attention',
    ],
    quiz: {
      prompt: 'In "The animal didn’t cross the street because it was too tired", what does Self-Attention do for the word "it"?',
      options: [
        'Assigns high attention weight to "animal" and "tired" so "it" absorbs the right contextual meaning',
        'Deletes the word "it" from the sentence',
        'Only looks at the immediately preceding word "because"',
      ],
      correctIndex: 0,
      explanation:
        'Self-Attention lets "it" directly compare itself with every word in the sentence, linking strongly to "animal" regardless of how many words lie between them.',
    },
  },
  {
    id: 'query-key-value',
    label: 'Query, Key & Value (Q, K, V)',
    shortLabel: 'Q / K / V',
    category: 'concept',
    domains: ['nlp', 'deep-learning'],
    year: 2017,
    tagline: 'The three learned roles each token plays inside Self-Attention: what I seek, what I offer, and what I carry.',
    puzzleTier: 3,
    prerequisites: ['self-attention'],
    beginnerSummary:
      'Every word generates three vectors: a Query ("What clues am I looking for?"), a Key ("What kind of clue am I?"), and a Value ("If you pick me, here is the meaning I will share with you").',
    analogy:
      'Searching YouTube: your search bar text is the Query, each video’s title/tags are the Keys, and the actual video content you watch is the Value.',
    whyItExists:
      'Separating Q, K, and V lets attention be asymmetric—word A can look for adjectives (Q) while offering itself as a noun (K) and passing rich semantic info (V).',
    realWorldExample:
      'In modern LLMs, caching Keys and Values ("KV Cache") is what makes chatbots stream tokens smoothly in real time.',
    technicalSummary:
      'Applies three independent learned linear projection matrices to transform each token embedding into its Query, Key, and Value vectors.',
    technical: {
      formula: 'Q = X W_Q, \\qquad K = X W_K, \\qquad V = X W_V',
      formulaCaption: 'Three independent learned linear projections of input embeddings X.',
      keyProperties: [
        'Decouples matching space (Q·K) from information payload (V)',
        'KV caching during autoregressive decoding avoids recomputing past tokens',
      ],
      limitations: [
        'KV cache grows linearly with context length and batch size, bottlenecking long-context serving',
      ],
    },
    history: [
      { year: 2017, title: 'Formalized in Transformer', detail: 'Inspired by differentiable key-value memory networks.' },
      { year: 2023, title: 'Grouped-Query Attention (GQA)', detail: 'Shares K/V heads across Q heads to shrink LLM memory bandwidth.' },
    ],
  },
  {
    id: 'scaled-dot-product-attention',
    label: 'Scaled Dot-Product Attention',
    shortLabel: 'Scaled Dot-Product',
    category: 'algorithm',
    domains: ['nlp', 'deep-learning'],
    year: 2017,
    tagline: 'The exact fast matrix equation computing attention scores, scaling by √d_k, applying Softmax, and mixing Values.',
    puzzleTier: 3,
    prerequisites: ['query-key-value'],
    beginnerSummary:
      'To measure how well a Query matches a Key, take their dot product (alignment score), divide by √d_k so the numbers don’t explode, run Softmax to turn scores into percentages adding up to 100%, and blend the Values using those percentages.',
    analogy:
      'Turning raw match scores into pie-chart percentages (Softmax) so you take 70% of Clue A’s info, 25% of Clue B’s, and 5% of Clue C’s.',
    whyItExists:
      'Dot products are blazing fast on GPU matrix units, and dividing by √d_k prevents Softmax from saturating into tiny vanishing gradients.',
    realWorldExample:
      'FlashAttention fuses this exact formula into GPU SRAM to run 2-4× faster with exact mathematical equivalence.',
    technicalSummary:
      'Computes scaled dot-product compatibility between Queries and Keys, applies Softmax weights, and blends Values. Dividing by the square root of the key dimension preserves unit variance so Softmax gradients remain well-behaved.',
    technical: {
      formula: '\\operatorname{Attention}(Q, K, V) = \\operatorname{softmax}\\!\\left(\\frac{Q K^{\\top}}{\\sqrt{d_k}}\\right) V',
      formulaCaption: 'The signature equation of the Transformer paper (Vaswani et al., 2017).',
      pseudocode: `scores = matmul(Q, transpose(K)) / sqrt(d_k)
if causal_mask: scores = mask_future(scores, -inf)
weights = softmax(scores, axis=-1)
output = matmul(weights, V)`,
      keyProperties: [
        'Uses highly optimized batched matrix multiplication (GEMM)',
        'Causal masking sets future scores to -∞ for autoregressive models like GPT',
      ],
      limitations: [
        'Standard naive materialization of the n×n score matrix is memory-bandwidth bound',
      ],
    },
    history: [
      { year: 2017, title: 'Vaswani et al.', detail: 'Introduced scaling factor 1/√d_k for stable large-dimension dot-product attention.' },
      { year: 2022, title: 'FlashAttention', detail: 'Tri Dao et al. make scaled dot-product attention IO-aware on modern GPUs.' },
    ],
  },
  {
    id: 'multi-head-attention',
    label: 'Multi-Head Attention',
    shortLabel: 'Multi-Head',
    category: 'concept',
    domains: ['nlp', 'deep-learning'],
    year: 2017,
    tagline: 'Running multiple parallel attention spotlights so the model tracks grammar, pronouns, and facts simultaneously.',
    puzzleTier: 3,
    prerequisites: ['scaled-dot-product-attention'],
    beginnerSummary:
      'With just one attention spotlight, a word has to compromise on what to look at. Multi-Head Attention gives the model 8, 32, or 96 independent spotlights at once—one head tracks grammar, another resolves pronouns, another watches punctuation.',
    analogy:
      'A team of specialists examining the same crime scene simultaneously: one checks fingerprints, one checks timelines, and one checks motives, then they combine their reports.',
    whyItExists:
      'Enables the Transformer to jointly attend to information from different representation subspaces at different positions.',
    realWorldExample:
      'GPT-3 uses 96 attention heads per layer across 96 layers—over 9,000 specialized attention circuits!',
    technicalSummary:
      'Splits model dimension d_model into h parallel heads of dimension d_k = d_model / h, computes Scaled Dot-Product Attention per head, concatenates, and projects with W_O.',
    technical: {
      formula: '\\operatorname{MultiHead}(Q, K, V) = \\operatorname{Concat}(\\text{head}_1, \\dots, \\text{head}_h)\\, W^{O}',
      formulaCaption: 'Parallel attention heads concatenated and fused via output projection Wᴼ.',
      keyProperties: [
        'Same total FLOPs as single-head full-dimension attention, far richer expressiveness',
        'Different heads naturally specialize in syntax, coreference, and induction patterns',
      ],
      limitations: [
        'Some heads can become redundant after training (head pruning research)',
      ],
    },
    history: [
      { year: 2017, title: 'Introduced in Transformer', detail: 'Base model used h = 8 heads; big model used h = 16 heads.' },
    ],
  },
  {
    id: 'positional-encoding',
    label: 'Positional Encoding',
    shortLabel: 'Positional Encoding',
    category: 'concept',
    domains: ['nlp', 'deep-learning'],
    year: 2017,
    tagline: 'Injecting word-order timestamps into token vectors so parallel Self-Attention knows "dog bites man" ≠ "man bites dog".',
    puzzleTier: 3,
    prerequisites: ['self-attention'],
    beginnerSummary:
      'Because Self-Attention looks at every word simultaneously, it has no built-in sense of order—it sees a sentence like a shuffled bag of words! Positional Encoding stamps each word’s vector with a subtle wave pattern marking whether it’s word #1, #2, or #50.',
    analogy:
      'Numbering the pages of a manuscript before tossing them onto a conference table so everyone can read in parallel without losing the order of the story.',
    whyItExists:
      'Without positional signals, swapping two words produces the exact same self-attention output.',
    realWorldExample:
      'Modern LLMs like Llama and Gemma use RoPE (Rotary Positional Embeddings) to rotate Q and K vectors by relative distance.',
    technicalSummary:
      'Original Transformer added deterministic multi-frequency sine and cosine waves to token embeddings. Modern architectures favor relative schemes like RoPE and ALiBi for stronger long-context extrapolation.',
    technical: {
      formula: '\\operatorname{PE}_{(\\text{pos},\\, 2i)} = \\sin\\!\\left(\\frac{\\text{pos}}{10000^{2i / d_{\\text{model}}}}\\right)',
      formulaCaption: 'Sinusoidal positional encoding across multiple frequencies.',
      keyProperties: [
        'Allows relative distances to be represented as linear transformations',
        'RoPE encodes relative position directly inside the Q·K dot product',
      ],
      limitations: [
        'Extending context length far beyond training length requires careful scaling (e.g., YaRN)',
      ],
    },
    history: [
      { year: 2017, title: 'Sinusoidal & Learned Absolute PE', detail: 'Introduced in Attention Is All You Need.' },
      { year: 2021, title: 'RoPE (RoFormer)', detail: 'Su et al. introduce Rotary Position Embedding, now dominant in open LLMs.' },
    ],
  },
  {
    id: 'transformer',
    label: 'Transformer',
    shortLabel: 'Transformer',
    category: 'architecture',
    domains: ['nlp', 'deep-learning', 'generative-ai', 'computer-vision'],
    year: 2017,
    tagline: 'The unifying architecture that replaced recurrence with Multi-Head Self-Attention and launched modern AI.',
    puzzleTier: 3,
    prerequisites: ['self-attention', 'residual-connections'],
    isStarterNode: true,
    interactiveLab: 'attention-visualizer',
    beginnerSummary:
      'The Transformer is the single most important invention of modern AI. By ditching slow word-by-word RNNs and stacking Self-Attention blocks with Residual Connections, it let AI train on the entire internet in parallel—giving birth to BERT, GPT, Claude, Gemini, and Vision Transformers.',
    analogy:
      'Replacing a single-lane dirt road (RNNs) with a 100-lane superhighway where every word in a document talks directly to every other word at once.',
    whyItExists:
      'RNNs and LSTMs hit a scaling wall on GPUs because they couldn’t parallelize across sequence length. Transformers turned sequence modeling into pure parallel matrix multiplication.',
    realWorldExample:
      'Powers virtually all frontier LLMs (GPT-4, Gemini, Claude, Llama), image classifiers (ViT), audio models (Whisper), and protein predictors (AlphaFold).',
    technicalSummary:
      'Stacks N identical blocks combining Multi-Head Self-Attention, Residual Connections, Layer Normalization, and position-wise Feed-Forward Networks (MLPs). Supports Encoder-only (BERT), Decoder-only (GPT), and Encoder-Decoder (T5) variants.',
    technical: {
      formula: 'x^{\\prime} = \\operatorname{LayerNorm}\\bigl(x + \\operatorname{MultiHead}(x)\\bigr), \\qquad y = \\operatorname{LayerNorm}\\bigl(x^{\\prime} + \\operatorname{FFN}(x^{\\prime})\\bigr)',
      formulaCaption: 'Core Transformer layer combining attention mixing and per-token MLP processing.',
      keyProperties: [
        'Scales smoothly across 6+ orders of magnitude of compute (Scaling Laws)',
        'Modality-agnostic: works on text tokens, image patches, audio frames, and DNA',
      ],
      limitations: [
        'O(n²) attention cost over very long contexts (addressed via FlashAttention, ring attention, hybrid SSMs)',
        'Requires large datasets due to weaker built-in inductive bias than CNNs',
      ],
    },
    history: [
      { year: 2017, title: 'Attention Is All You Need', detail: 'Eight Google researchers publish the Transformer at NeurIPS 2017.' },
      { year: 2018, title: 'Encoder & Decoder Split', detail: 'BERT (encoder) and GPT (decoder) demonstrate massive transfer learning.' },
      { year: 2020, title: 'Crosses into Vision', detail: 'ViT proves Transformers outperform CNNs on ImageNet at scale.' },
    ],
    learningObjectives: [
      'Identify the core internal components: Self-Attention, Multi-Head Attention, Positional Encoding, Residual Connections, and FFN',
      'Explain why Transformers scaled dramatically better than LSTMs',
    ],
    quiz: {
      prompt: 'What key architectural change allowed Transformers to train on massively larger datasets than LSTMs?',
      options: [
        'Replacing sequential step-by-step recurrence with parallel Self-Attention across all tokens',
        'Removing all weights and biases from the network',
        'Running only on CPUs instead of GPUs',
      ],
      correctIndex: 0,
      explanation:
        'Removing sequential recurrence unlocked massive GPU parallelism across entire sequences, letting researchers scale models by orders of magnitude.',
    },
  },
];
