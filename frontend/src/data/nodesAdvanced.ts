import { KnowledgeNode } from '../types/knowledge';

export const ADVANCED_NODES: KnowledgeNode[] = [
  // ===================== TIER 3 & 4: LANDMARK MODELS & ARCHITECTURES =====================
  {
    id: 'alexnet',
    label: 'AlexNet',
    shortLabel: 'AlexNet',
    category: 'model',
    domains: ['computer-vision', 'deep-learning'],
    year: 2012,
    tagline: 'The GPU-trained deep CNN that shattered ImageNet records in 2012 and ignited the modern deep learning boom.',
    puzzleTier: 2,
    prerequisites: ['cnn', 'imagenet'],
    beginnerSummary:
      'In 2012, AlexNet entered the ImageNet image-recognition competition and beat every traditional computer vision method by a jaw-dropping margin—proving to the world that deep neural networks + GPUs + big data could transform AI.',
    analogy:
      'The "Wright Brothers flight" of modern deep learning: people had built neural nets before, but AlexNet proved they could truly soar at scale.',
    whyItExists:
      'Combined four breakthroughs at once: deep CNNs, ReLU activations, Dropout regularization, and training across two consumer NVIDIA GTX 580 GPUs.',
    realWorldExample:
      'Triggered the wave of investments that led to modern autonomous perception, smartphone photo search, and GPU-accelerated AI infrastructure.',
    technicalSummary:
      '8-layer architecture (5 convolutional + 3 fully connected, ~60M parameters) trained on 1.2M ImageNet images, achieving 15.3% top-5 error vs. 26.2% runner-up.',
    technical: {
      keyProperties: [
        'Popularized ReLU activations for 6× faster convergence than tanh',
        'Introduced Dropout and aggressive image data augmentation to combat overfitting',
      ],
      limitations: [
        'Large 11×11 initial filters and heavy FC layers made it parameter-inefficient compared to ResNet',
      ],
    },
    history: [
      { year: 2012, title: 'ILSVRC 2012 Victory', detail: 'Alex Krizhevsky, Ilya Sutskever, and Geoffrey Hinton win by >10.8 percentage points.' },
    ],
  },
  {
    id: 'resnet',
    label: 'ResNet',
    shortLabel: 'ResNet',
    category: 'model',
    domains: ['computer-vision', 'deep-learning'],
    year: 2015,
    tagline: '152-layer Residual Network that solved deep network degradation and surpassed human-level ImageNet accuracy.',
    puzzleTier: 2,
    prerequisites: ['cnn', 'residual-connections'],
    isStarterNode: true,
    beginnerSummary:
      'Before ResNet, neural networks topped out around 20 layers before collapsing in accuracy. Using Residual Skip Connections, ResNet cleanly trained 152 layers—beating human-level error on ImageNet and becoming the backbone of computer vision for years.',
    analogy:
      'Building a skyscraper with express elevators (skip connections) so signals never get lost climbing 152 floors.',
    whyItExists:
      'Solved the "degradation problem" where deeper plain CNNs paradoxically had higher training error than shallower ones.',
    realWorldExample:
      'Still widely deployed as a fast, rock-solid visual backbone in medical imaging, factory quality inspection, and edge vision cameras.',
    technicalSummary:
      'Stacks bottleneck residual blocks (1×1 → 3×3 → 1×1 convolutions + identity skip) with Batch Normalization, achieving 3.57% top-5 error on ImageNet-1K.',
    technical: {
      keyProperties: [
        'Won ILSVRC & COCO 2015 across classification, detection, localization, and segmentation',
        'Established residual connections as a universal principle across all deep learning',
      ],
      limitations: [
        'Purely local inductive bias compared to hybrid/ViT models at web-scale pretraining',
      ],
    },
    history: [
      { year: 2015, title: 'He et al. (Microsoft Research)', detail: 'ResNet-152 wins ImageNet 2015; paper becomes one of the most cited in AI history.' },
    ],
  },
  {
    id: 'word2vec',
    label: 'Word2Vec',
    shortLabel: 'Word2Vec',
    category: 'model',
    domains: ['nlp'],
    year: 2013,
    tagline: 'Efficient shallow neural model that showed word meanings obey vector arithmetic (king - man + woman ≈ queen).',
    puzzleTier: 2,
    prerequisites: ['tokenization'],
    beginnerSummary:
      'Word2Vec read billions of words and gave every word a numeric "meaning vector" by learning which words appear in similar contexts. Shockingly, math on those vectors captured real analogies like Paris - France + Italy ≈ Rome!',
    analogy:
      'You can tell what an unfamiliar word means just by the company it keeps—Word2Vec turned that linguistic rule into geometry.',
    whyItExists:
      'Made high-quality semantic word vectors fast and cheap to train on massive raw text corpora without human labels.',
    realWorldExample:
      'Early semantic search, recommendation engines ("Item2Vec"), and pre-Transformer NLP pipelines.',
    technicalSummary:
      'Two architectures—CBOW (predict center word from context) and Skip-Gram (predict surrounding context from center word)—trained efficiently with Negative Sampling.',
    technical: {
      keyProperties: [
        'Linear semantic and syntactic regularities emerge naturally in embedding space',
      ],
      limitations: [
        'Static embeddings: "bank" gets one single vector whether it means river bank or money bank (solved later by BERT)',
      ],
    },
    history: [
      { year: 2013, title: 'Mikolov et al. at Google', detail: 'Published Efficient Estimation of Word Representations in Vector Space.' },
    ],
  },
  {
    id: 'bert',
    label: 'BERT',
    shortLabel: 'BERT',
    category: 'model',
    domains: ['nlp', 'deep-learning'],
    year: 2018,
    tagline: 'Bidirectional Encoder Transformer pretrained by filling in masked words—revolutionizing language understanding.',
    puzzleTier: 4,
    prerequisites: ['transformer'],
    isStarterNode: true,
    beginnerSummary:
      'BERT reads a sentence from BOTH directions at once (left-to-right AND right-to-left) by playing a massive fill-in-the-blank game on Wikipedia and books. Because it sees the whole context, it understands that "bank" means different things in "river bank" vs. "bank account."',
    analogy:
      'Learning a language by doing millions of crossword-style fill-in-the-blank puzzles where you use clues both before AND after the missing word.',
    whyItExists:
      'Previous models read strictly left-to-right or used static word vectors. Bidirectional pretraining let one model be fine-tuned to dominate 11 NLP benchmarks at once.',
    realWorldExample:
      'Google Search query understanding, legal/medical document classification, and high-accuracy semantic search embeddings.',
    technicalSummary:
      'Encoder-only Transformer pretrained with Masked Language Modeling (MLM: mask 15% of tokens and predict them from bidirectional context) and Next Sentence Prediction (NSP).',
    technical: {
      keyProperties: [
        'Deep bidirectional contextual representations',
        'Launched the "Pretrain once, fine-tune anywhere" paradigm in NLP',
      ],
      limitations: [
        'Not designed for open-ended text generation (unlike autoregressive decoders such as GPT)',
      ],
    },
    history: [
      { year: 2018, title: 'Devlin et al. (Google AI)', detail: 'BERT sets new state-of-the-art across GLUE, SQuAD, and MultiNLI.' },
      { year: 2019, title: 'Deployed in Google Search', detail: 'Improves understanding of 1 in 10 search queries.' },
    ],
    quiz: {
      prompt: 'How does BERT differ architecturally from GPT?',
      options: [
        'BERT is a bidirectional Encoder trained on fill-in-the-blank understanding; GPT is a causal Decoder trained on next-token generation',
        'BERT uses CNNs while GPT uses decision trees',
        'BERT cannot read English text',
      ],
      correctIndex: 0,
      explanation:
        'BERT sees both left and right context simultaneously (ideal for comprehension/search), while GPT masks future tokens to generate coherent text step-by-step.',
    },
  },
  {
    id: 'gpt-3',
    label: 'GPT & Large Language Models',
    shortLabel: 'GPT / LLMs',
    category: 'model',
    domains: ['nlp', 'generative-ai'],
    year: 2020,
    tagline: 'Autoregressive Decoder Transformers scaled to 175B+ parameters, unlocking few-shot reasoning from next-token prediction.',
    puzzleTier: 4,
    prerequisites: ['transformer', 'scaling-laws'],
    isStarterNode: true,
    interactiveLab: 'token-predictor',
    beginnerSummary:
      'GPT models use ONLY the Decoder half of a Transformer and have one deceptively simple training goal: predict the very next token! Yet when scaled up to billions of parameters and trillions of words, predicting the next word forces the model to learn grammar, world facts, coding, and reasoning.',
    analogy:
      'To accurately guess the final word of a mystery novel—or the next line of a math proof—you actually have to understand the entire plot and logic leading up to it!',
    whyItExists:
      'GPT-3 discovered "In-Context Learning": instead of retraining the model for every task, you can simply describe the task in plain English ("prompting") and it adapts on the fly.',
    realWorldExample:
      'Conversational AI assistants, coding copilots, tutoring systems, and autonomous software agents.',
    technicalSummary:
      'Causal (masked) Decoder-only Transformer trained via autoregressive cross-entropy loss P(x) = Π_t P(x_t | x_{<t}). Emergent zero-shot and few-shot generalization arises at scale.',
    technical: {
      formula: '\\mathcal{L} = -\\sum_{t=1}^{T} \\log P_{\\theta}\\bigl(x_t \\mid x_1, \\dots, x_{t-1}\\bigr)',
      formulaCaption: 'Autoregressive next-token negative log-likelihood objective.',
      keyProperties: [
        'Single generalist model handles translation, coding, QA, and summarization via prompting',
        'Follows predictable neural scaling laws across compute, data, and parameters',
      ],
      limitations: [
        'Can hallucinate plausible-sounding falsehoods when uncertain',
        'Raw base models need post-training (SFT + RLHF) to reliably follow user instructions',
      ],
    },
    history: [
      { year: 2018, title: 'GPT-1 (117M)', detail: 'Radford et al. prove generative pretraining transfers across NLP tasks.' },
      { year: 2019, title: 'GPT-2 (1.5B)', detail: 'Demonstrates coherent zero-shot text generation.' },
      { year: 2020, title: 'GPT-3 (175B)', detail: 'Brown et al. reveal powerful in-context few-shot learning.' },
      { year: 2022, title: 'ChatGPT & Frontier Era', detail: 'RLHF transforms base LLMs into conversational assistants.' },
    ],
  },
  {
    id: 'vit',
    label: 'Vision Transformer (ViT)',
    shortLabel: 'Vision Transformer',
    category: 'architecture',
    domains: ['computer-vision', 'deep-learning'],
    year: 2020,
    tagline: 'Treats an image as a sequence of 16×16 pixel patches and feeds them directly into a standard Transformer.',
    puzzleTier: 4,
    prerequisites: ['transformer', 'cnn'],
    beginnerSummary:
      'For decades, Computer Vision belonged exclusively to CNNs. ViT asked a bold question: what if we chop an image into 16×16 square puzzle pieces, treat each patch like a "word," and hand it to a plain text Transformer? At large scale, it beat the best CNNs!',
    analogy:
      'Cutting a photograph into a grid of Lego tiles and letting Self-Attention instantly connect a tile in the top-left corner to a tile in the bottom-right.',
    whyItExists:
      'Unified vision and language onto the exact same Transformer backbone, unlocking multimodal AI models that see and read seamlessly.',
    realWorldExample:
      'Visual encoders inside CLIP, GPT-4o, Gemini, and modern autonomous driving perception stacks.',
    technicalSummary:
      'Splits image H×W×C into N = HW/P² flattened patches of size P×P, linearly projects them with learned positional embeddings, and applies a standard Transformer Encoder.',
    technical: {
      keyProperties: [
        'Global receptive field from layer 1 (unlike CNNs)',
        'Scales better than CNNs when pretrained on huge datasets (JFT-300M / LAION)',
      ],
      limitations: [
        'Lacks CNN spatial inductive bias, so underperforms on tiny datasets without heavy augmentation or pretraining',
      ],
    },
    history: [
      { year: 2020, title: 'Dosovitskiy et al. (Google Brain)', detail: '"An Image is Worth 16x16 Words" published at ICLR 2021.' },
    ],
  },
  {
    id: 'gan',
    label: 'Generative Adversarial Network (GAN)',
    shortLabel: 'GAN',
    category: 'architecture',
    domains: ['generative-ai', 'computer-vision'],
    year: 2014,
    tagline: 'Two neural networks locked in a creative duel: a Forger (Generator) trying to fool a Detective (Discriminator).',
    puzzleTier: 3,
    prerequisites: ['cnn', 'generative-ai'],
    beginnerSummary:
      'A GAN pits two AI networks against each other: the Generator tries to paint fake photos from random noise, and the Discriminator tries to spot fakes from real photos. As both train together, the Generator becomes an astonishingly realistic artist.',
    analogy:
      'An art forger and an art detective competing for years—every time the detective learns a new tell, the forger gets dramatically better, until fakes are indistinguishable from real masterpieces.',
    whyItExists:
      'Produced the first truly sharp, photorealistic AI-generated faces and images before Diffusion models arrived.',
    realWorldExample:
      'StyleGAN photorealistic faces, image super-resolution, and photo-to-painting style transfer.',
    technicalSummary:
      'Minimax two-player zero-sum game: min_G max_D E[log D(x)] + E[log(1 - D(G(z)))].',
    technical: {
      formula: '\\min_{G}\\max_{D}\\; \\mathbb{E}_{x \\sim p_{\\text{data}}}[\\log D(x)] + \\mathbb{E}_{z \\sim p_z}[\\log(1 - D(G(z)))]',
      formulaCaption: 'Adversarial minimax objective pitting Generator G against Discriminator D.',
      keyProperties: [
        'Fast single-pass image sampling',
        'Sharp perceptual fidelity without blurry pixel-averaging losses',
      ],
      limitations: [
        'Notoriously unstable training and "mode collapse" (generating only a few repetitive samples)',
      ],
    },
    history: [
      { year: 2014, title: 'Ian Goodfellow et al.', detail: 'Conceived in a Montreal pub debate and published at NeurIPS 2014.' },
      { year: 2019, title: 'StyleGAN', detail: 'NVIDIA generates uncanny high-resolution human portraits.' },
    ],
  },
  {
    id: 'diffusion-models',
    label: 'Diffusion Models',
    shortLabel: 'Diffusion',
    category: 'architecture',
    domains: ['generative-ai', 'computer-vision'],
    year: 2020,
    tagline: 'Generative models that learn to sculpt crisp images out of pure TV-static noise by reversing gradual corruption.',
    puzzleTier: 4,
    prerequisites: ['generative-ai', 'residual-connections'],
    beginnerSummary:
      'Take a clean photo and slowly sprinkle static noise over it until nothing is left but random snow. A Diffusion Model learns the reverse trick: starting from pure static, it gently denoises step-by-step until a brand-new image emerges matching your text prompt.',
    analogy:
      'Like watching a sculptor chip away marble dust in reverse—starting from a chaotic cloud of static and refining rough silhouettes into crisp details.',
    whyItExists:
      'Avoided GAN training instability and mode collapse while achieving extraordinary diversity, prompt control, and photorealism.',
    realWorldExample:
      'Stable Diffusion, Midjourney, DALL·E, and modern AI video generators.',
    technicalSummary:
      'Defines a Markov forward noising process q(x_t | x_{t-1}) and trains a neural denoiser ε_θ(x_t, t, c) (typically U-Net or Diffusion Transformer / DiT) to predict added noise or velocity.',
    technical: {
      formula: '\\mathcal{L}_{\\text{simple}} = \\mathbb{E}_{t, x_0, \\epsilon}\\!\\left[\\left\\|\\epsilon - \\epsilon_{\\theta}\\!\\left(\\sqrt{\\bar{\\alpha}_t}\\, x_0 + \\sqrt{1 - \\bar{\\alpha}_t}\\,\\epsilon,\\; t\\right)\\right\\|^{2}\\right]',
      formulaCaption: 'Denoising Diffusion Probabilistic Model (DDPM) noise-prediction loss.',
      keyProperties: [
        'Stable supervised-like MSE training objective',
        'Latent Diffusion (Stable Diffusion) runs inside a compressed space for 10× speed',
      ],
      limitations: [
        'Iterative multi-step sampling is slower than single-pass models (improved by distillation & flow matching)',
      ],
    },
    history: [
      { year: 2015, title: 'Nonequilibrium Thermodynamics', detail: 'Sohl-Dickstein et al. propose diffusion-based generative modeling.' },
      { year: 2020, title: 'DDPM', detail: 'Ho, Jain & Abbeel demonstrate high-fidelity image synthesis.' },
      { year: 2022, title: 'Latent Diffusion / Stable Diffusion', detail: 'Rombach et al. bring text-to-image synthesis to consumer GPUs.' },
    ],
  },
  {
    id: 'stable-diffusion',
    label: 'Stable Diffusion',
    shortLabel: 'Stable Diffusion',
    category: 'model',
    domains: ['generative-ai', 'computer-vision'],
    year: 2022,
    tagline: 'Open-weights Latent Diffusion model fusing VAE compression, Diffusion denoising, and CLIP text conditioning.',
    puzzleTier: 4,
    prerequisites: ['diffusion-models', 'transformer'],
    beginnerSummary:
      'Running diffusion on raw megapixel images was brutally slow. Stable Diffusion shrinks images into a compact "latent space," denoises there using your text prompt as a compass, and expands the result back into a crisp HD image—fast enough to run on a laptop.',
    analogy:
      'Sketching and revising a blueprint on a pocket notepad before projecting it onto a billboard.',
    whyItExists:
      'Democratized state-of-the-art text-to-image generation by drastically lowering compute needs and releasing open model weights.',
    realWorldExample:
      'Concept art, product design prototyping, architectural visualization, and open-source creative workflows.',
    technicalSummary:
      'Latent Diffusion Model (LDM) combining a perceptual VAE encoder/decoder, cross-attention conditioned U-Net/DiT denoiser, and frozen CLIP/T5 text encoders.',
    history: [
      { year: 2022, title: 'Rombach et al. (LMU Munich / CompVis)', detail: 'High-Resolution Image Synthesis with Latent Diffusion Models.' },
    ],
  },
  {
    id: 'scaling-laws',
    label: 'Neural Scaling Laws',
    shortLabel: 'Scaling Laws',
    category: 'concept',
    domains: ['deep-learning', 'generative-ai'],
    year: 2020,
    tagline: 'Empirical power-law discovery showing LLM loss improves smoothly and predictably as compute, data, and size grow.',
    puzzleTier: 4,
    prerequisites: ['transformer', 'loss-function'],
    beginnerSummary:
      'Researchers discovered a startling law of nature for Transformers: if you double model size, training data, and compute together in the right ratio, performance improves along a shockingly straight, predictable curve—letting labs forecast mega-models before training them.',
    analogy:
      'Like Moore’s Law for intelligence: a reliable engineering recipe showing how much smarter a model gets for every 10× increase in training budget.',
    whyItExists:
      'Gave researchers the scientific confidence to invest in massive multi-thousand-GPU training runs instead of guessing blindly.',
    realWorldExample:
      'Chinchilla scaling laws showed that smaller models trained on more tokens beat oversized, under-trained models—directly shaping Llama and Gemma.',
    technicalSummary:
      'Kaplan et al. (2020) and Hoffmann et al. (Chinchilla, 2022) showed that test cross-entropy loss decays smoothly as a power law of parameters N and training tokens D, finding compute-optimal scaling requires growing tokens roughly proportionally with parameters (~20 tokens per parameter).',
    technical: {
      formula: 'L(N, D) = E + \\frac{A}{N^{\\alpha}} + \\frac{B}{D^{\\beta}}',
      formulaCaption: 'Parametric Chinchilla scaling law relating parameters N and tokens D to irreducible loss E.',
      keyProperties: [
        'Predicts large-run loss accurately from small cheap pilot runs',
        'Extended to inference-time test-time compute scaling in modern reasoning models',
      ],
      limitations: [
        'High-quality human web text is finite, motivating synthetic data and RL post-training',
      ],
    },
    history: [
      { year: 2020, title: 'Kaplan et al. (OpenAI)', detail: 'Scaling Laws for Neural Language Models.' },
      { year: 2022, title: 'Chinchilla (DeepMind)', detail: 'Hoffmann et al. prove data scaling is equally critical to parameter scaling.' },
    ],
  },
  {
    id: 'rlhf',
    label: 'RLHF (Reinforcement Learning from Human Feedback)',
    shortLabel: 'RLHF',
    category: 'algorithm',
    domains: ['reinforcement-learning', 'ai-safety', 'nlp'],
    year: 2022,
    tagline: 'Fine-tuning language models using human preference comparisons so they become helpful, honest, and safe.',
    puzzleTier: 4,
    prerequisites: ['gpt-3', 'reinforcement-learning'],
    beginnerSummary:
      'A raw pretrained LLM only knows how to autocomplete internet text—it might answer your question with another question! RLHF asks humans to rank pairs of model answers, trains a "Reward Model" of human taste, and uses Reinforcement Learning to steer the LLM toward answers people actually prefer.',
    analogy:
      'A raw base model has read the entire library; RLHF is the coach who teaches it manners, clarity, and how to genuinely help the person asking.',
    whyItExists:
      'Bridges the gap between "predicting the next internet token" and "following human instructions safely and accurately."',
    realWorldExample:
      'The crucial ingredient that transformed GPT-3 into InstructGPT and ChatGPT, and underpins modern assistant alignment.',
    technicalSummary:
      'Three-stage pipeline: (1) Supervised Fine-Tuning (SFT) on demonstrations, (2) Reward Model training via Bradley-Terry pairwise preferences, (3) Policy optimization (PPO or DPO) with a KL-divergence penalty keeping outputs near the reference policy.',
    technical: {
      formula: '\\max_{\\pi}\\; \\mathbb{E}\\!\\left[ r_{\\phi}(x, y) - \\beta\\, D_{\\mathrm{KL}}\\!\\bigl(\\pi(y \\mid x)\\,\\|\\,\\pi_{\\text{ref}}(y \\mid x)\\bigr) \\right]',
      formulaCaption: 'KL-regularized RLHF objective maximizing learned reward without drifting off-distribution.',
      keyProperties: [
        'Allows learning complex qualitative human preferences impossible to write as rules',
        'KL penalty prevents reward hacking and gibberish collapse',
      ],
      limitations: [
        'Can encourage sycophancy (agreeing with user mistakes) if human raters reward confidence over truth',
      ],
    },
    history: [
      { year: 2017, title: 'Deep RL from Human Preferences', detail: 'Christiano et al. teach Atari & MuJoCo agents from preference comparisons.' },
      { year: 2022, title: 'InstructGPT', detail: 'Ouyang et al. show a 1.3B RLHF model is preferred by humans over a 175B raw GPT-3 model.' },
    ],
  },
  {
    id: 'alphago',
    label: 'AlphaGo',
    shortLabel: 'AlphaGo',
    category: 'model',
    domains: ['reinforcement-learning', 'deep-learning'],
    year: 2016,
    tagline: 'Deep Reinforcement Learning + Tree Search system that defeated 18-time world Go champion Lee Sedol.',
    puzzleTier: 4,
    prerequisites: ['reinforcement-learning', 'cnn'],
    beginnerSummary:
      'The ancient game of Go has more board positions than atoms in the observable universe—making brute-force chess search impossible. AlphaGo combined intuition (deep neural networks) with planning (Monte Carlo Tree Search) and played millions of games against itself to invent moves humans had never seen.',
    analogy:
      'Combining a grandmaster’s gut instinct (Policy & Value networks) with calculating variations ahead (Tree Search).',
    whyItExists:
      'Proved deep RL could conquer long-horizon strategic intuition problems previously thought decades away.',
    realWorldExample:
      'Its self-play and search lineage directly inspired AlphaZero, AlphaFold (protein folding), and modern reasoning search in LLMs.',
    technicalSummary:
      'Combines a Policy Network p(a|s), a Value Network v(s), and Monte Carlo Tree Search (MCTS), trained first on expert games and refined via self-play reinforcement learning.',
    history: [
      { year: 2016, title: 'Match vs. Lee Sedol (4–1)', detail: 'Game 2 Move 37 stuns commentators worldwide.' },
      { year: 2017, title: 'AlphaGo Zero', detail: 'Learns Go strictly from scratch via self-play with zero human game data.' },
    ],
  },

  // ===================== SEMINAL RESEARCH PAPERS =====================
  {
    id: 'paper-turing-1950',
    label: 'Computing Machinery and Intelligence (1950)',
    shortLabel: 'Turing (1950)',
    category: 'paper',
    domains: ['foundations'],
    year: 1950,
    tagline: 'Alan Turing’s landmark philosophical and technical manifesto introducing the Imitation Game.',
    puzzleTier: 0,
    prerequisites: ['artificial-intelligence'],
    beginnerSummary:
      'Rather than arguing endlessly about how to define "thinking," Alan Turing proposed a practical experiment: if a human conversing via text cannot reliably tell whether they are talking to a machine or another human, the machine demonstrates intelligent behavior.',
    analogy: 'Judging intelligence by what a system can communicate and solve, not what material its brain is made of.',
    whyItExists: 'Established the intellectual charter of AI and even anticipated "child machines" that learn from experience instead of static programming.',
    realWorldExample: 'Still referenced today whenever evaluating conversational AI capabilities and machine intelligence.',
    technicalSummary: 'Published in Mind (Vol. LIX, Issue 236), addressing nine classic objections to machine intelligence and proposing learning machines.',
    paperDetails: {
      authors: ['Alan M. Turing'],
      year: 1950,
      venue: 'Mind, Vol. 59, No. 236, pp. 433–460',
      doi: '10.1093/mind/LIX.236.433',
      url: 'https://academic.oup.com/mind/article/LIX/236/433/986238',
      citationsEstimate: '40,000+',
      abstract:
        'Proposes to consider the question "Can machines think?" by replacing it with an operational test—the Imitation Game—and systematically refutes philosophical, mathematical, and biological objections.',
      keyContribution:
        'Framed artificial intelligence as an empirical, testable computer science discipline and foresaw machine learning.',
    },
    history: [{ year: 1950, title: 'Published in Mind', detail: 'Six years before the Dartmouth workshop coined "AI".' }],
  },
  {
    id: 'paper-backprop-1986',
    label: 'Learning Representations by Back-propagating Errors (1986)',
    shortLabel: 'Backprop Paper (1986)',
    category: 'paper',
    domains: ['deep-learning'],
    year: 1986,
    tagline: 'Rumelhart, Hinton & Williams show hidden neural layers can learn rich internal features via backpropagation.',
    puzzleTier: 1,
    prerequisites: ['backpropagation'],
    beginnerSummary:
      'The famous Nature paper that proved multi-layer neural networks could automatically discover internal concepts inside their hidden layers by sending error gradients backward.',
    analogy: 'Unlocking the secret recipe that finally brought multi-story neural networks to life.',
    whyItExists: 'Ended the pessimism around single-layer perceptrons and laid the mathematical training foundation for all modern deep learning.',
    realWorldExample: 'Every modern deep learning framework (PyTorch, JAX, TensorFlow) implements the exact reverse-mode chain rule popularized here.',
    technicalSummary: 'Demonstrates backpropagation learning distributed internal representations on symmetry detection and family-tree relational tasks.',
    paperDetails: {
      authors: ['David E. Rumelhart', 'Geoffrey E. Hinton', 'Ronald J. Williams'],
      year: 1986,
      venue: 'Nature, 323, 533–536',
      doi: '10.1038/323533a0',
      url: 'https://www.nature.com/articles/323533a0',
      citationsEstimate: '65,000+',
      abstract:
        'Describes a learning procedure, back-propagation, for networks of neurone-like units that repeatedly adjusts weights to minimize error and creates useful internal feature representations.',
      keyContribution:
        'Made training multi-layer neural networks practical and proved hidden units self-organize into meaningful representations.',
    },
    history: [{ year: 1986, title: 'Published in Nature', detail: 'Ignited the 1980s connectionist renaissance.' }],
  },
  {
    id: 'paper-lstm-1997',
    label: 'Long Short-Term Memory (1997)',
    shortLabel: 'LSTM Paper (1997)',
    category: 'paper',
    domains: ['nlp', 'deep-learning'],
    year: 1997,
    tagline: 'Hochreiter & Schmidhuber solve vanishing gradients in recurrent networks with gated memory cells.',
    puzzleTier: 2,
    prerequisites: ['lstm'],
    beginnerSummary: 'Introduces the gated LSTM cell so neural networks can remember important clues across hundreds of sequence steps.',
    analogy: 'Inventing a climate-controlled vault so fragile signals survive long journeys through time.',
    whyItExists: 'Analyzed why gradients decay exponentially in standard RNNs and engineered an additive bypass path.',
    realWorldExample: 'Powered speech recognition and translation across billions of smartphones throughout the 2010s.',
    technicalSummary: 'Introduces the Constant Error Carousel (CEC) protected by multiplicative input and output gate units.',
    paperDetails: {
      authors: ['Sepp Hochreiter', 'Jürgen Schmidhuber'],
      year: 1997,
      venue: 'Neural Computation, 9(8), 1735–1780',
      doi: '10.1162/neco.1997.9.8.1735',
      url: 'https://direct.mit.edu/neco/article/9/8/1735/6109/Long-Short-Term-Memory',
      citationsEstimate: '115,000+',
      abstract:
        'Identifies the vanishing error-flow problem in recurrent networks and introduces a novel, efficient, gradient-based method called Long Short-Term Memory (LSTM) capable of bridging minimal time lags in excess of 1,000 discrete time steps.',
      keyContribution:
        'Solved long-range vanishing gradients in sequence modeling, dominating NLP and speech for two decades.',
    },
    history: [{ year: 1997, title: 'Published in Neural Computation', detail: 'Became the most-cited neural network paper of the 20th century.' }],
  },
  {
    id: 'paper-alexnet-2012',
    label: 'ImageNet Classification with Deep CNNs (2012)',
    shortLabel: 'AlexNet Paper (2012)',
    category: 'paper',
    domains: ['computer-vision', 'deep-learning'],
    year: 2012,
    tagline: 'Krizhevsky, Sutskever & Hinton spark the deep learning era by crushing ImageNet with GPU-trained CNNs.',
    puzzleTier: 2,
    prerequisites: ['alexnet'],
    beginnerSummary: 'The paper that proved GPU-accelerated deep neural networks could decisively beat decades of hand-crafted computer vision algorithms.',
    analogy: 'The starting gun of the modern AI boom.',
    whyItExists: 'Showed that depth + ReLU + Dropout + GPUs + large labeled datasets unlocked superhuman visual feature learning.',
    realWorldExample: 'Every major tech lab pivoted toward deep learning within months of this paper.',
    technicalSummary: 'Details a 60M-parameter, 650k-neuron deep CNN trained on ILSVRC-2010 and ILSVRC-2012 using two GTX 580 3GB GPUs.',
    paperDetails: {
      authors: ['Alex Krizhevsky', 'Ilya Sutskever', 'Geoffrey E. Hinton'],
      year: 2012,
      venue: 'NeurIPS 2012',
      doi: '10.1145/3065386',
      url: 'https://papers.nips.cc/paper_files/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html',
      citationsEstimate: '170,000+',
      abstract:
        'Trained a large, deep convolutional neural network to classify the 1.2 million high-resolution images in the ImageNet LSVRC-2010 contest into 1000 different classes, achieving dramatically better error rates than previous state-of-the-art.',
      keyContribution:
        'Demonstrated GPU-accelerated deep learning at scale, catalyzing the global deep learning revolution.',
    },
    history: [{ year: 2012, title: 'NeurIPS 2012', detail: 'Won ILSVRC 2012 by over 10.8 percentage points.' }],
  },
  {
    id: 'paper-bahdanau-2014',
    label: 'Neural Machine Translation by Jointly Learning to Align and Translate (2014)',
    shortLabel: 'Bahdanau Attention (2014)',
    category: 'paper',
    domains: ['nlp', 'deep-learning'],
    year: 2014,
    tagline: 'Introduced the modern Attention Mechanism so translation models stopped cramming whole sentences into one vector.',
    puzzleTier: 3,
    prerequisites: ['attention-mechanism'],
    beginnerSummary: 'The paper that invented dynamic soft Attention in neural translation—planting the direct seed that later grew into the Transformer.',
    analogy: 'Giving a translator eyes to glance back at the exact source phrase needed for every word.',
    whyItExists: 'Fixed-length encoder vectors choked on sentences longer than ~20 words.',
    realWorldExample: 'Direct conceptual parent of Self-Attention and modern LLMs.',
    technicalSummary: 'Adds a learned alignment model scoring decoder state against all bidirectional RNN encoder hidden states.',
    paperDetails: {
      authors: ['Dzmitry Bahdanau', 'Kyunghyun Cho', 'Yoshua Bengio'],
      year: 2014,
      venue: 'ICLR 2015 (arXiv 2014)',
      arxivId: 'arXiv:1409.0473',
      url: 'https://arxiv.org/abs/1409.0473',
      citationsEstimate: '48,000+',
      abstract:
        'Conjectures that using a fixed-length vector is a bottleneck in encoder-decoder translation and proposes allowing a model to automatically soft-search for relevant parts of a source sentence.',
      keyContribution:
        'Introduced differentiable soft Attention, eliminating the seq2seq information bottleneck.',
    },
    history: [{ year: 2014, title: 'Posted on arXiv', detail: 'Published at ICLR 2015; cited directly by Attention Is All You Need.' }],
  },
  {
    id: 'paper-resnet-2015',
    label: 'Deep Residual Learning for Image Recognition (2015)',
    shortLabel: 'ResNet Paper (2015)',
    category: 'paper',
    domains: ['computer-vision', 'deep-learning'],
    year: 2015,
    tagline: 'He et al. introduce residual skip connections, enabling 152-layer networks and reshaping deep learning architecture.',
    puzzleTier: 2,
    prerequisites: ['resnet'],
    beginnerSummary: 'Demonstrated that adding simple identity shortcut wires lets neural networks go 8× deeper while actually becoming EASIER to optimize.',
    analogy: 'Adding express lanes to deep networks so gradients flow cleanly from top to bottom.',
    whyItExists: 'Resolved the mysterious degradation where deeper networks performed worse than shallower ones.',
    realWorldExample: 'Residual connections are now standard in almost every neural architecture, including Transformers.',
    technicalSummary: 'Introduces residual mapping F(x) = H(x) - x with identity shortcuts, winning ILSVRC 2015 with 3.57% top-5 error.',
    paperDetails: {
      authors: ['Kaiming He', 'Xiangyu Zhang', 'Shaoqing Ren', 'Jian Sun'],
      year: 2015,
      venue: 'CVPR 2016 (Best Paper)',
      arxivId: 'arXiv:1512.03385',
      url: 'https://arxiv.org/abs/1512.03385',
      citationsEstimate: '250,000+',
      abstract:
        'Presents a residual learning framework to ease the training of networks that are substantially deeper than those used previously, reformulating layers as learning residual functions with reference to layer inputs.',
      keyContribution:
        'Made ultra-deep neural networks reliably trainable via identity skip connections.',
    },
    history: [{ year: 2016, title: 'CVPR 2016 Best Paper', detail: 'Most cited AI paper of the 21st century.' }],
  },
  {
    id: 'paper-attention-2017',
    label: 'Attention Is All You Need (2017)',
    shortLabel: 'Attention Is All You Need',
    category: 'paper',
    domains: ['nlp', 'deep-learning', 'generative-ai'],
    year: 2017,
    tagline: 'The landmark 2017 paper introducing the Transformer, Scaled Dot-Product Attention, and Multi-Head Self-Attention.',
    puzzleTier: 3,
    prerequisites: ['transformer'],
    isStarterNode: true,
    beginnerSummary:
      'Eight Google researchers asked a radical question: what if we throw away RNNs and CNNs entirely and build a sequence model using ONLY Attention? The result—the Transformer—trained faster, translated better, and ended up powering almost the entire modern AI era.',
    analogy: 'The blueprint that unified language, vision, code, and audio under a single parallel engine.',
    whyItExists: 'Broke the sequential speed limit of RNNs and LSTMs while cutting path lengths between distant words to a single step.',
    realWorldExample: 'Directly spawned BERT, GPT, T5, ViT, Whisper, AlphaFold 2, and modern generative AI.',
    technicalSummary:
      'Proposes an encoder-decoder architecture based solely on Multi-Head Scaled Dot-Product Self-Attention, positional encodings, residual connections, and position-wise FFNs, achieving 28.4 BLEU on WMT 2014 En-De in a fraction of prior training cost.',
    paperDetails: {
      authors: [
        'Ashish Vaswani',
        'Noam Shazeer',
        'Niki Parmar',
        'Jakob Uszkoreit',
        'Llion Jones',
        'Aidan N. Gomez',
        'Łukasz Kaiser',
        'Illia Polosukhin',
      ],
      year: 2017,
      venue: 'NeurIPS 2017',
      arxivId: 'arXiv:1706.03762',
      url: 'https://arxiv.org/abs/1706.03762',
      citationsEstimate: '150,000+',
      abstract:
        'Proposes a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely, yielding superior translation quality while being far more parallelizable.',
      keyContribution:
        'Introduced the Transformer architecture, Scaled Dot-Product Attention, and Multi-Head Self-Attention.',
    },
    history: [
      { year: 2017, title: 'Published at NeurIPS 2017', detail: 'Initially tested on English-to-German and English-to-French translation.' },
    ],
  },
  {
    id: 'paper-bert-2018',
    label: 'BERT: Pre-training of Deep Bidirectional Transformers (2018)',
    shortLabel: 'BERT Paper (2018)',
    category: 'paper',
    domains: ['nlp'],
    year: 2018,
    tagline: 'Devlin et al. establish bidirectional masked pretraining + fine-tuning across NLP.',
    puzzleTier: 4,
    prerequisites: ['bert'],
    beginnerSummary: 'Demonstrated that one Transformer pretrained on massive raw text via masked fill-in-the-blank could be quickly adapted to crush almost every language task.',
    analogy: 'Giving AI a general liberal-arts education before specializing in a single job.',
    whyItExists: 'Ended the era of building separate bespoke architectures for every single NLP task.',
    realWorldExample: 'Foundation for modern search engines and dense retrieval systems.',
    technicalSummary: 'Pretrains deep bidirectional Transformer encoders via Masked LM and Next Sentence Prediction.',
    paperDetails: {
      authors: ['Jacob Devlin', 'Ming-Wei Chang', 'Kenton Lee', 'Kristina Toutanova'],
      year: 2018,
      venue: 'NAACL 2019 (arXiv 2018)',
      arxivId: 'arXiv:1810.04805',
      url: 'https://arxiv.org/abs/1810.04805',
      citationsEstimate: '125,000+',
      abstract:
        'Introduces BERT, designed to pre-train deep bidirectional representations from unlabeled text by jointly conditioning on both left and right context in all layers.',
      keyContribution: 'Proved self-supervised bidirectional pretraining creates universal NLP representations.',
    },
    history: [{ year: 2018, title: 'Released by Google AI Language', detail: 'Swept 11 major NLP benchmarks immediately.' }],
  },
  {
    id: 'paper-gpt3-2020',
    label: 'Language Models are Few-Shot Learners (2020)',
    shortLabel: 'GPT-3 Paper (2020)',
    category: 'paper',
    domains: ['nlp', 'generative-ai'],
    year: 2020,
    tagline: 'Brown et al. scale a decoder Transformer to 175B parameters and reveal emergent In-Context Learning.',
    puzzleTier: 4,
    prerequisites: ['gpt-3'],
    beginnerSummary: 'Showed that scaling a next-word predictor huge enough lets you teach it brand-new tasks simply by typing two or three examples into the prompt—with zero weight updates.',
    analogy: 'Explaining a new card game in two sentences instead of practicing for a month.',
    whyItExists: 'Shifted AI from task-specific fine-tuning toward general-purpose prompted foundation models.',
    realWorldExample: 'Sparked the API-driven LLM ecosystem and prompt engineering.',
    technicalSummary: 'Evaluates 175B-parameter autoregressive Transformer in zero-shot, one-shot, and few-shot regimes across dozens of benchmarks.',
    paperDetails: {
      authors: ['Tom B. Brown', 'Benjamin Mann', 'Nick Ryder', 'Melanie Subbiah', 'Jared Kaplan', 'et al.'],
      year: 2020,
      venue: 'NeurIPS 2020 (Best Paper)',
      arxivId: 'arXiv:2005.14165',
      url: 'https://arxiv.org/abs/2005.14165',
      citationsEstimate: '45,000+',
      abstract:
        'Demonstrates that scaling up language models greatly improves task-agnostic, few-shot performance, sometimes reaching competitiveness with prior state-of-the-art fine-tuning approaches.',
      keyContribution: 'Discovered emergent in-context few-shot learning at 175B parameter scale.',
    },
    history: [{ year: 2020, title: 'NeurIPS 2020 Best Paper', detail: 'Coined widespread attention to few-shot prompting.' }],
  },
  {
    id: 'paper-vit-2020',
    label: 'An Image is Worth 16x16 Words (2020)',
    shortLabel: 'ViT Paper (2020)',
    category: 'paper',
    domains: ['computer-vision', 'deep-learning'],
    year: 2020,
    tagline: 'Proves a pure Transformer applied directly to image patches beats CNNs when scaled.',
    puzzleTier: 4,
    prerequisites: ['vit'],
    beginnerSummary: 'Broke the assumption that computer vision strictly needs convolutions by treating image patches just like sentence tokens.',
    analogy: 'Reading a photo the exact same way a language model reads a paragraph.',
    whyItExists: 'Enabled unified multimodal architectures handling text and images together.',
    realWorldExample: 'Backbone of modern Vision-Language Models (VLMs).',
    technicalSummary: 'Applies standard Transformer encoder to sequences of linear patch embeddings with minimal vision-specific inductive bias.',
    paperDetails: {
      authors: ['Alexey Dosovitskiy', 'Lucas Beyer', 'Alexander Kolesnikov', 'Dirk Weissenborn', 'et al.'],
      year: 2020,
      venue: 'ICLR 2021',
      arxivId: 'arXiv:2010.11929',
      url: 'https://arxiv.org/abs/2010.11929',
      citationsEstimate: '55,000+',
      abstract:
        'Shows that reliance on CNNs is not necessary and a pure transformer applied directly to sequences of image patches can perform very well on image classification tasks when pre-trained on large amounts of data.',
      keyContribution: 'Brought the Transformer architecture directly into Computer Vision without convolutions.',
    },
    history: [{ year: 2020, title: 'Published on arXiv', detail: 'Accepted at ICLR 2021.' }],
  },
  {
    id: 'paper-ddpm-2020',
    label: 'Denoising Diffusion Probabilistic Models (2020)',
    shortLabel: 'DDPM Paper (2020)',
    category: 'paper',
    domains: ['generative-ai', 'computer-vision'],
    year: 2020,
    tagline: 'Ho, Jain & Abbeel simplify diffusion training into noise prediction, launching the generative image era.',
    puzzleTier: 4,
    prerequisites: ['diffusion-models'],
    beginnerSummary: 'Showed that simply training a network to guess the noise added to an image lets it generate breathtakingly realistic images from scratch.',
    analogy: 'Discovering that learning how to erase static is mathematically equivalent to learning how to paint.',
    whyItExists: 'Turned diffusion from a theoretical curiosity into the dominant engine of visual generation.',
    realWorldExample: 'Direct mathematical foundation of Stable Diffusion and DALL·E 2/3.',
    technicalSummary: 'Connects diffusion probabilistic models with denoising score matching via a simplified weighted variational bound predicting noise ε.',
    paperDetails: {
      authors: ['Jonathan Ho', 'Ajay Jain', 'Pieter Abbeel'],
      year: 2020,
      venue: 'NeurIPS 2020',
      arxivId: 'arXiv:2006.11239',
      url: 'https://arxiv.org/abs/2006.11239',
      citationsEstimate: '25,000+',
      abstract:
        'Presents high quality image synthesis results using diffusion probabilistic models, obtaining top sample quality by training on a weighted variational bound inspired by denoising score matching.',
      keyContribution: 'Made diffusion models simple to train and competitive with or superior to GANs.',
    },
    history: [{ year: 2020, title: 'NeurIPS 2020', detail: 'Triggered rapid convergence from GANs to Diffusion models.' }],
  },
  {
    id: 'paper-instructgpt-2022',
    label: 'Training Language Models to Follow Instructions with Human Feedback (2022)',
    shortLabel: 'InstructGPT (2022)',
    category: 'paper',
    domains: ['ai-safety', 'nlp', 'reinforcement-learning'],
    year: 2022,
    tagline: 'Demonstrated that aligning a 1.3B LLM with RLHF makes humans prefer it over an unaligned 175B model.',
    puzzleTier: 4,
    prerequisites: ['rlhf'],
    beginnerSummary: 'Proved that making AI helpful and aligned isn’t just about making models bigger—teaching them from human preferences dramatically boosts usefulness and honesty.',
    analogy: 'A thoughtful, well-trained assistant beats a giant encyclopedia that ignores your question.',
    whyItExists: 'Solved the alignment gap between raw internet autocompletion and helpful human conversation.',
    realWorldExample: 'Sibling blueprint to ChatGPT and modern aligned assistants.',
    technicalSummary: 'Combines SFT + Reward Modeling + PPO RLHF to align GPT-3 outputs with helpfulness, truthfulness, and harmlessness.',
    paperDetails: {
      authors: ['Long Ouyang', 'Jeff Wu', 'Xu Jiang', 'Diogo Almeida', 'Carroll Wainwright', 'et al.'],
      year: 2022,
      venue: 'NeurIPS 2022',
      arxivId: 'arXiv:2203.02155',
      url: 'https://arxiv.org/abs/2203.02155',
      citationsEstimate: '18,000+',
      abstract:
        'Shows an avenue for aligning language models with user intent on a wide range of tasks by fine-tuning with human feedback, finding 1.3B InstructGPT outputs preferred over 175B GPT-3.',
      keyContribution: 'Established RLHF post-training as the standard alignment recipe for conversational LLMs.',
    },
    history: [{ year: 2022, title: 'Published ahead of ChatGPT', detail: 'Defined the modern LLM post-training pipeline.' }],
  },

  // ===================== RESEARCHERS, DATASETS & APPLICATIONS =====================
  {
    id: 'researcher-turing',
    label: 'Alan Turing',
    shortLabel: 'Alan Turing',
    category: 'researcher',
    domains: ['foundations'],
    year: 1950,
    tagline: 'Founder of theoretical computer science and conceptual father of Artificial Intelligence.',
    puzzleTier: 0,
    prerequisites: ['artificial-intelligence'],
    beginnerSummary:
      'Mathematician and WWII codebreaker who formalized what computation is (the Turing Machine) and wrote the foundational 1950 paper asking whether machines can think.',
    analogy: 'The architect who drew the mathematical blueprints for both modern computers and machine intelligence.',
    whyItExists: 'Set the philosophical and practical foundations of computing and AI.',
    realWorldExample: 'The Turing Award—computing’s Nobel Prize—is named in his honor.',
    technicalSummary: 'Introduced Universal Turing Machines (1936), the Imitation Game (1950), and early unorganized connectionist networks (1948).',
    history: [
      { year: 1936, title: 'On Computable Numbers', detail: 'Defines the universal computing machine.' },
      { year: 1950, title: 'Computing Machinery and Intelligence', detail: 'Launches the modern debate on machine intelligence.' },
    ],
  },
  {
    id: 'researcher-hinton',
    label: 'Geoffrey Hinton',
    shortLabel: 'Geoffrey Hinton',
    category: 'researcher',
    domains: ['deep-learning', 'ai-safety'],
    year: 1986,
    tagline: 'Turing Award & Nobel Prize laureate who championed backpropagation, deep belief networks, and AlexNet.',
    puzzleTier: 1,
    prerequisites: ['backpropagation'],
    beginnerSummary:
      'Kept neural network research alive during decades when most computer scientists thought it was a dead end—co-authoring both the 1986 Backpropagation paper and 2012’s AlexNet.',
    analogy: 'The persistent investigator who followed the neural trail through two AI Winters until the whole field caught up.',
    whyItExists: 'His persistence and breakthroughs directly shaped modern deep learning.',
    realWorldExample: 'Awarded the 2018 Turing Award (with LeCun & Bengio) and the 2024 Nobel Prize in Physics.',
    technicalSummary: 'Co-pioneered backpropagation (1986), Boltzmann Machines, Capsule Networks, Dropout, and Knowledge Distillation.',
    history: [
      { year: 1986, title: 'Backpropagation in Nature', detail: 'Co-authored with Rumelhart & Williams.' },
      { year: 2012, title: 'AlexNet', detail: 'Co-led ImageNet breakthrough at University of Toronto.' },
      { year: 2024, title: 'Nobel Prize in Physics', detail: 'Honored alongside John Hopfield for foundational neural network discoveries.' },
    ],
  },
  {
    id: 'researcher-lecun',
    label: 'Yann LeCun',
    shortLabel: 'Yann LeCun',
    category: 'researcher',
    domains: ['computer-vision', 'deep-learning'],
    year: 1989,
    tagline: 'Turing Award laureate and creator of Convolutional Neural Networks (LeNet) and self-supervised visual learning.',
    puzzleTier: 2,
    prerequisites: ['cnn'],
    beginnerSummary:
      'Invented practical Convolutional Neural Networks (LeNet) in the late 1980s to read handwritten checks and ZIP codes—laying the blueprint for modern Computer Vision.',
    analogy: 'The engineer who gave neural networks practical visual cortexes.',
    whyItExists: 'Showed how structural inductive bias (convolutions) makes deep learning work on real-world images.',
    realWorldExample: 'By the late 1990s, LeNet systems were reading an estimated 10–20% of all checks written in the United States.',
    technicalSummary: 'Pioneered LeNet-5, MNIST benchmark curation, Energy-Based Models, and Joint Embedding Predictive Architectures (JEPA).',
    history: [
      { year: 1989, title: 'Backprop Applied to ZIP Code Recognition', detail: 'First practical backpropagation-trained CNN.' },
      { year: 2018, title: 'ACM Turing Award', detail: 'Shared with Hinton and Bengio for deep learning foundations.' },
    ],
  },
  {
    id: 'researcher-bengio',
    label: 'Yoshua Bengio',
    shortLabel: 'Yoshua Bengio',
    category: 'researcher',
    domains: ['nlp', 'deep-learning', 'ai-safety'],
    year: 2003,
    tagline: 'Turing Award laureate who pioneered neural language models, attention mechanisms, and AI safety research.',
    puzzleTier: 2,
    prerequisites: ['attention-mechanism'],
    beginnerSummary:
      'Pioneered the idea that neural networks could learn distributed vector meanings for words (2003) and co-created the Bahdanau Attention mechanism (2014) that paved the way for Transformers.',
    analogy: 'The bridge builder who connected deep neural networks to human language.',
    whyItExists: 'Shaped modern NLP embeddings, sequence attention, and GAN research (as Ian Goodfellow’s advisor).',
    realWorldExample: 'Founder of Mila and global leader in international AI safety reporting.',
    technicalSummary: 'Co-authored Neural Probabilistic Language Models (2003), Bahdanau Attention (2014), and the Deep Learning textbook (2016).',
    history: [
      { year: 2003, title: 'Neural Language Model', detail: 'Introduced learned continuous word representations.' },
      { year: 2014, title: 'Attention Mechanism', detail: 'Co-authored with Bahdanau & Cho.' },
      { year: 2018, title: 'ACM Turing Award', detail: 'Honored for conceptual and engineering breakthroughs in deep learning.' },
    ],
  },
  {
    id: 'researcher-fei-fei-li',
    label: 'Fei-Fei Li',
    shortLabel: 'Fei-Fei Li',
    category: 'researcher',
    domains: ['computer-vision', 'deep-learning'],
    year: 2009,
    tagline: 'Computer vision pioneer who conceived and led ImageNet, proving data scale unlocks deep learning.',
    puzzleTier: 2,
    prerequisites: ['imagenet'],
    beginnerSummary:
      'At a time when researchers focused almost entirely on tweaking math equations with tiny datasets, Fei-Fei Li bet on a bold insight: AI needs to see the rich variety of the real world—and built ImageNet.',
    analogy: 'Realized that even the smartest student can’t learn to see if you only show them 10 flashcards.',
    whyItExists: 'ImageNet provided both the training fuel and the annual benchmark that proved deep learning’s power in 2012.',
    realWorldExample: 'Co-director of Stanford HAI and pioneer of spatial intelligence.',
    technicalSummary: 'Led creation of ImageNet (14M+ images, 20k+ synsets) and the annual ILSVRC benchmark.',
    history: [
      { year: 2009, title: 'ImageNet published at CVPR', detail: 'Transformed how AI evaluates visual intelligence.' },
    ],
  },
  {
    id: 'imagenet',
    label: 'ImageNet',
    shortLabel: 'ImageNet',
    category: 'dataset',
    domains: ['computer-vision', 'deep-learning'],
    year: 2009,
    tagline: '14-million-image labeled visual database that catalyzed AlexNet, ResNet, and the entire deep learning revolution.',
    puzzleTier: 2,
    prerequisites: ['computer-vision'],
    beginnerSummary:
      'A massive visual library of over 14 million photos sorted into 20,000+ everyday categories (from "golden retriever" to "espresso"). Its annual 1,000-class challenge became the Olympics of Computer Vision.',
    analogy: 'The Rosetta Stone of Computer Vision—giving every research lab a shared, massive real-world exam.',
    whyItExists: 'Earlier datasets were too small and clean; deep neural networks overfitted until ImageNet gave them rich real-world scale.',
    realWorldExample: 'Pretrained ImageNet weights bootstrapped thousands of medical, agricultural, and industrial vision startups.',
    technicalSummary: 'Organized around WordNet noun synsets; ILSVRC-1K subset contains 1.28M training images, 50k validation images, and 100k test images.',
    history: [
      { year: 2009, title: 'Deng et al. (CVPR 2009)', detail: 'Released by Princeton/Stanford team led by Fei-Fei Li.' },
      { year: 2015, title: 'Surpasses Human Top-5 Benchmark', detail: 'ResNet achieves 3.57% top-5 error vs ~5.1% estimated human error.' },
    ],
  },
  {
    id: 'mnist',
    label: 'MNIST',
    shortLabel: 'MNIST',
    category: 'dataset',
    domains: ['machine-learning', 'computer-vision'],
    year: 1998,
    tagline: '70,000 handwritten digits (0–9): the "Hello World" benchmark for learning and testing neural networks.',
    puzzleTier: 1,
    prerequisites: ['machine-learning'],
    beginnerSummary:
      'Every AI beginner’s favorite first dataset: 70,000 small 28×28 grayscale pictures of handwritten numbers from 0 to 9. Simple enough to train on a laptop in seconds, rich enough to teach core concepts.',
    analogy: 'The musical scales every pianist practices before performing a concerto.',
    whyItExists: 'Gave researchers a clean, fast, standardized sanity check for new algorithms and neural architectures.',
    realWorldExample: 'Used in virtually every introductory deep learning course and paper prototype.',
    technicalSummary: '60,000 training and 10,000 test 28×28 grayscale images curated by LeCun, Cortes, and Burges from NIST.',
    history: [{ year: 1998, title: 'Curated by LeCun, Cortes & Burges', detail: 'Modern CNNs routinely exceed 99.7% accuracy on MNIST.' }],
  },
  {
    id: 'app-machine-translation',
    label: 'Machine Translation',
    shortLabel: 'Translation',
    category: 'application',
    domains: ['nlp'],
    year: 2014,
    tagline: 'Automatically translating text or speech across languages—the proving ground that birthed Attention and Transformers.',
    puzzleTier: 3,
    prerequisites: ['attention-mechanism', 'transformer'],
    beginnerSummary:
      'Translating between languages isn’t swapping words one-by-one—grammar order, idioms, and context shift dramatically. Trying to crack Machine Translation is literally what led scientists to invent both Attention (2014) and the Transformer (2017)!',
    analogy: 'The real-world detective case whose clues accidentally unlocked the entire LLM revolution.',
    whyItExists: 'Demanded modeling long-range reordering across two different languages accurately and fast.',
    realWorldExample: 'Google Translate, DeepL, and live multilingual captions in video calls.',
    technicalSummary: 'Benchmarked heavily on WMT English-German and English-French via BLEU and COMET metrics.',
    history: [
      { year: 2014, title: 'Seq2Seq + Bahdanau Attention', detail: 'Neural translation overtakes phrase-based statistical tables.' },
      { year: 2017, title: 'Transformer WMT Record', detail: 'Attention Is All You Need sets a new BLEU record at a fraction of the compute.' },
    ],
  },
  {
    id: 'app-image-classification',
    label: 'Image Classification & Object Detection',
    shortLabel: 'Visual Recognition',
    category: 'application',
    domains: ['computer-vision'],
    year: 2012,
    tagline: 'Identifying what is inside a photograph and pinpointing where each object sits in real time.',
    puzzleTier: 2,
    prerequisites: ['cnn', 'resnet'],
    beginnerSummary:
      'Classification answers "What is in this photo?" (a bicycle); Object Detection draws tight boxes around every object ("bicycle at top-left, pedestrian on right") in milliseconds.',
    analogy: 'Moving from naming a postcard to spotting every car, sign, and cyclist while driving.',
    whyItExists: 'Core visual perception layer for robotics, healthcare diagnostics, retail, and autonomous vehicles.',
    realWorldExample: 'YOLO real-time detectors, radiology assistants, and wildlife camera-trap analysis.',
    technicalSummary: 'Evolved from R-CNN / Faster R-CNN / YOLO (CNN backbones) to DETR (Transformer-based end-to-end detection).',
    history: [{ year: 2012, title: 'Post-AlexNet Explosion', detail: 'Rapid drop in error rates brings computer vision into consumer devices.' }],
  },
  {
    id: 'app-text-generation',
    label: 'Conversational AI & Code Generation',
    shortLabel: 'AI Assistants & Code',
    category: 'application',
    domains: ['generative-ai', 'nlp'],
    year: 2022,
    tagline: 'General-purpose reasoning, writing, tutoring, and software engineering powered by aligned LLMs.',
    puzzleTier: 4,
    prerequisites: ['gpt-3', 'rlhf'],
    beginnerSummary:
      'Combining Transformers, massive Scaling Laws, and RLHF produced AI assistants capable of explaining quantum physics to a child, debugging full-stack code, and brainstorming ideas interactively.',
    analogy: 'Having a tireless, knowledgeable collaborator ready to pair-program, tutor, or synthesize research.',
    whyItExists: 'Natural language became a universal interface to computation and human knowledge.',
    realWorldExample: 'Coding agents, interactive science tutors, customer support copilots, and research assistants.',
    technicalSummary: 'Integrates aligned autoregressive Transformers with tool use, retrieval-augmented generation (RAG), and test-time reasoning.',
    history: [{ year: 2022, title: 'Mainstream Adoption', detail: 'Fastest-growing consumer and developer software shift in modern history.' }],
  },
];
