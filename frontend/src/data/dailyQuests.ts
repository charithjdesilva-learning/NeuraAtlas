export interface StudySchedulePreset {
  id: 'one-a-day' | 'three-blocks' | 'six-hour-sprint' | 'custom';
  name: string;
  tagline: string;
  conceptsPerDay: number;
  blocksPerDay: number;
  focusMinutes: number;
  intervalMinutes: number;
}

export const STUDY_PRESETS: StudySchedulePreset[] = [
  {
    id: 'one-a-day',
    name: '1 Concept / Day',
    tagline: 'Steady daily habit — 1 concept broken into 3 crisp 20-min blocks.',
    conceptsPerDay: 1,
    blocksPerDay: 3,
    focusMinutes: 20,
    intervalMinutes: 15,
  },
  {
    id: 'three-blocks',
    name: '3-Hour Split Day',
    tagline: '3 × 1-hour focused sessions with 30-min recharge breaks.',
    conceptsPerDay: 2,
    blocksPerDay: 3,
    focusMinutes: 60,
    intervalMinutes: 30,
  },
  {
    id: 'six-hour-sprint',
    name: '6-Hour Sprint (1h Intervals)',
    tagline: '3 deep 2-hour sessions separated by 1-hour cooldown intervals.',
    conceptsPerDay: 3,
    blocksPerDay: 3,
    focusMinutes: 120,
    intervalMinutes: 60,
  },
];

export interface DailyQuestItem {
  day: number;
  nodeId: string;
  phase: string;
  missionTitle: string;
  blockPrompts: [string, string, string];
}

/**
 * Strictly bottom-up 28-day AI curriculum:
 * Zero prerequisites on Day 1 -> Frontier LLMs, Diffusion & Safety by Day 28.
 */
export const DAILY_CURRICULUM: DailyQuestItem[] = [
  {
    day: 1,
    nodeId: 'artificial-intelligence',
    phase: 'Week 1 · Foundations',
    missionTitle: 'What Makes a Machine Intelligent?',
    blockPrompts: [
      'Read the plain-English intuition & apprentice chef analogy',
      'Inspect Artificial Intelligence on the Investigation Board',
      'Pass the Day 1 Clue Check to lock in your foundation',
    ],
  },
  {
    day: 2,
    nodeId: 'machine-learning',
    phase: 'Week 1 · Foundations',
    missionTitle: 'Learning from Examples Instead of Rules',
    blockPrompts: [
      'Compare hand-coded software vs. statistical pattern learning',
      'Trace how Machine Learning branches into subfields on the board',
      'Solve the Machine Learning Clue Check',
    ],
  },
  {
    day: 3,
    nodeId: 'perceptron',
    phase: 'Week 1 · Foundations',
    missionTitle: 'Build Your First Artificial Neuron',
    blockPrompts: [
      'Learn inputs, importance weights, and bias thresholds',
      'Experiment with the live Artificial Neuron Sandbox sliders',
      'Solve the Neuron weight Clue Check',
    ],
  },
  {
    day: 4,
    nodeId: 'activation-function',
    phase: 'Week 1 · Foundations',
    missionTitle: 'Why Straight Lines Aren’t Enough',
    blockPrompts: [
      'Understand why stacking linear layers collapses without curves',
      'Compare ReLU, Sigmoid, and GELU in the Technical notes',
      'Solve the Activation Function Clue Check',
    ],
  },
  {
    day: 5,
    nodeId: 'loss-function',
    phase: 'Week 1 · Foundations',
    missionTitle: 'Scoring Mistakes with a Loss Function',
    blockPrompts: [
      'Learn the "Hot or Cold" error scoreboard mental model',
      'Inspect how Loss connects directly to Gradient Descent',
      'Solve the Loss Function Clue Check',
    ],
  },
  {
    day: 6,
    nodeId: 'gradient-descent',
    phase: 'Week 1 · Foundations',
    missionTitle: 'Walking Downhill Toward Smarter Weights',
    blockPrompts: [
      'Understand slopes, valleys, and learning rate step size',
      'Roll the marble down the live Gradient Descent Valley lab',
      'Solve the Learning Rate Clue Check',
    ],
  },
  {
    day: 7,
    nodeId: 'backpropagation',
    phase: 'Week 1 · Foundations',
    missionTitle: 'Tracing Blame Backward Across Layers',
    blockPrompts: [
      'Read the restaurant-kitchen blame-tracing analogy',
      'Explore the 1986 Nature paper & Geoffrey Hinton connection',
      'Solve the Backpropagation Clue Check',
    ],
  },
  {
    day: 8,
    nodeId: 'mlp',
    phase: 'Week 2 · Deep Learning & Senses',
    missionTitle: 'Stacking Neurons into a Full Network',
    blockPrompts: [
      'Understand dense hidden layers and universal approximation',
      'See how MLPs still power every modern Transformer block',
      'Mark MLP mastered to unlock Deep Learning architectures',
    ],
  },
  {
    day: 9,
    nodeId: 'deep-learning',
    phase: 'Week 2 · Deep Learning & Senses',
    missionTitle: 'Why "Depth" Builds Hierarchies of Meaning',
    blockPrompts: [
      'Learn how early layers spot edges and deep layers spot concepts',
      'Trace Deep Learning’s connected architectures on the board',
      'Solve the Deep Learning Clue Check',
    ],
  },
  {
    day: 10,
    nodeId: 'adam-optimizer',
    phase: 'Week 2 · Deep Learning & Senses',
    missionTitle: 'Supercharging Training with Adam',
    blockPrompts: [
      'Learn the heavy bowling ball momentum + adaptive step analogy',
      'Inspect how Adam improves upon vanilla Gradient Descent',
      'Complete Day 10 verification',
    ],
  },
  {
    day: 11,
    nodeId: 'computer-vision',
    phase: 'Week 2 · Deep Learning & Senses',
    missionTitle: 'How Computers See Grids of Numbers',
    blockPrompts: [
      'Discover how raw RGB pixel matrices become visual understanding',
      'Explore MNIST & ImageNet links on the Investigation Board',
      'Solve the Computer Vision Clue Check',
    ],
  },
  {
    day: 12,
    nodeId: 'cnn',
    phase: 'Week 2 · Deep Learning & Senses',
    missionTitle: 'Sliding Magnifying Glasses (CNNs)',
    blockPrompts: [
      'Learn weight sharing and local pattern filters',
      'Test Vertical vs. Horizontal edge kernels in the live CNN Lab',
      'Solve the CNN Clue Check',
    ],
  },
  {
    day: 13,
    nodeId: 'alexnet',
    phase: 'Week 2 · Deep Learning & Senses',
    missionTitle: 'The 2012 ImageNet Moment',
    blockPrompts: [
      'See how GPUs + ReLU + ImageNet ignited the deep learning boom',
      'Inspect the 2012 NeurIPS evidence chain on the Detective Board',
      'Complete Day 13 verification',
    ],
  },
  {
    day: 14,
    nodeId: 'residual-connections',
    phase: 'Week 2 · Deep Learning & Senses',
    missionTitle: 'Express Elevators for 150-Layer Networks',
    blockPrompts: [
      'Understand the Track-Changes shortcut wire (y = F(x) + x)',
      'Trace how Residual Skip links ResNet directly to Transformers',
      'Complete Day 14 verification',
    ],
  },
  {
    day: 15,
    nodeId: 'resnet',
    phase: 'Week 3 · Language & Attention',
    missionTitle: 'Surpassing Human ImageNet Accuracy',
    blockPrompts: [
      'Learn how ResNet solved deep degradation at 152 layers',
      'Inspect ResNet’s verified citation link back to AlexNet',
      'Complete Day 15 verification',
    ],
  },
  {
    day: 16,
    nodeId: 'nlp',
    phase: 'Week 3 · Language & Attention',
    missionTitle: 'Turning Human Language into Geometry',
    blockPrompts: [
      'Understand ambiguity and context in natural language',
      'Explore NLP’s evolution from Word2Vec to modern LLMs',
      'Solve the NLP Clue Check',
    ],
  },
  {
    day: 17,
    nodeId: 'tokenization',
    phase: 'Week 3 · Language & Attention',
    missionTitle: 'Subword Tokens & Meaning Coordinates',
    blockPrompts: [
      'Learn how BPE splits words and embeddings map semantic neighborhoods',
      'Inspect Word2Vec’s connection to Tokenization',
      'Complete Day 17 verification',
    ],
  },
  {
    day: 18,
    nodeId: 'rnn',
    phase: 'Week 3 · Language & Attention',
    missionTitle: 'Reading Word-by-Word with Memory Loops',
    blockPrompts: [
      'Learn the sticky-note hidden state mental model',
      'Discover why sequential reading bottlenecked GPUs',
      'Solve the RNN bottleneck Clue Check',
    ],
  },
  {
    day: 19,
    nodeId: 'lstm',
    phase: 'Week 3 · Language & Attention',
    missionTitle: 'Gated Memory Highways (LSTM)',
    blockPrompts: [
      'Learn the Forget, Input, and Output gate binder analogy',
      'Inspect the 1997 Hochreiter & Schmidhuber paper evidence',
      'Complete Day 19 verification',
    ],
  },
  {
    day: 20,
    nodeId: 'attention-mechanism',
    phase: 'Week 3 · Language & Attention',
    missionTitle: 'The 2014 Attention Breakthrough',
    blockPrompts: [
      'See how glancing back at source words broke the RNN bottleneck',
      'Inspect Bahdanau et al. (2014) on the citation web',
      'Complete Day 20 verification',
    ],
  },
  {
    day: 21,
    nodeId: 'self-attention',
    phase: 'Week 3 · Language & Attention',
    missionTitle: 'Every Word Talks to Every Other Word',
    blockPrompts: [
      'Read the detective room red-string analogy for Self-Attention',
      'Flip "...too tired" vs. "...too wide" in the live Self-Attention Lab',
      'Solve the Self-Attention Clue Check',
    ],
  },
  {
    day: 22,
    nodeId: 'query-key-value',
    phase: 'Week 4 · Transformers & Frontier AI',
    missionTitle: 'Inside Attention: Query, Key & Value',
    blockPrompts: [
      'Master the YouTube search bar / title / video analogy for Q, K, V',
      'Expand Self-Attention on the Detective Corkboard to see Q/K/V',
      'Complete Day 22 verification',
    ],
  },
  {
    day: 23,
    nodeId: 'transformer',
    phase: 'Week 4 · Transformers & Frontier AI',
    missionTitle: 'The Architecture That Rewired All of AI',
    blockPrompts: [
      'Assemble Self-Attention, Multi-Head, Positional Encoding & Residuals',
      'Trace the 2017 Attention Is All You Need citation tree',
      'Solve the Transformer Clue Check',
    ],
  },
  {
    day: 24,
    nodeId: 'bert',
    phase: 'Week 4 · Transformers & Frontier AI',
    missionTitle: 'Bidirectional Reading & Fill-in-the-Blank',
    blockPrompts: [
      'Understand Encoder-only Masked Language Modeling',
      'Compare BERT vs. GPT paradigms in Research',
      'Solve the BERT vs. GPT Clue Check',
    ],
  },
  {
    day: 25,
    nodeId: 'gpt-3',
    phase: 'Week 4 · Transformers & Frontier AI',
    missionTitle: 'Next-Token Prediction at Massive Scale',
    blockPrompts: [
      'Discover how Scaling Laws + next-word prediction create reasoning',
      'Adjust Temperature in the live Next-Token Predictor Lab',
      'Complete Day 25 verification',
    ],
  },
  {
    day: 26,
    nodeId: 'vit',
    phase: 'Week 4 · Transformers & Frontier AI',
    missionTitle: 'Unifying Vision & Language (ViT)',
    blockPrompts: [
      'Learn how 16×16 image patches turn photos into Transformer tokens',
      'Compare CNN vs. Vision Transformer trade-offs',
      'Complete Day 26 verification',
    ],
  },
  {
    day: 27,
    nodeId: 'diffusion-models',
    phase: 'Week 4 · Transformers & Frontier AI',
    missionTitle: 'Sculpting Art Out of Pure Static Noise',
    blockPrompts: [
      'Understand forward corruption vs. learned reverse denoising',
      'Inspect how Stable Diffusion connects Diffusion with Transformers',
      'Complete Day 27 verification',
    ],
  },
  {
    day: 28,
    nodeId: 'rlhf',
    phase: 'Week 4 · Transformers & Frontier AI',
    missionTitle: 'Aligning AI with Human Preferences (RLHF)',
    blockPrompts: [
      'Learn SFT + Reward Modeling + Reinforcement Learning alignment',
      'Trace the InstructGPT & AI Safety evidence chain on the board',
      'Complete your 28-Day NeuraAtlas Mastery Capstone!',
    ],
  },
];

/**
 * Dedicated 14-Day Bottom-Up Image Processing Curriculum:
 * Pixels -> Color Spaces -> Histograms -> Filters -> Convolution -> Edges -> Morphology -> FFT -> SIFT -> CNN Bridge!
 */
export const IMAGE_PROCESSING_CURRICULUM: DailyQuestItem[] = [
  {
    day: 1,
    nodeId: 'ip-digital-image',
    phase: 'Phase 1 · Pixels & Representation',
    missionTitle: 'How Cameras Turn Light Into Numbers',
    blockPrompts: [
      'Understand spatial sampling and 8-bit intensity quantization',
      'Inspect live RGB channels in the Pixel Channel Explorer',
      'Pass the Day 1 Pixels & Sampling Clue Check',
    ],
  },
  {
    day: 2,
    nodeId: 'ip-color-spaces',
    phase: 'Phase 1 · Pixels & Representation',
    missionTitle: 'RGB vs. Grayscale Luminance & HSV',
    blockPrompts: [
      'Learn why human eyes weight Green (59%) far above Blue (11%)',
      'Experiment toggling R, G, B & Grayscale in the live Color Lab',
      'Pass the Color Spaces Clue Check',
    ],
  },
  {
    day: 3,
    nodeId: 'ip-histograms',
    phase: 'Phase 1 · Pixels & Representation',
    missionTitle: 'Reading Brightness Histograms & Contrast',
    blockPrompts: [
      'Read how dark, washed-out, and high-contrast histograms look',
      'Drag Brightness & Contrast sliders and watch the live histogram shift',
      'Complete Day 3 mastery verification',
    ],
  },
  {
    day: 4,
    nodeId: 'ip-thresholding',
    phase: 'Phase 1 · Pixels & Representation',
    missionTitle: 'Separating Objects with Thresholding & Otsu',
    blockPrompts: [
      'Learn how Otsu’s 1979 method automatically finds the sharpest cutoff',
      'Slide the live Binary Threshold cutoff on the canvas image',
      'Inspect Otsu’s 1979 paper & DOI on the Detective Corkboard',
    ],
  },
  {
    day: 5,
    nodeId: 'ip-spatial-filtering',
    phase: 'Phase 2 · Filtering & Edges',
    missionTitle: 'Smoothing Noise with Gaussian Blur',
    blockPrompts: [
      'Understand weighted neighborhood averaging & Gaussian σ radius',
      'Compare Gaussian Blur vs. Sharpen in the live 3×3 Kernel Lab',
      'Complete Day 5 verification',
    ],
  },
  {
    day: 6,
    nodeId: 'ip-2d-convolution',
    phase: 'Phase 2 · Filtering & Edges',
    missionTitle: '2D Spatial Convolution: One Engine, Endless Filters',
    blockPrompts: [
      'Master the sliding multiply-and-sum 3×3 kernel operation',
      'Test all 5 kernels live on the real canvas image',
      'Pass the 2D Convolution → CNN bridge Clue Check',
    ],
  },
  {
    day: 7,
    nodeId: 'ip-sobel-edges',
    phase: 'Phase 2 · Filtering & Edges',
    missionTitle: 'Finding Object Outlines with Sobel Gradients',
    blockPrompts: [
      'See how horizontal Gx and vertical Gy derivatives expose boundaries',
      'Activate the live Sobel Edge Magnitude kernel in the Kernel Lab',
      'Complete Day 7 verification',
    ],
  },
  {
    day: 8,
    nodeId: 'ip-canny-edge',
    phase: 'Phase 2 · Filtering & Edges',
    missionTitle: 'Canny’s 4-Stage Edge Detection Masterpiece',
    blockPrompts: [
      'Trace Blur → Gradients → Non-Maximum Suppression → Hysteresis',
      'Inspect John Canny’s 1986 IEEE TPAMI paper & ControlNet bridge',
      'Complete Day 8 verification',
    ],
  },
  {
    day: 9,
    nodeId: 'ip-morphology',
    phase: 'Phase 3 · Shapes, Frequency & Scale',
    missionTitle: 'Cleaning Masks with Erosion & Dilation',
    blockPrompts: [
      'Learn how Opening erases white specks and Closing seals dark holes',
      'Click pixels and run Erode, Dilate, Open & Close in the live Morphology Lab',
      'Complete Day 9 verification',
    ],
  },
  {
    day: 10,
    nodeId: 'ip-fourier-fft',
    phase: 'Phase 3 · Shapes, Frequency & Scale',
    missionTitle: 'Seeing Images as Waves (2D Fourier / FFT)',
    blockPrompts: [
      'Understand Low Frequencies (smooth shapes) vs. High Frequencies (edges)',
      'Explore the Convolution Theorem & Cooley-Tukey 1965 paper',
      'Complete Day 10 verification',
    ],
  },
  {
    day: 11,
    nodeId: 'ip-image-pyramids',
    phase: 'Phase 3 · Shapes, Frequency & Scale',
    missionTitle: 'Multi-Scale Vision with Image Pyramids',
    blockPrompts: [
      'Learn Gaussian & Laplacian pyramids for scale-invariant detection',
      'Inspect how pyramids power panorama blending & SIFT',
      'Complete Day 11 verification',
    ],
  },
  {
    day: 12,
    nodeId: 'ip-segmentation',
    phase: 'Phase 3 · Shapes, Frequency & Scale',
    missionTitle: 'Pixel-Accurate Object Borders (Watershed)',
    blockPrompts: [
      'Read the topographic rainwater-flooding Watershed analogy',
      'Trace how classical segmentation evolved into U-Net & SAM',
      'Complete Day 12 verification',
    ],
  },
  {
    day: 13,
    nodeId: 'ip-sift-hog',
    phase: 'Phase 4 · Classical Features → Deep Vision',
    missionTitle: 'Rotation-Invariant Landmarks (SIFT & HOG)',
    blockPrompts: [
      'Understand Difference-of-Gaussians keypoints & 128-D descriptors',
      'Inspect David Lowe’s 2004 IJCV paper on the Investigation Board',
      'Complete Day 13 verification',
    ],
  },
  {
    day: 14,
    nodeId: 'cnn',
    phase: 'Phase 4 · Classical Features → Deep Vision',
    missionTitle: 'The Grand Bridge: From Hand-Crafted Kernels to CNNs',
    blockPrompts: [
      'Switch to Unified Bridge mode to trace 2D Convolution → CNN → ResNet',
      'Compare hand-crafted edge filters vs. learned CNN kernels in the lab',
      'Complete your 14-Day Image Processing Mastery Capstone!',
    ],
  },
];

/**
 * Strictly bottom-up 12-Day GPU & AI Hardware curriculum:
 * CPU vs. GPU -> Pixel Shaders -> CUDA -> Memory Wall -> im2col/cuDNN -> Tensor Cores -> FlashAttention -> Scaling!
 */
export const GPU_DAILY_CURRICULUM: DailyQuestItem[] = [
  {
    day: 1,
    nodeId: 'gpu-cpu-vs-gpu',
    phase: 'Phase 1 · Parallel Silicon',
    missionTitle: 'Why GPUs Crush CPUs at Vision & AI',
    blockPrompts: [
      'Compare latency-focused CPU cores vs. throughput-focused GPU cores',
      'Run the live GPU vs. CPU Parallelism Race lab',
      'Complete Day 1 Clue Check',
    ],
  },
  {
    day: 2,
    nodeId: 'gpu-parallel-pixels',
    phase: 'Phase 1 · Parallel Silicon',
    missionTitle: 'Pixel Shaders: From Video Games to Image Processing',
    blockPrompts: [
      'See why 2 million independent image pixels map 1-to-1 onto GPU threads',
      'Inspect the red-string bridge to Pixels & Sampling on the board',
      'Complete Day 2 Clue Check',
    ],
  },
  {
    day: 3,
    nodeId: 'gpu-cuda-simt',
    phase: 'Phase 1 · Parallel Silicon',
    missionTitle: 'CUDA, Warps & SIMT Supercomputing (2006)',
    blockPrompts: [
      'Learn Grids, Thread Blocks, Streaming Multiprocessors, and 32-thread warps',
      'Inspect how CUDA hides VRAM latency via instant warp switching',
      'Complete Day 3 Clue Check',
    ],
  },
  {
    day: 4,
    nodeId: 'gpu-memory-hierarchy',
    phase: 'Phase 2 · Memory Wall & Matrix Math',
    missionTitle: 'VRAM (HBM) vs. On-Chip SRAM & The Roofline Wall',
    blockPrompts: [
      'Understand why moving bytes from VRAM is slower than computing FLOPs',
      'Read the Roofline Arithmetic Intensity formula in the Tech tab',
      'Complete Day 4 Clue Check',
    ],
  },
  {
    day: 5,
    nodeId: 'gpu-gemm-matrices',
    phase: 'Phase 2 · Memory Wall & Matrix Math',
    missionTitle: 'Matrix Multiplication (GEMM): The Engine of Deep Learning',
    blockPrompts: [
      'See why 90%+ of MLPs, CNNs, and Transformers reduce to C = A·B + C',
      'Test GEMM mode inside the interactive GPU vs. CPU lab',
      'Complete Day 5 Clue Check',
    ],
  },
  {
    day: 6,
    nodeId: 'gpu-im2col-conv',
    phase: 'Phase 2 · Memory Wall & Matrix Math',
    missionTitle: 'The Image Processing → AI Bridge: im2col & cuDNN',
    blockPrompts: [
      'Learn how 2D image convolution unrolls into blazing-fast GPU matrix math',
      'Open the dedicated GPU × Vision Bridge board to trace 2D Conv → cuDNN → CNN',
      'Complete Day 6 Clue Check',
    ],
  },
  {
    day: 7,
    nodeId: 'paper-alexnet-gpu-2012',
    phase: 'Phase 2 · Memory Wall & Matrix Math',
    missionTitle: 'The 2012 Spark: AlexNet on Two GTX 580 Gaming GPUs',
    blockPrompts: [
      'Read why two 3GB gaming cards shocked computer vision on ImageNet',
      'Verify the original 2012 paper DOI in the Verify tab',
      'Mark Day 7 verified',
    ],
  },
  {
    day: 8,
    nodeId: 'gpu-tensor-cores',
    phase: 'Phase 3 · Specialized AI Silicon',
    missionTitle: 'Tensor Cores & Google TPU Systolic Arrays',
    blockPrompts: [
      'See how dedicated 4×4 matrix silicon multiplies AI speed by 10×–30×',
      'Toggle FP16 Tensor Cores inside the interactive GPU lab',
      'Complete Day 8 Clue Check',
    ],
  },
  {
    day: 9,
    nodeId: 'gpu-mixed-precision',
    phase: 'Phase 3 · Specialized AI Silicon',
    missionTitle: 'Shrinking Bits from FP32 to FP16, BF16 & FP8',
    blockPrompts: [
      'Understand why BF16 keeps FP32 dynamic range at half the memory cost',
      'Trace how FP16 makes Stable Diffusion run in 2 seconds on consumer GPUs',
      'Complete Day 9 Clue Check',
    ],
  },
  {
    day: 10,
    nodeId: 'gpu-flash-attention',
    phase: 'Phase 4 · Frontier AI Systems',
    missionTitle: 'FlashAttention: Beating the VRAM Wall with SRAM Tiling',
    blockPrompts: [
      'See how keeping Q, K, V in on-chip SRAM slashes VRAM from O(N²) to O(N)',
      'Inspect Tri Dao’s 2022 paper in the Verify tab',
      'Complete Day 10 Clue Check',
    ],
  },
  {
    day: 11,
    nodeId: 'gpu-kv-cache-inference',
    phase: 'Phase 4 · Frontier AI Systems',
    missionTitle: 'KV Cache, PagedAttention & Why VRAM Bandwidth Rules Tokens/s',
    blockPrompts: [
      'Contrast compute-bound Prefill with memory-bandwidth-bound Decode',
      'Check the max decode tokens/s formula in the Tech tab',
      'Complete Day 11 Clue Check',
    ],
  },
  {
    day: 12,
    nodeId: 'gpu-compute-scaling',
    phase: 'Phase 4 · Frontier AI Systems',
    missionTitle: 'Capstone: NVLink Clusters & The 1,000,000× Compute Boom',
    blockPrompts: [
      'Read Rich Sutton’s Bitter Lesson and connect 1986 math to 2020s GPU clusters',
      'Open the Unified Multimodal Bridge board to see all 4 atlases unite',
      'Complete your 12-Day GPU & AI Hardware Mastery Capstone!',
    ],
  },
];

/**
 * Strictly bottom-up 12-Day NLP & Audio Processing curriculum:
 * Sound Waves -> Mel-Spectrograms -> MFCC/HMM -> TF-IDF -> Syntax -> Word2Vec -> Seq2Seq -> Whisper -> WaveNet -> Audio Codecs!
 */
export const NLP_AUDIO_CURRICULUM: DailyQuestItem[] = [
  {
    day: 1,
    nodeId: 'aud-waveform-sampling',
    phase: 'Phase 1 · Sound & Signal Foundations',
    missionTitle: 'Turning Air Vibrations into Numbers (Nyquist PCM)',
    blockPrompts: [
      'Understand 1D audio waveforms and the Nyquist sampling theorem',
      'Experiment with pitch, harmonics & aliasing in the live Waveform & Spectrogram Lab',
      'Complete Day 1 Clue Check',
    ],
  },
  {
    day: 2,
    nodeId: 'aud-mel-spectrogram',
    phase: 'Phase 1 · Sound & Signal Foundations',
    missionTitle: 'Seeing Sound as a 2D Image (STFT & Mel-Spectrograms)',
    blockPrompts: [
      'See how STFT + FFT turns 1D sound into a 2D frequency-vs-time heatmap',
      'Test harmonic overtones in the live Mel-Spectrogram Lab',
      'Complete Day 2 Clue Check',
    ],
  },
  {
    day: 3,
    nodeId: 'aud-mfcc-hmm',
    phase: 'Phase 1 · Sound & Signal Foundations',
    missionTitle: 'Classical Speech Fingerprints (MFCCs & HMMs)',
    blockPrompts: [
      'Compare MFCCs in audio with SIFT features in classical image processing',
      'Understand how Hidden Markov Models aligned variable-speed speech',
      'Complete Day 3 Clue Check',
    ],
  },
  {
    day: 4,
    nodeId: 'nlp-tfidf-bow',
    phase: 'Phase 2 · Classical to Neural Language',
    missionTitle: 'Keyword Weighting with TF-IDF & BM25 Search',
    blockPrompts: [
      'Learn why rare signature terms outscore common filler words',
      'See how BM25 still powers hybrid retrieval inside modern AI RAG',
      'Complete Day 4 Clue Check',
    ],
  },
  {
    day: 5,
    nodeId: 'nlp-syntax-ner',
    phase: 'Phase 2 · Classical to Neural Language',
    missionTitle: 'Grammar Trees & Named Entity Recognition (NER)',
    blockPrompts: [
      'Learn how NLP extracts People, Organizations, Dates & grammar graphs',
      'Check the BIO/CRF tagging equation in the Tech tab',
      'Complete Day 5 Clue Check',
    ],
  },
  {
    day: 6,
    nodeId: 'tokenization',
    phase: 'Phase 2 · Classical to Neural Language',
    missionTitle: 'Subword BPE Tokenization for Text & Speech',
    blockPrompts: [
      'Understand how Byte-Pair Encoding turns words into integer token IDs',
      'Inspect how Whisper reuses GPT’s exact BPE tokenizer for speech output',
      'Complete Day 6 Clue Check',
    ],
  },
  {
    day: 7,
    nodeId: 'word2vec',
    phase: 'Phase 2 · Classical to Neural Language',
    missionTitle: 'Dense Meaning Geometry with Word Embeddings',
    blockPrompts: [
      'Contrast sparse TF-IDF with dense semantic vectors (King − Man + Woman)',
      'Inspect the semantic embedding connections on the NLP Deep Dive board',
      'Complete Day 7 Clue Check',
    ],
  },
  {
    day: 8,
    nodeId: 'nlp-seq2seq-beam',
    phase: 'Phase 3 · Sequence-to-Sequence & Attention',
    missionTitle: 'Encoder-Decoder Translation & Beam Search',
    blockPrompts: [
      'Learn how Seq2Seq unlocked neural translation and why its bottleneck sparked Attention',
      'Compare Beam Search with Top-p sampling in the Technical notes',
      'Complete Day 8 Clue Check',
    ],
  },
  {
    day: 9,
    nodeId: 'bert',
    phase: 'Phase 3 · Sequence-to-Sequence & Attention',
    missionTitle: 'Bidirectional Language Understanding (BERT)',
    blockPrompts: [
      'See why reading both left and right context transformed NER, search & QA',
      'Compare BERT vs. GPT on the Research Architecture Comparator',
      'Complete Day 9 Clue Check',
    ],
  },
  {
    day: 10,
    nodeId: 'aud-asr-whisper',
    phase: 'Phase 4 · Modern Speech & Multimodal Voice AI',
    missionTitle: 'Multilingual Speech-to-Text with Whisper',
    blockPrompts: [
      'Trace Mel-Spectrogram → Transformer Encoder → BPE Text Tokens',
      'Verify Radford et al.’s 2022 Whisper paper in the Verify tab',
      'Complete Day 10 Clue Check',
    ],
  },
  {
    day: 11,
    nodeId: 'aud-tts-vocoders',
    phase: 'Phase 4 · Modern Speech & Multimodal Voice AI',
    missionTitle: 'Lifelike Neural Voices: WaveNet & HiFi-GAN Vocoders',
    blockPrompts: [
      'Learn how acoustic Transformers + GAN vocoders synthesize natural human speech',
      'Inspect DeepMind’s 2016 WaveNet breakthrough paper',
      'Complete Day 11 Clue Check',
    ],
  },
  {
    day: 12,
    nodeId: 'aud-audio-codecs',
    phase: 'Phase 4 · Modern Speech & Multimodal Voice AI',
    missionTitle: 'Capstone: Discrete Audio Tokens & Native Speech-to-Speech AI',
    blockPrompts: [
      'Understand Residual Vector Quantization (RVQ) for native audio LLMs & music AI',
      'Open the Unified Multimodal Bridge to see Audio, Text, Video, XR & GPUs unite',
      'Complete your 12-Day NLP & Audio Processing Mastery Capstone!',
    ],
  },
];

/**
 * Strictly bottom-up 12-Day VR, AR & Spatial Computing curriculum:
 * Virtuality Continuum -> Stereo Optics -> 6-DoF IMU -> Visual SLAM -> LiDAR Occlusion -> Timewarp -> Foveated -> Hand/Gaze -> 3D Audio -> Passthrough vs Waveguides -> 3DGS -> Spatial AI!
 */
export const XR_DAILY_CURRICULUM: DailyQuestItem[] = [
  {
    day: 1,
    nodeId: 'xr-virtuality-continuum',
    phase: 'Phase 1 · Optics & Spatial Foundations',
    missionTitle: 'VR, AR & Mixed Reality on the Virtuality Continuum',
    blockPrompts: [
      'Understand the spectrum from optical AR glasses to full VR immersion',
      'Inspect Ivan Sutherland’s 1968 Sword of Damocles paper on the board',
      'Complete Day 1 Clue Check',
    ],
  },
  {
    day: 2,
    nodeId: 'xr-stereoscopy-optics',
    phase: 'Phase 1 · Optics & Spatial Foundations',
    missionTitle: 'How Two Screens Create 3D Depth (Stereo Optics & VAC)',
    blockPrompts: [
      'Learn binocular disparity, Pancake lenses & Pixels Per Degree (PPD)',
      'Experiment with Object Distance & IPD inside the live Stereo & Foveated Lab',
      'Complete Day 2 Clue Check',
    ],
  },
  {
    day: 3,
    nodeId: 'xr-6dof-tracking-imu',
    phase: 'Phase 1 · Optics & Spatial Foundations',
    missionTitle: 'Tracking Head Movement in 6-DoF with 1,000 Hz IMUs',
    blockPrompts: [
      'Compare 3-DoF rotation-only headsets vs. room-scale 6-DoF tracking',
      'Understand why cameras must continually cancel IMU drift',
      'Complete Day 3 Clue Check',
    ],
  },
  {
    day: 4,
    nodeId: 'xr-visual-slam',
    phase: 'Phase 2 · Mapping Physical Rooms (AR Brain)',
    missionTitle: 'Visual-Inertial SLAM: Mapping Rooms in Real Time',
    blockPrompts: [
      'See how SIFT/ORB image keypoints build live 3D point clouds & anchors',
      'Inspect the ORB-SLAM (2015) paper in the Verify tab',
      'Complete Day 4 Clue Check',
    ],
  },
  {
    day: 5,
    nodeId: 'xr-depth-occlusion',
    phase: 'Phase 2 · Mapping Physical Rooms (AR Brain)',
    missionTitle: 'LiDAR Depth & Making Holograms Hide Behind Real Sofas',
    blockPrompts: [
      'Understand Time-of-Flight LiDAR distance math and GPU Z-buffer occlusion',
      'Open the SLAM, Depth & Optics board to trace Segmentation → Occlusion',
      'Complete Day 5 Clue Check',
    ],
  },
  {
    day: 6,
    nodeId: 'xr-rendering-latency',
    phase: 'Phase 3 · Sub-20ms GPU & Sensory Magic',
    missionTitle: 'Beating Motion Sickness: <20 ms Latency & Timewarp',
    blockPrompts: [
      'Learn why low-persistence OLED + Asynchronous Timewarp unlock VR presence',
      'Trace how GPU Optical Flow powers Asynchronous Spacewarp (ASW)',
      'Complete Day 6 Clue Check',
    ],
  },
  {
    day: 7,
    nodeId: 'xr-foveated-rendering',
    phase: 'Phase 3 · Sub-20ms GPU & Sensory Magic',
    missionTitle: 'Eye-Tracked Foveated Rendering (3×–4× GPU Savings)',
    blockPrompts: [
      'Learn how human foveal biology lets headsets slash peripheral GPU shading',
      'Move your gaze live in the Interactive Foveated Rendering Lab!',
      'Complete Day 7 Clue Check',
    ],
  },
  {
    day: 8,
    nodeId: 'xr-hand-body-tracking',
    phase: 'Phase 3 · Sub-20ms GPU & Sensory Magic',
    missionTitle: 'Neural 3D Hand Tracking & Zero-Fatigue Gaze + Pinch',
    blockPrompts: [
      'See how multi-view infrared CNNs estimate 21 3D hand joints in <5 ms',
      'Understand why Eye Gaze + lap-level Pinch solves mid-air arm fatigue',
      'Complete Day 8 Clue Check',
    ],
  },
  {
    day: 9,
    nodeId: 'xr-spatial-audio-hrtf',
    phase: 'Phase 3 · Sub-20ms GPU & Sensory Magic',
    missionTitle: '3D Spatial Audio: Hearing Sound Above & Behind You (HRTF)',
    blockPrompts: [
      'Learn ITD, ILD, and directional HRTF pinna convolution',
      'Trace the bridge from Audio Waveforms straight into 6-DoF 3D acoustics',
      'Complete Day 9 Clue Check',
    ],
  },
  {
    day: 10,
    nodeId: 'xr-passthrough-optics',
    phase: 'Phase 4 · Next-Gen AR Glasses & Neural Worlds',
    missionTitle: 'Video Passthrough MR vs. Transparent Waveguide Glasses',
    blockPrompts: [
      'Compare Vision Pro/Quest 3 passthrough against optical waveguide AR glasses',
      'Understand why additive light makes pitch-black outdoor shadows tricky',
      'Complete Day 10 Clue Check',
    ],
  },
  {
    day: 11,
    nodeId: 'xr-neural-3d-worlds',
    phase: 'Phase 4 · Next-Gen AR Glasses & Neural Worlds',
    missionTitle: 'Walkthrough Memories: NeRF & 100 FPS 3D Gaussian Splatting',
    blockPrompts: [
      'See how explicit 3D Gaussians on CUDA GPUs beat slow NeRF ray-marching',
      'Verify Kerbl et al.’s SIGGRAPH 2023 3DGS paper in the Verify tab',
      'Complete Day 11 Clue Check',
    ],
  },
  {
    day: 12,
    nodeId: 'xr-spatial-ai-agents',
    phase: 'Phase 4 · Next-Gen AR Glasses & Neural Worlds',
    missionTitle: 'Capstone: Embodied Spatial AI & Holographic AR Copilots',
    blockPrompts: [
      'See how all 5 NeuraAtlas tracks converge inside always-on Spatial AI glasses',
      'Open the Unified All-5-Worlds Bridge to inspect every cross-atlas link',
      'Complete your 12-Day VR, AR & Spatial Computing Mastery Capstone!',
    ],
  },
];

/**
 * 12-Day Data Structures & Algorithms (DSA) Mastery Track
 * Bottom-up progression from Big-O & RAM layout to Graphs, Dijkstra/A*, DP & Greedy/DSU.
 */
export const DSA_DAILY_CURRICULUM: DailyQuestItem[] = [
  {
    day: 1,
    nodeId: 'dsa-big-o-complexity',
    phase: 'Phase 1 · Complexity & Memory Foundations',
    missionTitle: 'Master Big-O Growth Curves: O(1) vs. O(log n) vs. O(n²)',
    blockPrompts: [
      'Compare how 1,000× larger input affects O(log n), O(n log n), and O(n²)',
      'Inspect the Master Theorem formula in the Tech tab',
      'Pass the Day 1 Complexity Check',
    ],
  },
  {
    day: 2,
    nodeId: 'dsa-arrays-linked-lists',
    phase: 'Phase 1 · Complexity & Memory Foundations',
    missionTitle: 'RAM Locality: Contiguous Arrays vs. Pointer Linked Lists',
    blockPrompts: [
      'Understand why contiguous L1 cache lines beat pointer chasing in CPUs & GPUs',
      'Trace how dynamic array 2× doubling achieves amortized O(1) append',
      'Complete Day 2 Clue Check',
    ],
  },
  {
    day: 3,
    nodeId: 'dsa-stacks-queues',
    phase: 'Phase 1 · Complexity & Memory Foundations',
    missionTitle: 'LIFO Stacks, FIFO Queues & O(n) Monotonic Deques',
    blockPrompts: [
      'Contrast Stack (Call Stack / DFS) with Queue (Scheduler / BFS)',
      'Read the Monotonic Stack pattern in Tech pseudocode',
      'Complete Day 3 Clue Check',
    ],
  },
  {
    day: 4,
    nodeId: 'dsa-hash-tables',
    phase: 'Phase 2 · Instant Lookups & Divide-and-Conquer',
    missionTitle: 'Hash Tables: O(1) Expected Lookup & Collision Resolution',
    blockPrompts: [
      'Learn how h(k) mod m and load factor α ≤ 0.75 keep lookups O(1)',
      'See how Hash Tables turn Two-Sum from O(n²) → O(n) and power BM25 search',
      'Complete Day 4 Clue Check',
    ],
  },
  {
    day: 5,
    nodeId: 'dsa-binary-search-divide',
    phase: 'Phase 2 · Instant Lookups & Divide-and-Conquer',
    missionTitle: 'Binary Search: Finding 1 in a Billion in 30 Steps',
    blockPrompts: [
      'Understand monotonic predicates & overflow-safe mid = lo + (hi - lo) // 2',
      'Test Binary Search O(log n) in the interactive visualizer lab',
      'Complete Day 5 Clue Check',
    ],
  },
  {
    day: 6,
    nodeId: 'dsa-sorting-algorithms',
    phase: 'Phase 2 · Instant Lookups & Divide-and-Conquer',
    missionTitle: 'Sorting Showdown: Merge Sort, Quicksort & Timsort',
    blockPrompts: [
      'Run the live Sorting Race Lab comparing Bubble O(n²) vs. Merge & Quicksort O(n log n)',
      'Understand the Ω(n log n) comparison-sort decision tree lower bound',
      'Complete Day 6 Clue Check',
    ],
  },
  {
    day: 7,
    nodeId: 'dsa-trees-bst-heaps',
    phase: 'Phase 3 · Hierarchical & Prefix Data Structures',
    missionTitle: 'Self-Balancing BSTs, Database B+ Trees & Min-Heaps',
    blockPrompts: [
      'Compare Red-Black/B+ Trees (sorted range queries) with array-backed Binary Heaps',
      'Inspect how trees bridge straight into Decision Trees & 3D BVH graphics',
      'Complete Day 7 Clue Check',
    ],
  },
  {
    day: 8,
    nodeId: 'dsa-tries-strings',
    phase: 'Phase 3 · Hierarchical & Prefix Data Structures',
    missionTitle: 'Prefix Tries & O(n + m) String Matching (KMP)',
    blockPrompts: [
      'Trace why Trie autocomplete runs in O(|word|) regardless of dictionary size',
      'Follow the verified edge connecting Tries straight to LLM BPE Tokenizers',
      'Complete Day 8 Clue Check',
    ],
  },
  {
    day: 9,
    nodeId: 'dsa-graphs-bfs-dfs',
    phase: 'Phase 4 · Graphs, Pathfinding & Optimization',
    missionTitle: 'Graphs: BFS Wavefronts, DFS Cycles & Topological Sort',
    blockPrompts: [
      'See how swapping Queue → Stack converts BFS into DFS in O(V + E)',
      'Trace the verified bridge: Reverse Topological Sort IS PyTorch Backpropagation!',
      'Complete Day 9 Clue Check',
    ],
  },
  {
    day: 10,
    nodeId: 'dsa-shortest-paths-astar',
    phase: 'Phase 4 · Graphs, Pathfinding & Optimization',
    missionTitle: 'Dijkstra, Bellman-Ford & A* Heuristic Pathfinding',
    blockPrompts: [
      'Verify Dijkstra (1959) and Hart-Nilsson-Raphael A* (1968) papers in Verify tab',
      'Understand why admissible heuristics f(n)=g(n)+h(n) stay 100% optimal',
      'Complete Day 10 Clue Check',
    ],
  },
  {
    day: 11,
    nodeId: 'dsa-dynamic-programming',
    phase: 'Phase 4 · Graphs, Pathfinding & Optimization',
    missionTitle: 'Dynamic Programming: Memoization & Bellman Optimality',
    blockPrompts: [
      'Identify Optimal Substructure + Overlapping Subproblems to crush O(2ⁿ)',
      'Trace the verified bridge from Bellman DP directly into Q-Learning & RL',
      'Complete Day 11 Clue Check',
    ],
  },
  {
    day: 12,
    nodeId: 'dsa-greedy-union-find',
    phase: 'Phase 4 · Graphs, Pathfinding & Optimization',
    missionTitle: 'Capstone: Greedy Algorithms, Kruskal MST & Union-Find α(n)',
    blockPrompts: [
      'Contrast when Greedy wins (Huffman, MST) vs. when Dynamic Programming is required',
      'Trace Path Compression achieving O(α(n)) ≈ O(1) connectivity checks',
      'Complete your 12-Day Data Structures & Algorithms Mastery Capstone!',
    ],
  },
];

/**
 * 12-Day Business Intelligence & Modern Analytics (BI) Mastery Track
 * From OLTP/OLAP & Analytical SQL through Star Schemas, Lakehouses, OLAP, KPIs, A/B Testing & AI BI.
 */
export const BI_DAILY_CURRICULUM: DailyQuestItem[] = [
  {
    day: 1,
    nodeId: 'bi-foundations-oltp-olap',
    phase: 'Phase 1 · Data Modeling & SQL Foundations',
    missionTitle: 'Separate Checkout (OLTP) from Strategy (OLAP)',
    blockPrompts: [
      'Contrast row-oriented transactional writes with multi-million-row OLAP scans',
      'Inspect OLTP vs. OLAP on the Business Intelligence Corkboard',
      'Pass the Day 1 Foundations Check',
    ],
  },
  {
    day: 2,
    nodeId: 'bi-relational-sql',
    phase: 'Phase 1 · Data Modeling & SQL Foundations',
    missionTitle: 'Analytical SQL: CTEs, Hash Joins & Window Functions',
    blockPrompts: [
      'Read how LAG() and SUM() OVER (PARTITION BY ...) compute running KPIs cleanly',
      'Follow the verified DSA bridges to B+ Tree indexes & O(n+m) Hash Joins',
      'Complete Day 2 Clue Check',
    ],
  },
  {
    day: 3,
    nodeId: 'bi-dimensional-star-schema',
    phase: 'Phase 1 · Data Modeling & SQL Foundations',
    missionTitle: 'Kimball Star Schema: Facts, Dimensions & SCD Type 2',
    blockPrompts: [
      'Separate measurable Fact grains from descriptive who/what/where/when Dimensions',
      'Understand how SCD Type 2 preserves historical customer tiers',
      'Complete Day 3 Clue Check',
    ],
  },
  {
    day: 4,
    nodeId: 'bi-etl-elt-pipelines',
    phase: 'Phase 2 · Cloud Warehouses & Open Lakehouse',
    missionTitle: 'Modern ELT & dbt: Version-Controlled SQL DAGs',
    blockPrompts: [
      'See why loading raw data first & transforming in-warehouse beats legacy ETL',
      'Trace how dbt schedules models via DAG Topological Sort',
      'Complete Day 4 Clue Check',
    ],
  },
  {
    day: 5,
    nodeId: 'bi-columnar-warehouses',
    phase: 'Phase 2 · Cloud Warehouses & Open Lakehouse',
    missionTitle: 'Columnar Parquet & Cloud Warehouses (50× Faster Scans)',
    blockPrompts: [
      'Understand column pruning, RLE/dictionary compression & min/max Zone Maps',
      'Compare Snowflake, BigQuery & DuckDB vectorized execution',
      'Complete Day 5 Clue Check',
    ],
  },
  {
    day: 6,
    nodeId: 'bi-data-lakehouse',
    phase: 'Phase 2 · Cloud Warehouses & Open Lakehouse',
    missionTitle: 'Open Data Lakehouse: Bronze → Silver → Gold & Iceberg',
    blockPrompts: [
      'Verify Armbrust et al.’s CIDR 2021 Lakehouse paper in the Verify tab',
      'Trace how ACID transaction logs unify BI dashboards & AI training',
      'Complete Day 6 Clue Check',
    ],
  },
  {
    day: 7,
    nodeId: 'bi-olap-cubes-slice-dice',
    phase: 'Phase 3 · Interactive Analytics, KPIs & Storytelling',
    missionTitle: 'OLAP Operations: Roll-Up, Drill-Down, Slice & Dice',
    blockPrompts: [
      'Play with the live OLAP Slice & Drill-Down KPI Lab to uncover the Europe margin dip!',
      'Inspect the auto-generated SQL behind every dashboard slice',
      'Complete Day 7 Clue Check',
    ],
  },
  {
    day: 8,
    nodeId: 'bi-kpi-metrics-semantic',
    phase: 'Phase 3 · Interactive Analytics, KPIs & Storytelling',
    missionTitle: 'North-Star KPIs, Guardrails & The Semantic Layer',
    blockPrompts: [
      'Spot Vanity Metrics vs. actionable leading KPIs like Net Dollar Retention',
      'Understand how a governed Semantic Layer eliminates conflicting dashboards',
      'Complete Day 8 Clue Check',
    ],
  },
  {
    day: 9,
    nodeId: 'bi-data-visualization-dashboards',
    phase: 'Phase 3 · Interactive Analytics, KPIs & Storytelling',
    missionTitle: 'Executive Dashboards & Tufte Visual Storytelling',
    blockPrompts: [
      'Apply Cleveland & McGill perceptual hierarchy (sorted bars > 3D pies!)',
      'Design a 5-second glance KPI → Trend → Drill-Down executive layout',
      'Complete Day 9 Clue Check',
    ],
  },
  {
    day: 10,
    nodeId: 'bi-ab-testing-causal',
    phase: 'Phase 4 · Causality, Governance & AI BI',
    missionTitle: 'A/B Testing, Retention Cohorts & Causal Lift',
    blockPrompts: [
      'Learn why peeking early inflates false positives & check Sample Ratio Mismatch',
      'Contrast Predictive ML (association) with Controlled A/B Testing (causality)',
      'Complete Day 10 Clue Check',
    ],
  },
  {
    day: 11,
    nodeId: 'bi-data-governance-quality',
    phase: 'Phase 4 · Causality, Governance & AI BI',
    missionTitle: 'Data Governance, Column Lineage & Freshness SLAs',
    blockPrompts: [
      'Review the 5 Data Observability pillars & Row-Level Security (RBAC)',
      'Inspect how automated dbt tests catch broken columns before board meetings',
      'Complete Day 11 Clue Check',
    ],
  },
  {
    day: 12,
    nodeId: 'bi-augmented-ai-analytics',
    phase: 'Phase 4 · Causality, Governance & AI BI',
    missionTitle: 'Capstone: Augmented BI, Text-to-SQL & AI Data Analysts',
    blockPrompts: [
      'See how RAG + Semantic Layer + RBAC lifts Text-to-SQL from ~40% → 90%+',
      'Trace the verified bridges uniting Business Intelligence with RAG & Agentic AI',
      'Complete your 12-Day Business Intelligence Mastery Capstone!',
    ],
  },
];

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  icon: 'flame' | 'target' | 'flask' | 'compass' | 'crown' | 'zap';
}

export const DETECTIVE_BADGES: BadgeDefinition[] = [
  {
    id: 'first-mission',
    title: 'First Case Closed',
    description: 'Complete your first daily AI concept mission.',
    icon: 'target',
  },
  {
    id: 'three-block-master',
    title: '3-Block Finisher',
    description: 'Complete all 3 study blocks of a single day’s concept.',
    icon: 'zap',
  },
  {
    id: 'lab-scientist',
    title: 'Hands-On Scientist',
    description: 'Master a concept equipped with an Interactive Mini-Lab.',
    icon: 'flask',
  },
  {
    id: 'streak-3',
    title: '3-Day Momentum',
    description: 'Complete 3 or more daily concept missions.',
    icon: 'flame',
  },
  {
    id: 'neural-architect',
    title: 'Neural Architect',
    description: 'Complete Week 1 (Days 1–7) from AI to Backpropagation.',
    icon: 'compass',
  },
  {
    id: 'transformer-sleuth',
    title: 'Transformer Sleuth',
    description: 'Unlock and solve Self-Attention or Transformer.',
    icon: 'crown',
  },
];
