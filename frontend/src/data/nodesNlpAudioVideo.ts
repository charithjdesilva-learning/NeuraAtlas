import { KnowledgeEdge, KnowledgeNode } from '../types/knowledge';

/**
 * Extended Multimodal Sensory Datasets:
 * 1) Video Processing, Animation & Generative Video (extends Image & Video Processing Atlas)
 * 2) Natural Language Processing (NLP) & Audio / Speech Processing (4th Atlas: nlp-audio)
 */
export const NLP_AUDIO_VIDEO_NODES: KnowledgeNode[] = [
  // =========================================================================
  // PART A: VIDEO PROCESSING, ANIMATION & GENERATIVE VIDEO (7 NODES)
  // =========================================================================
  {
    id: 'vid-frames-codecs',
    label: 'Video Frames, Temporal Redundancy & Codecs',
    shortLabel: 'Video & Codecs',
    category: 'concept',
    domains: ['video-animation', 'image-processing'],
    atlases: ['image-processing'],
    year: 1991,
    puzzleTier: 1,
    tagline: 'Video is a 3D volume of images over time (W × H × T)—compressed 100× by encoding only what moved.',
    beginnerSummary:
      'A 1080p video at 60 frames per second is 60 separate photos every single second—over 370 MB/sec uncompressed! Video codecs (H.264, HEVC, AV1) shrink that 100× by noticing that consecutive frames are 95% identical: they save one full "Keyframe" (I-frame) and then only store tiny motion arrows and differences for the next 30 frames.',
    technicalSummary:
      'Video extends 2D spatial signals I(x, y) into spatiotemporal tensors I(x, y, t). Modern hybrid codecs combine intra-frame DCT/wavelet transform coding (I-frames) with inter-frame block motion compensation (P- and B-frames), chroma subsampling (YCbCr 4:2:0), and entropy coding—offloaded directly to dedicated GPU NVENC/NVDEC silicon.',
    analogy:
      'Instead of repainting an entire cartoon flipbook page 60 times a second, paint the background once and only slide transparent overlays of the moving character.',
    whyItExists:
      'Made streaming 4K video, video calls, and training billion-clip video AI datasets physically possible within real internet and GPU VRAM limits.',
    realWorldExample:
      'YouTube, Netflix, FaceTime, and PyTorch video dataloaders all decode H.264/HEVC/AV1 streams on GPU video engines before feeding frames to AI models.',
    prerequisites: ['ip-digital-image', 'ip-color-spaces'],
    technical: {
      formula: 'I_{\\text{pred}}(x, y, t) = I(x + \\Delta x,\\; y + \\Delta y,\\; t - 1) + R(x, y, t)',
      formulaCaption: 'Motion-compensated prediction reconstructs frame t from frame t−1 using motion vector (Δx, Δy) plus a tiny compressed residual R.',
      keyProperties: [
        'Exploits temporal redundancy across consecutive frames (100×–300× compression)',
        'Uses I-frames (keyframes), P-frames (forward predicted), and B-frames (bidirectional)',
        'Hardware-accelerated on modern GPU NVENC/NVDEC & Apple Media Engine',
      ],
      limitations: [
        'Aggressive compression introduces blocking/mosquito artifacts that hurt downstream vision AI',
        'Random frame seeking requires decoding back to the nearest keyframe',
      ],
    },
    history: [
      { year: 1991, title: 'MPEG-1 & Motion Compensation', detail: 'Standardized I/P/B temporal frame compression for digital video.' },
      { year: 2003, title: 'H.264 / AVC Standard', detail: 'Became the universal backbone of web streaming, smartphones, and Blu-ray.' },
      { year: 2018, title: 'AV1 Open Codec & Neural Codecs', detail: 'Royalty-free high-efficiency compression and emerging neural video codecs.' },
    ],
    learningObjectives: [
      'Understand how video adds a temporal axis t to classical 2D image processing',
      'Explain I-frames, motion vectors, and why temporal redundancy enables 100× compression',
    ],
    quiz: {
      prompt: 'How do modern video codecs like H.264 and AV1 shrink raw video by over 100×?',
      options: [
        'By storing periodic keyframes and encoding only motion vectors and tiny pixel changes between consecutive frames',
        'By deleting all green pixels permanently',
        'By slowing every video down to 1 frame per minute',
      ],
      correctIndex: 0,
      explanation: 'Consecutive frames share almost the same background, so storing motion offsets + small residuals saves massive bandwidth.',
    },
  },

  {
    id: 'vid-optical-flow',
    label: 'Optical Flow & Motion Estimation',
    shortLabel: 'Optical Flow',
    category: 'algorithm',
    domains: ['video-animation', 'image-processing', 'computer-vision'],
    atlases: ['image-processing'],
    year: 1981,
    puzzleTier: 2,
    tagline: 'Computing a dense 2D velocity arrow (u, v) for every single pixel showing where it moved between frames.',
    beginnerSummary:
      'Take two consecutive frames of a soccer match. Optical Flow calculates a tiny speed-and-direction arrow for every single pixel—showing the ball flying right, the player running left, and the camera panning slowly. It turns still image gradients (like Sobel!) plus time into live motion perception.',
    technicalSummary:
      'Optical flow solves the Brightness Constancy Constraint I_x u + I_y v + I_t = 0 by combining spatial image derivatives (I_x, I_y) with temporal derivatives (I_t). Classical Lucas-Kanade (local window least-squares on image pyramids) and Horn-Schunck (global smoothness) evolved into deep iterative correlation networks like RAFT (2020).',
    analogy:
      'Placing tiny weathervanes on every pixel of a video so you can see the invisible wind of movement flowing across the screen.',
    whyItExists:
      'Bridges classical spatial gradients (Sobel & Pyramids) into video understanding, stabilization, slow-motion frame interpolation, and robotics.',
    realWorldExample:
      'Smartphone video stabilization, autonomous car pedestrian velocity estimation, VFX rotoscoping, and AI slow-motion (60 FPS → 240 FPS).',
    prerequisites: ['ip-sobel-edges', 'ip-image-pyramids', 'vid-frames-codecs'],
    technical: {
      formula: 'I_x u + I_y v + I_t = 0 \\quad \\Longleftrightarrow \\quad \\nabla I \\cdot \\mathbf{v} = -\\frac{\\partial I}{\\partial t}',
      formulaCaption: 'The Optical Flow Constraint Equation links spatial image gradients (I_x, I_y) and time derivative I_t to pixel velocity (u, v).',
      keyProperties: [
        'Direct extension of Sobel spatial gradients into the time dimension',
        'Coarse-to-fine Image Pyramids handle fast large-pixel motions cleanly',
        'Modern deep optical flow (RAFT) predicts crisp sub-pixel motion fields on GPUs',
      ],
      limitations: [
        'Aperture problem: along a blank wall or straight edge, motion parallel to the edge is ambiguous',
        'Occlusions (objects disappearing behind walls) break brightness constancy',
      ],
    },
    history: [
      { year: 1981, title: 'Lucas-Kanade & Horn-Schunck (1981)', detail: 'Laid the dual mathematical foundations of sparse and dense optical flow.' },
      { year: 2020, title: 'RAFT Deep Optical Flow (ECCV 2020 Best Paper)', detail: 'Iterative all-pairs 4D correlation volumes achieved crisp real-time neural optical flow.' },
    ],
    learningObjectives: [
      'Connect spatial edge gradients (I_x, I_y) to pixel velocity via the Optical Flow equation',
      'Explain how optical flow enables slow-motion interpolation and video stabilization',
    ],
    quiz: {
      prompt: 'Which two measurements does the Optical Flow equation combine to estimate how fast each pixel is moving?',
      options: [
        'Spatial brightness gradients (I_x, I_y) and the brightness change over time (I_t)',
        'Audio volume and file size',
        'Text tokens and screen brightness',
      ],
      correctIndex: 0,
      explanation: 'Comparing how intensity slopes across space with how fast intensity changes between frames reveals pixel velocity (u, v).',
    },
  },

  {
    id: 'vid-object-tracking',
    label: 'Multi-Object Tracking & Kalman / SAM 2',
    shortLabel: 'Video Tracking',
    category: 'algorithm',
    domains: ['video-animation', 'computer-vision', 'image-processing'],
    atlases: ['image-processing'],
    year: 2016,
    puzzleTier: 2,
    tagline: 'Following specific people, cars, or masks consistently across frames even when they hide behind obstacles.',
    beginnerSummary:
      'Detecting a car in Frame 1 and Frame 2 is easy—knowing it is the EXACT SAME car #42 even after it passes behind a bus is Video Object Tracking! Classical trackers combine physics prediction (Kalman Filters) with visual matching, while modern memory-bank Vision Transformers like SAM 2 track any pixel-perfect object mask across entire movies.',
    technicalSummary:
      'Tracking-by-detection (SORT / DeepSORT / ByteTrack) pairs per-frame detector boxes with Kalman-filter state prediction and Hungarian bipartite assignment over IoU + deep ReID embeddings. Modern foundation models (SAM 2, 2024) maintain a streaming cross-attention memory bank of past object masks to segment and track arbitrary objects in real time on GPUs.',
    analogy:
      'Keeping your eyes locked on one specific dancer on a crowded stage—predicting where they will reappear if someone walks briefly in front of them.',
    whyItExists:
      'Turns disconnected frame-by-frame object detections into persistent trajectories for self-driving cars, sports analytics, robotics, and VFX masking.',
    realWorldExample:
      'Tesla/Waymo tracking cyclists across intersections, Meta SAM 2 isolating moving actors in 1 click for video editing, and broadcast sports telemetry.',
    prerequisites: ['vid-optical-flow', 'ip-segmentation', 'cnn'],
    technical: {
      formula: '\\hat{x}_{t|t-1} = F x_{t-1}, \\quad \\text{Match}^* = \\arg\\min_{\\pi} \\sum_{i} \\big(\\lambda\\, d_{\\text{IoU}}(i, \\pi_i) + (1-\\lambda)\\, d_{\\text{ReID}}(i, \\pi_i)\\big)',
      formulaCaption: 'Kalman motion prediction plus Hungarian matching over box overlap (IoU) and appearance similarity maintains stable object IDs.',
      keyProperties: [
        'Maintains persistent identity IDs across thousands of frames',
        'Bridges spatial segmentation (masks) with temporal memory banks',
        'Handles brief occlusions, camera shakes, and crowded scenes',
      ],
      limitations: [
        'Long occlusions or identical uniforms can still trigger ID switches',
        'Dense pixel-mask video tracking requires substantial GPU memory for memory banks',
      ],
    },
    history: [
      { year: 1960, title: 'Kalman Filter (Rudolf Kálmán)', detail: 'Optimal recursive state estimator still powering modern real-time object trackers.' },
      { year: 2016, title: 'SORT & DeepSORT (2016–2017)', detail: 'Paired fast CNN detectors with Kalman prediction and deep appearance embeddings.' },
      { year: 2024, title: 'Segment Anything 2 (SAM 2)', detail: 'Unified image + streaming video segmentation with a memory-attention Transformer.' },
    ],
    learningObjectives: [
      'Understand the difference between frame-by-frame detection and identity-preserving tracking',
      'See how streaming memory attention scales segmentation from single images to video',
    ],
    quiz: {
      prompt: 'Why is a frame-by-frame object detector alone not enough for video tracking?',
      options: [
        'It does not link detections across time to know which box in Frame 2 is the exact same object from Frame 1',
        'Object detectors only work on audio files',
        'Video frames have no RGB pixels',
      ],
      correctIndex: 0,
      explanation: 'Tracking associates detections across time using motion prediction (Kalman/Optical Flow) and appearance/memory matching.',
    },
  },

  {
    id: 'vid-spatiotemporal-3d',
    label: '3D Video CNNs & Spatiotemporal Transformers',
    shortLabel: 'Video Transformers',
    category: 'architecture',
    domains: ['video-animation', 'computer-vision', 'deep-learning'],
    atlases: ['image-processing'],
    year: 2021,
    puzzleTier: 3,
    tagline: 'Extending 2D image patches into 3D space-time "tubelets" so AI understands actions, physics, and events.',
    beginnerSummary:
      'A single still photo of a door half-open cannot tell you if someone is opening it or closing it! Video neural networks extend 2D image kernels into 3D space-time cubes (3D CNNs) or slice video into 3D "tubelet" patches fed into a Vision Transformer (TimeSformer / ViViT), letting Self-Attention connect motion across both space and time.',
    technicalSummary:
      'Spatiotemporal networks operate on 4D/5D tensors (B, C, T, H, W). 3D Convolutions slide k_t × k_h × k_w kernels through time, while Video Transformers (ViViT, TimeSformer, VideoMAE) extract 3D spacetime patches and apply factorized or joint space-time Self-Attention—relying heavily on GPU FlashAttention and Tensor Cores to tame the massive token count (T × H × W).',
    analogy:
      'Instead of inspecting one thin slice of bread at a time (2D image), examine an entire loaf (3D space-time video block) at once to see how shapes curve through time.',
    whyItExists:
      'Unlocked action recognition, video QA, embodied robotics perception, and serves as the exact spacetime patch tokenizer inside modern Generative Video models.',
    realWorldExample:
      'Understanding "person pouring water into a cup" in multimodal LLMs (Gemini Video, GPT-4o Vision), surgical video analysis, and autonomous driving world models.',
    prerequisites: ['vid-frames-codecs', 'vit', 'gpu-flash-attention'],
    technical: {
      formula: 'z_0 = [\\mathbf{x}_{p}^{(1)} E;\\; \\dots;\\; \\mathbf{x}_{p}^{(N_t N_h N_w)} E] + E_{\\text{pos}}^{3D}, \\quad \\text{Tokens} = \\frac{T}{p_t} \\cdot \\frac{H}{p_h} \\cdot \\frac{W}{p_w}',
      formulaCaption: '3D tubelet embedding turns a video into spacetime tokens; FlashAttention on GPUs makes full space-time attention tractable.',
      keyProperties: [
        'Captures causality and temporal direction (opening vs. closing, falling vs. rising)',
        'Directly generalizes 2D Image ViT patches into 3D spacetime patches',
        'Heavy compute footprint directly motivates GPU FlashAttention & FP8 Tensor Cores',
      ],
      limitations: [
        'Token count grows linearly with duration T, making hour-long raw video expensive',
      ],
    },
    history: [
      { year: 2015, title: 'C3D & I3D 3D Video CNNs', detail: 'Inflated 2D ImageNet CNN kernels into 3D space-time filters.' },
      { year: 2021, title: 'TimeSformer & ViViT', detail: 'Brought pure Vision Transformers with factorized space-time attention to video.' },
    ],
    learningObjectives: [
      'Understand how 2D image patches generalize to 3D spacetime tubelets',
      'See why Video AI directly depends on GPU FlashAttention and Tensor Cores',
    ],
    quiz: {
      prompt: 'How does a Video Vision Transformer (ViViT / TimeSformer) represent a video clip as tokens?',
      options: [
        'By slicing the video into 3D space-time patches ("tubelets") across width, height, and time',
        'By converting video into a CSV spreadsheet of file names',
        'By keeping only the very first frame and ignoring time',
      ],
      correctIndex: 0,
      explanation: '3D tubelet tokenization captures both spatial appearance and temporal motion in one unified Transformer sequence.',
    },
  },

  {
    id: 'vid-animation-rigging',
    label: 'Animation Keyframing, Rigging & Neural Motion',
    shortLabel: 'Animation & Motion',
    category: 'concept',
    domains: ['video-animation', 'computer-vision', 'generative-ai'],
    atlases: ['image-processing'],
    year: 1995,
    puzzleTier: 2,
    tagline: 'From Bezier keyframes and 3D skeletal rigging to AI pose transfer, neural frame interpolation & Gaussian Splatting.',
    beginnerSummary:
      'How do Pixar films, video games, and modern AI animations create fluid life from math? Animators set key poses ("keyframes") and let mathematical spline curves smoothly glide bones (Skeletal Rigging & Inverse Kinematics) between them. Today, AI bridges vision and animation: extracting 3D skeletons from regular video, generating in-between frames via optical flow, and rendering photorealistic 3D worlds via 3D Gaussian Splatting on GPUs!',
    technicalSummary:
      'Computer animation combines parametric spline interpolation (cubic Bézier / SLERP quaternion rotations), hierarchical bone skinning (Linear Blend Skinning & Inverse Kinematics), and GPU rasterization/ray-tracing. Modern neural animation adds real-time monocular pose estimation, flow-guided frame interpolation (RIFE), diffusion-driven human motion synthesis, and 3D Gaussian Splatting (2023) for 100+ FPS neural scene animation.',
    analogy:
      'A digital marionette: the skeleton rig is the wooden puppet frame, keyframes are the director’s snapshots, splines/AI are the invisible strings gliding every joint smoothly.',
    whyItExists:
      'Unites classical computer graphics, optical flow, and generative AI—powering films, games, digital avatars, robotics simulation, and controllable AI video.',
    realWorldExample:
      'Blender/Unreal Engine skeletal animation, NVIDIA DLSS Frame Generation (AI optical-flow animation between game frames), and ControlNet Pose-guided AI animation.',
    prerequisites: ['vid-optical-flow', 'gpu-parallel-pixels'],
    technical: {
      formula: 'v^{\\prime} = \\sum_{b=1}^{B} w_b \\, T_b(t)\\, v, \\qquad B(t) = (1-t)^3 P_0 + 3(1-t)^2 t P_1 + 3(1-t) t^2 P_2 + t^3 P_3',
      formulaCaption: 'Linear Blend Skinning moves 3D mesh vertices using weighted bone transforms T_b(t), while cubic Bézier splines ease motion smoothly.',
      keyProperties: [
        'Separates motion control (skeleton/keyframes) from surface appearance (mesh/pixels)',
        'AI Frame Interpolation (RIFE / DLSS 3) uses optical flow on GPUs to synthesize smooth intermediate frames',
        '3D Gaussian Splatting enables real-time GPU rendering of learned photorealistic 3D scenes',
      ],
      limitations: [
        'Traditional rigging requires painstaking manual artist setup; pure AI animation still struggles with exact physical contact',
      ],
    },
    history: [
      { year: 1985, title: 'Quaternion SLERP & Skeletal Skinning', detail: 'Solved gimbal-lock glitches and enabled smooth 3D character limb rotation.' },
      { year: 2020, title: 'NeRF & 3D Gaussian Splatting (2023)', detail: 'Bridged multi-view image processing directly into photorealistic GPU-rendered 3D scenes.' },
      { year: 2022, title: 'AI Frame Generation & Pose-Guided Video', detail: 'Optical flow + diffusion models unlocked real-time neural in-betweening and character animation.' },
    ],
    learningObjectives: [
      'Understand how keyframes, splines, and skeletal rigs generate controlled animation',
      'See how optical flow, pose control, and GPU shaders connect Image Processing to AI Animation',
    ],
    quiz: {
      prompt: 'How do AI systems like RIFE or NVIDIA DLSS Frame Generation double an animation’s frame rate?',
      options: [
        'They estimate optical flow motion between consecutive frames on the GPU and synthesize smooth in-between frames',
        'They play the video at double speed',
        'They convert the video to grayscale',
      ],
      correctIndex: 0,
      explanation: 'Optical flow predicts where every pixel travels between frames t and t+1 so a neural network can warp and blend frame t+0.5.',
    },
  },

  {
    id: 'vid-generative-video',
    label: 'Generative Video Diffusion (DiT / Sora / Veo)',
    shortLabel: 'Generative Video',
    category: 'model',
    domains: ['video-animation', 'generative-ai', 'deep-learning'],
    atlases: ['image-processing'],
    year: 2024,
    puzzleTier: 4,
    tagline: 'Synthesizing coherent, physics-aware cinematic video from text by running Diffusion Transformers over 3D spacetime latents.',
    beginnerSummary:
      'Take everything you learned—Image Compression (3D Video VAE), 3D Spacetime Patches, Diffusion Denoising (from Stable Diffusion), Transformers, and massive GPU Tensor Core Clusters—and fuse them! Modern Generative Video models (Sora, Veo, Kling, Wan) start with 3D TV static and sculpt an entire moving, lit, physically consistent video clip in one unified spacetime Transformer.',
    technicalSummary:
      'Modern video generators compress raw video (T × H × W) via a causal 3D spatiotemporal VAE into compact spacetime latents, patchify them into 3D tokens, and iteratively denoise them with a Diffusion Transformer (DiT) conditioned on text/image prompts via cross-attention and AdaLN. Scaling law behavior over GPU H100/TPU clusters drives emergent 3D consistency, camera motion, and physics simulation.',
    analogy:
      'A sculptor carving a moving 4D movie block out of random marble static—checking every frame against every other frame at once so shadows, water, and faces stay consistent over time.',
    whyItExists:
      'Represents the grand culmination uniting Image Processing, Video Codecs, Animation, Diffusion Models, Transformers, and GPU Compute Scaling!',
    realWorldExample:
      'Google Veo, OpenAI Sora, Runway Gen-3, and open-weights Wan / HunyuanVideo generating film shots, storyboards, and interactive world simulations.',
    prerequisites: ['vid-spatiotemporal-3d', 'stable-diffusion', 'paper-dit-2023', 'gpu-tensor-cores'],
    technical: {
      formula: '\\mathcal{L}_{\\text{vid}} = \\mathbb{E}_{z_0,\\, \\epsilon,\\, t}\\Big[ \\big\\| \\epsilon - \\epsilon_{\\theta}^{\\text{DiT}}\\big(z_t,\\; t,\\; c_{\\text{text}}\\big) \\big\\|_2^2 \\Big], \\quad z_t \\in \\mathbb{R}^{T^{\\prime}\\times H^{\\prime}\\times W^{\\prime}\\times C}',
      formulaCaption: 'A 3D Latent Diffusion Transformer (DiT) predicts noise (or flow velocity) simultaneously across space and time conditioned on text.',
      keyProperties: [
        '3D causal VAE compresses video temporally & spatially before diffusion (100× fewer tokens)',
        'DiT replaces convolutional U-Nets with scalable full-attention Transformers',
        'Supports text-to-video, image-to-video animation, camera control, and video editing',
      ],
      limitations: [
        'Extremely GPU-intensive (tens of thousands of 3D spacetime tokens per 10-second clip)',
        'Complex multi-object physics, text legibility, and long multi-minute continuity remain active frontiers',
      ],
    },
    history: [
      { year: 2022, title: 'Early U-Net Video Diffusion (Make-A-Video, Imagen Video)', detail: 'Added temporal attention layers to 2D image diffusion models.' },
      { year: 2024, title: 'DiT World Simulators (Sora, Veo, Kling)', detail: 'Scaled 3D spacetime Diffusion Transformers to cinematic multi-second coherent video.' },
    ],
    learningObjectives: [
      'Trace how 3D VAEs, spacetime patches, Diffusion, Transformers, and GPUs unite in Generative Video',
      'Explain why Diffusion Transformers (DiT) replaced U-Nets for scaling video synthesis',
    ],
    quiz: {
      prompt: 'Why do modern Generative Video models like Sora and Veo compress video with a 3D VAE before running Diffusion?',
      options: [
        'Raw pixel videos have millions of values per second; compressing into compact 3D spacetime latents makes Transformer denoising tractable on GPUs',
        '3D VAEs convert video into plain MP3 audio',
        'Diffusion models cannot output color images',
      ],
      correctIndex: 0,
      explanation: 'Compressing space AND time into a compact latent grid reduces token count dramatically while preserving crisp visual and motion details.',
    },
  },

  {
    id: 'paper-dit-2023',
    label: 'Scalable Diffusion Models with Transformers — DiT (2023)',
    shortLabel: 'DiT Paper (2023)',
    category: 'paper',
    domains: ['video-animation', 'generative-ai', 'deep-learning'],
    atlases: ['image-processing'],
    year: 2023,
    puzzleTier: 3,
    tagline: 'Replaced U-Nets inside Diffusion models with pure Transformers—unlocking predictable scaling for image & video AI.',
    beginnerSummary:
      'Earlier Diffusion models like Stable Diffusion 1.5 used a CNN-based U-Net. William Peebles & Saining Xie proved that swapping the U-Net for a pure Transformer operating on latent patches (DiT) scales smoothly with GPU FLOPs just like LLMs—immediately becoming the architectural blueprint for Sora, Veo, FLUX, and Stable Diffusion 3!',
    technicalSummary:
      'Peebles & Xie (ICCV 2023) introduced Diffusion Transformers (DiT) using adaptive layer norm (adaLN-Zero) conditioning on latent image patches, showing a tight negative correlation between forward-pass Gflops and FID image quality across model scales.',
    analogy:
      'Proved that the exact same Transformer engine powering ChatGPT also scales best for painting images and directing AI movies.',
    whyItExists:
      'Unified modern generative modeling (Text, Image, Audio, and Video) under one single GPU-optimal Transformer architecture.',
    realWorldExample:
      'Direct foundation of OpenAI Sora, Google Veo, Black Forest Labs FLUX, and Stable Diffusion 3.',
    prerequisites: ['diffusion-models', 'vit', 'transformer'],
    paperDetails: {
      authors: ['William Peebles', 'Saining Xie'],
      year: 2023,
      venue: 'ICCV 2023',
      arxivId: 'arXiv:2212.09748',
      url: 'https://arxiv.org/abs/2212.09748',
      citationsEstimate: '4,500+',
      abstract:
        'Explores a new class of diffusion models based on the Transformer architecture (DiTs) operating on latent patches, demonstrating strong compute scaling properties and state-of-the-art FID.',
      keyContribution:
        'Showed that replacing convolutional U-Nets with pure Transformers unlocks LLM-like compute scaling for generative image and video synthesis.',
    },
    history: [
      { year: 2023, title: 'ICCV 2023 Publication', detail: 'Became the universal backbone for next-generation image and video diffusion models.' },
    ],
  },

  // =========================================================================
  // PART B: 4TH ATLAS — NLP & AUDIO / SPEECH PROCESSING (11 NODES)
  // =========================================================================
  {
    id: 'aud-waveform-sampling',
    label: 'Audio Waveforms & Nyquist PCM Sampling',
    shortLabel: 'Audio & Sampling',
    category: 'field',
    domains: ['audio-speech', 'foundations'],
    atlases: ['nlp-audio'],
    year: 1949,
    puzzleTier: 0,
    isNlpAudioStarter: true,
    interactiveLab: 'audio-spectrogram-lab',
    tagline: 'Sound is a 1D air-pressure wave over time—captured as numbers at 16,000–48,000 samples per second.',
    beginnerSummary:
      'Just as a camera turns light into a 2D grid of pixel numbers, a microphone turns vibrating air pressure into a 1D list of numbers (a PCM waveform)! The Nyquist-Shannon Theorem proves a magical rule: to capture every pitch up to 20 kHz (the limit of human hearing), you must measure the wave at least twice as fast (44.1–48 kHz; speech AI typically uses 16 kHz).',
    technicalSummary:
      'Digital audio represents continuous acoustic pressure x(t) via Pulse-Code Modulation (PCM): uniform time sampling at rate f_s (e.g., 16 kHz for ASR, 44.1/48 kHz for music) and amplitude quantization (16-bit signed integers or 32-bit floats). By the Nyquist-Shannon Sampling Theorem, f_s > 2 f_max prevents irreversible high-frequency aliasing.',
    analogy:
      'Measuring ocean waves by taking 16,000 ruler snapshots of the water height every second and writing them in a long strip of numbers.',
    whyItExists:
      'Forms the ground-floor foundation of all digital sound, speech recognition, music AI, and voice assistants—the 1D audio twin of Pixels & Sampling.',
    realWorldExample:
      'Every WAV/MP3 recording, Zoom voice call, Spotify track (44.1 kHz), and Whisper speech input (16 kHz mono float array).',
    prerequisites: [],
    technical: {
      formula: 'x[n] = x\\!\\left(\\frac{n}{f_s}\\right), \\qquad f_s > 2 f_{\\max} \\quad (\\text{Nyquist Criterion})',
      formulaCaption: 'Sampling faster than twice the highest frequency f_max guarantees exact mathematical reconstruction with zero aliasing.',
      keyProperties: [
        '1D temporal signal: 1 second of 16 kHz speech = 16,000 numbers',
        'Human speech energy lives mostly between 80 Hz and 8,000 Hz (so 16 kHz sampling suffices)',
        'Aliasing folds frequencies above f_s/2 backward as ghostly robotic artifacts',
      ],
      limitations: [
        'Raw 1D waveforms are huge (48,000 steps/sec) and hide pitch/timbre structure until transformed into frequencies',
      ],
    },
    history: [
      { year: 1949, title: 'Claude Shannon — Sampling Theorem', detail: 'Proved exact continuous-to-discrete reconstruction above the Nyquist rate.' },
      { year: 1982, title: 'Compact Disc 44.1 kHz / 16-bit PCM', detail: 'Standardized consumer digital audio sampling for the entire human hearing range.' },
    ],
    learningObjectives: [
      'Understand how continuous sound waves become discrete 1D PCM arrays',
      'Explain the Nyquist frequency limit and observe aliasing in the live Audio Lab',
    ],
    quiz: {
      prompt: 'According to the Nyquist-Shannon Theorem, what minimum sampling rate is required to record frequencies up to 8,000 Hz without aliasing?',
      options: [
        'At least 16,000 Hz (twice the highest frequency)',
        '4,000 Hz (half the highest frequency)',
        '100 Hz regardless of pitch',
      ],
      correctIndex: 0,
      explanation: 'You must sample strictly faster than 2 × f_max (16 kHz for 8 kHz audio) so fast oscillations are not misread as lower false pitches.',
    },
  },

  {
    id: 'aud-mel-spectrogram',
    label: 'STFT & Mel-Spectrograms (Sound → 2D Image)',
    shortLabel: 'Mel-Spectrograms',
    category: 'algorithm',
    domains: ['audio-speech', 'image-processing', 'deep-learning'],
    atlases: ['nlp-audio'],
    year: 1986,
    puzzleTier: 1,
    isNlpAudioStarter: true,
    interactiveLab: 'audio-spectrogram-lab',
    tagline: 'The astonishing bridge turning 1D sound waves into 2D frequency-vs-time "heatmaps" that Vision & AI models can see!',
    beginnerSummary:
      'A raw squiggly waveform makes it hard to tell an "S" sound from an "O" sound. So engineers slide a tiny 25 ms window across the audio, run a Fast Fourier Transform (STFT) on each slice, and stack the frequencies vertically on a human-hearing scale (the Mel scale). Suddenly, 1D sound becomes a vivid 2D picture—so CNNs, ViTs, and Whisper literally READ sound like an image!',
    technicalSummary:
      'The Short-Time Fourier Transform (STFT) decomposes a 1D waveform x[n] into overlapping Hann-windowed frames to yield a complex 2D time-frequency matrix X(m, k). Taking log power |X|² projected onto a perceptual Mel filterbank (which spaces low frequencies finely and compresses high frequencies, matching the human cochlea) produces the Log-Mel Spectrogram used by Whisper, Audio Spectrogram Transformers, and neural vocoders.',
    analogy:
      'Sheet music written in glowing heat-vision: left-to-right is time, bottom-to-top is low bass to high treble, and brightness is how loud each note is!',
    whyItExists:
      'Creates the exact mathematical bridge uniting Audio Processing, Fourier/Image Processing, CNNs, and Audio Transformers!',
    realWorldExample:
      'OpenAI Whisper converts every 30-second audio clip into an 80-channel Log-Mel Spectrogram image before passing it through its Transformer encoder.',
    prerequisites: ['aud-waveform-sampling', 'ip-fourier-fft'],
    technical: {
      formula: 'X(m, k) = \\sum_{n=0}^{L-1} x[n + mH]\\, w[n]\\, e^{-i 2\\pi k n / L}, \\qquad m_{\\text{mel}}(f) = 2595 \\log_{10}\\!\\left(1 + \\frac{f}{700}\\right)',
      formulaCaption: 'STFT computes local spectra per time hop H; the Mel warping maps Hz to human perceptual pitch sensitivity.',
      keyProperties: [
        'Transforms 1D audio into a 2D image-like tensor (Frequency Bins × Time Frames)',
        'Mel scale matches human ear biology (sensitive to 200 vs 400 Hz, less to 8000 vs 8200 Hz)',
        'Lets 2D CNNs and Vision/Audio Transformers reuse GPU vision kernels directly on sound',
      ],
      limitations: [
        'Time-frequency uncertainty tradeoff: short windows give sharp timing but blurry pitch; long windows do the reverse',
        'Magnitude spectrograms discard phase, requiring a neural vocoder to turn back into audible sound',
      ],
    },
    history: [
      { year: 1937, title: 'Mel Scale Proposed (Stevens, Volkmann & Newman)', detail: 'Measured human logarithmic perception of musical pitch.' },
      { year: 1946, title: 'Gabor STFT & Sound Spectrograph', detail: 'Visualized speech formants as 2D time-frequency images for the first time.' },
    ],
    learningObjectives: [
      'Understand how STFT + Mel filterbanks convert 1D sound waves into 2D visual heatmaps',
      'Experiment with frequency, harmonics, and sampling in the live Waveform & Spectrogram Lab',
    ],
    quiz: {
      prompt: 'Why do speech AI models like Whisper convert raw audio into a Log-Mel Spectrogram first?',
      options: [
        'It turns a 1D waveform into a compact 2D time-vs-perceptual-frequency map where speech patterns and harmonics are visually clear',
        'It erases all human voices and keeps only silence',
        'Microphones cannot record digital numbers',
      ],
      correctIndex: 0,
      explanation: 'Log-Mel Spectrograms reveal vowel formants, consonants, and musical harmonics in a compact 2D representation aligned with human hearing.',
    },
  },

  {
    id: 'aud-mfcc-hmm',
    label: 'MFCCs & Classical Speech (HMM / GMM)',
    shortLabel: 'MFCC & HMM',
    category: 'algorithm',
    domains: ['audio-speech', 'machine-learning'],
    atlases: ['nlp-audio'],
    year: 1980,
    puzzleTier: 1,
    isNlpAudioStarter: true,
    tagline: 'The hand-crafted acoustic fingerprints (MFCC) and Hidden Markov Models that powered speech recognition for 30 years.',
    beginnerSummary:
      'Just as SIFT & HOG ruled classical Image Processing before deep CNNs, MFCCs (Mel-Frequency Cepstral Coefficients) + Hidden Markov Models (HMMs) ruled classical Speech Recognition! MFCCs distilled each 25 ms slice of a spectrogram into 13 vocal-tract numbers, while HMMs stitched syllables together using probability chains—even when speakers talked fast or slow.',
    technicalSummary:
      'MFCCs apply a Discrete Cosine Transform (DCT) to log Mel filterbank energies, decorrelating the spectral envelope of the human vocal tract (formants) from pitch excitation. Paired with Gaussian Mixture Models (GMMs) for acoustic emission probabilities and Hidden Markov Models (HMMs) decoded via the Viterbi algorithm, GMM-HMM pipelines dominated ASR from 1980 until deep neural networks.',
    analogy:
      'MFCC is the vocal-tract fingerprint of each syllable; HMM is an elastic rubber-band timeline that aligns spoken phonemes whether someone speaks slowly or rapidly.',
    whyItExists:
      'Provides the crucial historical foundation explaining why end-to-end neural ASR (CTC & Whisper) was such a revolutionary leap.',
    realWorldExample:
      'Early Siri, dragon dictation software, phone-tree IVR menus, and ultra-low-power wake-word detectors ("Hey Alexa") on tiny microcontrollers.',
    prerequisites: ['aud-mel-spectrogram'],
    technical: {
      formula: 'c_k = \\sum_{m=1}^{M} \\log(S_m) \\cos\\!\\left[\\frac{\\pi k (m - 0.5)}{M}\\right], \\qquad \\hat{W} = \\arg\\max_{W} P(X \\mid W)\\, P(W)',
      formulaCaption: 'MFCC compresses log Mel energies via DCT, while Bayes’ rule combines an Acoustic Model P(X|W) with a Language Model P(W).',
      keyProperties: [
        'Ultra-compact 13–39 dimensional acoustic features per frame',
        'Separates vocal-tract shape (which word is spoken) from pitch (who is speaking)',
        'Still used in tiny edge wake-word chips requiring <1 milliwatt of power',
      ],
      limitations: [
        'Requires complex multi-stage pipelines (phoneme dictionaries, forced alignments, brittle noise sensitivity)',
      ],
    },
    history: [
      { year: 1980, title: 'Davis & Mermelstein MFCC Paper', detail: 'Established MFCCs as the universal acoustic feature for speech recognition.' },
      { year: 1989, title: 'Rabiner HMM Tutorial (IEEE)', detail: 'Cemented GMM-HMM as the industry standard for 25+ years of speech engineering.' },
    ],
    learningObjectives: [
      'Compare classical MFCC + HMM speech systems with modern end-to-end neural ASR',
      'See the parallel between SIFT in vision and MFCC in audio',
    ],
    quiz: {
      prompt: 'What historical role did MFCC + HMM play in Audio Processing?',
      options: [
        'They were the dominant hand-crafted acoustic feature + probabilistic alignment pipeline for 30 years before end-to-end deep speech AI',
        'They were 3D video game graphics engines',
        'They replaced all GPUs in 2024',
      ],
      correctIndex: 0,
      explanation: 'Just like SIFT/HOG in vision, MFCC + GMM-HMM provided strong classical speech recognition until deep end-to-end Transformers surpassed them.',
    },
  },

  {
    id: 'aud-asr-whisper',
    label: 'Neural Speech Recognition (CTC & Whisper)',
    shortLabel: 'ASR & Whisper',
    category: 'model',
    domains: ['audio-speech', 'nlp', 'deep-learning'],
    atlases: ['nlp-audio'],
    year: 2022,
    puzzleTier: 3,
    isNlpAudioStarter: true,
    interactiveLab: 'audio-spectrogram-lab',
    tagline: 'End-to-end Encoder-Decoder Transformers that turn noisy multilingual speech directly into punctuated text.',
    beginnerSummary:
      'Instead of gluing together 5 fragile classical modules, modern Automatic Speech Recognition (ASR) feeds a Log-Mel Spectrogram straight into a Transformer! Trained on 680,000 hours of diverse web audio on GPUs, OpenAI’s Whisper listens to accents, background noise, and 99 languages and predicts exact punctuated text—bridging Audio directly into Text LLMs.',
    technicalSummary:
      'End-to-end neural ASR eliminated hand-engineered phoneme dictionaries via two paradigms: (1) alignment-free Connectionist Temporal Classification (CTC / wav2vec 2.0) and (2) multitask Encoder-Decoder Transformers (Whisper). Whisper passes 80-bin Log-Mel spectrograms through 2 conv stem layers + Transformer encoder, then autoregressively decodes BPE text tokens, timestamps, language IDs, and translations.',
    analogy:
      'A polyglot court stenographer who glances at the glowing spectrogram sheet music and types clean, punctuated transcripts directly—even in a noisy café.',
    whyItExists:
      'Solved robust real-world speech-to-text across accents and noise, acting as the "ears" of voice assistants, meeting tools, and multimodal AI.',
    realWorldExample:
      'Real-time voice dictation, YouTube auto-captions, meeting transcription, and the speech-input front end of voice agents.',
    prerequisites: ['aud-mel-spectrogram', 'aud-mfcc-hmm', 'transformer', 'tokenization'],
    technical: {
      formula: 'P(y_{1:L} \\mid X_{\\text{mel}}) = \\prod_{t=1}^{L} P\\!\\big(y_t \\mid y_{<t},\\; \\text{Enc}_{\\text{Transformer}}(\\text{Conv}(X_{\\text{mel}}))\\big)',
      formulaCaption: 'Whisper encodes 2D Mel-Spectrograms with a Transformer encoder and decodes text tokens autoregressively via cross-attention.',
      keyProperties: [
        'Single unified Transformer handles transcription, translation, timestamps & language detection',
        'Weak supervision at massive scale (680k hours) beats clean-lab-only datasets in noisy real life',
        'Bridges 1D Audio straight into BPE Text Tokens for downstream LLMs',
      ],
      limitations: [
        'Autoregressive decoding can occasionally hallucinate repetitive phrases during long silences',
        'Fixed 30-second windowing adds latency for ultra-low-latency live streaming without chunking',
      ],
    },
    history: [
      { year: 2006, title: 'CTC Loss (Alex Graves et al.)', detail: 'Allowed neural networks to map variable-length audio directly to text without frame alignments.' },
      { year: 2020, title: 'wav2vec 2.0 (Meta AI)', detail: 'Self-supervised masked speech pretraining learned rich speech representations from unlabeled audio.' },
      { year: 2022, title: 'Whisper (Radford et al., OpenAI)', detail: '680,000 hours of weak-supervision training unlocked near-human zero-shot multilingual ASR.' },
    ],
    learningObjectives: [
      'Trace the full pipeline from microphone waveform → Mel-Spectrogram → Transformer → text tokens',
      'Understand how ASR connects Audio Processing directly to NLP & LLMs',
    ],
    quiz: {
      prompt: 'What is the direct input fed into OpenAI Whisper’s encoder?',
      options: [
        'An 80-channel Log-Mel Spectrogram computed from the audio waveform',
        'An HTML webpage',
        'A 3D CAD mesh',
      ],
      correctIndex: 0,
      explanation: 'Whisper computes an 80-bin Log-Mel Spectrogram over 30-second windows, passes it through 2 conv layers and a Transformer encoder, and decodes text.',
    },
  },

  {
    id: 'aud-tts-vocoders',
    label: 'Neural Text-to-Speech & Vocoders (WaveNet)',
    shortLabel: 'TTS & Vocoders',
    category: 'architecture',
    domains: ['audio-speech', 'generative-ai', 'deep-learning'],
    atlases: ['nlp-audio'],
    year: 2016,
    puzzleTier: 3,
    isNlpAudioStarter: true,
    tagline: 'Turning written text into lifelike, emotional human speech—from WaveNet raw waveforms to HiFi-GAN & Flow Matching.',
    beginnerSummary:
      'Remember robotic 1990s voices that glued chopped syllables together? Neural Text-to-Speech (TTS) splits the magic into two acts (or one unified flow): first an acoustic Transformer turns text into an expressive Mel-Spectrogram with natural pauses and emotion; then a neural **Vocoder** (like WaveNet or HiFi-GAN) paints that 2D spectrogram back into a crystal-clear 24 kHz sound wave!',
    technicalSummary:
      'DeepMind’s WaveNet (2016) proved dilated causal 1D convolutions can synthesize realistic raw audio waveforms sample-by-sample, cutting naturalness gap by >50%. Modern real-time TTS pairs non-autoregressive/flow-matching acoustic models (FastSpeech 2, VITS, F5-TTS, ElevenLabs-style architectures) with blazing-fast GAN vocoders (HiFi-GAN) running 100× faster than real time on GPUs.',
    analogy:
      'An acoustic model writes expressive musical sheet music (Mel-Spectrogram) from a script, and the neural Vocoder is a virtuoso violinist performing that sheet music as real air vibrations.',
    whyItExists:
      'Gives AI a natural, expressive voice—bridging Text/LLMs back out into human Audio with emotion, accents, and zero-shot voice cloning.',
    realWorldExample:
      'Natural screen readers, audiobook narration, real-time AI voice tutors, dubbing films across languages while keeping the actor’s voice.',
    prerequisites: ['aud-mel-spectrogram', 'cnn', 'gan'],
    technical: {
      formula: 'P(\\mathbf{x}) = \\prod_{t=1}^{T} P(x_t \\mid x_{<t},\\; h_{\\text{text}}), \\qquad \\hat{\\mathbf{x}} = G_{\\text{Vocoder}}(X_{\\text{mel}})',
      formulaCaption: 'WaveNet models sample-by-sample audio autoregressively, while modern GAN/Flow Vocoders invert Mel-Spectrograms in parallel on GPUs.',
      keyProperties: [
        'Dilated 1D convolutions give WaveNet huge receptive fields over raw audio',
        'HiFi-GAN vocoders reconstruct missing phase information cleanly in milliseconds on GPUs',
        'Zero-shot voice cloning captures a speaker’s timbre from just 3–10 seconds of reference audio',
      ],
      limitations: [
        'Raises serious audio deepfake / voice-impersonation safety concerns requiring watermarking & consent',
      ],
    },
    history: [
      { year: 2016, title: 'WaveNet (DeepMind)', detail: 'Shattered the robotic-voice ceiling with deep generative raw-waveform synthesis.' },
      { year: 2020, title: 'HiFi-GAN Vocoder', detail: 'Replaced slow sample-by-sample generation with parallel multi-period GAN waveform synthesis.' },
      { year: 2024, title: 'Flow-Matching & Speech-Token TTS', detail: 'Near-indistinguishable human prosody, laughter, and breathing in real time.' },
    ],
    learningObjectives: [
      'Understand the two-stage Text → Mel-Spectrogram → Neural Vocoder pipeline',
      'Explain why parallel GAN/Flow vocoders replaced sequential WaveNet at inference time',
    ],
    quiz: {
      prompt: 'What is the job of a neural Vocoder (like HiFi-GAN) in a Text-to-Speech system?',
      options: [
        'To convert a predicted 2D Mel-Spectrogram (and reconstruct phase) back into an audible 1D sound waveform',
        'To compress text into a ZIP archive',
        'To detect edges in a photograph',
      ],
      correctIndex: 0,
      explanation: 'Acoustic models predict the Mel-Spectrogram; the neural vocoder synthesizes the crisp high-sample-rate audio wave you actually hear.',
    },
  },

  {
    id: 'aud-audio-codecs',
    label: 'Neural Audio Codecs & Native Speech-to-Speech',
    shortLabel: 'Audio Codecs & AI',
    category: 'architecture',
    domains: ['audio-speech', 'generative-ai', 'nlp'],
    atlases: ['nlp-audio'],
    year: 2023,
    puzzleTier: 4,
    isNlpAudioStarter: true,
    tagline: 'Turning continuous sound into discrete "audio tokens" (RVQ) so one unified LLM can hear, speak, and compose music directly!',
    beginnerSummary:
      'Text LLMs predict discrete word tokens. How do you make an LLM directly understand tone of voice, laughter, music, and speak back in 200 milliseconds WITHOUT converting to text in between? Neural Audio Codecs (EnCodec, SoundStream, Mimi) compress sound waves into discrete "audio tokens"—so a single multimodal Transformer speaks audio and text in the exact same token language!',
    technicalSummary:
      'Neural audio codecs use an encoder-decoder with Residual Vector Quantization (RVQ) to compress 24–48 kHz audio into low-bitrate sequences of discrete integer codebook tokens (e.g., 12.5–75 Hz). This unlocks native audio language modeling (AudioLM, MusicGen, Moshi, GPT-4o Advanced Voice, Gemini Live): a unified Transformer models text + speech + music tokens end-to-end, preserving emotion, cadence, and sub-300ms conversational turn-taking.',
    analogy:
      'Inventing an alphabet for sound itself—now an LLM can read and write whispers, laughter, guitar chords, and English words inside one single unified vocabulary!',
    whyItExists:
      'Eliminates the slow, emotion-stripping "ASR → Text LLM → TTS" pipeline, enabling true real-time, expressive speech-to-speech and music-generation AI.',
    realWorldExample:
      'Gemini Live, GPT-4o Voice, Suno/Udio/MusicGen AI music composition, and Kyutai Moshi full-duplex spoken dialogue.',
    prerequisites: ['aud-asr-whisper', 'aud-tts-vocoders', 'vae', 'gpt-3'],
    technical: {
      formula: '\\hat{z} = \\sum_{q=1}^{Q} \\text{Quantize}_q\\!\\Big(z - \\sum_{j=1}^{q-1} \\hat{z}_j\\Big) \\quad (\\text{Residual Vector Quantization})',
      formulaCaption: 'RVQ quantizes audio embeddings into hierarchical discrete tokens: codebook 1 captures coarse speech content, higher codebooks add fine timbre & acoustics.',
      keyProperties: [
        'Compresses audio 50×–100× into discrete integer tokens compatible with Transformer LLMs',
        'Preserves emotion, whispering, singing, laughter, and ambient acoustics lost in text transcripts',
        'Enables full-duplex sub-300ms conversational AI and text-to-music generation',
      ],
      limitations: [
        'Multi-codebook streams require clever delay patterns (MusicGen) or dual-stream decoding to stay fast',
      ],
    },
    history: [
      { year: 2022, title: 'SoundStream & Meta EnCodec', detail: 'Introduced RVQ neural audio codecs turning sound into clean discrete tokens.' },
      { year: 2023, title: 'AudioLM & MusicGen', detail: 'Proved autoregressive Transformers can generate coherent speech and stereo music from audio tokens.' },
      { year: 2024, title: 'Native Multimodal Speech-to-Speech (GPT-4o / Gemini Live / Moshi)', detail: 'Unified text, audio, and vision inside real-time end-to-end multimodal models.' },
    ],
    learningObjectives: [
      'Understand how Residual Vector Quantization (RVQ) turns continuous sound into LLM-ready tokens',
      'Compare 3-stage voice pipelines (ASR→LLM→TTS) against native end-to-end Speech-to-Speech models',
    ],
    quiz: {
      prompt: 'What key breakthrough allows a single multimodal LLM to hear tone/emotion and speak back directly without a text-only bottleneck?',
      options: [
        'Neural Audio Codecs (RVQ) that convert sound directly into discrete audio tokens in the Transformer’s shared sequence',
        'Deleting all vowels from English text',
        'Running slower CPUs without VRAM',
      ],
      correctIndex: 0,
      explanation: 'Discrete audio tokens let one Transformer natively model text, speech, tone, and music end-to-end with low latency.',
    },
  },

  {
    id: 'nlp-tfidf-bow',
    label: 'Bag-of-Words, TF-IDF & Classical Text IR',
    shortLabel: 'TF-IDF & BoW',
    category: 'algorithm',
    domains: ['nlp', 'machine-learning'],
    atlases: ['nlp-audio'],
    year: 1972,
    puzzleTier: 1,
    isNlpAudioStarter: true,
    tagline: 'Turning documents into sparse keyword-importance vectors—still powering BM25 hybrid search inside modern RAG!',
    beginnerSummary:
      'Before neural embeddings existed, how did computers turn an English article into math? Bag-of-Words counts every word, and TF-IDF (Term Frequency–Inverse Document Frequency) gives high scores to rare, meaningful words ("photolithography") and near-zero scores to boring filler words ("the", "and"). Even today, TF-IDF’s descendant BM25 is paired with neural vectors inside modern AI RAG search!',
    technicalSummary:
      'TF-IDF weights term t in document d by its local frequency multiplied by log inverse document frequency across a corpus D, producing sparse high-dimensional vectors compared via cosine similarity. Probabilistic refinement Okapi BM25 remains the gold-standard lexical retriever for exact identifiers, code symbols, and hybrid RAG pipelines.',
    analogy:
      'Highlighting the rare, signature clues on a detective case page while ignoring common filler words that appear on every page in the archive.',
    whyItExists:
      'Founded Information Retrieval and search engines, and remains essential for exact keyword/DOI matching where dense embeddings blur rare terms.',
    realWorldExample:
      'Elasticsearch, Lucene, Wikipedia search, spam filters, and hybrid BM25 + Vector Retrieval inside enterprise RAG agents.',
    prerequisites: ['nlp'],
    technical: {
      formula: '\\text{TF-IDF}(t, d, D) = \\text{tf}(t, d) \\cdot \\log\\!\\left(\\frac{|D|}{1 + |\\{d^{\\prime} \\in D : t \\in d^{\\prime}\\}|}\\right)',
      formulaCaption: 'Words frequent in one document but rare across the full library receive the highest distinguishing weight.',
      keyProperties: [
        'Lightning fast, 100% interpretable, zero GPU training required',
        'Excels at exact names, error codes, DOIs, and rare technical vocabulary',
        'Forms half of modern Hybrid Search (BM25 + dense embeddings) in RAG',
      ],
      limitations: [
        'Zero synonym awareness ("car" and "automobile" have 0 overlap) and ignores word order ("dog bites man" = "man bites dog")',
      ],
    },
    history: [
      { year: 1972, title: 'Karen Spärck Jones — Inverse Document Frequency', detail: 'Introduced IDF term specificity weighting, revolutionizing search engines.' },
      { year: 1994, title: 'Okapi BM25', detail: 'Refined TF-IDF with term saturation and length normalization; still industry standard today.' },
    ],
    learningObjectives: [
      'Calculate intuition behind Term Frequency vs. Inverse Document Frequency',
      'Understand why modern RAG combines classical BM25/TF-IDF with neural embeddings',
    ],
    quiz: {
      prompt: 'Why does TF-IDF give the word "the" a very low weight even if it appears 50 times in an article?',
      options: [
        'Because "the" appears in almost every document in the corpus, driving its Inverse Document Frequency (IDF) close to zero',
        'Because TF-IDF only counts words starting with Z',
        'Because "the" has 3 letters',
      ],
      correctIndex: 0,
      explanation: 'High document frequency across the entire library shrinks log(N/df) toward zero, filtering out uninformative common words.',
    },
  },

  {
    id: 'nlp-syntax-ner',
    label: 'Linguistics, POS Tagging, Parsing & NER',
    shortLabel: 'Syntax & NER',
    category: 'concept',
    domains: ['nlp', 'foundations'],
    atlases: ['nlp-audio'],
    year: 1995,
    puzzleTier: 1,
    isNlpAudioStarter: true,
    tagline: 'Extracting grammatical structure, parts of speech, and real-world entities (People, Orgs, Dates) from raw text.',
    beginnerSummary:
      'Words aren’t just a soup—grammar decides WHO did WHAT to WHOM! Classical and neural NLP extract Parts-of-Speech (Noun, Verb), Dependency Parse Trees (who is the subject?), and Named Entity Recognition (NER: tagging "NVIDIA" as Organization, "2012" as Year, "AlexNet" as Model) so messy prose turns into structured knowledge graphs like NeuraAtlas itself!',
    technicalSummary:
      'Sequence-labeling and structured-prediction tasks (POS tagging, dependency parsing, Named Entity Recognition, coreference resolution) progressed from rule-based grammars and Conditional Random Fields (CRFs) over hand-crafted features to BiLSTM-CRF and fine-tuned encoder Transformers (BERT/RoBERTa) outputting BIO entity spans.',
    analogy:
      'Color-coding a newspaper article with highlighters: yellow for People, blue for Organizations, green for Dates, and arrows linking every verb to its subject.',
    whyItExists:
      'Transforms unstructured human text into clean, queryable facts, medical records, financial tables, and knowledge graphs.',
    realWorldExample:
      'spaCy pipelines, extracting drug dosages from clinical notes, knowledge-graph construction, and redacting PII (names/SSNs) before LLM calls.',
    prerequisites: ['nlp', 'nlp-tfidf-bow'],
    technical: {
      formula: 'P(\\mathbf{y} \\mid \\mathbf{x}) = \\frac{1}{Z(\\mathbf{x})} \\exp\\!\\left(\\sum_{t=1}^{T} \\big( s_{\\text{emit}}(y_t, x_t) + A_{y_{t-1}, y_t} \\big)\\right)',
      formulaCaption: 'Linear-chain CRF / BIO tagging scores both per-token entity emissions and valid tag-to-tag transitions (e.g., B-ORG → I-ORG).',
      keyProperties: [
        'Bridges linguistic theory (syntax & semantics) with practical information extraction',
        'Compact BERT/spaCy NER models run in <5 ms on CPU for privacy redaction & tagging',
        'Foundation for automated Knowledge Graph extraction from scientific papers',
      ],
      limitations: [
        'Fixed label schemas struggle with novel zero-shot entity types compared to instruction-tuned LLMs',
      ],
    },
    history: [
      { year: 1993, title: 'Penn Treebank Corpus', detail: 'Created standardized gold-standard POS and syntax tree annotations for computational linguistics.' },
      { year: 2001, title: 'Conditional Random Fields (Lafferty et al.)', detail: 'Became the gold standard for sequence labeling and NER for over a decade.' },
    ],
    learningObjectives: [
      'Understand POS tagging, dependency parsing, and Named Entity Recognition (NER)',
      'See how NLP turns raw documents into structured knowledge graphs',
    ],
    quiz: {
      prompt: 'What does Named Entity Recognition (NER) extract from a sentence like "NVIDIA released CUDA in 2006"?',
      options: [
        'Typed entity spans such as [NVIDIA: ORG], [CUDA: PRODUCT], and [2006: DATE]',
        'The audio pitch of the reader’s voice',
        'The JPEG compression ratio',
      ],
      correctIndex: 0,
      explanation: 'NER identifies and classifies named spans (people, organizations, dates, technical entities) into structured data.',
    },
  },

  {
    id: 'nlp-seq2seq-beam',
    label: 'Seq2Seq Translation & Beam Search Decoding',
    shortLabel: 'Seq2Seq & Beam',
    category: 'architecture',
    domains: ['nlp', 'deep-learning'],
    atlases: ['nlp-audio'],
    year: 2014,
    puzzleTier: 2,
    isNlpAudioStarter: true,
    tagline: 'The encoder-decoder paradigm that mapped whole sentences (English → French, Speech → Text) and sparked Attention.',
    beginnerSummary:
      'Before 2014, machine translation stitched awkward phrase-tables together. Seq2Seq (Sutskever, Vinyals & Le, 2014) introduced a breathtakingly clean idea: one neural **Encoder** reads the whole input sentence into a meaning vector, and a **Decoder** generates the translated output word-by-word—using **Beam Search** to keep the top K best sentences alive instead of greedily guessing one word at a time!',
    technicalSummary:
      'Sequence-to-Sequence learning models variable-length conditional distributions P(y_1..M | x_1..N) via an encoder-decoder architecture. Compressing an entire source sentence into a single fixed-length RNN vector created a severe information bottleneck on long sentences—directly prompting Bahdanau Attention (2014) and ultimately the Transformer (2017). Decoding relies on Beam Search (exact translation/ASR) or Top-p/Nucleus Sampling (creative LLMs).',
    analogy:
      'Reading a whole French paragraph, closing your eyes to hold its meaning in mind, and writing it out in English—exploring 4 promising phrasing paths in parallel (Beam Search) before picking the smoothest one.',
    whyItExists:
      'Directly invented the Encoder-Decoder blueprint used by Bahdanau Attention, the original Transformer, T5, and OpenAI Whisper!',
    realWorldExample:
      'Google Translate (GNMT), Whisper speech-to-text decoding, code summarization, and modern LLM decoding strategies (Temperature, Top-k, Top-p).',
    prerequisites: ['lstm', 'word2vec'],
    technical: {
      formula: '\\hat{\\mathbf{y}} = \\arg\\max_{y_{1:M}} \\sum_{t=1}^{M} \\log P(y_t \\mid y_{<t},\\; \\mathbf{h}_{\\text{enc}})',
      formulaCaption: 'Beam Search tracks the top-B highest cumulative log-probability hypotheses at every decoding step.',
      keyProperties: [
        'Handles arbitrary input-length to arbitrary output-length mappings (translation, ASR, summarization)',
        'Its single-vector memory bottleneck directly inspired Attention (2014)',
        'Beam Search beats greedy decoding for accuracy; Top-p/Temperature unlocks creative LLM sampling',
      ],
      limitations: [
        'Pure RNN Seq2Seq forgot early words in long sentences until Attention gave the decoder direct lookback',
      ],
    },
    history: [
      { year: 2014, title: 'Sutskever, Vinyals & Le — Seq2Seq (NeurIPS 2014)', detail: 'Showed end-to-end neural LSTMs could translate full sentences.' },
      { year: 2016, title: 'Google Neural Machine Translation (GNMT)', detail: 'Replaced Google Translate’s decade-old statistical phrase system overnight.' },
    ],
    learningObjectives: [
      'Understand the Encoder-Decoder paradigm and why its fixed-vector bottleneck sparked Attention',
      'Compare Beam Search (translation/ASR) vs. Temperature/Top-p sampling (LLMs)',
    ],
    quiz: {
      prompt: 'What limitation of original RNN Seq2Seq directly motivated the invention of the Attention mechanism?',
      options: [
        'Squeezing an entire long input sentence into a single fixed-size vector caused the decoder to forget earlier details',
        'Seq2Seq could only translate numbers',
        'Beam search required 10,000 CPUs',
      ],
      correctIndex: 0,
      explanation: 'Attention let the decoder dynamically look back at EVERY encoder hidden state instead of relying on one cramped bottleneck vector.',
    },
  },

  // ================= LANDMARK AUDIO & SPEECH PAPERS =================
  {
    id: 'paper-wavenet-2016',
    label: 'WaveNet: A Generative Model for Raw Audio (2016)',
    shortLabel: 'WaveNet Paper (2016)',
    category: 'paper',
    domains: ['audio-speech', 'generative-ai', 'deep-learning'],
    atlases: ['nlp-audio'],
    year: 2016,
    puzzleTier: 3,
    isNlpAudioStarter: true,
    tagline: 'DeepMind’s landmark paper proving deep dilated 1D convolutions can synthesize eerily natural human speech and music.',
    beginnerSummary:
      'In 2016, DeepMind stunned the audio world by generating raw sound waves 16,000 samples per second using stacked dilated 1D convolutions—cutting the naturalness gap between AI speech and real humans in half and launching the modern era of neural voices and music AI.',
    technicalSummary:
      'van den Oord et al. (2016) introduced WaveNet, an autoregressive generative model over raw audio waveforms using gated dilated causal convolutions and residual/skip connections, demonstrating state-of-the-art Mean Opinion Scores (MOS) in English and Mandarin TTS as well as polyphonic piano music generation.',
    analogy:
      'The AlexNet moment for synthesized human voices—overnight making robotic computer voices sound genuinely alive.',
    whyItExists:
      'Launched modern neural vocoders, voice cloning, and generative audio modeling.',
    realWorldExample:
      'Deployed inside Google Assistant voices and inspired Parallel WaveNet, HiFi-GAN, and modern neural audio codecs.',
    prerequisites: ['aud-waveform-sampling', 'aud-tts-vocoders'],
    paperDetails: {
      authors: ['Aaron van den Oord', 'Sander Dieleman', 'Heiga Zen', 'Karen Simonyan', 'et al.'],
      year: 2016,
      venue: 'DeepMind / SSW 2016',
      arxivId: 'arXiv:1609.03499',
      url: 'https://arxiv.org/abs/1609.03499',
      citationsEstimate: '9,500+',
      abstract:
        'Introduces WaveNet, a deep neural network for generating raw audio waveforms using dilated causal convolutions, achieving state-of-the-art naturalness in text-to-speech and music synthesis.',
      keyContribution:
        'Demonstrated that deep generative models can synthesize photorealistic-grade raw acoustic waveforms directly.',
    },
    history: [
      { year: 2016, title: 'arXiv Release & Audio Demos', detail: 'Human listeners rated WaveNet dramatically closer to real human recordings than any prior TTS.' },
    ],
  },

  {
    id: 'paper-whisper-2022',
    label: 'Robust Speech Recognition via Large-Scale Weak Supervision (2022)',
    shortLabel: 'Whisper Paper (2022)',
    category: 'paper',
    domains: ['audio-speech', 'nlp', 'deep-learning'],
    atlases: ['nlp-audio'],
    year: 2022,
    puzzleTier: 3,
    isNlpAudioStarter: true,
    tagline: 'Proved that scaling a simple Mel-Spectrogram Transformer to 680,000 hours of web audio conquers noisy real-world speech.',
    beginnerSummary:
      'Instead of hand-tuning complex speech tricks for one clean lab dataset, OpenAI scaled a clean Encoder-Decoder Transformer to 680,000 hours of diverse multilingual audio. The resulting Whisper models achieved human-level robustness across accents, background music, and technical jargon out of the box!',
    technicalSummary:
      'Radford et al. (ICML 2023 / arXiv 2022) trained multitask Mel-Spectrogram Transformers on 680k hours of weakly supervised web transcripts across 99 languages, demonstrating dramatic zero-shot out-of-distribution generalization over supervised LibriSpeech models.',
    analogy:
      'The GPT-3 scaling breakthrough applied to human ears: massive diverse audio data + one clean Transformer beat decades of narrow acoustic tuning.',
    whyItExists:
      'Became the open-source global default for transcription, subtitles, and voice-to-LLM interfaces.',
    realWorldExample:
      'whisper.cpp running locally on laptops/phones, faster-whisper on GPUs, and enterprise voice agents worldwide.',
    prerequisites: ['aud-mel-spectrogram', 'aud-asr-whisper'],
    paperDetails: {
      authors: ['Alec Radford', 'Jong Wook Kim', 'Tao Xu', 'Greg Brockman', 'Christine McLeavey', 'Ilya Sutskever'],
      year: 2022,
      venue: 'ICML 2023',
      arxivId: 'arXiv:2212.04356',
      url: 'https://arxiv.org/abs/2212.04356',
      citationsEstimate: '7,000+',
      abstract:
        'Studies speech processing systems trained to predict large amounts of web audio transcripts, showing that scaling to 680,000 hours unlocks strong zero-shot generalization across datasets and languages.',
      keyContribution:
        'Established large-scale multitask Mel-Spectrogram Transformers as the gold standard for robust real-world ASR.',
    },
    history: [
      { year: 2022, title: 'Open-Weights Release (Sept 2022)', detail: 'Rapidly became the world’s most widely deployed open-source speech recognition family.' },
    ],
  },
];

/**
 * Verified internal + cross-atlas bridge edges connecting:
 * Image Processing <-> Video & Animation <-> Generative Video <-> GPU Silicon
 * Audio & Speech <-> Fourier/Spectrograms <-> NLP <-> Transformers & Multimodal AI
 */
export const NLP_AUDIO_VIDEO_EDGES: KnowledgeEdge[] = [
  // ---- Video Processing, Animation & Generative Video Chain ----
  {
    id: 'e-vid-frames-pixels',
    source: 'ip-digital-image',
    target: 'vid-frames-codecs',
    type: 'BUILT_ON',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Digital video stacks 2D pixel images along a time axis (24–120 FPS) and compresses temporal redundancy with motion-compensated codecs.',
    evidence: [
      {
        id: 'ev-vid-1',
        title: 'Overview of the H.264/AVC Video Coding Standard (Wiegand et al., IEEE TCSVT)',
        sourceType: 'paper',
        year: 2003,
        identifier: 'DOI: 10.1109/TCSVT.2003.815165',
        url: 'https://doi.org/10.1109/TCSVT.2003.815165',
        excerpt: 'Defines hybrid intra/inter-frame motion-compensated video coding over 2D image frames.',
      },
    ],
  },
  {
    id: 'e-vid-flow-sobel',
    source: 'ip-sobel-edges',
    target: 'vid-optical-flow',
    type: 'BUILT_ON',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Optical Flow directly combines Sobel-style spatial image gradients (I_x, I_y) with frame-to-frame time derivatives (I_t) to compute pixel velocity.',
    evidence: [
      {
        id: 'ev-vid-2',
        title: 'Determining Optical Flow (Horn & Schunck, Artificial Intelligence)',
        sourceType: 'paper',
        year: 1981,
        identifier: 'DOI: 10.1016/0004-3702(81)90024-2',
        url: 'https://doi.org/10.1016/0004-3702(81)90024-2',
        excerpt: 'Derives the fundamental optical flow constraint linking spatial gradients to pixel velocity.',
      },
    ],
  },
  {
    id: 'e-vid-flow-frames',
    source: 'vid-frames-codecs',
    target: 'vid-optical-flow',
    type: 'USES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Estimating motion across consecutive video frames unlocks both motion-vector compression and dense pixel optical flow.',
    evidence: [
      {
        id: 'ev-vid-3',
        title: 'RAFT: Recurrent All-Pairs Field Transforms for Optical Flow (ECCV 2020)',
        sourceType: 'paper',
        year: 2020,
        identifier: 'arXiv:2003.12039',
        url: 'https://arxiv.org/abs/2003.12039',
        excerpt: 'Computes dense sub-pixel motion fields across video frame pairs via iterative GPU correlation.',
      },
    ],
  },
  {
    id: 'e-vid-track-flow',
    source: 'vid-optical-flow',
    target: 'vid-object-tracking',
    type: 'APPLIED_TO',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Motion estimation and Kalman prediction link frame-by-frame masks and bounding boxes into persistent multi-object trajectories.',
    evidence: [
      {
        id: 'ev-vid-4',
        title: 'SAM 2: Segment Anything in Images and Videos (Ravi et al., Meta AI)',
        sourceType: 'paper',
        year: 2024,
        identifier: 'arXiv:2408.00714',
        url: 'https://arxiv.org/abs/2408.00714',
        excerpt: 'Extends interactive object segmentation into real-time streaming video tracking via memory attention.',
      },
    ],
  },
  {
    id: 'e-vid-track-seg',
    source: 'ip-segmentation',
    target: 'vid-object-tracking',
    type: 'IMPROVES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Video Object Tracking extends static image segmentation borders across time so masks follow moving objects cleanly.',
    evidence: [
      {
        id: 'ev-vid-5',
        title: 'Simple Online and Realtime Tracking with a Deep Association Metric (DeepSORT)',
        sourceType: 'paper',
        year: 2017,
        identifier: 'arXiv:1703.07402',
        url: 'https://arxiv.org/abs/1703.07402',
        excerpt: 'Combines motion filtering with deep visual appearance descriptors for robust multi-object tracking.',
      },
    ],
  },
  {
    id: 'e-vid-anim-flow',
    source: 'vid-optical-flow',
    target: 'vid-animation-rigging',
    type: 'APPLIED_TO',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Neural frame interpolation (RIFE, DLSS Frame Gen) and motion capture bridge optical flow directly into fluid animation and 3D character rigging.',
    evidence: [
      {
        id: 'ev-vid-6',
        title: '3D Gaussian Splatting for Real-Time Radiance Field Rendering (SIGGRAPH 2023)',
        sourceType: 'paper',
        year: 2023,
        identifier: 'arXiv:2308.04079',
        url: 'https://arxiv.org/abs/2308.04079',
        excerpt: 'Bridges multi-view photography into real-time GPU-rendered 3D animated scenes.',
      },
    ],
  },
  {
    id: 'e-vid-3d-vit',
    source: 'vit',
    target: 'vid-spatiotemporal-3d',
    type: 'IMPROVES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Video Vision Transformers generalize 2D image patches into 3D space-time tubelets so Self-Attention captures both motion and appearance.',
    evidence: [
      {
        id: 'ev-vid-7',
        title: 'ViViT: A Video Vision Transformer (Arnab et al., ICCV 2021)',
        sourceType: 'paper',
        year: 2021,
        identifier: 'arXiv:2103.15691',
        url: 'https://arxiv.org/abs/2103.15691',
        excerpt: 'Extracts spatiotemporal tubelet embeddings to process video with pure Transformer architectures.',
      },
    ],
  },
  {
    id: 'e-vid-3d-frames',
    source: 'vid-frames-codecs',
    target: 'vid-spatiotemporal-3d',
    type: 'APPLIED_TO',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Decoded video tensors (T × H × W) feed directly into 3D CNNs and spatiotemporal Video Transformers for action and physics understanding.',
    evidence: [
      {
        id: 'ev-vid-8',
        title: 'Is Space-Time Attention All You Need for Video Understanding? (TimeSformer, ICML 2021)',
        sourceType: 'paper',
        year: 2021,
        identifier: 'arXiv:2102.05095',
        url: 'https://arxiv.org/abs/2102.05095',
        excerpt: 'Demonstrates divided space-time self-attention across video frames.',
      },
    ],
  },
  {
    id: 'e-vid-gen-3d',
    source: 'vid-spatiotemporal-3d',
    target: 'vid-generative-video',
    type: 'BUILT_ON',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Modern Generative Video models (Sora, Veo) run Diffusion Transformers over 3D spacetime latent patches to synthesize coherent motion.',
    evidence: [
      {
        id: 'ev-vid-9',
        title: 'Video Generation Models as World Simulators (OpenAI Technical Report)',
        sourceType: 'paper',
        year: 2024,
        url: 'https://openai.com/index/video-generation-models-as-world-simulators/',
        excerpt: 'Combines 3D spacetime latent compression with scalable Diffusion Transformers for video synthesis.',
      },
    ],
  },
  {
    id: 'e-vid-gen-sd',
    source: 'stable-diffusion',
    target: 'vid-generative-video',
    type: 'PRECEDES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Latent image diffusion (Stable Diffusion) pioneered compressing images with a VAE before denoising—extended into 3D space-time for Generative Video.',
    evidence: [
      {
        id: 'ev-vid-10',
        title: 'High-Resolution Image Synthesis with Latent Diffusion Models (CVPR 2022)',
        sourceType: 'paper',
        year: 2022,
        identifier: 'arXiv:2112.10752',
        url: 'https://arxiv.org/abs/2112.10752',
        excerpt: 'Established latent-space diffusion later generalized to 3D video latents.',
      },
    ],
  },
  {
    id: 'e-vid-gen-dit',
    source: 'vid-generative-video',
    target: 'paper-dit-2023',
    type: 'BUILT_ON',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'The DiT paper (Peebles & Xie, 2023) replaced U-Nets with scalable Diffusion Transformers, providing the core architecture behind Sora and Veo.',
    evidence: [
      {
        id: 'ev-vid-11',
        title: 'Scalable Diffusion Models with Transformers (ICCV 2023)',
        sourceType: 'paper',
        year: 2023,
        identifier: 'arXiv:2212.09748',
        url: 'https://arxiv.org/abs/2212.09748',
        excerpt: 'Proves latent-patch Diffusion Transformers scale predictably with GPU compute.',
      },
    ],
  },
  {
    id: 'e-vid-gen-gpu',
    source: 'gpu-tensor-cores',
    target: 'vid-generative-video',
    type: 'APPLIED_TO',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Denoising tens of thousands of 3D spacetime video tokens is only possible because of FP16/FP8 GPU Tensor Cores and FlashAttention clusters.',
    evidence: [
      {
        id: 'ev-vid-12',
        title: 'Scalable Diffusion Models with Transformers (ICCV 2023)',
        sourceType: 'paper',
        year: 2023,
        identifier: 'arXiv:2212.09748',
        url: 'https://arxiv.org/abs/2212.09748',
        excerpt: 'Measures Gflops scaling directly on modern Tensor Core GPUs.',
      },
    ],
  },

  // ---- Audio & Speech Processing Chain + Cross-Atlas Bridges ----
  {
    id: 'e-aud-spec-wave',
    source: 'aud-waveform-sampling',
    target: 'aud-mel-spectrogram',
    type: 'BUILT_ON',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Sliding an STFT window across a 1D sampled audio waveform transforms air-pressure amplitudes into a 2D Mel-Spectrogram heatmap.',
    evidence: [
      {
        id: 'ev-aud-1',
        title: 'Speech and Language Processing (Jurafsky & Martin, 3rd Ed.) — Acoustic Processing',
        sourceType: 'textbook',
        year: 2024,
        url: 'https://web.stanford.edu/~jurafsky/slp3/',
        excerpt: 'Derives PCM sampling, windowed STFT, and Mel filterbank spectrograms for speech AI.',
      },
    ],
  },
  {
    id: 'e-aud-spec-fft-bridge',
    source: 'ip-fourier-fft',
    target: 'aud-mel-spectrogram',
    type: 'USES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'The exact same Fast Fourier Transform (FFT) that reveals frequencies in 2D images powers STFT Mel-Spectrograms in Audio Processing!',
    evidence: [
      {
        id: 'ev-aud-2',
        title: 'An Algorithm for the Machine Calculation of Complex Fourier Series (Cooley & Tukey)',
        sourceType: 'paper',
        year: 1965,
        identifier: 'DOI: 10.1090/S0025-5718-1965-0178586-1',
        url: 'https://doi.org/10.1090/S0025-5718-1965-0178586-1',
        excerpt: 'Provides the O(N log N) FFT engine behind both 2D image spectra and 1D audio STFT spectrograms.',
      },
    ],
  },
  {
    id: 'e-aud-mfcc-spec',
    source: 'aud-mel-spectrogram',
    target: 'aud-mfcc-hmm',
    type: 'BUILT_ON',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'MFCCs compress log Mel-Spectrogram energies via DCT into compact 13-D vocal-tract descriptors for classical HMM speech recognizers.',
    evidence: [
      {
        id: 'ev-aud-3',
        title: 'Comparison of Parametric Representations for Monosyllabic Word Recognition (Davis & Mermelstein)',
        sourceType: 'paper',
        year: 1980,
        identifier: 'DOI: 10.1109/TASSP.1980.1163420',
        url: 'https://doi.org/10.1109/TASSP.1980.1163420',
        excerpt: 'Shows Mel-Frequency Cepstral Coefficients outperform linear spectral features in speech recognition.',
      },
    ],
  },
  {
    id: 'e-aud-whisper-spec',
    source: 'aud-mel-spectrogram',
    target: 'aud-asr-whisper',
    type: 'APPLIED_TO',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Whisper feeds 80-channel Log-Mel Spectrograms directly into a convolutional stem + Transformer encoder to transcribe 99 languages.',
    evidence: [
      {
        id: 'ev-aud-4',
        title: 'Robust Speech Recognition via Large-Scale Weak Supervision (Whisper, ICML 2023)',
        sourceType: 'paper',
        year: 2022,
        identifier: 'arXiv:2212.04356',
        url: 'https://arxiv.org/abs/2212.04356',
        excerpt: 'Uses 80-channel Log-Mel Spectrograms as the unified visual-like input to a multitask speech Transformer.',
      },
    ],
  },
  {
    id: 'e-aud-whisper-paper',
    source: 'aud-asr-whisper',
    target: 'paper-whisper-2022',
    type: 'INTRODUCED_BY',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Radford et al. (2022) introduced Whisper, showing weak supervision on 680k hours achieves human-grade zero-shot speech recognition.',
    evidence: [
      {
        id: 'ev-aud-5',
        title: 'Robust Speech Recognition via Large-Scale Weak Supervision',
        sourceType: 'paper',
        year: 2022,
        identifier: 'arXiv:2212.04356',
        url: 'https://arxiv.org/abs/2212.04356',
        excerpt: 'Introduces the Whisper architecture and multilingual benchmark evaluation.',
      },
    ],
  },
  {
    id: 'e-aud-whisper-transformer',
    source: 'transformer',
    target: 'aud-asr-whisper',
    type: 'APPLIED_TO',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Whisper uses the exact Encoder-Decoder Transformer architecture from NLP, cross-attending from text tokens directly onto audio spectrogram frames.',
    evidence: [
      {
        id: 'ev-aud-6',
        title: 'Robust Speech Recognition via Large-Scale Weak Supervision',
        sourceType: 'paper',
        year: 2022,
        identifier: 'arXiv:2212.04356',
        url: 'https://arxiv.org/abs/2212.04356',
        excerpt: 'Employs a standard off-the-shelf Encoder-Decoder Transformer with minimal speech-specific modifications.',
      },
    ],
  },
  {
    id: 'e-aud-tts-spec',
    source: 'aud-mel-spectrogram',
    target: 'aud-tts-vocoders',
    type: 'USES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Modern TTS predicts an expressive Mel-Spectrogram from text and uses a neural Vocoder (HiFi-GAN / WaveNet) to synthesize audible sound waves.',
    evidence: [
      {
        id: 'ev-aud-7',
        title: 'HiFi-GAN: Generative Adversarial Networks for Efficient and High Fidelity Speech Synthesis (NeurIPS 2020)',
        sourceType: 'paper',
        year: 2020,
        identifier: 'arXiv:2010.05646',
        url: 'https://arxiv.org/abs/2010.05646',
        excerpt: 'Synthesizes high-fidelity audio waveforms from Mel-Spectrograms in real time on GPUs.',
      },
    ],
  },
  {
    id: 'e-aud-tts-wavenet',
    source: 'aud-tts-vocoders',
    target: 'paper-wavenet-2016',
    type: 'INTRODUCED_BY',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'DeepMind’s WaveNet (2016) proved deep neural networks can synthesize raw waveforms far more natural than classical concatenative TTS.',
    evidence: [
      {
        id: 'ev-aud-8',
        title: 'WaveNet: A Generative Model for Raw Audio',
        sourceType: 'paper',
        year: 2016,
        identifier: 'arXiv:1609.03499',
        url: 'https://arxiv.org/abs/1609.03499',
        excerpt: 'Pioneered raw-waveform neural speech and music generation using dilated causal convolutions.',
      },
    ],
  },
  {
    id: 'e-aud-codecs-asr-tts',
    source: 'aud-asr-whisper',
    target: 'aud-audio-codecs',
    type: 'PRECEDES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Neural Audio Codecs (RVQ) unify speech input and speech output into discrete tokens—moving beyond separate ASR → LLM → TTS chains.',
    evidence: [
      {
        id: 'ev-aud-9',
        title: 'High Fidelity Neural Audio Compression (EnCodec, Meta AI)',
        sourceType: 'paper',
        year: 2022,
        identifier: 'arXiv:2210.13438',
        url: 'https://arxiv.org/abs/2210.13438',
        excerpt: 'Compresses raw waveforms via Residual Vector Quantization into discrete tokens for audio language models.',
      },
    ],
  },
  {
    id: 'e-aud-codecs-tts',
    source: 'aud-tts-vocoders',
    target: 'aud-audio-codecs',
    type: 'IMPROVES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Neural Audio Codecs pair discrete RVQ tokenization with GAN waveform decoders so LLMs can generate expressive speech and music directly.',
    evidence: [
      {
        id: 'ev-aud-10',
        title: 'AudioLM: a Language Modeling Approach to Audio Generation (Google Research)',
        sourceType: 'paper',
        year: 2022,
        identifier: 'arXiv:2209.03143',
        url: 'https://arxiv.org/abs/2209.03143',
        excerpt: 'Demonstrates coherent speech and music continuation purely through hierarchical audio tokens.',
      },
    ],
  },

  // ---- Classical NLP -> Deep NLP -> Speech/LLM Bridges ----
  {
    id: 'e-nlp-tfidf-root',
    source: 'nlp',
    target: 'nlp-tfidf-bow',
    type: 'PART_OF',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'TF-IDF and Bag-of-Words formed the classical statistical foundation of Natural Language Processing and search retrieval.',
    evidence: [
      {
        id: 'ev-nlp-1',
        title: 'A Statistical Interpretation of Term Specificity and Its Application in Retrieval (Spärck Jones)',
        sourceType: 'paper',
        year: 1972,
        identifier: 'DOI: 10.1108/eb026526',
        url: 'https://doi.org/10.1108/eb026526',
        excerpt: 'Introduces inverse document frequency weighting for text retrieval.',
      },
    ],
  },
  {
    id: 'e-nlp-syntax-root',
    source: 'nlp',
    target: 'nlp-syntax-ner',
    type: 'PART_OF',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'POS tagging, dependency parsing, and Named Entity Recognition extract structured grammar and factual entities from human prose.',
    evidence: [
      {
        id: 'ev-nlp-2',
        title: 'Speech and Language Processing (Jurafsky & Martin, 3rd Ed.) — Sequence Labeling & Parsing',
        sourceType: 'textbook',
        year: 2024,
        url: 'https://web.stanford.edu/~jurafsky/slp3/',
        excerpt: 'Covers POS tagging, NER, CRFs, and neural syntactic parsing.',
      },
    ],
  },
  {
    id: 'e-nlp-tfidf-word2vec',
    source: 'nlp-tfidf-bow',
    target: 'word2vec',
    type: 'PRECEDES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Word2Vec replaced sparse, synonym-blind TF-IDF vectors with dense geometric meaning vectors where synonyms live close together.',
    evidence: [
      {
        id: 'ev-nlp-3',
        title: 'Efficient Estimation of Word Representations in Vector Space (Mikolov et al.)',
        sourceType: 'paper',
        year: 2013,
        identifier: 'arXiv:1301.3781',
        url: 'https://arxiv.org/abs/1301.3781',
        excerpt: 'Demonstrates dense continuous word embeddings capturing semantic and syntactic analogies.',
      },
    ],
  },
  {
    id: 'e-nlp-seq2seq-lstm',
    source: 'lstm',
    target: 'nlp-seq2seq-beam',
    type: 'BUILT_ON',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Seq2Seq stacked an LSTM Encoder and LSTM Decoder to perform end-to-end neural machine translation—and its bottleneck inspired Attention!',
    evidence: [
      {
        id: 'ev-nlp-4',
        title: 'Sequence to Sequence Learning with Neural Networks (Sutskever, Vinyals & Le, NeurIPS 2014)',
        sourceType: 'paper',
        year: 2014,
        identifier: 'arXiv:1409.3215',
        url: 'https://arxiv.org/abs/1409.3215',
        excerpt: 'Maps variable-length input sequences to variable-length output sequences with multi-layer LSTMs.',
      },
    ],
  },
  {
    id: 'e-nlp-seq2seq-attention',
    source: 'nlp-seq2seq-beam',
    target: 'attention-mechanism',
    type: 'PRECEDES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Bahdanau Attention (2014) was invented specifically to fix Seq2Seq’s single-vector bottleneck during long-sentence translation.',
    evidence: [
      {
        id: 'ev-nlp-5',
        title: 'Neural Machine Translation by Jointly Learning to Align and Translate (ICLR 2015)',
        sourceType: 'paper',
        year: 2014,
        identifier: 'arXiv:1409.0473',
        url: 'https://arxiv.org/abs/1409.0473',
        excerpt: 'Allows a Seq2Seq decoder to attend softly over all source encoder states at each step.',
      },
    ],
  },
  {
    id: 'e-nlp-tfidf-rag',
    source: 'nlp-tfidf-bow',
    target: 'rag',
    type: 'USES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Production RAG systems combine classical BM25/TF-IDF lexical matching with dense neural embeddings for maximum factual recall.',
    evidence: [
      {
        id: 'ev-nlp-6',
        title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (Lewis et al., NeurIPS 2020)',
        sourceType: 'paper',
        year: 2020,
        identifier: 'arXiv:2005.11401',
        url: 'https://arxiv.org/abs/2005.11401',
        excerpt: 'Compares and combines neural dense retrieval with classical BM25 lexical search.',
      },
    ],
  },
  {
    id: 'e-nlp-whisper-bridge',
    source: 'aud-asr-whisper',
    target: 'tokenization',
    type: 'APPLIED_TO',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Whisper outputs subword BPE text tokens directly from audio spectrograms—bridging Speech Processing seamlessly into Text NLP & LLMs.',
    evidence: [
      {
        id: 'ev-nlp-7',
        title: 'Robust Speech Recognition via Large-Scale Weak Supervision (Whisper)',
        sourceType: 'paper',
        year: 2022,
        identifier: 'arXiv:2212.04356',
        url: 'https://arxiv.org/abs/2212.04356',
        excerpt: 'Uses the GPT-2 byte-level BPE tokenizer directly inside its speech-to-text decoder.',
      },
    ],
  },
];
