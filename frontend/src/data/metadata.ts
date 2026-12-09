import { DomainId, NodeCategory, RelationshipType } from '../types/knowledge';

export interface CategoryVisualConfig {
  id: NodeCategory;
  label: string;
  plural: string;
  color: string;
  borderColor: string;
  bgTint: string;
  shape: 'hexagon' | 'round-rectangle' | 'ellipse' | 'diamond' | 'octagon' | 'cut-rectangle' | 'tag' | 'barrel' | 'vee' | 'pentagon';
  description: string;
}

export const CATEGORY_CONFIG: Record<NodeCategory, CategoryVisualConfig> = {
  field: {
    id: 'field',
    label: 'Field',
    plural: 'Fields',
    color: '#A78BFA',
    borderColor: '#C4B5FD',
    bgTint: 'rgba(167, 139, 250, 0.16)',
    shape: 'hexagon',
    description: 'Broad scientific disciplines and root domains of intelligence.',
  },
  subfield: {
    id: 'subfield',
    label: 'Subfield',
    plural: 'Subfields',
    color: '#818CF8',
    borderColor: '#A5B4FC',
    bgTint: 'rgba(129, 140, 248, 0.15)',
    shape: 'octagon',
    description: 'Major specialized areas within Artificial Intelligence.',
  },
  concept: {
    id: 'concept',
    label: 'Concept',
    plural: 'Concepts',
    color: '#38BDF8',
    borderColor: '#7DD3FC',
    bgTint: 'rgba(56, 189, 248, 0.15)',
    shape: 'ellipse',
    description: 'Fundamental mechanisms, mathematical ideas, and building blocks.',
  },
  algorithm: {
    id: 'algorithm',
    label: 'Algorithm',
    plural: 'Algorithms',
    color: '#2DD4BF',
    borderColor: '#5EEAD4',
    bgTint: 'rgba(45, 212, 191, 0.15)',
    shape: 'diamond',
    description: 'Concrete mathematical procedures and optimization methods.',
  },
  architecture: {
    id: 'architecture',
    label: 'Architecture',
    plural: 'Architectures',
    color: '#F472B6',
    borderColor: '#F9A8D4',
    bgTint: 'rgba(244, 114, 182, 0.16)',
    shape: 'round-rectangle',
    description: 'Structural blueprints defining how neural layers process information.',
  },
  model: {
    id: 'model',
    label: 'Model',
    plural: 'Models',
    color: '#FB923C',
    borderColor: '#FDBA74',
    bgTint: 'rgba(251, 146, 60, 0.16)',
    shape: 'cut-rectangle',
    description: 'Landmark trained systems that pushed real-world capabilities forward.',
  },
  paper: {
    id: 'paper',
    label: 'Research Paper',
    plural: 'Papers',
    color: '#FBBF24',
    borderColor: '#FDE68A',
    bgTint: 'rgba(251, 191, 36, 0.16)',
    shape: 'tag',
    description: 'Peer-reviewed publications and seminal preprints anchoring claims.',
  },
  researcher: {
    id: 'researcher',
    label: 'Researcher',
    plural: 'Researchers',
    color: '#34D399',
    borderColor: '#6EE7B7',
    bgTint: 'rgba(52, 211, 153, 0.15)',
    shape: 'pentagon',
    description: 'Pioneers and scientists behind foundational breakthroughs.',
  },
  dataset: {
    id: 'dataset',
    label: 'Dataset',
    plural: 'Datasets',
    color: '#60A5FA',
    borderColor: '#93C5FD',
    bgTint: 'rgba(96, 165, 250, 0.15)',
    shape: 'barrel',
    description: 'Benchmarks and corpora that enabled training and measurable progress.',
  },
  application: {
    id: 'application',
    label: 'Application',
    plural: 'Applications',
    color: '#F87171',
    borderColor: '#FCA5A5',
    bgTint: 'rgba(248, 113, 113, 0.15)',
    shape: 'vee',
    description: 'Real-world tasks and systems powered by AI techniques.',
  },
};

export interface RelationshipConfig {
  type: RelationshipType;
  label: string;
  definition: string;
  investigationColor: string;
  academicColor: string;
  lineStyle: 'solid' | 'dashed' | 'dotted';
}

export const RELATIONSHIP_CONFIG: Record<RelationshipType, RelationshipConfig> = {
  IS_A: {
    type: 'IS_A',
    label: 'is a',
    definition: 'Taxonomic specialization: source belongs to the broader category of target.',
    investigationColor: '#E05252',
    academicColor: '#64748B',
    lineStyle: 'solid',
  },
  PART_OF: {
    type: 'PART_OF',
    label: 'part of',
    definition: 'Structural composition: source is a core internal component of target.',
    investigationColor: '#EC4899',
    academicColor: '#A78BFA',
    lineStyle: 'solid',
  },
  INTRODUCED_BY: {
    type: 'INTRODUCED_BY',
    label: 'introduced by',
    definition: 'Provenance: source was formally proposed or named in target paper or by target researcher.',
    investigationColor: '#F59E0B',
    academicColor: '#FBBF24',
    lineStyle: 'dashed',
  },
  CITES: {
    type: 'CITES',
    label: 'cites',
    definition: 'Bibliographic citation: source paper explicitly lists target paper in its references.',
    investigationColor: '#D97706',
    academicColor: '#94A3B8',
    lineStyle: 'dotted',
  },
  BUILT_ON: {
    type: 'BUILT_ON',
    label: 'built on',
    definition: 'Architectural dependency: source directly adapts or extends target as its foundation.',
    investigationColor: '#E05252',
    academicColor: '#38BDF8',
    lineStyle: 'solid',
  },
  IMPROVES: {
    type: 'IMPROVES',
    label: 'improves',
    definition: 'Documented advancement: source explicitly solves a known bottleneck or limitation of target.',
    investigationColor: '#34D399',
    academicColor: '#34D399',
    lineStyle: 'solid',
  },
  USES: {
    type: 'USES',
    label: 'uses',
    definition: 'Functional usage: source relies on target algorithm, dataset, or technique during training or inference.',
    investigationColor: '#60A5FA',
    academicColor: '#60A5FA',
    lineStyle: 'dashed',
  },
  COMPARED_WITH: {
    type: 'COMPARED_WITH',
    label: 'compared with',
    definition: 'Competing paradigm: source and target represent alternative approaches evaluated on similar tasks.',
    investigationColor: '#A78BFA',
    academicColor: '#C084FC',
    lineStyle: 'dashed',
  },
  PRECEDES: {
    type: 'PRECEDES',
    label: 'precedes',
    definition: 'Historical lineage: source appeared earlier and established intellectual groundwork for target.',
    investigationColor: '#F87171',
    academicColor: '#64748B',
    lineStyle: 'dotted',
  },
  APPLIED_TO: {
    type: 'APPLIED_TO',
    label: 'applied to',
    definition: 'Domain deployment: source technique or architecture is widely used to solve target task.',
    investigationColor: '#FB923C',
    academicColor: '#FB923C',
    lineStyle: 'solid',
  },
};

export interface DomainConfig {
  id: DomainId;
  label: string;
  shortLabel: string;
  description: string;
  accent: string;
}

export const DOMAINS: DomainConfig[] = [
  {
    id: 'foundations',
    label: 'AI Foundations & History',
    shortLabel: 'Foundations',
    description: 'The birth of machine intelligence, symbolic roots, and neural origins.',
    accent: '#A78BFA',
  },
  {
    id: 'machine-learning',
    label: 'Machine Learning',
    shortLabel: 'ML',
    description: 'Learning patterns, optimization, and statistical generalization from data.',
    accent: '#38BDF8',
  },
  {
    id: 'deep-learning',
    label: 'Deep Learning',
    shortLabel: 'Deep Learning',
    description: 'Multi-layered neural representations, training dynamics, and core architectures.',
    accent: '#F472B6',
  },
  {
    id: 'nlp',
    label: 'Natural Language Processing',
    shortLabel: 'NLP',
    description: 'Text tokenization, classical IR, embeddings, syntax, sequence models & modern LLMs.',
    accent: '#FB923C',
  },
  {
    id: 'audio-speech',
    label: 'Audio & Speech Processing',
    shortLabel: 'Audio & Speech',
    description: 'Sound waveforms, Nyquist sampling, STFT Mel-Spectrograms, ASR (Whisper), TTS & neural codecs.',
    accent: '#EC4899',
  },
  {
    id: 'computer-vision',
    label: 'Computer Vision',
    shortLabel: 'Vision',
    description: 'Visual feature hierarchies, convolutional networks, and vision transformers.',
    accent: '#34D399',
  },
  {
    id: 'image-processing',
    label: 'Image Processing',
    shortLabel: 'Image Proc.',
    description: 'Pixels, color spaces, histograms, spatial filtering, edge detection, FFT & morphology.',
    accent: '#38BDF8',
  },
  {
    id: 'video-animation',
    label: 'Video & Animation',
    shortLabel: 'Video & Anim.',
    description: 'Temporal frames, codecs, optical flow, object tracking, skeletal rigging & generative video (DiT).',
    accent: '#F59E0B',
  },
  {
    id: 'gpu-hardware',
    label: 'GPU & AI Hardware',
    shortLabel: 'GPU & Silicon',
    description: 'Parallel SIMT cores, CUDA, HBM/SRAM memory wall, im2col/cuDNN, Tensor Cores, FlashAttention & clusters.',
    accent: '#10B981',
  },
  {
    id: 'xr-spatial',
    label: 'VR, AR & Spatial Computing',
    shortLabel: 'VR / AR / XR',
    description: 'Stereoscopic optics, 6-DoF SLAM, LiDAR occlusion, Timewarp, Foveated Rendering, 3D Audio & Spatial AI.',
    accent: '#06B6D4',
  },
  {
    id: 'dsa',
    label: 'Data Structures & Algorithms',
    shortLabel: 'DSA & Complexity',
    description: 'Big-O complexity, arrays, hashing, sorting, balanced trees, heaps, tries, graphs, Dijkstra/A* & dynamic programming.',
    accent: '#8B5CF6',
  },
  {
    id: 'business-intelligence',
    label: 'Business Intelligence & Analytics',
    shortLabel: 'Business Intel',
    description: 'OLTP vs. OLAP, Analytical SQL, Star Schemas, ELT/dbt, Columnar Warehouses, Lakehouses, KPIs, Dashboards, A/B Testing & AI BI.',
    accent: '#F59E0B',
  },
  {
    id: 'generative-ai',
    label: 'Generative AI',
    shortLabel: 'Generative AI',
    description: 'Models that synthesize text, images, and multimodal outputs.',
    accent: '#FBBF24',
  },
  {
    id: 'reinforcement-learning',
    label: 'Reinforcement Learning',
    shortLabel: 'RL',
    description: 'Decision-making agents learning through rewards, exploration, and feedback.',
    accent: '#2DD4BF',
  },
  {
    id: 'ai-safety',
    label: 'AI Safety & Alignment',
    shortLabel: 'Safety',
    description: 'Aligning capable AI systems with human values and safe behavior.',
    accent: '#F87171',
  },
];

export interface PuzzleTierConfig {
  tier: 0 | 1 | 2 | 3 | 4;
  code: string;
  title: string;
  subtitle: string;
  analogy: string;
  accent: string;
}

export const PUZZLE_TIERS: PuzzleTierConfig[] = [
  {
    tier: 0,
    code: 'LAYER 01',
    title: 'The Spark of Intelligence',
    subtitle: 'What AI & Machine Learning actually mean — zero math required.',
    analogy: 'Start at the ground floor: teach a machine from examples instead of hard-coded rules.',
    accent: '#34D399',
  },
  {
    tier: 1,
    code: 'LAYER 02',
    title: 'Inside a Learning Brain',
    subtitle: 'Neurons, activation, measuring mistakes, and adjusting weights.',
    analogy: 'Assemble the core engine: how a dumb math switch learns to recognize patterns.',
    accent: '#38BDF8',
  },
  {
    tier: 2,
    code: 'LAYER 03',
    title: 'Deep Architectures & Senses',
    subtitle: 'Giving networks eyes (CNNs), memory (RNNs/LSTMs), and extreme depth (ResNet).',
    analogy: 'Stack layers so machines can see images, follow sequences, and train 100+ layers deep.',
    accent: '#F472B6',
  },
  {
    tier: 3,
    code: 'LAYER 04',
    title: 'The Attention Breakthrough',
    subtitle: 'How Self-Attention & Transformers rewired all of AI in 2017.',
    analogy: 'Crack the central mystery: how AI reads an entire sentence at once and links every clue.',
    accent: '#A78BFA',
  },
  {
    tier: 4,
    code: 'LAYER 05',
    title: 'Modern Frontier AI',
    subtitle: 'LLMs, Diffusion, Multimodal vision, Reinforcement Learning & Alignment.',
    analogy: 'Connect every clue to understand GPT, Stable Diffusion, AlphaGo, and AI Safety.',
    accent: '#FBBF24',
  },
];

export const TIMELINE_MILESTONES = [
  { year: 1950, label: 'Turing', nodeId: 'paper-turing-1950' },
  { year: 1958, label: 'Perceptron', nodeId: 'perceptron' },
  { year: 1986, label: 'Backprop', nodeId: 'backpropagation' },
  { year: 1997, label: 'LSTM', nodeId: 'lstm' },
  { year: 2009, label: 'ImageNet', nodeId: 'imagenet' },
  { year: 2012, label: 'AlexNet', nodeId: 'alexnet' },
  { year: 2014, label: 'Attention', nodeId: 'attention-mechanism' },
  { year: 2015, label: 'ResNet', nodeId: 'resnet' },
  { year: 2017, label: 'Transformer', nodeId: 'transformer' },
  { year: 2018, label: 'BERT', nodeId: 'bert' },
  { year: 2020, label: 'GPT-3', nodeId: 'gpt-3' },
  { year: 2022, label: 'RLHF', nodeId: 'rlhf' },
];

export const IMAGE_PROCESSING_MILESTONES = [
  { year: 1931, label: 'Color Spaces', nodeId: 'ip-color-spaces' },
  { year: 1957, label: 'Pixels', nodeId: 'ip-digital-image' },
  { year: 1964, label: 'Morphology', nodeId: 'ip-morphology' },
  { year: 1965, label: '2D FFT', nodeId: 'ip-fourier-fft' },
  { year: 1968, label: 'Sobel Edges', nodeId: 'ip-sobel-edges' },
  { year: 1974, label: 'Histograms', nodeId: 'ip-histograms' },
  { year: 1979, label: 'Otsu Threshold', nodeId: 'ip-thresholding' },
  { year: 1983, label: 'Pyramids', nodeId: 'ip-image-pyramids' },
  { year: 1986, label: 'Canny Edge', nodeId: 'ip-canny-edge' },
  { year: 2004, label: 'SIFT & HOG', nodeId: 'ip-sift-hog' },
  { year: 2012, label: 'AlexNet CNN', nodeId: 'alexnet' },
];

export const GPU_COMPUTE_MILESTONES = [
  { year: 1999, label: 'GeForce GPU', nodeId: 'gpu-cpu-vs-gpu' },
  { year: 2001, label: 'Pixel Shaders', nodeId: 'gpu-parallel-pixels' },
  { year: 2006, label: 'CUDA SIMT', nodeId: 'gpu-cuda-simt' },
  { year: 2007, label: 'cuBLAS GEMM', nodeId: 'gpu-gemm-matrices' },
  { year: 2012, label: 'AlexNet 2×GPU', nodeId: 'paper-alexnet-gpu-2012' },
  { year: 2014, label: 'im2col / cuDNN', nodeId: 'gpu-im2col-conv' },
  { year: 2015, label: 'HBM Wall', nodeId: 'gpu-memory-hierarchy' },
  { year: 2017, label: 'Tensor Cores / TPU', nodeId: 'gpu-tensor-cores' },
  { year: 2018, label: 'FP16 / BF16', nodeId: 'gpu-mixed-precision' },
  { year: 2020, label: 'NVLink Clusters', nodeId: 'gpu-distributed-clusters' },
  { year: 2022, label: 'FlashAttention', nodeId: 'gpu-flash-attention' },
  { year: 2023, label: 'KV Cache', nodeId: 'gpu-kv-cache-inference' },
];

export const NLP_AUDIO_MILESTONES = [
  { year: 1949, label: 'Nyquist PCM', nodeId: 'aud-waveform-sampling' },
  { year: 1972, label: 'TF-IDF', nodeId: 'nlp-tfidf-bow' },
  { year: 1980, label: 'MFCC & HMM', nodeId: 'aud-mfcc-hmm' },
  { year: 1986, label: 'Spectrograms', nodeId: 'aud-mel-spectrogram' },
  { year: 2013, label: 'Word2Vec', nodeId: 'word2vec' },
  { year: 2014, label: 'Seq2Seq', nodeId: 'nlp-seq2seq-beam' },
  { year: 2016, label: 'WaveNet TTS', nodeId: 'paper-wavenet-2016' },
  { year: 2017, label: 'Transformer', nodeId: 'transformer' },
  { year: 2018, label: 'BERT', nodeId: 'bert' },
  { year: 2022, label: 'Whisper ASR', nodeId: 'aud-asr-whisper' },
  { year: 2023, label: 'Audio Codecs', nodeId: 'aud-audio-codecs' },
];

export const XR_SPATIAL_MILESTONES = [
  { year: 1968, label: 'Sutherland HMD', nodeId: 'paper-sutherland-1968' },
  { year: 1993, label: '3D HRTF Audio', nodeId: 'xr-spatial-audio-hrtf' },
  { year: 1994, label: 'XR Continuum', nodeId: 'xr-virtuality-continuum' },
  { year: 2007, label: 'Visual SLAM', nodeId: 'xr-visual-slam' },
  { year: 2010, label: 'Depth / LiDAR', nodeId: 'xr-depth-occlusion' },
  { year: 2012, label: 'Foveated', nodeId: 'xr-foveated-rendering' },
  { year: 2014, label: 'Timewarp', nodeId: 'xr-rendering-latency' },
  { year: 2015, label: 'ORB-SLAM', nodeId: 'paper-orb-slam-2015' },
  { year: 2016, label: 'Waveguides / MR', nodeId: 'xr-passthrough-optics' },
  { year: 2019, label: 'Hand Tracking', nodeId: 'xr-hand-body-tracking' },
  { year: 2023, label: '3D Gaussian Splat', nodeId: 'xr-neural-3d-worlds' },
  { year: 2024, label: 'Spatial AI', nodeId: 'xr-spatial-ai-agents' },
];

export const DSA_MILESTONES = [
  { year: 1945, label: 'Merge Sort', nodeId: 'dsa-sorting-algorithms' },
  { year: 1946, label: 'Binary Search', nodeId: 'dsa-binary-search-divide' },
  { year: 1953, label: 'Hash Tables', nodeId: 'dsa-hash-tables' },
  { year: 1956, label: 'Kruskal MST', nodeId: 'dsa-greedy-union-find' },
  { year: 1957, label: 'Dynamic Prog.', nodeId: 'dsa-dynamic-programming' },
  { year: 1959, label: 'Dijkstra', nodeId: 'paper-dijkstra-1959' },
  { year: 1959, label: 'Tries & BFS', nodeId: 'dsa-tries-strings' },
  { year: 1961, label: 'Quicksort', nodeId: 'paper-quicksort-1961' },
  { year: 1962, label: 'AVL / B-Trees', nodeId: 'dsa-trees-bst-heaps' },
  { year: 1965, label: 'Big-O Analysis', nodeId: 'dsa-big-o-complexity' },
  { year: 1968, label: 'A* Search', nodeId: 'paper-astar-1968' },
];

export const BI_MILESTONES = [
  { year: 1970, label: 'Relational Model', nodeId: 'paper-codd-1970' },
  { year: 1983, label: 'Visual Data Design', nodeId: 'bi-data-visualization-dashboards' },
  { year: 1993, label: 'OLAP & BI', nodeId: 'bi-foundations-oltp-olap' },
  { year: 1996, label: 'Star Schema', nodeId: 'bi-dimensional-star-schema' },
  { year: 1997, label: 'Data Cube', nodeId: 'paper-gray-datacube-1997' },
  { year: 2007, label: 'A/B Testing', nodeId: 'bi-ab-testing-causal' },
  { year: 2012, label: 'Cloud Columnar', nodeId: 'bi-columnar-warehouses' },
  { year: 2016, label: 'Modern ELT / dbt', nodeId: 'bi-etl-elt-pipelines' },
  { year: 2020, label: 'Data Lakehouse', nodeId: 'bi-data-lakehouse' },
  { year: 2021, label: 'Semantic Layer', nodeId: 'bi-kpi-metrics-semantic' },
  { year: 2023, label: 'AI / Text-to-SQL', nodeId: 'bi-augmented-ai-analytics' },
];
