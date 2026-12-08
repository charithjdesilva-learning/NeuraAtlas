import { KnowledgeEdge, KnowledgeNode } from '../types/knowledge';

/**
 * 3rd Atlas: GPU & AI Hardware — How Massively Parallel Silicon
 * Transformed Image Processing & Ignited the Modern AI Explosion.
 */
export const GPU_COMPUTE_NODES: KnowledgeNode[] = [
  {
    id: 'gpu-cpu-vs-gpu',
    label: 'CPU vs. GPU Architecture',
    shortLabel: 'CPU vs. GPU',
    category: 'field',
    domains: ['gpu-hardware', 'foundations'],
    atlases: ['gpu-compute'],
    year: 1999,
    puzzleTier: 0,
    isGpuStarter: true,
    interactiveLab: 'gpu-parallel-lab',
    tagline: 'Few ultra-fast sequential CPU cores vs. thousands of parallel GPU cores built for massive throughput.',
    beginnerSummary:
      'A CPU is like 8 PhD chefs who can each cook complex, unpredictable recipes one step at a time very fast. A GPU is like 10,000 kitchen assistants who each chop one carrot at the exact same instant. When you need to apply math to 2 million image pixels or 10 billion neural weights at once, 10,000 workers crush 8 chefs.',
    technicalSummary:
      'CPUs dedicate most silicon area to branch prediction, out-of-order execution, and large low-latency caches to minimize single-thread latency. GPUs strip away complex control logic to pack thousands of lightweight ALU cores (SIMT/SIMD) and ultra-wide memory buses, maximizing aggregate arithmetic throughput (FLOP/s) and memory bandwidth (TB/s) for data-parallel workloads.',
    analogy:
      'A sports car (CPU) delivers 1 passenger across town fastest (low latency). A 10-car freight train (GPU) takes slightly longer to start, but moves 5,000 tons in one trip (massive throughput).',
    whyItExists:
      'Rendering 3D video games required computing color and lighting for millions of independent pixels 60 times every second—a workload CPUs simply could not keep up with.',
    realWorldExample:
      'A modern desktop CPU has ~16 cores; an NVIDIA RTX 4090 has 16,384 CUDA cores, and an H100 data-center GPU delivers nearly 2,000 TFLOPS of AI matrix math.',
    prerequisites: [],
    technical: {
      formula: 'S_{\\text{Amdahl}}(N) = \\frac{1}{(1 - p) + \\frac{p}{N}}',
      formulaCaption:
        'Amdahl’s Law: when the parallelizable fraction p approaches 1 (as in image pixels and matrix multiplication), scaling core count N yields massive speedup.',
      pseudocode: `// CPU: sequential loop over 2,073,600 pixels
for pixel in 0..2073600:
  out[pixel] = brighten(img[pixel])

// GPU: launch 2,073,600 lightweight threads simultaneously
__global__ void brighten_kernel(img, out):
  idx = blockIdx.x * blockDim.x + threadIdx.x
  out[idx] = brighten(img[idx])`,
      keyProperties: [
        'CPU optimizes single-thread latency (complex branching & OS logic)',
        'GPU optimizes massive data-parallel throughput across thousands of threads',
        'Hides memory latency by instantly switching between thousands of active threads',
      ],
      limitations: [
        'Branch divergence (if/else paths going different ways) slows GPU warps down',
        'PCIe host-to-device data transfers can bottleneck tiny workloads',
      ],
    },
    history: [
      { year: 1999, title: 'NVIDIA GeForce 256', detail: 'Coined the term "GPU" with dedicated hardware transform & lighting pipelines.' },
      { year: 2006, title: 'Unified Shader Architecture & CUDA', detail: 'GPUs became programmable general-purpose parallel engines.' },
      { year: 2012, title: 'AlexNet GPU Breakthrough', detail: 'Training CNNs on two consumer gaming GPUs launched the deep learning boom.' },
    ],
    learningObjectives: [
      'Contrast latency-oriented CPU silicon with throughput-oriented GPU silicon',
      'Identify why both image pixels and neural layers are naturally data-parallel',
    ],
    quiz: {
      prompt: 'Why does a GPU beat a CPU by 50×–500× on image filtering and neural network training?',
      options: [
        'Each individual GPU core runs at 500 GHz clock speed',
        'GPUs pack thousands of parallel cores and wide memory buses to compute millions of independent pixels or weights simultaneously',
        'GPUs skip floating-point arithmetic completely',
      ],
      correctIndex: 1,
      explanation: 'Individual GPU cores are actually slower than CPU cores, but running thousands in parallel delivers enormous aggregate throughput.',
    },
  },

  {
    id: 'gpu-parallel-pixels',
    label: 'Pixel Shaders & Parallel Vision',
    shortLabel: 'Pixel Shaders',
    category: 'concept',
    domains: ['gpu-hardware', 'image-processing', 'computer-vision'],
    atlases: ['gpu-compute'],
    year: 2001,
    puzzleTier: 0,
    isGpuStarter: true,
    interactiveLab: 'gpu-parallel-lab',
    tagline: 'How 3D graphics shaders proved millions of independent image pixels can be filtered in one instant.',
    beginnerSummary:
      'In an image, brightening pixel (10, 20) does not depend on pixel (500, 800). Video game engineers built "pixel shaders" — tiny programs that run on every pixel of the screen at once. Image processing scientists quickly realized those exact gaming shaders could run blurs, Sobel edges, and color transforms in real time at 120 FPS!',
    technicalSummary:
      'Programmable fragment (pixel) shaders exposed SIMD parallel execution over 2D texture arrays with hardware-accelerated bilinear interpolation and texture caching. Before CUDA existed, early GPGPU pioneers disguised matrix math and 2D image convolutions as OpenGL/DirectX texture-rendering passes.',
    analogy:
      'Instead of one painter coloring a mosaic tile-by-tile, give a tiny paintbrush with the exact same rule to 2 million painters—one standing over every pixel.',
    whyItExists:
      'Bridged 3D computer graphics directly into real-time Image Processing and inspired general-purpose GPU computing (GPGPU).',
    realWorldExample:
      'Every smartphone camera portrait blur, HDR merge, Instagram filter, and OpenCV GPU pipeline runs as parallel pixel/compute shaders on the mobile GPU.',
    prerequisites: ['gpu-cpu-vs-gpu'],
    technical: {
      formula: 'I_{\\text{out}}(x, y) = f_{\\text{shader}}\\big(\\{I_{\\text{in}}(x+i, y+j)\\}_{i,j \\in [-k,k]}\\big) \\quad \\forall (x,y) \\text{ in parallel}',
      formulaCaption: 'Each GPU thread computes one output pixel (x, y) independently using its local texture neighborhood.',
      keyProperties: [
        'Zero data dependency between output pixels ("embarrassingly parallel")',
        '2D texture caches optimize spatial locality for 3×3 and 5×5 image filters',
        'Directly motivated general-purpose GPU programming (CUDA & OpenCL)',
      ],
      limitations: [
        'Early graphics APIs forced scientists to hack math into RGBA textures',
        'Global operations (like sorting or full histograms) need atomic synchronization',
      ],
    },
    history: [
      { year: 2001, title: 'Programmable Shaders (GeForce 3 / DirectX 8)', detail: 'Developers could finally write custom per-pixel math programs.' },
      { year: 2003, title: 'Early GPGPU Matrix & Vision Papers', detail: 'Researchers mapped 2D convolutions and linear algebra onto OpenGL fragment shaders.' },
    ],
    learningObjectives: [
      'Understand why image processing is the original "embarrassingly parallel" GPU workload',
      'See how graphics shaders directly birthed GPGPU and deep learning compute',
    ],
    quiz: {
      prompt: 'What property of image filtering makes it "embarrassingly parallel" on a GPU?',
      options: [
        'Every output pixel can be computed independently without waiting for other output pixels',
        'Images always have fewer than 100 pixels',
        'Pixels can only be black or white',
      ],
      correctIndex: 0,
      explanation: 'Because each output pixel depends only on read-only input neighbors, thousands of GPU threads compute them simultaneously.',
    },
  },

  {
    id: 'gpu-cuda-simt',
    label: 'CUDA, Warps & SIMT Threads',
    shortLabel: 'CUDA & SIMT',
    category: 'algorithm',
    domains: ['gpu-hardware', 'deep-learning', 'image-processing'],
    atlases: ['gpu-compute'],
    year: 2006,
    puzzleTier: 1,
    isGpuStarter: true,
    interactiveLab: 'gpu-parallel-lab',
    tagline: 'NVIDIA’s software-hardware bridge that unlocked GPU supercomputing for C++, Python, OpenCV & PyTorch.',
    beginnerSummary:
      'Before 2006, using a GPU for math meant tricking a video game graphics API. CUDA changed history by letting programmers write normal functions ("kernels") that launch millions of threads organized into neat 32-thread teams called "warps" across the chip’s Streaming Multiprocessors (SMs).',
    technicalSummary:
      'CUDA introduced the Single Instruction, Multiple Threads (SIMT) execution model. Work is partitioned into a Grid of Thread Blocks scheduled onto Streaming Multiprocessors (SMs). Threads execute in lockstep groups of 32 (warps); zero-overhead hardware warp scheduling hides DRAM latency by switching warps whenever one stalls on memory.',
    analogy:
      'Think of a GPU as a factory with 100 rooms (SMs). Each room has squads of 32 synchronized workers (warps) following the exact same instruction on different boxes of data.',
    whyItExists:
      'Eliminated the need to disguise scientific math as 3D triangles, creating the ecosystem (cuBLAS, cuDNN, cuFFT, PyTorch, TensorFlow) that made deep learning practical.',
    realWorldExample:
      'When you call tensor.to("cuda") in PyTorch or cv2.cuda.GaussianFilter in OpenCV, CUDA kernels execute your math across thousands of SIMT threads.',
    prerequisites: ['gpu-cpu-vs-gpu', 'gpu-parallel-pixels'],
    technical: {
      formula: '\\text{Total Threads} = N_{\\text{blocks}} \\times N_{\\text{threads/block}}, \\quad N_{\\text{warps}} = \\left\\lceil \\frac{N_{\\text{threads/block}}}{32} \\right\\rceil',
      formulaCaption: 'CUDA schedules thread blocks onto SMs in 32-thread SIMT warps for lockstep parallel execution.',
      pseudocode: `// Launching a 2D Image/Matrix Kernel in CUDA
dim3 block(16, 16); // 256 threads (8 warps) per block
dim3 grid((W + 15) / 16, (H + 15) / 16);
conv2d_kernel<<<grid, block>>>(d_input, d_kernel, d_output, W, H);`,
      keyProperties: [
        'Threads within a block cooperate via ultra-fast on-chip Shared Memory (SRAM)',
        'Hardware warp schedulers hide global memory stalls with zero context-switch cost',
        'Powers cuBLAS (matrices), cuDNN (CNNs/Transformers), and cuFFT (image Fourier)',
      ],
      limitations: [
        'Vendor lock-in to NVIDIA (driving open alternatives like AMD ROCm, Triton, WebGPU, and Metal)',
        'Uncoalesced random memory accesses destroy warp efficiency',
      ],
    },
    history: [
      { year: 2006, title: 'CUDA 1.0 & GeForce 8800 GTX', detail: 'First unified-shader GPU built specifically to run C-like general compute kernels.' },
      { year: 2021, title: 'OpenAI Triton', detail: 'Python-level GPU kernel language making tiled SRAM programming accessible without raw CUDA C++.' },
    ],
    learningObjectives: [
      'Understand Grids, Thread Blocks, SMs, and 32-thread SIMT warps',
      'Explain why CUDA became the software foundation of modern AI & GPU vision',
    ],
    quiz: {
      prompt: 'How does a CUDA GPU keep its cores busy when one group of threads waits for slow VRAM memory?',
      options: [
        'It pauses the entire chip until the data arrives',
        'The hardware warp scheduler instantly switches to another ready 32-thread warp with zero overhead',
        'It sends the job back to the CPU',
      ],
      correctIndex: 1,
      explanation: 'Keeping thousands of threads resident in registers lets SMs swap warps every clock cycle to hide memory latency.',
    },
  },

  {
    id: 'gpu-memory-hierarchy',
    label: 'VRAM, HBM & The Memory Wall',
    shortLabel: 'HBM & SRAM Wall',
    category: 'concept',
    domains: ['gpu-hardware', 'deep-learning'],
    atlases: ['gpu-compute'],
    year: 2015,
    puzzleTier: 1,
    isGpuStarter: true,
    tagline: 'Compute is blazingly fast—the real bottleneck in modern AI is moving numbers between VRAM (HBM) and on-chip SRAM.',
    beginnerSummary:
      'Imagine a chef who can chop 1,000 vegetables per second, but has to walk 100 meters to the warehouse for every single carrot. Modern GPUs have the same problem: their math cores are so fast that waiting for weights and pixels to travel from main GPU memory (HBM/VRAM) to the tiny super-fast desk right next to the cores (SRAM) is the #1 bottleneck!',
    technicalSummary:
      'GPU performance obeys the Roofline Model: an operation is either compute-bound (high Arithmetic Intensity, FLOPs/byte) or memory-bandwidth-bound (low FLOPs/byte). On an H100, on-chip SRAM runs at ~33 TB/s (tiny ~50 MB total) while stacked High Bandwidth Memory (HBM3) runs at ~3.35 TB/s (80 GB). Tiling data in SRAM and fusing kernels turns slow memory-bound ops into fast compute-bound ops.',
    analogy:
      'Registers = numbers in your hands; Shared SRAM = workbench right in front of you (tiny, lightning fast); HBM VRAM = giant warehouse across the street (huge, slower to fetch).',
    whyItExists:
      'Explains why HBM3 memory bandwidth costs so much on AI GPUs and why algorithms like FlashAttention and kernel fusion create massive real-world speedups without reducing FLOPs.',
    realWorldExample:
      'An element-wise ReLU or Softmax spends >95% of its time moving tensors from HBM rather than computing math—so compilers (torch.compile) fuse them into one SRAM pass.',
    prerequisites: ['gpu-cuda-simt'],
    technical: {
      formula: '\\text{Attainable Perf} = \\min\\!\\big(\\text{Peak FLOP/s},\\; \\text{Bandwidth} \\times \\underbrace{\\frac{\\text{FLOPs}}{\\text{Bytes Moved}}}_{\\text{Arithmetic Intensity } I}\\big)',
      formulaCaption: 'The Roofline Model: if Arithmetic Intensity I is below the hardware ridge point, your GPU cores sit idle waiting on VRAM.',
      keyProperties: [
        'HBM stacks DRAM dies vertically on silicon interposers for multi-TB/s bandwidth',
        'Shared SRAM tiling reuses loaded image patches and matrix tiles dozens of times',
        'Kernel fusion eliminates redundant round-trips to HBM VRAM',
      ],
      limitations: [
        'Memory bandwidth has grown ~5× slower than raw GPU FLOPs over the past decade ("Memory Wall")',
        'VRAM capacity limits max model size, image resolution, and batch size',
      ],
    },
    history: [
      { year: 2009, title: 'Roofline Performance Model (Williams et al.)', detail: 'Unified compute ceilings and memory bandwidth ceilings into one clear visual law.' },
      { year: 2016, title: 'HBM2 on NVIDIA P100', detail: '3D-stacked High Bandwidth Memory tripled GPU memory bandwidth for deep learning.' },
    ],
    learningObjectives: [
      'Distinguish compute-bound vs. memory-bandwidth-bound AI & vision operations',
      'Explain the SRAM vs. HBM speed-capacity tradeoff using the Roofline Model',
    ],
    quiz: {
      prompt: 'According to the Roofline Model, why does kernel fusion (combining operations in on-chip SRAM) speed up PyTorch models?',
      options: [
        'It avoids repeatedly reading and writing intermediate tensors to slower HBM VRAM',
        'It deletes half the model weights',
        'It lowers the GPU clock frequency',
      ],
      correctIndex: 0,
      explanation: 'Keeping intermediate values in ultra-fast SRAM/registers drastically reduces HBM memory traffic, lifting memory-bound ops toward peak compute.',
    },
  },

  {
    id: 'gpu-gemm-matrices',
    label: 'Matrix Multiplication (GEMM) Engine',
    shortLabel: 'GEMM Matrices',
    category: 'algorithm',
    domains: ['gpu-hardware', 'deep-learning', 'foundations'],
    atlases: ['gpu-compute'],
    year: 2007,
    puzzleTier: 1,
    isGpuStarter: true,
    interactiveLab: 'gpu-parallel-lab',
    tagline: 'The single mathematical operation (C = A·B + C) behind 90% of neural networks, convolutions, and Transformers.',
    beginnerSummary:
      'Every linear layer in an MLP, every Q/K/V projection in a Transformer, and even 2D image convolutions can be rewritten as one universal operation: multiplying two big grids of numbers (GEMM — General Matrix Multiply). Because each output number reuses loaded rows and columns hundreds of times, GEMM achieves extraordinarily high efficiency on GPUs!',
    technicalSummary:
      'Multiplying an M×K matrix by a K×N matrix requires 2MNK FLOPs but only loads MK + KN elements, giving O(N) arithmetic intensity. GPU libraries like cuBLAS partition A and B into small tiles (e.g., 128×128) loaded into Shared SRAM and registers so each byte fetched from HBM feeds dozens of fused multiply-accumulate (FMA) instructions.',
    analogy:
      'Buying groceries in bulk (loading a matrix tile into SRAM once) and cooking 100 meals from it before making another trip to the store.',
    whyItExists:
      'Unified neural network compute around one hardware-friendly primitive—allowing silicon architects to build specialized matrix accelerators (Tensor Cores & TPUs).',
    realWorldExample:
      'Over 90% of GPU cycles during GPT, ResNet, and Stable Diffusion training are spent inside tiled GEMM kernels.',
    prerequisites: ['gpu-cuda-simt', 'gpu-memory-hierarchy'],
    technical: {
      formula: 'C_{i,j} = \\sum_{k=1}^{K} A_{i,k} B_{k,j} \\quad \\Longrightarrow \\quad \\text{FLOPs} = 2MNK,\\; I \\approx \\frac{2MNK}{2(MK+KN+MN)}',
      formulaCaption: 'Larger batch sizes and hidden dimensions raise Arithmetic Intensity I, pushing GEMM cleanly into the compute-bound peak of the GPU.',
      keyProperties: [
        'High data reuse makes GEMM naturally compute-bound at large matrix dimensions',
        'Shared-memory blocking minimizes slow HBM traffic by 10×–30×',
        'Powers both forward inference and backward gradient computation (A^T·dC and dC·B^T)',
      ],
      limitations: [
        'Small batch sizes (batch = 1 LLM decoding) collapse GEMM into memory-bound GEMV',
        'Sparse irregular matrices underutilize dense tiled GEMM units',
      ],
    },
    history: [
      { year: 1979, title: 'BLAS / Level-3 GEMM Standard', detail: 'Established dense matrix multiplication as the core building block of scientific supercomputing.' },
      { year: 2007, title: 'cuBLAS on CUDA', detail: 'Delivered tiled GPU matrix multiplications orders of magnitude faster than CPU BLAS.' },
    ],
    learningObjectives: [
      'Understand why large matrix multiplication achieves peak GPU utilization',
      'See why deep learning architectures evolved to maximize dense GEMM operations',
    ],
    quiz: {
      prompt: 'Why is large Matrix Multiplication (GEMM) so much more GPU-efficient than element-wise addition?',
      options: [
        'GEMM uses no memory at all',
        'Each number loaded from VRAM is reused across many multiply-add operations (high Arithmetic Intensity)',
        'GPUs cannot perform addition',
      ],
      correctIndex: 1,
      explanation: 'High data reuse inside SRAM tiles lets GEMM saturate the GPU’s thousands of math cores instead of stalling on VRAM bandwidth.',
    },
  },

  {
    id: 'gpu-im2col-conv',
    label: 'GPU 2D Convolution & im2col / cuDNN',
    shortLabel: 'im2col & cuDNN',
    category: 'algorithm',
    domains: ['gpu-hardware', 'image-processing', 'computer-vision', 'deep-learning'],
    atlases: ['gpu-compute'],
    year: 2014,
    puzzleTier: 2,
    isGpuStarter: true,
    interactiveLab: 'gpu-parallel-lab',
    tagline: 'The exact mathematical bridge turning classical 2D image convolution into blazing-fast GPU matrix multiplication.',
    beginnerSummary:
      'How do GPUs run 2D image filters and CNN layers 100× faster? Using a brilliant trick called im2col ("image to columns"): each 3×3 image patch is flattened into a column of a big matrix, and all the filter kernels are stacked into another matrix. Suddenly, sliding 2D image filters becomes ONE giant GPU matrix multiplication (GEMM)!',
    technicalSummary:
      'Direct nested-loop 2D convolution suffers from strided memory access and low register reuse. cuDNN implements implicit GEMM (on-the-fly im2col tiling in SRAM without materializing the expanded matrix in VRAM), Winograd minimal filtering (cutting 3×3 multiplications by 2.25×), and cuFFT frequency-domain convolution for large kernels.',
    analogy:
      'Instead of walking a 3×3 magnifying glass around a photo one step at a time, photocopy every overlapping 3×3 patch onto one spreadsheet and multiply the whole sheet in a single GPU blast.',
    whyItExists:
      'Directly bridged classical Image Processing (2D spatial convolution) with modern GPU Tensor Cores, making deep CNNs (ResNet, U-Net, YOLO) train in hours instead of months.',
    realWorldExample:
      'Every Conv2d layer in PyTorch and every real-time object detector (YOLO) or Stable Diffusion U-Net calls cuDNN’s implicit-GEMM / Winograd GPU kernels under the hood.',
    prerequisites: ['gpu-parallel-pixels', 'gpu-gemm-matrices'],
    technical: {
      formula: 'Y = W_{\\text{filters}} \\cdot \\text{im2col}(X) \\quad \\text{where } W \\in \\mathbb{R}^{C_{\\text{out}} \\times (C_{\\text{in}} k^2)},\\; \\text{im2col}(X) \\in \\mathbb{R}^{(C_{\\text{in}} k^2) \\times (H_{\\text{out}} W_{\\text{out}})}',
      formulaCaption: 'im2col reformulates 2D spatial image convolution as a single dense GEMM executed at peak Tensor Core speed.',
      pseudocode: `// Implicit GEMM Conv2D (cuDNN style)
// 1. Tile output spatial positions (H_out * W_out) & channels C_out
// 2. Load overlapping input image patch into fast Shared SRAM
// 3. Multiply patch tile x kernel weights on Tensor Cores
// 4. Fuse Bias + ReLU before writing back to VRAM once!`,
      keyProperties: [
        'Bridges classical 2D Image Processing directly into GPU GEMM & Tensor Cores',
        'Implicit GEMM computes patch indexing in registers with zero extra VRAM bloat',
        'Winograd & FFT backends pick the mathematically fastest path per kernel size',
      ],
      limitations: [
        'Naive explicit im2col increases memory footprint by k² (9× for 3×3 kernels)',
        'Depthwise separable convolutions have lower arithmetic intensity than dense Conv2D',
      ],
    },
    history: [
      { year: 2006, title: 'Chellapilla et al. — High-Performance CNNs via GEMM', detail: 'First demonstrated unrolling 2D image patches into BLAS GEMM.' },
      { year: 2014, title: 'NVIDIA cuDNN Library', detail: 'Standardized implicit GEMM, Winograd, and fused GPU kernels across all deep learning frameworks.' },
    ],
    learningObjectives: [
      'Explain how im2col bridges classical 2D Image Processing and GPU Matrix Multiplication',
      'Understand why cuDNN made deep convolutional vision networks orders of magnitude faster',
    ],
    quiz: {
      prompt: 'How does im2col / cuDNN accelerate 2D image convolution on modern GPUs?',
      options: [
        'By converting overlapping 2D image patches and filter kernels into a single dense matrix multiplication (GEMM)',
        'By shrinking every image down to 2×2 pixels first',
        'By running each filter sequentially on the CPU',
      ],
      correctIndex: 0,
      explanation: 'Turning 2D sliding-window patches into matrix columns allows convolutions to run at peak GPU GEMM & Tensor Core utilization.',
    },
  },

  {
    id: 'gpu-tensor-cores',
    label: 'Tensor Cores & Systolic Arrays',
    shortLabel: 'Tensor Cores',
    category: 'architecture',
    domains: ['gpu-hardware', 'deep-learning', 'generative-ai'],
    atlases: ['gpu-compute'],
    year: 2017,
    puzzleTier: 2,
    isGpuStarter: true,
    interactiveLab: 'gpu-parallel-lab',
    tagline: 'Specialized silicon matrix engines (NVIDIA Tensor Cores & Google TPUs) that multiply whole tiles in ONE clock cycle.',
    beginnerSummary:
      'Normal GPU cores multiply two numbers at a time (a × b + c). In 2017, hardware engineers noticed AI spends almost all its time multiplying matrices—so they etched dedicated mini-matrix calculators straight into silicon! One Tensor Core multiplies an entire 4×4 matrix block in a single clock tick, delivering a sudden 10×–30× explosion in AI speed.',
    technicalSummary:
      'NVIDIA Tensor Cores execute warp-level Matrix Multiply-Accumulate (MMA/WGMMA) instructions ($D = A \\cdot B + C$) on FP16/BF16/FP8/FP4 tiles in hardware, while Google’s TPU uses a massive 128×128 or 256×256 Systolic Array (MXU) where weights stay stationary and activations rhythmically flow across multipliers without touching memory.',
    analogy:
      'Upgrading from a single-lane cash register (scalar ALU) to an automated factory stamp press that computes an entire 16-number matrix tile in one thump.',
    whyItExists:
      'As Moore’s Law slowed for general-purpose CPUs, domain-specific matrix silicon kept AI compute doubling every ~6–12 months—making GPT-4, ViT, and Stable Diffusion economically trainable.',
    realWorldExample:
      'NVIDIA Volta (V100), Ampere (A100), Hopper (H100), Blackwell (B200), Apple Neural Engine, and Google TPU v5p/Trillium all center on dedicated matrix hardware.',
    prerequisites: ['gpu-gemm-matrices'],
    technical: {
      formula: 'D_{4\\times 4} = A_{4\\times 4}^{\\text{FP16/FP8}} \\cdot B_{4\\times 4}^{\\text{FP16/FP8}} + C_{4\\times 4}^{\\text{FP32}}',
      formulaCaption: 'A single Tensor Core instruction executes 64 FMA ops (128 FLOPs) with mixed-precision inputs and FP32 accumulation.',
      keyProperties: [
        '10×–30× higher FLOPs/watt than standard FP32 CUDA cores',
        'Systolic arrays minimize register reads by passing partial sums directly between neighbor multipliers',
        'Directly rewards architectures built on dense matrix blocks (Transformers, ViT, modern ConvNets)',
      ],
      limitations: [
        'Requires tensor dimensions aligned to multiples of 8 or 16 for peak utilization',
        'Cannot accelerate irregular control-flow logic or scalar CPU algorithms',
      ],
    },
    history: [
      { year: 2016, title: 'Google TPU v1 Deployed', detail: '256×256 systolic array achieved 15×–30× speedup over CPUs/GPUs on neural inference.' },
      { year: 2017, title: 'NVIDIA Volta V100 Tensor Cores', detail: 'Brought dedicated matrix-multiply units directly inside mainstream AI GPUs.' },
      { year: 2022, title: 'Hopper H100 Transformer Engine', detail: 'Added native FP8 Tensor Cores dynamically tuned for Transformer layers.' },
    ],
    learningObjectives: [
      'Explain why specialized matrix silicon beat Moore’s Law for AI compute',
      'Compare GPU Tensor Cores with TPU Systolic Arrays',
    ],
    quiz: {
      prompt: 'What key operation do NVIDIA Tensor Cores and Google TPU systolic arrays accelerate directly in hardware?',
      options: [
        'File compression and web browsing',
        'Whole-tile Matrix Multiply-Accumulate (D = A·B + C) in a single cycle',
        'Sequential single-threaded if/else branching',
      ],
      correctIndex: 1,
      explanation: 'Dedicated matrix-tile circuits deliver an order-of-magnitude leap in FLOPs per watt compared to scalar arithmetic units.',
    },
  },

  {
    id: 'gpu-mixed-precision',
    label: 'Mixed Precision & Quantization',
    shortLabel: 'FP16 / BF16 / FP8',
    category: 'algorithm',
    domains: ['gpu-hardware', 'deep-learning', 'generative-ai'],
    atlases: ['gpu-compute'],
    year: 2018,
    puzzleTier: 2,
    isGpuStarter: true,
    interactiveLab: 'gpu-parallel-lab',
    tagline: 'Using 16-bit (FP16/BF16) and 8-bit/4-bit numbers to double VRAM capacity and quadruple GPU speed.',
    beginnerSummary:
      'Scientific simulations need 32-bit or 64-bit decimal precision (like 3.14159265). Neural networks and images are surprisingly noise-tolerant—they rarely care about the 7th decimal place! Shrinking weights from 32 bits down to 16 bits (BF16/FP16) or 8/4 bits (quantization) cuts memory traffic in HALF and unlocks 4×–8× faster Tensor Cores!',
    technicalSummary:
      'Mixed-precision training stores master weights and accumulations in FP32 for numerical stability while executing forward/backward GEMMs in FP16 (with dynamic loss scaling) or BF16 (same 8-bit exponent range as FP32, preventing overflow). Post-training quantization (INT8, FP8, INT4/AWQ/GGUF) compresses models so 70B LLMs and Stable Diffusion fit onto consumer GPUs.',
    analogy:
      'Measuring room furniture to the nearest millimeter instead of nearest nanometer—you pack twice as much in the moving truck and finish 4× faster with zero visible difference.',
    whyItExists:
      'Attacks BOTH sides of the Roofline simultaneously: halves HBM memory bytes moved AND multiplies peak Tensor Core FLOP/s.',
    realWorldExample:
      'Running Stable Diffusion in FP16 halves VRAM from ~10 GB to ~4.5 GB and triples image generation speed; INT4 quantization lets you run a 70B LLM on a single workstation.',
    prerequisites: ['gpu-memory-hierarchy', 'gpu-tensor-cores'],
    technical: {
      formula: '\\text{BF16}: 1\\text{ sign} + 8\\text{ exp} + 7\\text{ mantissa} \\quad\\text{vs.}\\quad \\text{FP16}: 1\\text{ sign} + 5\\text{ exp} + 10\\text{ mantissa}',
      formulaCaption: 'Brain Float 16 (BF16) preserves FP32’s huge dynamic range (8 exponent bits), preventing gradient overflow during deep training.',
      keyProperties: [
        '2×–4× lower VRAM footprint and memory bandwidth consumption',
        'Unlocks 4×–16× higher peak TFLOPS on Tensor Cores (BF16/FP8/FP4)',
        'Quantization enables local LLM & vision inference on laptops and edge GPUs',
      ],
      limitations: [
        'FP16 narrow exponent can underflow tiny gradients without dynamic loss scaling',
        'Extreme quantization (2–4 bits) requires careful calibration to avoid accuracy drops',
      ],
    },
    history: [
      { year: 2018, title: 'Mixed Precision Training (Micikevicius et al.)', detail: 'Showed FP16 + FP32 master weights match full FP32 accuracy across CNNs and NLP.' },
      { year: 2022, title: 'LLM.int8() & FP8 Transformer Engine', detail: 'Brought reliable 8-bit and 4-bit inference/training to billion-parameter models.' },
    ],
    learningObjectives: [
      'Understand why BF16 beats FP16 for stable large-model training',
      'See how lower bit-width improves both VRAM capacity and Tensor Core speed',
    ],
    quiz: {
      prompt: 'Why did Google Brain invent BF16 (Brain Float 16) instead of only using standard IEEE FP16 for deep learning?',
      options: [
        'BF16 keeps the same 8-bit exponent range as FP32, preventing gradients from overflowing or underflowing',
        'BF16 uses 64 bits per number',
        'BF16 only works for grayscale images',
      ],
      correctIndex: 0,
      explanation: 'Neural networks care far more about dynamic range (exponent bits) than fine mantissa decimals, making BF16 dramatically easier to train.',
    },
  },

  {
    id: 'gpu-flash-attention',
    label: 'FlashAttention & IO-Aware Tiling',
    shortLabel: 'FlashAttention',
    category: 'algorithm',
    domains: ['gpu-hardware', 'deep-learning', 'nlp'],
    atlases: ['gpu-compute'],
    year: 2022,
    puzzleTier: 3,
    isGpuStarter: true,
    interactiveLab: 'gpu-parallel-lab',
    tagline: 'Hardware-aware SRAM tiling that made Transformer Self-Attention 3×–5× faster and unlocked 100K+ context windows.',
    beginnerSummary:
      'Standard Self-Attention creates a gigantic N×N score table in slow GPU VRAM—for 32,000 tokens, that single table eats gigabytes and makes the GPU wait endlessly on memory! FlashAttention never writes that huge table to VRAM at all: it streams tiny blocks of Q, K, and V straight into ultra-fast on-chip SRAM, updates Softmax online, and writes only the final answer.',
    technicalSummary:
      'FlashAttention (Tri Dao et al., 2022) partitions Q, K, V into SRAM-sized tiles and computes exact scaled dot-product attention in a single fused CUDA kernel using online safe-softmax rescaling. It reduces HBM memory footprint from O(N²) to O(N) and HBM IO from O(N² + Nd) to O(N² d² / M), yielding 2×–5× wall-clock speedups despite slightly more recomputation in the backward pass.',
    analogy:
      'Instead of printing a 10,000-page spreadsheet and walking it to the warehouse just to find the column averages, keep a running average on a sticky note right on your desk (SRAM).',
    whyItExists:
      'Proved that designing algorithms around GPU memory hierarchies (IO-awareness) unlocks bigger real-world leaps than just counting theoretical FLOPs.',
    realWorldExample:
      'Enabled 128K–1M+ token context windows in modern LLMs and dramatically accelerated high-resolution Vision Transformers and video diffusion models.',
    prerequisites: ['gpu-memory-hierarchy', 'self-attention'],
    technical: {
      formula: '\\text{HBM Accesses}: \\; O\\!\\left(N^2 + Nd\\right) \\;\\xrightarrow{\\text{FlashAttention}}\\; O\\!\\left(\\frac{N^2 d^2}{M_{\\text{SRAM}}}\\right), \\quad \\text{VRAM} = O(N)',
      formulaCaption: 'By tiling Q, K, V inside on-chip SRAM of size M, FlashAttention computes 100% exact attention with linear O(N) VRAM.',
      keyProperties: [
        'Mathematically 100% exact (no approximation loss)',
        'Cuts attention VRAM from quadratic O(N²) to linear O(N)',
        '2×–5× faster wall-clock speed on A100/H100 GPUs (FlashAttention-2 & -3 reach >75% peak FLOPs)',
      ],
      limitations: [
        'Must be re-engineered for each new GPU generation’s SRAM size & async copy instructions (TMA on Hopper)',
      ],
    },
    history: [
      { year: 2022, title: 'FlashAttention-1 (NeurIPS 2022)', detail: 'Introduced IO-aware online-softmax SRAM tiling for exact attention.' },
      { year: 2023, title: 'FlashAttention-2 & 3 (2023–2024)', detail: 'Optimized warp partitioning and Hopper FP8 asynchronous warp-group MMA.' },
    ],
    learningObjectives: [
      'Explain why standard Attention is bottlenecked by HBM VRAM rather than FLOPs',
      'Understand how online Softmax tiling in SRAM reduces attention memory from O(N²) to O(N)',
    ],
    quiz: {
      prompt: 'How does FlashAttention speed up Transformers so dramatically without changing the mathematical output?',
      options: [
        'It randomly drops 80% of tokens in the prompt',
        'It fuses Q·Kᵀ, online Softmax, and V multiplication inside fast on-chip SRAM so the huge N×N matrix is never written to slow HBM VRAM',
        'It moves attention computation to the CPU',
      ],
      correctIndex: 1,
      explanation: 'Eliminating quadratic HBM reads/writes removes the memory-bandwidth bottleneck while keeping the output mathematically identical.',
    },
  },

  {
    id: 'gpu-kv-cache-inference',
    label: 'KV Cache & LLM Inference Serving',
    shortLabel: 'KV Cache & Serving',
    category: 'architecture',
    domains: ['gpu-hardware', 'nlp', 'deep-learning'],
    atlases: ['gpu-compute'],
    year: 2023,
    puzzleTier: 3,
    isGpuStarter: true,
    tagline: 'Why generating tokens one-by-one hits the VRAM bandwidth ceiling—and how KV Caching & PagedAttention fix it.',
    beginnerSummary:
      'When an LLM writes a reply word-by-word, re-computing Keys and Values for the entire conversation on every new word would be painfully slow. Instead, GPUs save past Keys and Values in VRAM (the "KV Cache"). During generation, reading all model weights + KV Cache from HBM for just 1 new token makes speed depend almost purely on GPU memory bandwidth!',
    technicalSummary:
      'Autoregressive inference has two distinct hardware regimes: (1) Prefill processes all prompt tokens in parallel (compute-bound GEMM), while (2) Decode generates 1 token per step (memory-bandwidth-bound GEMV: tokens/s ≈ HBM Bandwidth / Active Weight Bytes). Continuous batching, Grouped-Query Attention (GQA), and PagedAttention (vLLM) eliminate KV Cache fragmentation to serve 10× more concurrent users.',
    analogy:
      'Reading a 500-page encyclopedia (loading model weights from VRAM) every single time you want to write ONE next word—unless you batch 32 readers together to share each page turn!',
    whyItExists:
      'Explains why consumer AI speed (tokens/sec) tracks GPU VRAM bandwidth (GB/s) closely and why VRAM size caps how many users or long documents a GPU can serve.',
    realWorldExample:
      'vLLM, TensorRT-LLM, and SGLang use PagedAttention + continuous batching + FP8 KV caches to serve millions of live chat requests per second.',
    prerequisites: ['gpu-memory-hierarchy', 'gpu-flash-attention', 'gpt-3'],
    technical: {
      formula: '\\text{Max Decode Speed} \\approx \\frac{\\text{GPU HBM Bandwidth (GB/s)}}{\\text{Model Weights (GB)} + \\text{KV Cache (GB)}}',
      formulaCaption: 'At batch size 1, token generation speed is governed directly by how fast VRAM can stream the model weights into the cores.',
      keyProperties: [
        'Prefill = compute-bound (parallel GEMM); Decode = memory-bandwidth-bound',
        'KV Cache avoids O(N²) redundant recomputation across generated tokens',
        'PagedAttention manages KV blocks like OS virtual memory pages (<4% waste)',
      ],
      limitations: [
        'Long contexts & large batches cause KV Cache to rival model weights in VRAM size',
      ],
    },
    history: [
      { year: 2023, title: 'vLLM & PagedAttention (Kwon et al., SOSP 2023)', detail: 'Eliminated 60–80% KV Cache VRAM waste via non-contiguous paged blocks.' },
      { year: 2023, title: 'Grouped-Query Attention (GQA) & Speculative Decoding', detail: 'Shrank KV Cache size 8× and turned memory-bound decode into batched verification.' },
    ],
    learningObjectives: [
      'Distinguish compute-bound Prefill from memory-bandwidth-bound Decode',
      'Estimate max LLM tokens/second from GPU VRAM bandwidth and model size',
    ],
    quiz: {
      prompt: 'For a single user generating text with a local LLM (batch size = 1), which GPU spec primarily limits tokens per second?',
      options: [
        'VRAM Memory Bandwidth (GB/s)',
        'Monitor refresh rate (Hz)',
        'RGB LED clock speed',
      ],
      correctIndex: 0,
      explanation: 'Every single generated token must stream all active model weights from VRAM into the compute cores, making decode memory-bandwidth-bound.',
    },
  },

  {
    id: 'gpu-distributed-clusters',
    label: 'NVLink, Tensor Parallelism & GPU Clusters',
    shortLabel: 'NVLink & Clusters',
    category: 'architecture',
    domains: ['gpu-hardware', 'deep-learning', 'generative-ai'],
    atlases: ['gpu-compute'],
    year: 2020,
    puzzleTier: 4,
    isGpuStarter: true,
    tagline: 'Wiring 8 to 100,000+ GPUs together with ultra-fast NVLink fabrics so they act as one giant super-brain.',
    beginnerSummary:
      'Frontier AI models have hundreds of billions of weights—far too big for one 80 GB GPU! Engineers link 8 GPUs inside one server via ultra-fast NVLink highways (900 GB/s—14× faster than PCIe) and connect thousands of servers over InfiniBand, splitting data, layers, and even individual matrix multiplies across the entire cluster.',
    technicalSummary:
      'Large-scale training combines 3D Parallelism: Data Parallelism (FSDP/ZeRO shards optimizer states and gradients across replicas via AllReduce), Tensor Parallelism (Megatron-LM splits single GEMM layers across NVLink-connected GPUs within a node), and Pipeline Parallelism (assigns layer stages across nodes). High-bisection NVLink + InfiniBand/RoCE fabrics keep GPUs above 50% Model FLOPs Utilization (MFU).',
    analogy:
      'An orchestra of 10,000 musicians connected by fiber-optic earpieces so every violin stays synchronized down to the microsecond.',
    whyItExists:
      'Broke the single-chip memory & power limit, enabling trillion-parameter training runs across datacenter-scale AI supercomputers.',
    realWorldExample:
      'Training GPT-4, Llama 3 (16,384 H100 GPUs), Gemini (TPU pods), and Sora video diffusion requires multi-thousand-accelerator clusters.',
    prerequisites: ['gpu-tensor-cores', 'gpu-mixed-precision'],
    technical: {
      formula: '\\text{Cluster Effective FLOPs} = N_{\\text{GPUs}} \\times \\text{Peak FLOP/s} \\times \\text{MFU} \\quad (\\text{typically } \\text{MFU} \\in [0.40, 0.60])',
      formulaCaption: 'Model FLOPs Utilization (MFU) measures what fraction of theoretical cluster peak survives network communication overhead.',
      keyProperties: [
        'NVLink enables 900–1,800 GB/s GPU-to-GPU bandwidth for intra-node Tensor Parallelism',
        'ZeRO / FSDP shards weights & optimizer states across GPUs to remove memory redundancy',
        'Overlapping communication (AllReduce/AllGather) with GEMM compute hides network latency',
      ],
      limitations: [
        'At 10,000+ GPUs, hardware faults happen daily and require automated checkpoint recovery',
        'Power & liquid cooling (100+ kW per rack) become primary physical constraints',
      ],
    },
    history: [
      { year: 2016, title: 'NVIDIA NVLink 1.0', detail: 'Replaced slow PCIe bottlenecks with direct high-speed GPU-to-GPU interconnects.' },
      { year: 2019, title: 'Megatron-LM & DeepSpeed ZeRO', detail: 'Defined Tensor Parallelism and sharded Data Parallelism for billion/trillion-parameter LLMs.' },
    ],
    learningObjectives: [
      'Differentiate Data Parallelism, Tensor Parallelism, and Pipeline Parallelism',
      'Understand why NVLink interconnect bandwidth matters as much as raw GPU FLOPs',
    ],
    quiz: {
      prompt: 'Why is Tensor Parallelism (splitting individual matrix multiplications) normally kept inside a single 8-GPU NVLink node rather than across slower Ethernet cables?',
      options: [
        'Because Tensor Parallelism requires ultra-low-latency AllReduce synchronization after every single layer',
        'Because Ethernet cannot transmit numbers',
        'Because Tensor Parallelism only uses CPUs',
      ],
      correctIndex: 0,
      explanation: 'Splitting a single layer’s GEMM requires synchronizing activations twice per Transformer layer, demanding NVLink’s 900+ GB/s bandwidth.',
    },
  },

  {
    id: 'gpu-compute-scaling',
    label: 'The GPU Compute Explosion & Bitter Lesson',
    shortLabel: 'Compute Boom',
    category: 'concept',
    domains: ['gpu-hardware', 'foundations', 'deep-learning'],
    atlases: ['gpu-compute'],
    year: 2019,
    puzzleTier: 4,
    isGpuStarter: true,
    tagline: 'Why 1980s neural math suddenly conquered vision & language once GPU compute grew by 1,000,000×.',
    beginnerSummary:
      'Here is the secret behind why AI seemed to "wake up overnight": Backpropagation was invented in 1986, CNNs in 1989, and LSTMs in 1997—but 1990s CPUs were a million times too slow to train them at scale! Once GPUs, CUDA, Tensor Cores, and clusters multiplied available FLOPs by 10⁶×, general learning algorithms that scale cleanly with compute suddenly crushed decades of hand-crafted rules.',
    technicalSummary:
      'Rich Sutton’s "The Bitter Lesson" (2019) observes that general methods leveraging massive parallel compute (learning + search) consistently outperform hand-engineered domain features over the long run. Between AlexNet (2012, ~10¹⁷ FLOPs) and frontier models (2024, ~10²⁵ FLOPs), training compute grew ~100,000,000×—driven by GPU silicon specialization, lower precision, and cluster scaling—directly unlocking emergent capabilities predicted by neural Scaling Laws.',
    analogy:
      'The blueprint for the jet engine existed on paper for decades, but it could not fly until metallurgy (GPUs & Tensor Cores) finally produced alloys strong enough to power it.',
    whyItExists:
      'Ties all three NeuraAtlas worlds together: explains how hardware silicon evolution directly reshaped both Image Processing (SIFT → CNN/ViT) and AI (small MLPs → frontier LLMs & Diffusion).',
    realWorldExample:
      'Hand-crafted SIFT/HOG features dominated vision until AlexNet on 2 GPUs (2012); today, scaling GPU compute drives multimodal models unifying vision, language, and reasoning.',
    prerequisites: ['gpu-tensor-cores', 'gpu-distributed-clusters', 'scaling-laws'],
    technical: {
      formula: 'C_{\\text{train}} \\approx 6 N_{\\text{params}} D_{\\text{tokens}}, \\quad L(C) \\propto C^{-\\alpha}',
      formulaCaption: 'As GPU clusters push training compute C up by orders of magnitude, validation loss L falls predictably as a power law.',
      keyProperties: [
        'Unifies hardware history (GPUs/TPUs) with algorithmic breakthroughs (CNNs, Transformers, Diffusion)',
        'Favors hardware-sympathetic architectures (dense GEMM + parallel attention) over sequential ones',
        'Explains the transition from hand-crafted Image Processing features to learned Vision Foundation Models',
      ],
      limitations: [
        'High-quality public human training data and datacenter electricity now rival raw FLOPs as bottlenecks',
      ],
    },
    history: [
      { year: 2012, title: 'AlexNet Spark (~0.005 PetaFLOP-days)', detail: 'Proved GPU-scaled neural networks beat hand-crafted vision pipelines.' },
      { year: 2019, title: 'Rich Sutton — "The Bitter Lesson"', detail: 'Articulated why general compute-scaling methods win over human-engineered heuristics.' },
      { year: 2020, title: 'Kaplan & Chinchilla Scaling Laws', detail: 'Quantified the smooth power-law relationship between GPU FLOPs, data, parameters, and intelligence.' },
    ],
    learningObjectives: [
      'Explain why 1980s neural network math needed 2010s–2020s GPU hardware to break through',
      'Connect GPU hardware growth directly to the shift from classical SIFT/HOG to CNNs, ViTs, and LLMs',
    ],
    quiz: {
      prompt: 'What is the core takeaway of Rich Sutton’s "The Bitter Lesson" (2019) regarding AI and hardware?',
      options: [
        'Hand-coded expert rules always beat learned models forever',
        'General methods that leverage massively scaling parallel compute consistently win over hand-engineered domain tricks',
        'Hardware improvements no longer affect AI performance',
      ],
      correctIndex: 1,
      explanation: 'Algorithms designed to absorb exponentially growing GPU compute (like CNNs, Transformers, and RL search) outscale hand-crafted heuristics.',
    },
  },

  // ================= LANDMARK HARDWARE & COMPUTE PAPERS =================
  {
    id: 'paper-alexnet-gpu-2012',
    label: 'AlexNet on Dual GPUs (Krizhevsky et al., 2012)',
    shortLabel: 'AlexNet GPU Paper',
    category: 'paper',
    domains: ['gpu-hardware', 'computer-vision', 'deep-learning', 'image-processing'],
    atlases: ['gpu-compute'],
    year: 2012,
    puzzleTier: 2,
    isGpuStarter: true,
    tagline: 'The 2012 watershed paper that used two 3GB gaming GPUs to trigger the modern deep learning revolution.',
    beginnerSummary:
      'In 2012, Alex Krizhevsky wrote custom CUDA kernels to split a deep Convolutional Neural Network across TWO consumer gaming GPUs (NVIDIA GTX 580s) in a bedroom PC. It crushed every classical hand-crafted Image Processing entry in the ImageNet competition by more than 10 percentage points—overnight convincing the entire world to buy GPUs for AI.',
    technicalSummary:
      'ImageNet Classification with Deep Convolutional Neural Networks (NeurIPS 2012) trained a 60M-parameter, 8-layer CNN on 1.2M images using highly optimized 2D CUDA convolution kernels, ReLU activations (6× faster than tanh), dropout, and 2-way model parallelism across two 3GB GTX 580 GPUs (5–6 days training).',
    analogy:
      'The Kitty Hawk flight of GPU AI—two consumer gaming graphics cards proved deep learning could fly.',
    whyItExists:
      'Marks the exact historical inflection point linking Image Processing, Gaming GPUs, CUDA, and modern Deep Learning.',
    realWorldExample:
      'Sparked NVIDIA’s pivot from gaming graphics into an AI datacenter giant and shifted computer vision away from SIFT/HOG toward GPU-trained neural networks.',
    prerequisites: ['gpu-cuda-simt', 'gpu-im2col-conv'],
    paperDetails: {
      authors: ['Alex Krizhevsky', 'Ilya Sutskever', 'Geoffrey E. Hinton'],
      year: 2012,
      venue: 'NeurIPS 2012 / Communications of the ACM',
      doi: '10.1145/3065386',
      url: 'https://doi.org/10.1145/3065386',
      citationsEstimate: '175,000+',
      abstract:
        'Trained a large deep convolutional neural network on 1.2 million ImageNet images using a highly efficient multi-GPU CUDA implementation of 2D convolution, cutting top-5 error from 26.2% to 15.3%.',
      keyContribution:
        'Demonstrated that GPU-accelerated deep learning decisively outperforms classical hand-engineered vision pipelines at scale.',
    },
    history: [
      { year: 2012, title: 'ImageNet ILSVRC 2012 Victory', detail: 'Beat classical SIFT/Fisher-vector vision models by 10.8% top-5 error using 2× GTX 580 GPUs.' },
    ],
  },

  {
    id: 'paper-tpu-2017',
    label: 'In-Datacenter Performance Analysis of a TPU (2017)',
    shortLabel: 'Google TPU Paper',
    category: 'paper',
    domains: ['gpu-hardware', 'deep-learning'],
    atlases: ['gpu-compute'],
    year: 2017,
    puzzleTier: 3,
    isGpuStarter: true,
    tagline: 'Revealed Google’s systolic-array AI chip and applied the Roofline model to prove matrix ASICs beat CPUs 30×.',
    beginnerSummary:
      'Google engineers published the inner blueprint of their secret AI chip—the Tensor Processing Unit (TPU)—showing that stripping away general CPU features and dedicating silicon to a 256×256 matrix systolic array delivered 15×–30× higher speed and up to 80× better energy efficiency for neural networks.',
    technicalSummary:
      'Jouppi et al. (ISCA 2017) analyzed production neural workloads (MLPs, CNNs, LSTMs) on TPU v1 using the Roofline model, demonstrating how 8-bit integer matrix multiply units and large on-chip software-managed buffers overcome the memory wall.',
    analogy:
      'Published the architectural blueprint proving specialized AI matrix chips are a whole new class of computer.',
    whyItExists:
      'Launched the modern AI accelerator race across TPUs, NVIDIA Tensor Cores, Apple Silicon NPU, and custom cloud silicon.',
    realWorldExample:
      'Directly inspired modern AI accelerator designs and Roofline profiling tools used across PyTorch and JAX today.',
    prerequisites: ['gpu-memory-hierarchy', 'gpu-tensor-cores'],
    paperDetails: {
      authors: ['Norman P. Jouppi', 'Cliff Young', 'Nishant Patil', 'David Patterson', 'et al.'],
      year: 2017,
      venue: 'ISCA 2017',
      arxivId: 'arXiv:1704.04760',
      doi: '10.1145/3079856.3080246',
      url: 'https://arxiv.org/abs/1704.04760',
      citationsEstimate: '6,500+',
      abstract:
        'Evaluates Google’s custom ASIC Tensor Processing Unit across six production neural network applications, demonstrating 15×–30× faster execution and 30×–80× higher TOPS/Watt than contemporary CPUs and GPUs.',
      keyContribution:
        'Popularized systolic matrix arrays and Roofline memory-vs-compute analysis for AI hardware engineering.',
    },
    history: [
      { year: 2017, title: 'ISCA 2017 Best Paper Impact', detail: 'Co-authored by RISC pioneer David Patterson, cementing domain-specific AI architecture.' },
    ],
  },

  {
    id: 'paper-flashattention-2022',
    label: 'FlashAttention: IO-Aware Exact Attention (2022)',
    shortLabel: 'FlashAttention Paper',
    category: 'paper',
    domains: ['gpu-hardware', 'nlp', 'deep-learning'],
    atlases: ['gpu-compute'],
    year: 2022,
    puzzleTier: 3,
    isGpuStarter: true,
    tagline: 'Proved that respecting GPU SRAM vs. HBM memory physics makes exact Attention faster than approximations.',
    beginnerSummary:
      'For years, researchers invented complicated "approximate" attention tricks to save FLOPs—yet they were often NO faster on real GPUs! Tri Dao et al. showed why: real GPUs were stuck waiting on VRAM memory, not math! By tiling attention inside fast on-chip SRAM, FlashAttention delivered exact math at 3× speed.',
    technicalSummary:
      'FlashAttention (NeurIPS 2022) formalized IO-complexity for attention kernels on GPU memory hierarchies, combining block tiling with online softmax rescaling and backward-pass recomputation to achieve O(N) memory and massive wall-clock training acceleration.',
    analogy:
      'Showed that organizing your workbench (SRAM) beats trying to skip steps in the recipe.',
    whyItExists:
      'Became the default attention engine inside PyTorch (SDPA), Hugging Face, vLLM, and nearly every modern LLM and diffusion model.',
    realWorldExample:
      'Powers PyTorch’s F.scaled_dot_product_attention out of the box on modern NVIDIA and AMD GPUs.',
    prerequisites: ['gpu-memory-hierarchy', 'gpu-flash-attention'],
    paperDetails: {
      authors: ['Tri Dao', 'Daniel Y. Fu', 'Stefano Ermon', 'Atri Rudra', 'Christopher Ré'],
      year: 2022,
      venue: 'NeurIPS 2022',
      arxivId: 'arXiv:2205.14135',
      url: 'https://arxiv.org/abs/2205.14135',
      citationsEstimate: '6,000+',
      abstract:
        'Proposes FlashAttention, an IO-aware exact attention algorithm that uses tiling to reduce memory reads/writes between GPU high bandwidth memory (HBM) and on-chip SRAM, yielding faster training and longer context lengths.',
      keyContribution:
        'Shifted ML systems research from raw FLOP counting to hardware-aware memory IO optimization.',
    },
    history: [
      { year: 2022, title: 'NeurIPS 2022 Release', detail: 'Rapidly adopted as the standard backbone of PyTorch 2.0+ and frontier long-context LLMs.' },
    ],
  },
];

/**
 * Verified internal GPU edges + explicit cross-atlas bridges linking
 * GPU Silicon <-> Image Processing <-> AI & ML!
 */
export const GPU_COMPUTE_EDGES: KnowledgeEdge[] = [
  // ---- Internal GPU Evolution Chain ----
  {
    id: 'e-gpu-shaders-cpu',
    source: 'gpu-cpu-vs-gpu',
    target: 'gpu-parallel-pixels',
    type: 'BUILT_ON',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Thousands of lightweight GPU cores were originally designed to execute programmable Pixel Shaders across millions of screen pixels simultaneously.',
    evidence: [
      {
        id: 'ev-gpu-1',
        title: 'A Survey of General-Purpose Computation on Graphics Hardware (Owens et al.)',
        sourceType: 'paper',
        year: 2007,
        identifier: 'DOI: 10.1111/j.1467-8659.2007.01012.x',
        url: 'https://doi.org/10.1111/j.1467-8659.2007.01012.x',
        excerpt: 'Explains how parallel pixel shader pipelines evolved into general-purpose GPU computing.',
      },
    ],
  },
  {
    id: 'e-gpu-cuda-shaders',
    source: 'gpu-parallel-pixels',
    target: 'gpu-cuda-simt',
    type: 'PRECEDES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Early researchers hacking OpenGL pixel shaders for math motivated NVIDIA to create CUDA (2006), exposing clean SIMT threads and warps directly.',
    evidence: [
      {
        id: 'ev-gpu-2',
        title: 'Scalable Parallel Programming with CUDA (Nickolls et al., ACM Queue)',
        sourceType: 'paper',
        year: 2008,
        identifier: 'DOI: 10.1145/1365490.1365500',
        url: 'https://doi.org/10.1145/1365490.1365500',
        excerpt: 'Details the transition from fixed graphics shaders to the unified CUDA SIMT architecture.',
      },
    ],
  },
  {
    id: 'e-gpu-mem-cuda',
    source: 'gpu-cuda-simt',
    target: 'gpu-memory-hierarchy',
    type: 'USES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'High-speed CUDA kernels depend on tiling data into fast on-chip Shared SRAM and coalescing reads from HBM VRAM to beat the Memory Wall.',
    evidence: [
      {
        id: 'ev-gpu-3',
        title: 'Roofline: An Insightful Visual Performance Model (Williams et al., CACM)',
        sourceType: 'paper',
        year: 2009,
        identifier: 'DOI: 10.1145/1498765.1498785',
        url: 'https://doi.org/10.1145/1498765.1498785',
        excerpt: 'Formulates the compute ceiling vs. memory bandwidth ceiling governing modern GPU kernels.',
      },
    ],
  },
  {
    id: 'e-gpu-gemm-mem',
    source: 'gpu-memory-hierarchy',
    target: 'gpu-gemm-matrices',
    type: 'USES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Tiled Matrix Multiplication (GEMM) loads sub-blocks into fast SRAM once and reuses every byte across dozens of FMA ops, pushing utilization into the compute-bound regime.',
    evidence: [
      {
        id: 'ev-gpu-4',
        title: 'NVIDIA Deep Learning Performance Guide — Matrix Multiplication',
        sourceType: 'paper',
        year: 2023,
        url: 'https://docs.nvidia.com/deeplearning/performance/dl-performance-matrix-multiplication/index.html',
        excerpt: 'Documents how tiled GEMM arithmetic intensity determines compute- vs. memory-bound execution.',
      },
    ],
  },
  {
    id: 'e-gpu-im2col-gemm',
    source: 'gpu-gemm-matrices',
    target: 'gpu-im2col-conv',
    type: 'USES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'cuDNN unrolls 2D image patches via implicit im2col so spatial image convolution executes directly on the GPU’s peak GEMM matrix engines.',
    evidence: [
      {
        id: 'ev-gpu-5',
        title: 'cuDNN: Efficient Primitives for Deep Learning (Chetlur et al.)',
        sourceType: 'paper',
        year: 2014,
        identifier: 'arXiv:1410.0759',
        url: 'https://arxiv.org/abs/1410.0759',
        excerpt: 'Introduces implicit-GEMM GPU convolution without materializing the full im2col matrix in VRAM.',
      },
    ],
  },
  {
    id: 'e-gpu-tensor-gemm',
    source: 'gpu-gemm-matrices',
    target: 'gpu-tensor-cores',
    type: 'IMPROVES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Because 90%+ of deep learning reduced to dense GEMM, silicon architects built dedicated Tensor Cores and TPU Systolic Arrays to multiply whole matrix tiles per clock cycle.',
    evidence: [
      {
        id: 'ev-gpu-6',
        title: 'In-Datacenter Performance Analysis of a Tensor Processing Unit (ISCA 2017)',
        sourceType: 'paper',
        year: 2017,
        identifier: 'arXiv:1704.04760',
        url: 'https://arxiv.org/abs/1704.04760',
        excerpt: 'Demonstrates 15×–30× neural network speedups using dedicated hardware matrix units.',
      },
    ],
  },
  {
    id: 'e-gpu-tpu-paper',
    source: 'gpu-tensor-cores',
    target: 'paper-tpu-2017',
    type: 'INTRODUCED_BY',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Jouppi et al. (ISCA 2017) published the seminal datacenter analysis of Google’s systolic-array TPU accelerator.',
    evidence: [
      {
        id: 'ev-gpu-7',
        title: 'In-Datacenter Performance Analysis of a Tensor Processing Unit',
        sourceType: 'paper',
        year: 2017,
        identifier: 'DOI: 10.1145/3079856.3080246',
        url: 'https://doi.org/10.1145/3079856.3080246',
        excerpt: 'Establishes the systolic matrix engine and Roofline analysis as pillars of AI hardware.',
      },
    ],
  },
  {
    id: 'e-gpu-prec-tensor',
    source: 'gpu-tensor-cores',
    target: 'gpu-mixed-precision',
    type: 'USES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Tensor Cores achieve their 4×–16× throughput leaps specifically on lower-bit formats (FP16, BF16, FP8, FP4) while accumulating in FP32 for stability.',
    evidence: [
      {
        id: 'ev-gpu-8',
        title: 'Mixed Precision Training (Micikevicius et al., ICLR 2018)',
        sourceType: 'paper',
        year: 2018,
        identifier: 'arXiv:1710.03740',
        url: 'https://arxiv.org/abs/1710.03740',
        excerpt: 'Shows FP16 compute with FP32 master weights and loss scaling matches full FP32 accuracy.',
      },
    ],
  },
  {
    id: 'e-gpu-flash-mem',
    source: 'gpu-memory-hierarchy',
    target: 'gpu-flash-attention',
    type: 'BUILT_ON',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'FlashAttention was engineered directly around the GPU SRAM vs. HBM memory hierarchy, tiling Q/K/V in fast SRAM to eliminate quadratic VRAM reads/writes.',
    evidence: [
      {
        id: 'ev-gpu-9',
        title: 'FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness',
        sourceType: 'paper',
        year: 2022,
        identifier: 'arXiv:2205.14135',
        url: 'https://arxiv.org/abs/2205.14135',
        excerpt: 'Reduces attention HBM memory from O(N²) to O(N) via SRAM block tiling.',
      },
    ],
  },
  {
    id: 'e-gpu-flash-paper',
    source: 'gpu-flash-attention',
    target: 'paper-flashattention-2022',
    type: 'INTRODUCED_BY',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Tri Dao et al. (NeurIPS 2022) introduced FlashAttention and popularized IO-aware algorithm co-design for GPUs.',
    evidence: [
      {
        id: 'ev-gpu-10',
        title: 'FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness',
        sourceType: 'paper',
        year: 2022,
        identifier: 'arXiv:2205.14135',
        url: 'https://arxiv.org/abs/2205.14135',
        excerpt: 'Demonstrates 3× end-to-end speedup on GPT-2 and unlocks 64K+ context lengths.',
      },
    ],
  },
  {
    id: 'e-gpu-kv-flash',
    source: 'gpu-flash-attention',
    target: 'gpu-kv-cache-inference',
    type: 'USES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Modern LLM serving engines combine FlashAttention / FlashDecoding with Paged KV Caches to maximize tokens/sec against the HBM bandwidth wall.',
    evidence: [
      {
        id: 'ev-gpu-11',
        title: 'Efficient Memory Management for LLM Serving with PagedAttention (vLLM, SOSP 2023)',
        sourceType: 'paper',
        year: 2023,
        identifier: 'arXiv:2309.06180',
        url: 'https://arxiv.org/abs/2309.06180',
        excerpt: 'Eliminates KV cache memory fragmentation to boost live LLM serving throughput 2×–4×.',
      },
    ],
  },
  {
    id: 'e-gpu-cluster-tensor',
    source: 'gpu-tensor-cores',
    target: 'gpu-distributed-clusters',
    type: 'BUILT_ON',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Linking thousands of Tensor-Core GPUs via NVLink and InfiniBand combines single-chip matrix speed with multi-terabyte distributed VRAM.',
    evidence: [
      {
        id: 'ev-gpu-12',
        title: 'Megatron-LM: Training Multi-Billion Parameter Language Models Using Model Parallelism',
        sourceType: 'paper',
        year: 2019,
        identifier: 'arXiv:1909.08053',
        url: 'https://arxiv.org/abs/1909.08053',
        excerpt: 'Shows intra-layer Tensor Parallelism across NVLink GPUs scales Transformers to hundreds of billions of parameters.',
      },
    ],
  },
  {
    id: 'e-gpu-scaling-cluster',
    source: 'gpu-distributed-clusters',
    target: 'gpu-compute-scaling',
    type: 'APPLIED_TO',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Datacenter-scale GPU clusters enabled the 100,000,000× compute surge from AlexNet (2012) to frontier multimodal foundation models.',
    evidence: [
      {
        id: 'ev-gpu-13',
        title: 'The Bitter Lesson (Rich Sutton)',
        sourceType: 'paper',
        year: 2019,
        url: 'http://www.incompleteideas.net/IncIdeas/BitterLesson.html',
        excerpt: 'General learning and search methods that leverage massively scaling compute consistently win over hand-crafted tricks.',
      },
    ],
  },
  {
    id: 'e-gpu-alexnet-paper-cuda',
    source: 'gpu-cuda-simt',
    target: 'paper-alexnet-gpu-2012',
    type: 'APPLIED_TO',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Krizhevsky wrote custom CUDA kernels across two 3GB NVIDIA GTX 580 gaming GPUs to train AlexNet on 1.2 million ImageNet photos.',
    evidence: [
      {
        id: 'ev-gpu-14',
        title: 'ImageNet Classification with Deep Convolutional Neural Networks (NeurIPS 2012)',
        sourceType: 'paper',
        year: 2012,
        identifier: 'DOI: 10.1145/3065386',
        url: 'https://doi.org/10.1145/3065386',
        excerpt: 'Used highly optimized GPU 2D convolution CUDA kernels split across two GTX 580 cards.',
      },
    ],
  },

  // ---- CROSS-ATLAS BRIDGES: GPU <-> IMAGE PROCESSING ----
  {
    id: 'e-bridge-gpu-pixels-ip',
    source: 'ip-digital-image',
    target: 'gpu-parallel-pixels',
    type: 'APPLIED_TO',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'A digital image’s 2D grid of independent pixels maps 1-to-1 onto thousands of parallel GPU shader/CUDA threads, turning slow CPU loops into 120 FPS real-time vision.',
    evidence: [
      {
        id: 'ev-gpu-br-1',
        title: 'OpenCV GPU / CUDA Image Processing Module Documentation',
        sourceType: 'paper',
        year: 2024,
        url: 'https://docs.opencv.org/4.x/d1/d1a/namespacecv_1_1cuda.html',
        excerpt: 'Maps pixel-wise color, histogram, and spatial filter operations across parallel CUDA grids.',
      },
    ],
  },
  {
    id: 'e-bridge-gpu-conv-ip',
    source: 'ip-2d-convolution',
    target: 'gpu-im2col-conv',
    type: 'IMPROVES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Classical 2D spatial image convolution (sliding a 3×3 kernel across pixels) is mathematically converted via im2col / cuDNN into tiled GPU GEMM—achieving 100×+ speedup!',
    evidence: [
      {
        id: 'ev-gpu-br-2',
        title: 'cuDNN: Efficient Primitives for Deep Learning (Chetlur et al.)',
        sourceType: 'paper',
        year: 2014,
        identifier: 'arXiv:1410.0759',
        url: 'https://arxiv.org/abs/1410.0759',
        excerpt: 'Formulates 2D image convolution directly as implicit GPU matrix multiplication.',
      },
    ],
  },
  {
    id: 'e-bridge-gpu-fft-ip',
    source: 'ip-fourier-fft',
    target: 'gpu-cuda-simt',
    type: 'APPLIED_TO',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      '2D Fast Fourier Transforms decompose into parallel row/column butterfly passes that run 50×–150× faster via NVIDIA cuFFT on CUDA warps.',
    evidence: [
      {
        id: 'ev-gpu-br-3',
        title: 'NVIDIA cuFFT Library Documentation',
        sourceType: 'paper',
        year: 2024,
        url: 'https://docs.nvidia.com/cuda/cufft/index.html',
        excerpt: 'Executes massive 2D image frequency transforms in parallel across GPU Streaming Multiprocessors.',
      },
    ],
  },

  // ---- CROSS-ATLAS BRIDGES: GPU <-> AI & ML ----
  {
    id: 'e-bridge-gpu-im2col-cnn',
    source: 'gpu-im2col-conv',
    target: 'cnn',
    type: 'APPLIED_TO',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'CNNs stack dozens of learned 2D image convolution filters per layer—cuDNN’s GPU implicit-GEMM kernels are what made training deep CNNs like ResNet practical.',
    evidence: [
      {
        id: 'ev-gpu-br-4',
        title: 'cuDNN: Efficient Primitives for Deep Learning',
        sourceType: 'paper',
        year: 2014,
        identifier: 'arXiv:1410.0759',
        url: 'https://arxiv.org/abs/1410.0759',
        excerpt: 'Provides the high-speed GPU convolutional backbone for PyTorch, TensorFlow, and modern CNNs.',
      },
    ],
  },
  {
    id: 'e-bridge-gpu-alexnet',
    source: 'paper-alexnet-gpu-2012',
    target: 'alexnet',
    type: 'INTRODUCED_BY',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'AlexNet’s historic 2012 ImageNet breakthrough happened specifically because two gaming GPUs provided enough parallel FLOPs to train 60 million weights.',
    evidence: [
      {
        id: 'ev-gpu-br-5',
        title: 'ImageNet Classification with Deep Convolutional Neural Networks',
        sourceType: 'paper',
        year: 2012,
        identifier: 'DOI: 10.1145/3065386',
        url: 'https://doi.org/10.1145/3065386',
        excerpt: 'Credits the fast multi-GPU CUDA implementation as essential to training the deep network.',
      },
    ],
  },
  {
    id: 'e-bridge-gpu-tensor-transformer',
    source: 'gpu-tensor-cores',
    target: 'transformer',
    type: 'APPLIED_TO',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Unlike sequential RNNs that left GPUs idle, Transformers replaced recurrence with massive parallel GEMM blocks—matching GPU Tensor Cores like a lock and key!',
    evidence: [
      {
        id: 'ev-gpu-br-6',
        title: 'Attention Is All You Need (Vaswani et al., NeurIPS 2017)',
        sourceType: 'paper',
        year: 2017,
        identifier: 'arXiv:1706.03762',
        url: 'https://arxiv.org/abs/1706.03762',
        excerpt: 'Eliminates sequential recurrence to allow significantly more parallelization across GPUs.',
      },
    ],
  },
  {
    id: 'e-bridge-gpu-flash-attention-self',
    source: 'gpu-flash-attention',
    target: 'self-attention',
    type: 'IMPROVES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'FlashAttention keeps Self-Attention’s exact Q·Kᵀ/√d math intact while removing its O(N²) VRAM memory wall via GPU SRAM tiling.',
    evidence: [
      {
        id: 'ev-gpu-br-7',
        title: 'FlashAttention: IO-Aware Exact Attention (NeurIPS 2022)',
        sourceType: 'paper',
        year: 2022,
        identifier: 'arXiv:2205.14135',
        url: 'https://arxiv.org/abs/2205.14135',
        excerpt: 'Accelerates exact Self-Attention 2×–5× on modern GPUs with linear memory complexity.',
      },
    ],
  },
  {
    id: 'e-bridge-gpu-prec-sd',
    source: 'gpu-mixed-precision',
    target: 'stable-diffusion',
    type: 'APPLIED_TO',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'FP16/BF16 Tensor Cores cut Stable Diffusion’s VRAM in half and accelerate its 30–50 U-Net denoising passes from minutes on CPU down to ~2 seconds on a consumer GPU.',
    evidence: [
      {
        id: 'ev-gpu-br-8',
        title: 'High-Resolution Image Synthesis with Latent Diffusion Models (CVPR 2022)',
        sourceType: 'paper',
        year: 2022,
        identifier: 'arXiv:2112.10752',
        url: 'https://arxiv.org/abs/2112.10752',
        excerpt: 'Latent compression plus FP16 GPU inference brings high-resolution image synthesis to consumer GPUs.',
      },
    ],
  },
  {
    id: 'e-bridge-gpu-scaling-laws',
    source: 'gpu-compute-scaling',
    target: 'scaling-laws',
    type: 'BUILT_ON',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Exponential growth in GPU FLOPs (Tensor Cores, FP8, NVLink clusters) is the physical engine that turns neural Scaling Laws into real frontier AI breakthroughs.',
    evidence: [
      {
        id: 'ev-gpu-br-9',
        title: 'Scaling Laws for Neural Language Models (Kaplan et al.)',
        sourceType: 'paper',
        year: 2020,
        identifier: 'arXiv:2001.08361',
        url: 'https://arxiv.org/abs/2001.08361',
        excerpt: 'Demonstrates smooth power-law performance gains spanning over seven orders of magnitude in compute.',
      },
    ],
  },
];
