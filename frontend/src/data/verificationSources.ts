import { DomainId, KnowledgeNode } from '../types/knowledge';

export type ResourceKind =
  | 'Free Textbook'
  | 'University Course'
  | 'Official Docs'
  | 'Visual Guide'
  | 'Code & Benchmarks'
  | 'Research Archive';

export interface CuratedResource {
  id: string;
  title: string;
  author: string;
  kind: ResourceKind;
  url: string;
  description: string;
  domains: DomainId[];
  tags: string[];
}

export interface VerificationEngineLink {
  id: string;
  label: string;
  shortLabel: string;
  url: string;
  purpose: string;
}

/**
 * Authoritative, real, freely accessible primary textbooks, university courses,
 * official documentation, and research portals for independently learning deeper
 * and verifying every concept in NeuraAtlas.
 */
export const CURATED_KNOWLEDGE_RESOURCES: CuratedResource[] = [
  // ================= IMAGE PROCESSING & COMPUTER VISION =================
  {
    id: 'res-opencv-imgproc',
    title: 'OpenCV Official Image Processing Tutorials',
    author: 'OpenCV Foundation',
    kind: 'Official Docs',
    url: 'https://docs.opencv.org/4.x/d2/d96/tutorial_table_of_content_imgproc.html',
    description:
      'Production-grade C++ & Python documentation for color spaces, histograms, thresholding, morphology, Sobel/Canny edges, pyramids, and contours.',
    domains: ['image-processing', 'computer-vision'],
    tags: ['ip', 'filtering', 'edges', 'morphology', 'histograms', 'thresholding'],
  },
  {
    id: 'res-szeliski-book',
    title: 'Computer Vision: Algorithms and Applications (2nd Ed.)',
    author: 'Richard Szeliski (University of Washington)',
    kind: 'Free Textbook',
    url: 'https://szeliski.org/Book/',
    description:
      'The gold-standard free graduate textbook covering image formation, linear filtering, Fourier transforms, feature detection (SIFT/HOG), and deep vision.',
    domains: ['image-processing', 'computer-vision'],
    tags: ['ip', 'sift', 'fft', 'convolution', 'segmentation', 'pyramids'],
  },
  {
    id: 'res-skimage-guide',
    title: 'scikit-image User Guide & Gallery',
    author: 'scikit-image Scientific Python Team',
    kind: 'Official Docs',
    url: 'https://scikit-image.org/docs/stable/user_guide.html',
    description:
      'Interactive scientific Python guides with reproducible code for Otsu thresholding, Watershed segmentation, mathematical morphology, and FFT filtering.',
    domains: ['image-processing', 'computer-vision'],
    tags: ['ip', 'segmentation', 'morphology', 'thresholding', 'fft'],
  },
  {
    id: 'res-cs231n',
    title: 'Stanford CS231n: Deep Learning for Computer Vision',
    author: 'Fei-Fei Li, Justin Johnson, Serena Yeung',
    kind: 'University Course',
    url: 'https://cs231n.github.io/',
    description:
      'Famous Stanford course notes bridging spatial convolution, backpropagation, CNNs, ResNets, Vision Transformers, and visual recognition.',
    domains: ['computer-vision', 'deep-learning', 'image-processing'],
    tags: ['cnn', 'resnet', 'vit', 'backprop', 'convolution'],
  },

  // ================= FOUNDATIONS, MATH & CLASSICAL ML =================
  {
    id: 'res-3b1b-nn',
    title: '3Blue1Brown: Neural Networks Visual Series',
    author: 'Grant Sanderson',
    kind: 'Visual Guide',
    url: 'https://www.3blue1brown.com/topics/neural-networks',
    description:
      'Intuitive geometric explanations of perceptrons, gradient descent, backpropagation, attention, and Transformers with crystal-clear math.',
    domains: ['foundations', 'deep-learning', 'nlp'],
    tags: ['neuron', 'gradient', 'backprop', 'transformer', 'attention'],
  },
  {
    id: 'res-goodfellow-dl',
    title: 'Deep Learning (MIT Press — Free Online Edition)',
    author: 'Ian Goodfellow, Yoshua Bengio, Aaron Courville',
    kind: 'Free Textbook',
    url: 'https://www.deeplearningbook.org/',
    description:
      'The foundational mathematical textbook covering linear algebra, probability, optimization, CNNs, RNNs/LSTMs, autoencoders, and generative models.',
    domains: ['foundations', 'deep-learning', 'generative-ai'],
    tags: ['math', 'backprop', 'optimization', 'cnn', 'rnn', 'vae', 'gan'],
  },
  {
    id: 'res-karpathy-zero',
    title: 'Neural Networks: Zero to Hero',
    author: 'Andrej Karpathy',
    kind: 'University Course',
    url: 'https://karpathy.ai/zero-to-hero.html',
    description:
      'Build autograd (micrograd), language models, backpropagation, and a working GPT Transformer from scratch in Python and PyTorch.',
    domains: ['deep-learning', 'nlp', 'foundations'],
    tags: ['backprop', 'gpt', 'transformer', 'pytorch', 'llm'],
  },
  {
    id: 'res-sklearn-guide',
    title: 'scikit-learn Official Machine Learning User Guide',
    author: 'scikit-learn Core Developers',
    kind: 'Official Docs',
    url: 'https://scikit-learn.org/stable/user_guide.html',
    description:
      'Authoritative reference with mathematical derivations and runnable examples for supervised classification, SVMs, Random Forests, K-Means, and PCA.',
    domains: ['foundations', 'machine-learning'],
    tags: ['supervised', 'unsupervised', 'classification', 'svm', 'trees', 'kmeans'],
  },
  {
    id: 'res-islr',
    title: 'An Introduction to Statistical Learning (ISLR — Free Official PDF)',
    author: 'Gareth James, Daniela Witten, Trevor Hastie, Robert Tibshirani',
    kind: 'Free Textbook',
    url: 'https://www.statlearning.com/',
    description:
      'Accessible, mathematically rigorous textbook on classification, logistic regression, SVMs, decision trees, boosting, clustering, and resampling.',
    domains: ['foundations'],
    tags: ['supervised', 'unsupervised', 'classification', 'svm', 'trees'],
  },
  {
    id: 'res-cs229',
    title: 'Stanford CS229: Machine Learning Course Notes',
    author: 'Andrew Ng & Stanford CS229 Staff',
    kind: 'University Course',
    url: 'https://cs229.stanford.edu/',
    description:
      'Complete lecture notes deriving gradient descent, GLMs, SVMs, kernel tricks, EM, K-Means, bias-variance tradeoffs, and learning theory.',
    domains: ['foundations'],
    tags: ['ml', 'supervised', 'unsupervised', 'svm', 'gradient'],
  },

  // ================= TRANSFORMERS, NLP & LLMs =================
  {
    id: 'res-jalammar-transformer',
    title: 'The Illustrated Transformer & Illustrated GPT-2',
    author: 'Jay Alammar',
    kind: 'Visual Guide',
    url: 'https://jalammar.github.io/illustrated-transformer/',
    description:
      'Step-by-step visual walkthrough of Query-Key-Value self-attention, multi-head projections, positional encodings, and encoder-decoder flow.',
    domains: ['nlp', 'deep-learning'],
    tags: ['transformer', 'attention', 'bert', 'gpt'],
  },
  {
    id: 'res-annotated-transformer',
    title: 'The Annotated Transformer (Harvard NLP)',
    author: 'Alexander Rush & Harvard NLP Group',
    kind: 'Code & Benchmarks',
    url: 'https://nlp.seas.harvard.edu/annotated-transformer/',
    description:
      'The original "Attention Is All You Need" paper annotated line-by-line with executable PyTorch code to verify every tensor dimension.',
    domains: ['nlp', 'deep-learning'],
    tags: ['transformer', 'attention', 'paper', 'pytorch'],
  },
  {
    id: 'res-cs224n',
    title: 'Stanford CS224n: Natural Language Processing with Deep Learning',
    author: 'Christopher Manning & Stanford NLP',
    kind: 'University Course',
    url: 'https://web.stanford.edu/class/cs224n/',
    description:
      'Graduate NLP curriculum covering word vectors, RNNs/LSTMs, attention, Transformers, BERT, GPT, RLHF, and modern retrieval-augmented LLMs.',
    domains: ['nlp', 'deep-learning', 'ai-safety'],
    tags: ['nlp', 'lstm', 'attention', 'bert', 'gpt', 'rlhf', 'rag'],
  },
  {
    id: 'res-hf-llm-course',
    title: 'Hugging Face LLM Course (Free Interactive)',
    author: 'Hugging Face Team',
    kind: 'Official Docs',
    url: 'https://huggingface.co/learn/llm-course',
    description:
      'Hands-on interactive curriculum covering Transformer architectures, tokenization, fine-tuning, evaluation, and open-weights model deployment.',
    domains: ['nlp', 'generative-ai', 'machine-learning'],
    tags: ['transformer', 'bert', 'gpt', 'llm', 'fine-tuning'],
  },

  // ================= REINFORCEMENT LEARNING =================
  {
    id: 'res-sutton-barto',
    title: 'Reinforcement Learning: An Introduction (2nd Ed. — Free PDF)',
    author: 'Richard S. Sutton & Andrew G. Barto',
    kind: 'Free Textbook',
    url: 'https://incompleteideas.net/book/the-book-2nd.html',
    description:
      'The definitive RL textbook covering MDPs, Bellman equations, Temporal-Difference learning, Q-Learning, Policy Gradients, and Actor-Critic.',
    domains: ['reinforcement-learning', 'foundations'],
    tags: ['rl', 'q-learning', 'ppo', 'bellman', 'mdp'],
  },
  {
    id: 'res-spinning-up',
    title: 'OpenAI Spinning Up in Deep RL',
    author: 'Josh Achiam (OpenAI)',
    kind: 'Visual Guide',
    url: 'https://spinningup.openai.com/',
    description:
      'Concise mathematical proofs and clean reference implementations of Policy Gradients, TRPO, PPO, DQN, and Actor-Critic algorithms.',
    domains: ['reinforcement-learning', 'ai-safety'],
    tags: ['rl', 'ppo', 'dqn', 'rlhf', 'policy-gradient'],
  },

  // ================= GENERATIVE AI & DIFFUSION =================
  {
    id: 'res-lilian-diffusion',
    title: 'What are Diffusion Models? (Lil’Log)',
    author: 'Lilian Weng',
    kind: 'Visual Guide',
    url: 'https://lilianweng.github.io/posts/2021-07-11-diffusion-models/',
    description:
      'Full mathematical derivation of forward noise schedules, ELBO / DDPM loss, score matching, classifier-free guidance, and latent diffusion.',
    domains: ['generative-ai', 'computer-vision'],
    tags: ['diffusion', 'stable-diffusion', 'vae', 'gan'],
  },
  {
    id: 'res-hf-diffusers',
    title: 'Hugging Face Diffusers Documentation',
    author: 'Hugging Face',
    kind: 'Official Docs',
    url: 'https://huggingface.co/docs/diffusers/index',
    description:
      'Official docs and reproducible pipelines for DDPM, Latent/Stable Diffusion, ControlNet, and multimodal text-to-image schedulers.',
    domains: ['generative-ai', 'computer-vision'],
    tags: ['diffusion', 'stable-diffusion', 'clip', 'vae'],
  },

  // ================= AGENTIC AI, RAG & REASONING =================
  {
    id: 'res-lilian-agents',
    title: 'LLM Powered Autonomous Agents (Lil’Log)',
    author: 'Lilian Weng',
    kind: 'Visual Guide',
    url: 'https://lilianweng.github.io/posts/2023-06-23-agent/',
    description:
      'Comprehensive survey of agentic planning (CoT, ReAct, Tree-of-Thoughts), short/long-term memory, vector retrieval, and tool-use architectures.',
    domains: ['nlp', 'generative-ai', 'machine-learning'],
    tags: ['agent', 'react', 'cot', 'rag', 'tools', 'multi-agent'],
  },
  {
    id: 'res-mcp-spec',
    title: 'Model Context Protocol (MCP) Specification',
    author: 'MCP Open Standard',
    kind: 'Official Docs',
    url: 'https://modelcontextprotocol.io/introduction',
    description:
      'Official open protocol documentation defining how AI agents safely discover tools, query structured resources, and invoke external systems.',
    domains: ['machine-learning', 'generative-ai'],
    tags: ['mcp', 'tools', 'agent'],
  },
  {
    id: 'res-anthropic-agents',
    title: 'Building Effective Agents (Research Engineering Guide)',
    author: 'Anthropic Research',
    kind: 'Research Archive',
    url: 'https://www.anthropic.com/research/building-effective-agents',
    description:
      'Practical architectural patterns for routing, orchestrator-worker systems, evaluator-optimizer loops, and verifiable tool design.',
    domains: ['machine-learning', 'ai-safety'],
    tags: ['agent', 'multi-agent', 'tools', 'rag', 'safety'],
  },

  // ================= GPU & AI HARDWARE ENGINEERING =================
  {
    id: 'res-nvidia-dl-perf',
    title: 'NVIDIA Deep Learning Performance Guide',
    author: 'NVIDIA Engineering',
    kind: 'Official Docs',
    url: 'https://docs.nvidia.com/deeplearning/performance/index.html',
    description:
      'Authoritative hardware reference covering GPU Roofline bounds, Tensor Core GEMM dimensions, implicit-GEMM 2D convolution, and mixed precision.',
    domains: ['gpu-hardware', 'deep-learning', 'image-processing'],
    tags: ['gpu', 'cuda', 'gemm', 'im2col', 'cudnn', 'tensor', 'fp16', 'memory'],
  },
  {
    id: 'res-nvidia-cuda-guide',
    title: 'NVIDIA CUDA C++ Programming Guide',
    author: 'NVIDIA Developer Documentation',
    kind: 'Official Docs',
    url: 'https://docs.nvidia.com/cuda/cuda-c-programming-guide/index.html',
    description:
      'Complete official specification of SIMT execution, Streaming Multiprocessors, 32-thread warps, Shared SRAM, memory coalescing, and CUDA kernels.',
    domains: ['gpu-hardware', 'image-processing'],
    tags: ['cuda', 'simt', 'warp', 'sram', 'gpu', 'pixels'],
  },
  {
    id: 'res-horace-brrrr',
    title: 'Making Deep Learning Go Brrrr From First Principles',
    author: 'Horace He (PyTorch Core Team)',
    kind: 'Visual Guide',
    url: 'https://horace.io/brrr_intro.html',
    description:
      'Legendary visual explanation of the GPU Memory Wall (SRAM vs. HBM), compute vs. bandwidth bottlenecks, kernel fusion, and why FLOPs alone mislead.',
    domains: ['gpu-hardware', 'deep-learning'],
    tags: ['memory', 'sram', 'hbm', 'roofline', 'flash', 'fusion', 'gpu'],
  },
  {
    id: 'res-jax-scaling-book',
    title: 'How To Scale Your Model (A Systems View of LLMs on TPUs/GPUs)',
    author: 'Google DeepMind JAX / Systems Team',
    kind: 'Free Textbook',
    url: 'https://jax-ml.github.io/scaling-book/',
    description:
      'Free, deeply rigorous interactive handbook on Roofline math, Systolic Arrays, Tensor/Data/Pipeline Parallelism, KV Caches, and LLM serving.',
    domains: ['gpu-hardware', 'deep-learning', 'nlp'],
    tags: ['tpu', 'gpu', 'kv', 'cluster', 'nvlink', 'scaling', 'inference', 'tensor'],
  },

  // ================= AUDIO, SPEECH, NLP & VIDEO RESOURCES =================
  {
    id: 'res-jurafsky-slp3',
    title: 'Speech and Language Processing (3rd Ed. — Free Online)',
    author: 'Dan Jurafsky & James H. Martin (Stanford)',
    kind: 'Free Textbook',
    url: 'https://web.stanford.edu/~jurafsky/slp3/',
    description:
      'The world’s #1 free NLP & Speech textbook covering TF-IDF, POS/NER, Word2Vec, Seq2Seq, Transformers, Mel-Spectrograms, ASR & TTS.',
    domains: ['nlp', 'audio-speech'],
    tags: ['nlp', 'tfidf', 'ner', 'seq2seq', 'audio', 'speech', 'spectrogram', 'mfcc', 'asr', 'tts'],
  },
  {
    id: 'res-hf-audio-course',
    title: 'Hugging Face Audio Course (Free Interactive)',
    author: 'Hugging Face Team',
    kind: 'Official Docs',
    url: 'https://huggingface.co/learn/audio-course/chapter0/introduction',
    description:
      'Hands-on guide to audio waveforms, Nyquist sampling, STFT Mel-Spectrograms, Whisper ASR, neural TTS, and audio classification.',
    domains: ['audio-speech', 'deep-learning'],
    tags: ['audio', 'waveform', 'spectrogram', 'whisper', 'asr', 'tts', 'codec'],
  },
  {
    id: 'res-librosa-docs',
    title: 'librosa Official Audio & Music Signal Processing Docs',
    author: 'librosa Scientific Python Team',
    kind: 'Official Docs',
    url: 'https://librosa.org/doc/latest/index.html',
    description:
      'Reference documentation for STFT, Mel-Spectrograms, MFCCs, pitch tracking, and reproducible Python audio feature extraction.',
    domains: ['audio-speech', 'image-processing'],
    tags: ['audio', 'stft', 'mel', 'mfcc', 'fft', 'waveform'],
  },
  {
    id: 'res-opencv-video',
    title: 'OpenCV Video Analysis, Optical Flow & Tracking Tutorials',
    author: 'OpenCV Foundation',
    kind: 'Official Docs',
    url: 'https://docs.opencv.org/4.x/da/dd0/tutorial_table_of_content_video.html',
    description:
      'Interactive C++ & Python guides for Lucas-Kanade & dense optical flow, background subtraction, Kalman filtering, and video tracking.',
    domains: ['video-animation', 'image-processing', 'computer-vision'],
    tags: ['video', 'flow', 'tracking', 'kalman', 'frames', 'motion'],
  },

  // ================= VR, AR & SPATIAL COMPUTING RESOURCES =================
  {
    id: 'res-lavalle-vr-book',
    title: 'Virtual Reality (Cambridge Univ. Press — Free Online Edition)',
    author: 'Steven M. LaValle (Former Oculus Chief Scientist)',
    kind: 'Free Textbook',
    url: 'https://lavalle.pl/vr/',
    description:
      'The definitive free VR/AR engineering textbook covering optics, stereoscopy, 6-DoF IMU fusion, motion sickness, latency, Timewarp, and 3D spatial audio.',
    domains: ['xr-spatial', 'computer-vision'],
    tags: ['vr', 'ar', 'xr', 'stereo', 'optics', 'imu', 'latency', 'timewarp', 'audio', 'hrtf'],
  },
  {
    id: 'res-openxr-spec',
    title: 'Khronos OpenXR 1.1 Official Specification',
    author: 'Khronos Group (Meta, Apple, Valve, Google, Microsoft, NVIDIA)',
    kind: 'Official Docs',
    url: 'https://registry.khronos.org/OpenXR/specs/1.1/html/xrspec.html',
    description:
      'The industry-standard cross-platform XR API specification for stereo swapchains, 6-DoF reference spaces, eye gaze, hand joints, and passthrough.',
    domains: ['xr-spatial', 'gpu-hardware'],
    tags: ['xr', 'vr', 'ar', 'openxr', 'hand', 'gaze', 'tracking', 'passthrough'],
  },
  {
    id: 'res-webxr-mdn',
    title: 'WebXR Device API & Spatial Web Guide (MDN)',
    author: 'Mozilla MDN & W3C Immersive Web Group',
    kind: 'Official Docs',
    url: 'https://developer.mozilla.org/en-US/docs/Web/API/WebXR_Device_API',
    description:
      'Build live VR & AR experiences directly in the browser with WebGL/WebGPU stereo projection, hit-testing, and spatial anchors.',
    domains: ['xr-spatial', 'gpu-hardware'],
    tags: ['vr', 'ar', 'xr', 'webxr', 'stereo', 'anchors'],
  },
  {
    id: 'res-3dgs-repo',
    title: '3D Gaussian Splatting Official Paper & CUDA Renderer',
    author: 'Inria GRAPHDECO (Kerbl et al., SIGGRAPH 2023)',
    kind: 'Code & Benchmarks',
    url: 'https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/',
    description:
      'Original SIGGRAPH 2023 project page, interactive viewer, datasets, and CUDA tile-based splat rasterizer source code.',
    domains: ['xr-spatial', 'video-animation', 'gpu-hardware'],
    tags: ['3dgs', 'gaussian', 'nerf', 'cuda', 'vr', 'rendering'],
  },

  // ================= OPEN VERIFICATION PORTALS =================
  {
    id: 'res-arxiv-cs',
    title: 'arXiv.org — Computer Science (AI, CV, LG, CL)',
    author: 'Cornell University',
    kind: 'Research Archive',
    url: 'https://arxiv.org/archive/cs',
    description:
      'Primary open-access preprint repository where nearly all landmark modern AI, machine learning, and computer vision papers are published and timestamped.',
    domains: [
      'foundations',
      'machine-learning',
      'deep-learning',
      'nlp',
      'computer-vision',
      'generative-ai',
      'reinforcement-learning',
      'ai-safety',
      'image-processing',
    ],
    tags: ['arxiv', 'papers', 'verify'],
  },
  {
    id: 'res-semantic-scholar',
    title: 'Semantic Scholar — Citation Graph & Paper Verification',
    author: 'Allen Institute for AI (AI2)',
    kind: 'Research Archive',
    url: 'https://www.semanticscholar.org/',
    description:
      'Verify citation counts, inspect citing papers, check influential citations, and read open PDFs across AI and computer vision literature.',
    domains: [
      'foundations',
      'machine-learning',
      'deep-learning',
      'nlp',
      'computer-vision',
      'generative-ai',
      'reinforcement-learning',
      'ai-safety',
      'image-processing',
    ],
    tags: ['citations', 'papers', 'verify'],
  },
  {
    id: 'res-pytorch-docs',
    title: 'PyTorch Official Tutorials & Autograd Docs',
    author: 'PyTorch Foundation (Linux Foundation)',
    kind: 'Official Docs',
    url: 'https://pytorch.org/tutorials/',
    description:
      'Verify neural architectures empirically by inspecting live tensor ops, autograd, Conv2d, MultiheadAttention, and distributed training code.',
    domains: ['deep-learning', 'computer-vision', 'nlp', 'machine-learning'],
    tags: ['pytorch', 'cnn', 'transformer', 'backprop', 'code'],
  },
  {
    id: 'res-clrs-algo',
    title: 'Introduction to Algorithms (CLRS, 4th Edition — MIT Press)',
    author: 'Cormen, Leiserson, Rivest & Stein',
    kind: 'Free Textbook',
    url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
    description:
      'The canonical computer science reference for Big-O analysis, sorting, hashing, balanced trees, graphs, shortest paths, and dynamic programming.',
    domains: ['dsa', 'foundations'],
    tags: ['dsa', 'big-o', 'sort', 'hash', 'tree', 'heap', 'graph', 'dijkstra', 'dynamic', 'greedy', 'union'],
  },
  {
    id: 'res-cp-algorithms',
    title: 'CP-Algorithms — Open Proofs & Reference Implementations',
    author: 'E-Maxx / CP-Algorithms Community',
    kind: 'Official Docs',
    url: 'https://cp-algorithms.com/',
    description:
      'Crystal-clear proofs, complexity bounds, and clean implementations for DSU, Dijkstra, A*, KMP, Tries, Segment Trees, and Dynamic Programming.',
    domains: ['dsa'],
    tags: ['dsa', 'dsu', 'union', 'trie', 'kmp', 'graph', 'bfs', 'dfs', 'dijkstra', 'dp'],
  },
  {
    id: 'res-visualgo',
    title: 'VisuAlgo — Interactive Data Structure & Algorithm Visualizations',
    author: 'Steven Halim (National University of Singapore)',
    kind: 'Visual Guide',
    url: 'https://visualgo.net/en',
    description:
      'Step-by-step interactive animations of sorting, AVL trees, binary heaps, hash tables, graph traversals, and shortest-path algorithms.',
    domains: ['dsa'],
    tags: ['dsa', 'sort', 'tree', 'heap', 'hash', 'graph', 'bfs', 'dfs', 'dijkstra', 'mst'],
  },
  {
    id: 'res-kimball-toolkit',
    title: 'The Data Warehouse Toolkit (3rd Ed. — Kimball Group)',
    author: 'Ralph Kimball & Margy Ross',
    kind: 'Free Textbook',
    url: 'https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/',
    description: 'The classic authoritative guide to Dimensional Modeling, Star Schemas, Slowly Changing Dimensions (SCD), and enterprise BI bus matrices.',
    domains: ['business-intelligence'],
    tags: ['bi', 'star-schema', 'fact', 'dimension', 'kimball', 'warehouse', 'olap'],
  },
  {
    id: 'res-dbt-best-practices',
    title: 'dbt Analytics Engineering & Semantic Layer Docs',
    author: 'dbt Labs',
    kind: 'Official Docs',
    url: 'https://docs.getdbt.com/best-practices',
    description: 'Production patterns for Modern ELT SQL DAGs, incremental models, automated data-quality tests, and governed Semantic Layer metrics.',
    domains: ['business-intelligence'],
    tags: ['bi', 'elt', 'dbt', 'semantic', 'governance', 'sql', 'lineage'],
  },
  {
    id: 'res-experiment-guide',
    title: 'Trustworthy Online Controlled Experiments (A/B Testing Guide)',
    author: 'Ron Kohavi, Diane Tang & Ya Xu',
    kind: 'Visual Guide',
    url: 'https://experimentguide.com/',
    description: 'Industry gold standard on statistical power, Sample Ratio Mismatch (SRM), OEC metrics, and avoiding false positives in online experimentation.',
    domains: ['business-intelligence', 'machine-learning'],
    tags: ['bi', 'ab-testing', 'causal', 'cohort', 'kpi', 'experiments'],
  },
];

/**
 * Turns a raw identifier like "DOI: 10.1109/TPAMI.1986.4767851" or "arXiv:1706.03762"
 * into a direct clickable canonical URL so users can verify primary literature in 1 click.
 */
export function resolveIdentifierUrl(identifier?: string, fallbackTitle?: string): string {
  if (identifier) {
    const trimmed = identifier.trim();
    const arxivMatch = trimmed.match(/arXiv:\s*([0-9]{4}\.[0-9]{4,5}(?:v\d+)?|[a-z-]+\/\d{7})/i);
    if (arxivMatch) {
      return `https://arxiv.org/abs/${arxivMatch[1]}`;
    }
    const doiMatch = trimmed.match(/(10\.\d{4,9}\/[-._;()/:A-Z0-9]+)/i);
    if (doiMatch) {
      return `https://doi.org/${doiMatch[1]}`;
    }
  }
  const q = encodeURIComponent(fallbackTitle || identifier || 'artificial intelligence');
  return `https://scholar.google.com/scholar?q=${q}`;
}

/**
 * Generates direct external verification links for ANY concept or paper node
 * across Google Scholar, Semantic Scholar, arXiv, Wikipedia, and Papers With Code.
 */
export function getVerificationLinksForNode(node: KnowledgeNode): VerificationEngineLink[] {
  const isIp = node.domains.includes('image-processing');
  const isGpu = node.domains.includes('gpu-hardware');
  const isAudio = node.domains.includes('audio-speech');
  const isVideo = node.domains.includes('video-animation');
  const isXr = node.domains.includes('xr-spatial');
  const isDsa = node.domains.includes('dsa');
  const isBi = node.domains.includes('business-intelligence');
  const queryBase =
    node.category === 'paper'
      ? node.label
      : `${node.label} ${
          isBi
            ? 'business intelligence data warehouse analytics'
            : isDsa
              ? 'data structures algorithms computer science'
              : isXr
                ? 'virtual reality augmented reality'
                : isAudio
                  ? 'audio speech processing'
                  : isVideo
                    ? 'video processing computer vision'
                    : isGpu
                      ? 'GPU deep learning'
                      : isIp
                        ? 'image processing'
                        : 'machine learning'
        }`;
  const encodedQuery = encodeURIComponent(queryBase);
  const encodedClean = encodeURIComponent(node.label);

  const links: VerificationEngineLink[] = [];

  if (node.paperDetails?.url) {
    links.push({
      id: 'primary-paper',
      label: node.paperDetails.arxivId ? `Open ${node.paperDetails.arxivId}` : 'Open Primary Paper',
      shortLabel: node.paperDetails.arxivId ? 'arXiv Paper' : 'Primary DOI',
      url: node.paperDetails.url,
      purpose: 'Read the original peer-reviewed publication directly',
    });
  } else if (node.paperDetails?.doi || node.paperDetails?.arxivId) {
    links.push({
      id: 'primary-id',
      label: node.paperDetails.arxivId || node.paperDetails.doi || 'Primary Source',
      shortLabel: 'Primary Source',
      url: resolveIdentifierUrl(node.paperDetails.arxivId || node.paperDetails.doi, node.label),
      purpose: 'Resolve the canonical DOI / arXiv record',
    });
  }

  links.push(
    {
      id: 'google-scholar',
      label: 'Verify on Google Scholar',
      shortLabel: 'Google Scholar',
      url: `https://scholar.google.com/scholar?q=${encodedQuery}`,
      purpose: 'Cross-check peer-reviewed papers, proofs, and citation counts',
    },
    {
      id: 'semantic-scholar',
      label: 'Semantic Scholar Graph',
      shortLabel: 'Semantic Scholar',
      url: `https://www.semanticscholar.org/search?q=${encodedQuery}`,
      purpose: 'Inspect influential citations and open-access PDFs',
    },
    {
      id: 'arxiv-search',
      label: 'Search arXiv Preprints',
      shortLabel: 'arXiv',
      url: `https://arxiv.org/search/?query=${encodedClean}&searchtype=all`,
      purpose: 'Read original preprints and latest follow-up papers',
    },
    {
      id: 'wikipedia',
      label: 'Wikipedia Reference',
      shortLabel: 'Wikipedia',
      url: `https://en.wikipedia.org/w/index.php?search=${encodedQuery}`,
      purpose: 'Check formal definitions, history, and footnote bibliography',
    },
  );

  if (isBi) {
    links.push({
      id: 'dbt-docs',
      label: 'dbt & BI Best Practices',
      shortLabel: 'dbt BI Docs',
      url: 'https://docs.getdbt.com/best-practices',
      purpose: 'Verify modern ELT, Star Schema modeling, Semantic Layer & data quality patterns',
    });
  } else if (isDsa) {
    links.push({
      id: 'cp-algorithms',
      label: 'CP-Algorithms Reference',
      shortLabel: 'CP-Algorithms',
      url: 'https://cp-algorithms.com/',
      purpose: 'Verify formal proofs, complexity bounds & clean implementations for DSA algorithms',
    });
  } else if (isXr) {
    links.push({
      id: 'lavalle-vr',
      label: 'LaValle VR Textbook',
      shortLabel: 'VR Textbook',
      url: 'https://lavalle.pl/vr/',
      purpose: 'Verify VR/AR optics, 6-DoF tracking, latency & spatial audio math in the free Cambridge textbook',
    });
  } else if (isAudio) {
    links.push({
      id: 'hf-audio-docs',
      label: 'Hugging Face Audio Course',
      shortLabel: 'HF Audio Guide',
      url: 'https://huggingface.co/learn/audio-course/chapter0/introduction',
      purpose: 'Explore interactive notebooks for waveforms, Mel-Spectrograms, Whisper & TTS',
    });
  } else if (isGpu) {
    links.push({
      id: 'nvidia-docs',
      label: 'NVIDIA Performance Docs',
      shortLabel: 'NVIDIA Docs',
      url: `https://docs.nvidia.com/deeplearning/performance/index.html`,
      purpose: 'Verify GPU Tensor Core, GEMM, cuDNN & memory hierarchy specs directly',
    });
  } else if (isIp) {
    links.push({
      id: 'opencv-docs',
      label: 'OpenCV Reference',
      shortLabel: 'OpenCV Docs',
      url: `https://docs.opencv.org/4.x/search.html?q=${encodedClean}`,
      purpose: 'Inspect production OpenCV API formulas and tutorials',
    });
  } else {
    links.push({
      id: 'pwc',
      label: 'Papers With Code',
      shortLabel: 'Papers With Code',
      url: `https://paperswithcode.com/search?q=${encodedClean}`,
      purpose: 'Find reproducible open-source code and SOTA benchmarks',
    });
  }

  return links;
}

/**
 * Selects the top 3-4 most relevant curated textbooks, courses, and official docs
 * for a given KnowledgeNode based on domain and keyword overlap.
 */
export function getCuratedResourcesForNode(node: KnowledgeNode, limit = 4): CuratedResource[] {
  const haystack = `${node.id} ${node.label} ${node.tagline} ${node.domains.join(' ')}`.toLowerCase();

  const scored = CURATED_KNOWLEDGE_RESOURCES.filter((r) => r.id !== 'res-arxiv-cs' && r.id !== 'res-semantic-scholar')
    .map((res) => {
      let score = 0;
      for (const d of node.domains) {
        if (res.domains.includes(d)) score += 3;
      }
      for (const tag of res.tags) {
        if (haystack.includes(tag)) score += 4;
      }
      // Bonus for exact Image Processing match
      if (node.domains.includes('image-processing') && res.domains.includes('image-processing')) {
        score += 5;
      }
      return { res, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((x) => x.res);
}

/**
 * Builds a clean, copyable BibTeX entry for any paper or concept node.
 */
export function generateBibTeX(node: KnowledgeNode): string {
  const cleanKey = `${(node.paperDetails?.authors[0]?.split(' ').pop() || node.id)
    .replace(/[^a-zA-Z0-9]/g, '')
    .toLowerCase()}${node.year}`;

  if (node.paperDetails) {
    const authors = node.paperDetails.authors.join(' and ');
    const venueLine = node.paperDetails.venue
      ? `  journal   = {${node.paperDetails.venue}},\n`
      : '';
    const doiLine = node.paperDetails.doi
      ? `  doi       = {${node.paperDetails.doi.replace(/^DOI:\s*/i, '')}},\n`
      : '';
    const arxivLine = node.paperDetails.arxivId
      ? `  eprint    = {${node.paperDetails.arxivId.replace(/^arXiv:\s*/i, '')}},\n  archivePrefix = {arXiv},\n`
      : '';

    return `@article{${cleanKey},
  title     = {${node.label}},
  author    = {${authors}},
  year      = {${node.year}},
${venueLine}${doiLine}${arxivLine}  url       = {${node.paperDetails.url}}
}`;
  }

  return `@misc{${cleanKey},
  title     = {${node.label} (${node.year})},
  note      = {${node.tagline}},
  howpublished = {NeuraAtlas Knowledge Graph — Verify via Google Scholar & Primary Literature}
}`;
}
