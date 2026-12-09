import { AtlasId } from '../types/knowledge';

export interface StoryChoiceOption {
  label: string;
  feedback: string;
  isBreakthrough: boolean;
}

export interface StoryChapter {
  id: string;
  number: number;
  title: string;
  era: string;
  setting: string;
  readMinutes: number;
  paragraphs: string[];
  ahaMoment: string;
  keyNodeIds: string[];
  focusNodeId: string;
  scenePrompt: string;
  choices: StoryChoiceOption[];
}

export interface AtlasStory {
  atlasId: AtlasId;
  title: string;
  subtitle: string;
  tagline: string;
  protagonistLens: string;
  estimatedMinutes: number;
  chapters: StoryChapter[];
}

export const ATLAS_STORIES: Record<AtlasId, AtlasStory> = {
  /* ========================================================================
     1. AI & MACHINE LEARNING STORY
     ======================================================================== */
  'ai-ml': {
    atlasId: 'ai-ml',
    title: 'The Mind Makers',
    subtitle: 'From Dartmouth Logic Dreams to Thinking Machines',
    tagline:
      'Follow the 75-year quest to build machines that don’t just follow rigid rules—they learn, perceive, attend, and reason.',
    protagonistLens: 'You are an apprentice investigator walking through seven decades of breakthroughs.',
    estimatedMinutes: 14,
    chapters: [
      {
        id: 'ai-ch-1',
        number: 1,
        title: 'The Question That Lit the Fuse',
        era: '1950–1956',
        setting: 'Manchester & Dartmouth College Summer Workshop',
        readMinutes: 2,
        paragraphs: [
          'In 1950, computers were room-sized calculators made of glowing vacuum tubes. Yet British mathematician Alan Turing asked a question that startled the scientific world: instead of arguing over what a "soul" is, could a machine converse so convincingly that a human judge couldn’t tell it apart from a person?',
          'Six summers later, a small band of researchers gathered on the top floor of Dartmouth’s math hall and coined a bold name for this dream: Artificial Intelligence. At first, pioneers tried writing down thousands of hand-crafted logic rules—if a chess piece is here, move there. It worked for neat puzzles, but the messy real world refused to fit inside hand-written IF/THEN trees.',
        ],
        ahaMoment:
          'You cannot hand-code every rule for recognizing a handwritten "7" or a friend’s voice—the machine must learn the rules directly from examples.',
        keyNodeIds: ['artificial-intelligence', 'researcher-turing', 'paper-turing-1950', 'machine-learning'],
        focusNodeId: 'machine-learning',
        scenePrompt:
          'Your rule-based program fails whenever someone writes the digit "7" with a slight slant. What is your next move?',
        choices: [
          {
            label: 'Write 10,000 more hand-crafted IF/THEN angle rules',
            feedback:
              'That was the trap of early Symbolic AI! Every new handwriting style breaks brittle rules. Real intelligence needed a way to learn patterns from data.',
            isBreakthrough: false,
          },
          {
            label: 'Feed thousands of real examples and let adjustable weights discover the pattern',
            feedback:
              'Breakthrough! That shift—from hand-coded logic to learning parameters from data—gave birth to Machine Learning.',
            isBreakthrough: true,
          },
          {
            label: 'Give up on visual inputs and only accept typed text',
            feedback:
              'Skipping perception avoids the problem, but even typed language has endless ambiguity that breaks rigid rules!',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'ai-ch-2',
        number: 2,
        title: 'The Little Switch That Learned From Mistakes',
        era: '1958–1986',
        setting: 'Cornell Aeronautical Lab & University of Toronto',
        readMinutes: 3,
        paragraphs: [
          'Inspired by biological brain cells, Frank Rosenblatt wired up the Perceptron: a simple mathematical switch that takes input numbers, multiplies each by an importance weight, adds them up, and fires if the total crosses a threshold. One switch could only draw a straight line—so critics declared neural networks dead for over a decade.',
          'Then came the secret weapon: stacking layers of switches (MLPs) and teaching them with a compass called Gradient Descent. Imagine standing blindfolded on a foggy mountain where altitude is your error (Loss). Backpropagation uses the chain rule of calculus to whisper to every single weight—even deep inside the network—which tiny step leads downhill.',
        ],
        ahaMoment:
          'Training a neural network is simply rolling a marble downhill in error space: measure how wrong you were (Loss), assign blame backward (Backprop), and nudge every weight slightly downhill.',
        keyNodeIds: ['perceptron', 'loss-function', 'gradient-descent', 'backpropagation', 'mlp'],
        focusNodeId: 'backpropagation',
        scenePrompt:
          'Your 3-layer network predicts "cat" for a dog photo. How do you know how to adjust a weight buried in Layer 1?',
        choices: [
          {
            label: 'Randomly jiggle all weights until accuracy improves',
            feedback:
              'With millions of weights, random guessing would take longer than the age of the universe! You need exact directional blame.',
            isBreakthrough: false,
          },
          {
            label: 'Propagate the error derivative backward through the chain rule (Backpropagation)',
            feedback:
              'Exactly right! Backpropagation computes the exact slope of the loss with respect to every single weight in one clean backward pass.',
            isBreakthrough: true,
          },
          {
            label: 'Only train the final output layer and freeze the inner layers',
            feedback:
              'Freezing inner layers prevents the network from ever learning rich hidden features like edges, shapes, or meaning.',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'ai-ch-3',
        number: 3,
        title: 'The Night Silicon Opened Its Eyes',
        era: '1989–2015',
        setting: 'ImageNet Competition & Microsoft Research',
        readMinutes: 2,
        paragraphs: [
          'For years, Deep Learning had a reputation problem: deep networks were slow to train and fragile. In 2012, Alex Krizhevsky, Ilya Sutskever, and Geoffrey Hinton stacked a Convolutional Neural Network (AlexNet)—built from sliding local feature detectors pioneered by Yann LeCun—and ran it on two gaming GPUs against Fei-Fei Li’s massive ImageNet dataset.',
          'AlexNet didn’t just win; it crushed every hand-crafted computer vision system by over 10 percentage points. Soon after, researchers hit another wall: stacking 50+ layers made gradients vanish. Kaiming He’s ResNet solved it with one deceptively simple wire—a Residual Skip Connection that lets signals leap cleanly past layers, unlocking networks hundreds of layers deep.',
        ],
        ahaMoment:
          'Convolutions build visual understanding layer by layer (edges → textures → parts → objects), and Residual Skip Connections act like express highways so deep gradients never fade away.',
        keyNodeIds: ['deep-learning', 'cnn', 'alexnet', 'imagenet', 'residual-connections', 'resnet'],
        focusNodeId: 'resnet',
        scenePrompt:
          'You deepen your vision network from 20 layers to 56 layers, and training error surprisingly gets WORSE. What single architectural trick fixes it?',
        choices: [
          {
            label: 'Add Residual Skip Connections: output = F(x) + x',
            feedback:
              'Spot on! Skip connections give gradients an unobstructed highway backward and let each layer learn gentle refinements instead of starting from scratch.',
            isBreakthrough: true,
          },
          {
            label: 'Remove all nonlinear activation functions',
            feedback:
              'Without nonlinearities, 56 stacked linear layers collapse mathematically into a single flat linear layer!',
            isBreakthrough: false,
          },
          {
            label: 'Shrink the dataset to 100 images so it trains faster',
            feedback:
              'Less data causes massive overfitting—deep vision models thrive on scale like ImageNet.',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'ai-ch-4',
        number: 4,
        title: 'Reading Everything at Once: The Attention Spark',
        era: '2014–2017',
        setting: 'Montreal & Google Brain',
        readMinutes: 3,
        paragraphs: [
          'While vision boomed, language was stuck in a traffic jam. Recurrent Neural Networks (RNNs and LSTMs) read sentences one word at a time, stuffing the entire meaning of a paragraph into a single tiny memory vector. By word 40, the beginning of the sentence was already blurry—and worst of all, reading sequentially meant GPUs sat mostly idle waiting for word #1 before starting word #2.',
          'In 2017, eight researchers published a paper with an audacious title: "Attention Is All You Need." They threw away recurrence entirely. In their Transformer architecture, every token turns into a Query ("what am I looking for?"), a Key ("what do I contain?"), and a Value ("what info do I share?"). Every word directly attends to every other word in parallel!',
        ],
        ahaMoment:
          'Self-Attention turns a slow single-file conveyor belt (RNN) into a crowded conference table where every word looks directly at the exact words it depends on—all in one giant parallel matrix multiply.',
        keyNodeIds: ['rnn', 'lstm', 'attention-mechanism', 'self-attention', 'query-key-value', 'transformer'],
        focusNodeId: 'transformer',
        scenePrompt:
          'In "The trophy didn’t fit in the suitcase because IT was too big," how does a Transformer instantly know "it" refers to "trophy"?',
        choices: [
          {
            label: 'By passing a single memory number word-by-word from left to right',
            feedback:
              'That’s how older RNNs struggled! Long-distance pronouns easily faded before the end of the sentence.',
            isBreakthrough: false,
          },
          {
            label: 'By computing Query–Key dot products so "it" directly assigns high attention weight to "trophy"',
            feedback:
              'Bingo! Self-Attention creates direct, 1-hop connections between any two words regardless of distance—and computes them all in parallel.',
            isBreakthrough: true,
          },
          {
            label: 'By deleting all pronouns during tokenization',
            feedback:
              'Deleting pronouns destroys sentence meaning—contextual attention is what resolves them cleanly!',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'ai-ch-5',
        number: 5,
        title: 'Scale, Imagination & Reasoning Agents',
        era: '2020–Present',
        setting: 'The Modern Frontier',
        readMinutes: 3,
        paragraphs: [
          'Once Transformers unlocked massive GPU parallelism, researchers discovered a jaw-dropping law of nature: Scaling Laws. Feeding more data and compute to a simple next-token predictor didn’t just make slightly smoother sentences—suddenly models could translate languages, write working code, and summarize research papers (GPT-3, BERT, ViT). Meanwhile, Diffusion models learned to sculpt photorealistic images out of pure static noise.',
          'The final twist turned passive chatbots into active collaborators: Reinforcement Learning from Human Feedback (RLHF) aligned models to be helpful, Chain-of-Thought let them think step-by-step before answering, RAG grounded them in verified documents, and Tool Use (MCP) let Agentic AI inspect code, query databases, and solve multi-step missions.',
        ],
        ahaMoment:
          'Modern Frontier AI combines three superpowers: massive self-supervised pretraining (world knowledge), alignment & step-by-step reasoning (judgment), and live tools/retrieval (grounded action).',
        keyNodeIds: ['gpt-3', 'scaling-laws', 'diffusion-models', 'rlhf', 'rag', 'agentic-ai'],
        focusNodeId: 'agentic-ai',
        scenePrompt:
          'You have a brilliant LLM, but it hallucinates today’s live database stats because its training ended months ago. What completes the architecture?',
        choices: [
          {
            label: 'Retrain the entire 100-billion-parameter model from scratch every morning',
            feedback:
              'Full retraining costs millions of dollars and weeks of GPU time—far too slow for live facts!',
            isBreakthrough: false,
          },
          {
            label: 'Connect Retrieval (RAG) and verified Tool Use inside an Agentic loop',
            feedback:
              'Mastery unlocked! Grounding an LLM with live retrieval and structured tools turns static parametric memory into a reliable, verifiable Agent.',
            isBreakthrough: true,
          },
          {
            label: 'Crank sampling temperature up to 2.0 for more creative answers',
            feedback:
              'Higher temperature increases randomness and hallucinations rather than factual grounding.',
            isBreakthrough: false,
          },
        ],
      },
    ],
  },

  /* ========================================================================
     2. IMAGE & VIDEO PROCESSING STORY
     ======================================================================== */
  'image-processing': {
    atlasId: 'image-processing',
    title: 'Teaching Silicon to See',
    subtitle: 'From a Single Grid of Numbers to Living Cinema',
    tagline:
      'Discover how raw light becomes pixel grids, crisp edges, frequency waves, motion vectors, and AI-generated video.',
    protagonistLens: 'You are a visual engineer zooming in from one pixel all the way to moving 3D cinema.',
    estimatedMinutes: 12,
    chapters: [
      {
        id: 'ip-ch-1',
        number: 1,
        title: 'The Secret Inside Every Photograph',
        era: '1957–1979',
        setting: 'NIST Drum Scanner & Early Digital Labs',
        readMinutes: 2,
        paragraphs: [
          'When you look at a sunset photograph, your eyes see warmth, clouds, and silhouettes. When a computer looks at the exact same photo, it sees a silent spreadsheet of integers—a 2D matrix of pixels where each cell holds intensity numbers like Red=240, Green=128, Blue=64.',
          'Early pioneers discovered that changing how you represent color—switching from RGB to HSV (separating Hue from Brightness) or plotting a Histogram of brightness levels—immediately reveals hidden structure. With Otsu’s Thresholding, a computer could even inspect a histogram’s twin peaks and cleanly separate dark ink from bright paper automatically.',
        ],
        ahaMoment:
          'Every image is a 2D function I(x, y). Choosing the right color space and histogram view turns "invisible" lighting problems into simple arithmetic.',
        keyNodeIds: ['ip-digital-image', 'ip-color-spaces', 'ip-histograms', 'ip-thresholding'],
        focusNodeId: 'ip-digital-image',
        scenePrompt:
          'You want to track a bright yellow tennis ball as it flies from bright sunlight into deep shadow. Which color space makes your job easiest?',
        choices: [
          {
            label: 'Raw RGB, checking if R > 220 and G > 220',
            feedback:
              'In shadow, R and G both drop sharply, so fixed RGB thresholds lose the ball the moment it enters shade!',
            isBreakthrough: false,
          },
          {
            label: 'HSV, isolating the Yellow Hue channel while staying flexible on Value (brightness)',
            feedback:
              'Brilliant! Separating Hue from Brightness makes color tracking vastly more resilient to shadows and glare.',
            isBreakthrough: true,
          },
          {
            label: '1-bit black-and-white thresholding',
            feedback:
              'Throwing away all color makes a yellow ball indistinguishable from a gray wall of similar brightness.',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'ip-ch-2',
        number: 2,
        title: 'The Magic Window: 2D Convolution & Edges',
        era: '1968–1986',
        setting: 'Stanford AI Lab & MIT Vision Group',
        readMinutes: 3,
        paragraphs: [
          'A single pixel tells you almost nothing—it could be a piece of sky, skin, or noise. Meaning lives in neighborhoods! By sliding a tiny 3×3 weighted grid called a Kernel across every pixel—multiplying and summing neighbors—the exact same 2D Convolution operation can blur noise (Gaussian), sharpen details, or spotlight sudden cliffs in brightness.',
          'Irwin Sobel crafted a 3×3 gradient kernel that subtracts left pixels from right pixels: flat walls vanish to zero, while object outlines light up like neon! John Canny refined this into the legendary Canny Edge Detector—smoothing noise, thinning edges to 1-pixel razor lines, and connecting weak edges only when anchored to strong ones.',
        ],
        ahaMoment:
          '2D Convolution is the universal Swiss Army knife of vision: change 9 little kernel numbers and the exact same math blurs, sharpens, or traces razor-sharp edges—and later becomes the core engine of CNNs!',
        keyNodeIds: ['ip-spatial-filtering', 'ip-2d-convolution', 'ip-sobel-edges', 'ip-canny-edge'],
        focusNodeId: 'ip-2d-convolution',
        scenePrompt:
          'A 3×3 kernel has [-1, 0, +1] in every row. What happens when you slide it over a flat gray wall vs. a sharp vertical doorway?',
        choices: [
          {
            label: 'Flat wall outputs 0 (dark); vertical doorway produces a strong bright spike!',
            feedback:
              'Exact! Equal pixels on left and right cancel to zero, while a sudden left-to-right jump creates a massive edge response.',
            isBreakthrough: true,
          },
          {
            label: 'It blurs the entire image into a soft fog',
            feedback:
              'Blurring uses all-positive weights that sum to 1 (like Gaussian). Negative + positive weights summing to 0 measure differences (edges)!',
            isBreakthrough: false,
          },
          {
            label: 'It rotates the photo by 90 degrees',
            feedback:
              'Convolutions filter local pixel neighborhoods rather than rotating coordinates.',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'ip-ch-3',
        number: 3,
        title: 'Seeing in Waves & Shapes That Never Forget',
        era: '1965–2004',
        setting: 'Frequency Labs & UBC Vision',
        readMinutes: 2,
        paragraphs: [
          'What if a photo has a repeating diagonal interference pattern from a faulty sensor? In pixel space, those stripes are tangled into every single pixel. Enter the Fast Fourier Transform (FFT): it translates any image into a map of spatial frequencies—gentle hills near the center, crisp fine details and repeating stripes out toward the edges. Erase two bright dots in frequency space, transform back, and the stripes vanish like magic!',
          'Meanwhile, classical vision scientists asked how to recognize the exact same building from two different camera angles. By stacking blurry-to-sharp Image Pyramids and measuring local edge angles, David Lowe’s SIFT built fingerprint descriptors so reliable they still power panorama stitching and AR room mapping today.',
        ],
        ahaMoment:
          'Every image has two twin identities: a Pixel Map (where things are) and a Frequency Spectrum (how fast brightness ripples). Switching lenses makes impossible tasks effortless.',
        keyNodeIds: ['ip-fourier-fft', 'ip-morphology', 'ip-image-pyramids', 'ip-sift-hog'],
        focusNodeId: 'ip-fourier-fft',
        scenePrompt:
          'You need to stitch two overlapping phone photos taken at slightly different zoom levels into a single panorama. What helps match the exact corners?',
        choices: [
          {
            label: 'Multi-scale Image Pyramids + rotation-invariant keypoints (SIFT)',
            feedback:
              'Spot on! Searching across Gaussian pyramids makes corner fingerprints match cleanly even when zoomed or rotated.',
            isBreakthrough: true,
          },
          {
            label: 'Comparing the average RGB color of the whole image',
            feedback:
              'Average color tells you nothing about where overlapping corners line up geometrically!',
            isBreakthrough: false,
          },
          {
            label: 'Applying heavy binary erosion until the image is blank',
            feedback:
              'Morphology cleans binary masks, whereas geometric keypoint matching aligns overlapping viewpoints.',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'ip-ch-4',
        number: 4,
        title: 'Adding the Fourth Dimension: Motion & Tracking',
        era: '1981–2024',
        setting: 'Cinema Studios & Autonomous Vision Labs',
        readMinutes: 3,
        paragraphs: [
          'Stack 30 still photographs every second and something extraordinary happens: time enters the matrix. Raw uncompressed 4K video would explode your phone’s storage in minutes—so Video Codecs (H.264/AV1) exploit a clever secret: most pixels barely move between frames! Instead of saving whole pictures, they save one Keyframe and tiny motion arrows.',
          'Measuring those pixel velocities—Optical Flow (u, v)—lets computers feel motion directly: slow-motion interpolation, camera stabilization, and robotics. Combine motion with segmentation masks (Object Tracking & SAM 2) and a system keeps an unbroken identity lock on "Player #42" even after they sprint behind a defender and reappear!',
        ],
        ahaMoment:
          'Video isn’t just a stack of unrelated photos—temporal redundancy (how pixels move from frame t to t+1) is the secret behind both 100× video compression and real-time object tracking.',
        keyNodeIds: ['vid-frames-codecs', 'vid-optical-flow', 'vid-object-tracking', 'ip-segmentation'],
        focusNodeId: 'vid-optical-flow',
        scenePrompt:
          'Why is a 1-minute 4K video on your phone 100× smaller than storing 1,800 separate uncompressed photos?',
        choices: [
          {
            label: 'Video codecs store sparse keyframes plus compact motion vectors & tiny frame-to-frame differences',
            feedback:
              'Exactly! Exploiting temporal continuity across adjacent frames achieves astonishing compression without ruining sharpness.',
            isBreakthrough: true,
          },
          {
            label: 'Phones secretly delete 99% of the frames and replay the first photo',
            feedback:
              'Haha—that would be a slideshow, not smooth 60 FPS video!',
            isBreakthrough: false,
          },
          {
            label: 'Video files only store green pixels',
            feedback:
              'Codecs do subsample chroma slightly (4:2:0), but the massive 100× win comes from inter-frame motion prediction!',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'ip-ch-5',
        number: 5,
        title: 'Living Cinema: Animation & Generative Video',
        era: '2022–Present',
        setting: 'Pixar Rigs to 3D Diffusion Transformers',
        readMinutes: 2,
        paragraphs: [
          'For decades, bringing imaginary characters to life required digital puppetry: artists sculpted 3D meshes, built hierarchical bone skeletons (Rigging & Inverse Kinematics), and drew smooth Bezier animation curves between keyframes so every footstep carried weight.',
          'Today, those two worlds—Vision and Transformers—have fused into Spatiotemporal 3D Tubelets and Video Diffusion Transformers (DiT, powering Sora and Veo). Instead of denoising a flat 2D square, the network denoises a 3D spacetime block (Width × Height × Time) all at once, maintaining lighting, reflections, and physics across entire shots!',
        ],
        ahaMoment:
          'Generative Video treats cinema as a 3D cube of spacetime patches (Width × Height × Time)—letting Self-Attention keep objects consistent across both space AND time simultaneously.',
        keyNodeIds: ['vid-animation-rigging', 'vid-spatiotemporal-3d', 'vid-generative-video', 'paper-dit-2023'],
        focusNodeId: 'vid-generative-video',
        scenePrompt:
          'If you generate a video by running a 2D image generator independently on each frame, what goes wrong immediately?',
        choices: [
          {
            label: 'Wild flickering—textures, faces, and backgrounds morph randomly from frame to frame!',
            feedback:
              'Exactly! Without 3D spatiotemporal attention linking frames across time, each frame hallucinates a different world.',
            isBreakthrough: true,
          },
          {
            label: 'The video automatically becomes 100× faster to render',
            feedback:
              'Independent frames don’t fix flicker AND they waste work recomputing the entire scene from scratch every frame.',
            isBreakthrough: false,
          },
          {
            label: 'All colors invert to grayscale',
            feedback:
              'Color stays intact—temporal consistency is what collapses without spacetime tokens!',
            isBreakthrough: false,
          },
        ],
      },
    ],
  },

  /* ========================================================================
     3. GPU & AI HARDWARE STORY
     ======================================================================== */
  'gpu-compute': {
    atlasId: 'gpu-compute',
    title: 'The Thousand-Core Awakening',
    subtitle: 'How Video-Game Chips Accidentally Sparked the AI Boom',
    tagline:
      'Uncover the hidden silicon story connecting pixels, matrix multiplications, Tensor Cores, and today’s giant AI clusters.',
    protagonistLens: 'You are a chip architect peeking inside silicon transistors to see why AI suddenly exploded.',
    estimatedMinutes: 12,
    chapters: [
      {
        id: 'gpu-ch-1',
        number: 1,
        title: 'The Ferraris vs. The Fleet of Buses',
        era: '1999–2006',
        setting: 'Silicon Valley Chip Labs',
        readMinutes: 2,
        paragraphs: [
          'For thirty years, computer engineers made CPUs faster by building a handful of ultra-smart "Ferrari" cores—brilliant at juggling complex branching logic, operating systems, and single-threaded code at blinding speed. But rendering a modern 3D video game demanded something totally different: coloring two million pixels 60 times every second, where every pixel runs the exact same simple lighting formula.',
          'Graphics architects built a radically different brain: the GPU. Instead of 8 genius cores, they packed thousands of lean, obedient arithmetic cores operating in lockstep (SIMT—Single Instruction, Multiple Threads). A CPU is a Ferrari carrying 2 passengers fast; a GPU is a fleet of 500 buses moving an entire stadium at once.',
        ],
        ahaMoment:
          'CPUs optimize latency for one tricky task; GPUs optimize throughput for millions of identical, independent math operations happening simultaneously.',
        keyNodeIds: ['gpu-cpu-vs-gpu', 'gpu-parallel-pixels', 'gpu-cuda-simt'],
        focusNodeId: 'gpu-cpu-vs-gpu',
        scenePrompt:
          'You need to apply a brightness adjustment to 8,000,000 independent pixels in a 4K frame. Which architecture crushes this workload?',
        choices: [
          {
            label: 'A single ultra-fast CPU core looping pixel by pixel',
            feedback:
              'Even at 5 GHz, looping sequentially over 8 million pixels leaves massive parallelism on the table!',
            isBreakthrough: false,
          },
          {
            label: 'A GPU launching thousands of parallel threads across pixel blocks simultaneously',
            feedback:
              'Spot on! Because pixel #1 never waits for pixel #2, GPU SIMT throughput finishes the entire frame in microseconds.',
            isBreakthrough: true,
          },
          {
            label: 'Storing the pixels on a spinning hard drive',
            feedback:
              'Disk I/O is millions of times slower than on-chip parallel compute.',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'gpu-ch-2',
        number: 2,
        title: 'The Bridge: Turning Images Into Giant Matrices',
        era: '2007–2012',
        setting: 'CUDA Launch & Toronto Dorm Room',
        readMinutes: 3,
        paragraphs: [
          'When NVIDIA released CUDA, scientists realized they didn’t have to disguise math problems as fake video-game triangles anymore—they could write general-purpose parallel programs directly on GPUs! Still, there was a puzzle: how do you make a sliding 2D image convolution run at peak GPU speed?',
          'Enter one of the cleverest bridges in computer science: im2col (Image-to-Column). By unrolling overlapping 3×3 image patches into columns of one big flat matrix, 2D Convolution transforms into a single colossal Matrix Multiplication (GEMM)! And GPUs were literally born to shred GEMMs. That exact bridge let AlexNet train on two desktop GPUs in 2012—and suddenly Image Processing, GPUs, and AI merged forever.',
        ],
        ahaMoment:
          'im2col is the golden bridge between Image Processing and AI Hardware: it turns sliding pixel kernels into giant matrix multiplications (GEMM) that saturate thousands of GPU cores.',
        keyNodeIds: ['gpu-gemm-matrices', 'gpu-im2col-conv', 'paper-alexnet-gpu-2012'],
        focusNodeId: 'gpu-im2col-conv',
        scenePrompt:
          'Why did converting 2D image convolutions into one big GEMM matrix multiply (via im2col) make CNNs 20× faster on GPUs?',
        choices: [
          {
            label: 'Dense matrix multiplies maximize parallel core occupancy and reuse data in fast on-chip caches',
            feedback:
              'Bingo! Turning scattered sliding windows into one dense GEMM unlocks peak GPU silicon efficiency.',
            isBreakthrough: true,
          },
          {
            label: 'It deletes half the pixels from the input image',
            feedback:
              'im2col computes the mathematically identical convolution—zero pixels are lost!',
            isBreakthrough: false,
          },
          {
            label: 'Matrices don’t use floating-point numbers',
            feedback:
              'GEMMs still run floating-point multiply-adds—just organized so thousands of ALUs stay 100% fed!',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'gpu-ch-3',
        number: 3,
        title: 'Tensor Cores & The Precision Diet',
        era: '2016–2020',
        setting: 'Google TPU & NVIDIA Volta Foundries',
        readMinutes: 2,
        paragraphs: [
          'Once engineers realized 95% of deep learning was giant matrix multiplications, chip designers built dedicated silicon rockets just for matrices: Google’s Systolic Array TPUs and NVIDIA’s Tensor Cores. Instead of multiplying two single numbers per clock tick, a single Tensor Core multiplies and accumulates an entire 4×4 matrix block in ONE cycle!',
          'Then came another shock: neural networks don’t need 32-bit scientific precision (FP32) for every tiny weight! Dropping to 16-bit (BF16/FP16) or even 8-bit (FP8) cut memory traffic in half and multiplied throughput 4× to 8×—while keeping a tiny 32-bit master copy so learning stayed rock-solid.',
        ],
        ahaMoment:
          'Tensor Cores fuse whole matrix tiles into a single clock cycle, and Mixed Precision (BF16/FP8) lets twice as many weights fly across memory wires with virtually zero loss in accuracy.',
        keyNodeIds: ['gpu-tensor-cores', 'gpu-mixed-precision', 'paper-tpu-2017'],
        focusNodeId: 'gpu-tensor-cores',
        scenePrompt:
          'Why did Brain Float 16 (BF16) beat traditional FP16 for training giant Transformers without crashing?',
        choices: [
          {
            label: 'BF16 keeps the wide exponent range of FP32 so huge/tiny gradients rarely overflow to NaN',
            feedback:
              'Spot on! Trading a few decimal-place precision bits for FP32’s wide dynamic range stopped gradient underflow/overflow.',
            isBreakthrough: true,
          },
          {
            label: 'BF16 uses 128 bits per number for extra accuracy',
            feedback:
              'BF16 is still compact 16-bit—it just allocates 8 bits to the exponent (matching FP32)!',
            isBreakthrough: false,
          },
          {
            label: 'BF16 skips backpropagation completely',
            feedback:
              'Backpropagation still runs—just cleanly and stably inside 16-bit memory bandwidth!',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'gpu-ch-4',
        number: 4,
        title: 'The Memory Wall & FlashAttention',
        era: '2022–2024',
        setting: 'Stanford Hazy Research & Modern Inference Clusters',
        readMinutes: 3,
        paragraphs: [
          'Tensor Cores grew so insanely fast that a surprising bottleneck took over: the Memory Wall. Imagine a master chef who chops vegetables in 0.1 seconds, but has to walk down three flights of stairs to a distant warehouse (VRAM / HBM) for every single carrot! Most of the GPU sat idle waiting for bytes to arrive from VRAM.',
          'Tri Dao’s FlashAttention cracked the wall wide open: instead of writing huge N×N attention matrices out to slow VRAM and reading them back, it tiles Q, K, and V into tiny chunks that fit right inside the GPU’s lightning-fast on-chip SRAM counter! Similarly, during chatbot replies, caching past Keys and Values (KV-Cache) stops recomputing the whole conversation—making token speed directly limited by VRAM bandwidth.',
        ],
        ahaMoment:
          'Modern AI speed is often about moving LESS data, not just doing faster math: keeping tiles inside on-chip SRAM (FlashAttention) unlocks massive speedups and 100k+ token context windows.',
        keyNodeIds: ['gpu-memory-hierarchy', 'gpu-flash-attention', 'paper-flashattention-2022', 'gpu-kv-cache-inference'],
        focusNodeId: 'gpu-flash-attention',
        scenePrompt:
          'FlashAttention actually performs slightly MORE total arithmetic than standard attention—so how is it 3×–4× faster in real life?',
        choices: [
          {
            label: 'It avoids slow round-trips to main VRAM by keeping tiled intermediate values inside ultra-fast on-chip SRAM',
            feedback:
              'Yes!! Memory I/O—not raw math—was the true bottleneck. Staying in SRAM makes FlashAttention both faster AND dramatically more memory-efficient.',
            isBreakthrough: true,
          },
          {
            label: 'It approximates attention by ignoring 80% of tokens',
            feedback:
              'That’s the beauty of FlashAttention: it is 100% mathematically EXACT, not an approximation!',
            isBreakthrough: false,
          },
          {
            label: 'It moves attention off the GPU onto the CPU',
            feedback:
              'Moving across PCIe to the CPU would be orders of magnitude slower!',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'gpu-ch-5',
        number: 5,
        title: 'Ten Thousand GPUs Acting as One Brain',
        era: '2023–Present',
        setting: 'Hyperscale NVLink AI Supercomputers',
        readMinutes: 2,
        paragraphs: [
          'A single frontier model can hold hundreds of billions of parameters—far too huge for one GPU’s memory. So engineers weave thousands of GPUs together using ultra-high-speed NVLink copper/optical fabrics (900+ GB/s per chip), splitting layers (Pipeline Parallelism), slicing individual matrices (Tensor Parallelism), and syncing gradients across entire data-center halls.',
          'Look back over the arc: from 2012 to today, available AI training compute jumped by over 100,000,000×! That relentless silicon engine is why Image Processing, Audio, Video, XR, and Frontier LLMs all surged simultaneously.',
        ],
        ahaMoment:
          'An AI supercomputer is really one giant virtual GPU stitched together by NVLink—where hardware co-design (silicon + interconnects + algorithms) drives every leap in intelligence.',
        keyNodeIds: ['gpu-distributed-clusters', 'gpu-compute-scaling', 'scaling-laws'],
        focusNodeId: 'gpu-compute-scaling',
        scenePrompt:
          'When a model’s weights don’t fit inside a single 80 GB GPU, how do distributed clusters run a single layer across 8 GPUs together?',
        choices: [
          {
            label: 'Tensor & Pipeline Parallelism linked by ultra-fast NVLink interconnects',
            feedback:
              'Mastered! Splitting weight matrices across tightly linked GPUs lets an entire rack act like one seamless mega-processor.',
            isBreakthrough: true,
          },
          {
            label: 'Compressing the weights into a ZIP file on disk during every matrix multiply',
            feedback:
              'Decompressing from disk mid-layer would stall GPUs completely.',
            isBreakthrough: false,
          },
          {
            label: 'Training 8 completely separate tiny chatbots that never talk to each other',
            feedback:
              'Isolated models don’t gain the unified capacity of one large coordinated network.',
            isBreakthrough: false,
          },
        ],
      },
    ],
  },

  /* ========================================================================
     4. NLP & AUDIO PROCESSING STORY
     ======================================================================== */
  'nlp-audio': {
    atlasId: 'nlp-audio',
    title: 'Voices in the Wire',
    subtitle: 'Turning Vibrating Air & Human Words Into Meaning',
    tagline:
      'Trace the remarkable journey from raw sound waves and painted spectrograms to Whisper, lifelike voices, and language understanding.',
    protagonistLens: 'You are an acoustics & language detective decoding how machines hear, speak, and read.',
    estimatedMinutes: 12,
    chapters: [
      {
        id: 'aud-ch-1',
        number: 1,
        title: 'Freezing Air Pressure Into Numbers',
        era: '1948–1970',
        setting: 'Bell Telephone Laboratories',
        readMinutes: 2,
        paragraphs: [
          'Sound is invisible: just tiny ripples of air pressure pushing against your eardrum thousands of times per second. A microphone turns that vibration into a fluctuating voltage, and digital audio slices it into rapid snapshots—typically 16,000 times per second for speech (16 kHz) or 44,100 times for music.',
          'Harry Nyquist and Claude Shannon proved a golden law: to faithfully capture a sound wave without ghostly distortion (aliasing), you must sample at least TWICE as fast as its highest pitch! Suddenly, a human voice became a clean 1D stream of numbers ready for math.',
        ],
        ahaMoment:
          'Digital audio is a high-speed flipbook of air pressure—and the Nyquist Theorem guarantees you lose zero audible pitch as long as you sample ≥ 2× the highest frequency.',
        keyNodeIds: ['aud-waveform-sampling'],
        focusNodeId: 'aud-waveform-sampling',
        scenePrompt:
          'Human hearing tops out near 20,000 Hz (20 kHz). Why were music CDs engineered at 44,100 samples per second (44.1 kHz)?',
        choices: [
          {
            label: 'Nyquist’s law requires sampling > 2× the 20 kHz ceiling so high pitches capture cleanly without aliasing',
            feedback:
              'Bullseye! 44.1 kHz safely clears the 2 × 20 kHz = 40 kHz Nyquist threshold with gentle room for analog filters.',
            isBreakthrough: true,
          },
          {
            label: 'Because 44,100 was the favorite lucky number of Sony’s CEO',
            feedback:
              'It was pure Shannon–Nyquist physics (plus tidy compatibility with early video tape formats)!',
            isBreakthrough: false,
          },
          {
            label: 'To make music play twice as fast',
            feedback:
              'Sampling rate controls fidelity & max frequency, not playback speed!',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'aud-ch-2',
        number: 2,
        title: 'The Plot Twist: Painting Sound as an Image',
        era: '1965–1980',
        setting: 'Speech Signal Processing Labs',
        readMinutes: 3,
        paragraphs: [
          'Staring at a raw 1D squiggly waveform is like trying to read a symphony from a seismograph—it’s nearly impossible to tell an "ah" from an "ee" by eye. So engineers borrowed the Short-Time Fourier Transform (FFT) from signal processing: chop audio into tiny 25-millisecond windows, measure every pitch’s energy, and stack those slices side by side.',
          'Then they warped the pitch axis onto the Mel Scale—matching how human ears hear musical octaves—creating the Mel-Spectrogram! Look closely at what just happened: SOUND TURNED INTO A 2D IMAGE (Time × Frequency × Brightness). Every tool built for Vision—2D filters, CNNs, and Vision Transformers—could suddenly "see" speech and music!',
        ],
        ahaMoment:
          'A Mel-Spectrogram paints invisible sound as a 2D picture tailored to human ears—bridging Audio Processing directly into Image Processing and Vision AI.',
        keyNodeIds: ['aud-mel-spectrogram', 'aud-mfcc-hmm', 'ip-fourier-fft'],
        focusNodeId: 'aud-mel-spectrogram',
        scenePrompt:
          'Why does a Mel-Spectrogram warp frequency onto the logarithmic Mel scale instead of keeping Hz linear?',
        choices: [
          {
            label: 'Human ears tell 100 Hz vs. 200 Hz apart easily, while 8,000 Hz vs. 8,100 Hz sound almost identical!',
            feedback:
              'Spot on! The Mel scale gives rich resolution to the lower speech formants our ears care most about.',
            isBreakthrough: true,
          },
          {
            label: 'Linear Hz frequencies cannot be computed by FFT',
            feedback:
              'FFT outputs linear frequencies first—we deliberately group them through triangular Mel filterbanks afterward!',
            isBreakthrough: false,
          },
          {
            label: 'To mute all vowels in a recording',
            feedback:
              'Vowels actually shine brightest as harmonic bands in the lower Mel bins!',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'aud-ch-3',
        number: 3,
        title: '680,000 Hours of Listening: Whisper & Speech Recognition',
        era: '2014–2022',
        setting: 'From Classical HMMs to OpenAI Whisper',
        readMinutes: 2,
        paragraphs: [
          'For decades, speech recognition was a fragile Rube Goldberg pipeline: extract 13 MFCC vocal fingerprints, run Hidden Markov Models for phonemes, bolt on a pronunciation dictionary, and hope there was no background cafe noise.',
          'In 2022, Whisper swept the entire pipeline away. It feeds an 80-bin Mel-Spectrogram straight into an Encoder-Decoder Transformer trained on 680,000 hours of diverse multilingual audio. Accents, street traffic, whispers, and 99 languages—all decoded cleanly end-to-end into punctuated text!',
        ],
        ahaMoment:
          'Modern ASR like Whisper treats hearing as a translation problem: read a 2D Mel-Spectrogram with an Encoder, and emit fluent text tokens with a Decoder.',
        keyNodeIds: ['aud-asr-whisper', 'paper-whisper-2022', 'transformer'],
        focusNodeId: 'aud-asr-whisper',
        scenePrompt:
          'How does Whisper handle heavy background noise and unfamiliar accents so much better than classic phoneme pipelines?',
        choices: [
          {
            label: 'End-to-end Transformer training on 680,000 hours of messy, real-world multilingual audio',
            feedback:
              'Exactly! Massive diverse weakly-supervised data + Transformer context lets the decoder infer words naturally even through noise.',
            isBreakthrough: true,
          },
          {
            label: 'It requires every speaker to read a 20-minute calibration script first',
            feedback:
              'Whisper works zero-shot out of the box—no speaker enrollment needed!',
            isBreakthrough: false,
          },
          {
            label: 'It strips all audio below 10 kHz',
            feedback:
              'Most human speech lives between 80 Hz and 8 kHz—removing it would erase the voice!',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'aud-ch-4',
        number: 4,
        title: 'Giving Machines a Soulful Voice',
        era: '2016–Present',
        setting: 'DeepMind WaveNet to Neural Audio Codecs',
        readMinutes: 2,
        paragraphs: [
          'Remember robotic GPS voices that stitched together choppy recorded syllables? DeepMind’s WaveNet shattered that illusion by predicting raw audio waveform samples directly with dilated causal convolutions—capturing breath, cadence, and subtle lip clicks that sounded startlingly human.',
          'Today, Text-to-Speech pairs a fast acoustic model with a Neural Vocoder (turning predicted Mel-Spectrograms into lush sound)—and the newest leap, Neural Audio Codecs (RVQ), compresses sound directly into discrete audio tokens so a single multimodal LLM can hear laughter, pause naturally, and speak back in 300 milliseconds without even converting to text first!',
        ],
        ahaMoment:
          'Neural Audio Codecs (RVQ) turn sound into discrete tokens just like words—allowing modern AI to listen and speak natively with emotion, tone, and zero text bottleneck.',
        keyNodeIds: ['aud-tts-vocoders', 'paper-wavenet-2016', 'aud-audio-codecs'],
        focusNodeId: 'aud-audio-codecs',
        scenePrompt:
          'Why do native speech-to-speech models use discrete RVQ Audio Tokens instead of always running ASR → Text LLM → TTS?',
        choices: [
          {
            label: 'Converting to text throws away tone, sarcasm, laughter, and adds huge latency!',
            feedback:
              'Exactly right! Native audio tokens preserve emotion, timing, and allow natural real-time conversation.',
            isBreakthrough: true,
          },
          {
            label: 'Text LLMs cannot output English punctuation',
            feedback:
              'Text LLMs handle punctuation great—what text misses is acoustic nuance and ultra-low turnaround latency.',
            isBreakthrough: false,
          },
          {
            label: 'Audio tokens require no microphone',
            feedback:
              'You still need a microphone to capture the air pressure wave first!',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'aud-ch-5',
        number: 5,
        title: 'From Keyword Counting to Deep Language Meaning',
        era: '1972–Present',
        setting: 'Information Retrieval to Modern Hybrid NLP',
        readMinutes: 3,
        paragraphs: [
          'Before Transformers, how did search engines understand text? TF-IDF and BM25 counted rare, signature words—smart enough to rank exact keyword matches (and still vital inside modern Hybrid RAG search!), while Grammar & Named Entity Recognition (NER) parsed "Who did What to Whom."',
          'Then Word2Vec placed words on a geometric map where King − Man + Woman ≈ Queen, and Seq2Seq translation invented the very Attention bridge that ignited the Transformer era. Today, classic BM25 precision, neural embeddings, and audio-native Transformers work hand-in-hand.',
        ],
        ahaMoment:
          'NLP evolved from counting rare keywords (TF-IDF/BM25) → parsing grammar (NER) → mapping geometry of meaning (Word2Vec) → contextual attention (Transformers). Modern RAG still fuses keyword + semantic search!',
        keyNodeIds: ['nlp-tfidf-bow', 'nlp-syntax-ner', 'word2vec', 'nlp-seq2seq-beam', 'nlp'],
        focusNodeId: 'nlp-seq2seq-beam',
        scenePrompt:
          'Why do top production RAG search engines STILL combine classic BM25 keyword search with modern neural vector embeddings?',
        choices: [
          {
            label: 'BM25 nails exact part numbers/names while embeddings understand synonyms and paraphrased intent!',
            feedback:
              'Hybrid search mastery! Combining exact lexical precision with semantic understanding beats either approach alone.',
            isBreakthrough: true,
          },
          {
            label: 'Because neural embeddings cannot read lowercase letters',
            feedback:
              'Embeddings read lowercase fine—they just occasionally blur exact rare IDs or codes where BM25 shines!',
            isBreakthrough: false,
          },
          {
            label: 'Because BM25 requires a 100-GPU cluster',
            feedback:
              'BM25 is lightweight inverted-index math that runs in milliseconds on a single CPU!',
            isBreakthrough: false,
          },
        ],
      },
    ],
  },

  /* ========================================================================
     5. VR, AR & SPATIAL COMPUTING STORY
     ======================================================================== */
  'xr-spatial': {
    atlasId: 'xr-spatial',
    title: 'Breaking the Glass',
    subtitle: 'How Computers Stepped Out of Flat Screens Into Our 3D World',
    tagline:
      'Step inside the physics, optics, 1000 Hz sensors, and neural 3D engines that convince the human brain a virtual object is really there.',
    protagonistLens: 'You are a spatial computing engineer tricking human eyes, inner ears, and hands into believing.',
    estimatedMinutes: 13,
    chapters: [
      {
        id: 'xr-ch-1',
        number: 1,
        title: 'Two Eyes, One World',
        era: '1968–1994',
        setting: 'Harvard’s "Sword of Damocles" Lab',
        readMinutes: 2,
        paragraphs: [
          'In 1968, Ivan Sutherland bolted two tiny cathode-ray screens to a ceiling-suspended arm so heavy they nicknamed it "The Sword of Damocles." When you slipped your head inside, floating wireframe cubes hovered in mid-air—the birth of both VR and AR.',
          'How does a flat piece of glass create jaw-dropping 3D depth? Your eyes sit roughly 63 millimeters apart (IPD), so each eye naturally sees a slightly shifted angle of the room. Render two slightly offset virtual cameras—one per eye—through folded Pancake Lenses, and your visual cortex fuses them instantly into solid, touchable volume!',
        ],
        ahaMoment:
          'Stereoscopic 3D isn’t magic—it’s geometry: showing your left and right eyes two views separated by your exact Interpupillary Distance (~63 mm) triggers your brain’s built-in depth fusion.',
        keyNodeIds: ['xr-virtuality-continuum', 'paper-sutherland-1968', 'xr-stereoscopy-optics'],
        focusNodeId: 'xr-stereoscopy-optics',
        scenePrompt:
          'Why do modern headsets use folded "Pancake Optics" instead of thick classic magnifying lenses?',
        choices: [
          {
            label: 'Pancake lenses bounce light back and forth inside a slim polarized stack, slashing headset thickness & weight!',
            feedback:
              'Spot on! Folding the optical path lets displays sit millimeters from the lens with razor-sharp edge-to-edge clarity.',
            isBreakthrough: true,
          },
          {
            label: 'Pancake lenses remove the need for a left and right eye view',
            feedback:
              'You still need stereoscopic left/right images for true 3D depth!',
            isBreakthrough: false,
          },
          {
            label: 'They only display black-and-white wireframes',
            feedback:
              'Pancake optics transmit full high-resolution color micro-OLED displays cleanly.',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'xr-ch-2',
        number: 2,
        title: 'Anchoring Space: 1000 Hz Sensors & Visual SLAM',
        era: '2007–2018',
        setting: 'Inside-Out Tracking & Room-Scale Mapping',
        readMinutes: 3,
        paragraphs: [
          'If you lean forward to inspect a virtual chess piece and the piece drifts away with your face, the illusion shatters instantly. Headsets need 6 Degrees of Freedom (6DoF): 3 rotations plus 3 positions in space. An Inertial Measurement Unit (IMU) measures rapid head tilts 1,000 times per second—super fast, but prone to tiny drift over seconds.',
          'To kill drift completely, outward-facing cameras run Visual SLAM (Simultaneous Localization and Mapping): spotting unique corner keypoints on your bookshelf and desk (descendants of SIFT/ORB!) to triangulate a rock-solid 3D room map AND lock your exact millimeter pose inside it. Add Depth Occlusion, and a virtual robot can walk BEHIND your real couch!',
        ],
        ahaMoment:
          '6DoF Sensor Fusion pairs a fast-but-drifty 1000 Hz IMU with drift-free Visual SLAM cameras—locking virtual holograms solidly onto your real furniture.',
        keyNodeIds: ['xr-6dof-tracking-imu', 'xr-visual-slam', 'paper-orb-slam-2015', 'xr-depth-occlusion'],
        focusNodeId: 'xr-visual-slam',
        scenePrompt:
          'Why do modern standalone headsets fuse BOTH an IMU AND outward cameras instead of relying on an IMU alone?',
        choices: [
          {
            label: 'The IMU gives ultra-fast 1000 Hz motion updates, while cameras cancel out accumulated position drift using room landmarks!',
            feedback:
              'Exact sensor-fusion synergy! Neither sensor alone achieves sub-millimeter, zero-drift, 1000 Hz tracking.',
            isBreakthrough: true,
          },
          {
            label: 'Because IMUs only work outdoors in direct sunlight',
            feedback:
              'IMUs work in pitch darkness—their issue is double-integration drift over time, which cameras fix!',
            isBreakthrough: false,
          },
          {
            label: 'Cameras are only used to take selfies',
            feedback:
              'Inside-out tracking cameras continuously triangulate 3D room landmarks for Visual SLAM.',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'xr-ch-3',
        number: 3,
        title: 'The 20-Millisecond War Against Motion Sickness',
        era: '2014–2024',
        setting: 'Real-Time Graphics & Eye-Tracking Labs',
        readMinutes: 3,
        paragraphs: [
          'Your inner ear detects a head turn immediately. If the pixels in your headset lag behind by even 50 milliseconds, your brain screams "vestibular mismatch!" and triggers nausea. XR engineers fight a ruthless race called Motion-to-Photon Latency: keep the entire loop—sensor read, GPU stereo render, display flash—under 20 milliseconds at 90–120 FPS, with Asynchronous Timewarp nudging frames at the last microsecond!',
          'Rendering 4K per eye at 90 FPS is brutal even for top GPUs. The brilliant shortcut? Eye-Tracked Foveated Rendering! Your human eye only sees razor-sharp detail inside a tiny 5° fovea right where you’re looking; everything in your peripheral vision is naturally blurry. Track the pupil, render crisp 100% pixels ONLY where you stare, and slash GPU shading work by up to 70%—while looking 100% crisp to you!',
        ],
        ahaMoment:
          'Foveated Rendering hacks human biology: render crystal-sharp pixels only inside the 5° spot your eyes actually look at, saving 70% GPU power so headsets stay locked at buttery-smooth 90+ FPS.',
        keyNodeIds: ['xr-rendering-latency', 'xr-foveated-rendering', 'xr-spatial-audio-hrtf'],
        focusNodeId: 'xr-foveated-rendering',
        scenePrompt:
          'You drop a headset’s shading budget by 65% using Eye-Tracked Foveated Rendering. What does the wearer notice?',
        choices: [
          {
            label: 'Almost nothing—every object they glance at is razor-sharp while framerate stays silky smooth!',
            feedback:
              'Biology + GPU engineering at its finest! Wherever your pupil darts, the high-res circle darts with it before you can notice.',
            isBreakthrough: true,
          },
          {
            label: 'The entire center of their vision turns pixelated',
            feedback:
              'It’s the exact opposite—the center of gaze gets full crisp resolution while the unseen periphery softens!',
            isBreakthrough: false,
          },
          {
            label: 'Stereo 3D collapses into 2D',
            feedback:
              'Both eyes keep full stereo parallax; only peripheral pixel density is reduced.',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'xr-ch-4',
        number: 4,
        title: 'Your Hands & Eyes Become the Controller',
        era: '2020–Present',
        setting: 'Passthrough Mixed Reality & Waveguide Glasses',
        readMinutes: 2,
        paragraphs: [
          'To blend digital tools into everyday life, headsets use two optical paths: high-speed Video Passthrough (cameras filming your room at ~12 ms latency so virtual light and shadows blend seamlessly) or featherweight Optical Waveguide glasses that project laser light directly onto transparent glass.',
          'Even better, neural hand-tracking models watch your 21 finger joints in real time. Look at a floating button with your eyes and lightly tap thumb-to-index finger in your lap—zero handheld plastic controllers needed—while 360° Spatial Audio (HRTF) bends sound around the shape of your ears so a virtual voice truly sounds like it’s behind your left shoulder.',
        ],
        ahaMoment:
          'Gaze-and-Pinch interaction + 360° HRTF Spatial Audio + 12 ms Passthrough make digital apps feel like effortless physical objects sharing your living room.',
        keyNodeIds: ['xr-passthrough-optics', 'xr-hand-body-tracking', 'xr-spatial-audio-hrtf'],
        focusNodeId: 'xr-passthrough-optics',
        scenePrompt:
          'What is the main advantage of Video Passthrough (VST) over transparent Optical Waveguide AR glasses today?',
        choices: [
          {
            label: 'VST can render true solid black shadows and block real light pixel-by-pixel for opaque holograms!',
            feedback:
              'Yes! Additive optical waveguides can only add light (making holograms look slightly ghostly), whereas VST controls every pixel cleanly.',
            isBreakthrough: true,
          },
          {
            label: 'VST glasses weigh less than 15 grams with no cameras',
            feedback:
              'Transparent waveguides are lighter; VST requires cameras, displays, and more compute.',
            isBreakthrough: false,
          },
          {
            label: 'VST doesn’t need any battery',
            feedback:
              'Both VST headsets and active waveguide glasses require battery power.',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'xr-ch-5',
        number: 5,
        title: 'Photoreal 3D Splats & Spatial AI Copilots',
        era: '2023–Present',
        setting: 'The Spatial AI Frontier',
        readMinutes: 2,
        paragraphs: [
          'For 40 years, building realistic 3D rooms meant painstakingly modeling millions of triangles by hand. Then 3D Gaussian Splatting (3DGS) stunned the graphics world: capture a quick smartphone walk-around video, optimize millions of tiny glowing, translucent 3D ellipsoids ("splats") with GPU CUDA rasterizers, and step straight back inside a photorealistic memory at 100+ FPS!',
          'Now connect all five worlds: lightweight AR glasses see your workspace (Video + Depth), hear your question (Audio LLM), understand your tools (Multimodal AI), and pin a glowing 3D arrow onto the exact bolt to turn next. That is the Spatial AI Copilot.',
        ],
        ahaMoment:
          '3D Gaussian Splatting turns ordinary photos into 100 FPS walkthroughable 3D memories—and Spatial AI Agents unite Vision, Audio, GPUs, AI, and XR right in front of your eyes.',
        keyNodeIds: ['xr-neural-3d-worlds', 'paper-3dgs-2023', 'xr-spatial-ai-agents'],
        focusNodeId: 'xr-spatial-ai-agents',
        scenePrompt:
          'Why did 3D Gaussian Splatting (3DGS) leap ahead of classic NeRFs for live 90 FPS VR headsets?',
        choices: [
          {
            label: 'It rasterizes explicit 3D Gaussian splats directly on GPU tiles at 100+ FPS instead of querying a slow MLP along every ray!',
            feedback:
              'Bullseye! Explicit GPU tile-based splatting gives photorealistic neural captures at smooth VR framerates.',
            isBreakthrough: true,
          },
          {
            label: 'It only draws 2D flat stickers',
            feedback:
              '3DGS renders true view-dependent 3D geometry with reflections and full 6DoF parallax!',
            isBreakthrough: false,
          },
          {
            label: 'It eliminates the need for a GPU',
            feedback:
              '3DGS actually relies on custom parallel CUDA GPU sorting and tile rasterizers!',
            isBreakthrough: false,
          },
        ],
      },
    ],
  },

  /* ========================================================================
     6. DATA STRUCTURES & ALGORITHMS STORY
     ======================================================================== */
  'dsa-core': {
    atlasId: 'dsa-core',
    title: 'The Architects of Speed',
    subtitle: 'How Clever Structure Turns Centuries Into Milliseconds',
    tagline:
      'Discover why choosing the right Data Structure and Algorithm beats raw hardware by 100,000×—from RAM arrays and hashing to A* search and Dynamic Programming.',
    protagonistLens: 'You are a systems architect optimizing software from sluggish brute-force into effortless elegance.',
    estimatedMinutes: 13,
    chapters: [
      {
        id: 'dsa-ch-1',
        number: 1,
        title: 'The Million-Fold Difference: Big-O & Memory',
        era: '1955–1965',
        setting: 'Early Mainframe Rooms & CPU Cache Lines',
        readMinutes: 2,
        paragraphs: [
          'Imagine two programmers asked to find duplicate usernames in a database of 1,000,000 people. The first writes a quick nested loop comparing every user against every other user—O(n²), roughly 500 BILLION comparisons, freezing the server for hours! The second drops each username into a Hash Table as they scan once—O(n), finishing in 40 milliseconds!',
          'That is the superpower of Big-O Complexity and memory layout. Inside real RAM, an Array sits side-by-side so CPUs pull neighbors straight into L1 cache in O(1), while a Linked List links scattered pointers for O(1) splicing. Understanding how your data sits in memory is step one of every fast system—including GPU tensors!',
        ],
        ahaMoment:
          'Buying a 2× faster computer cannot save an O(n²) algorithm—switching to an O(n) or O(log n) structure wins by a million times!',
        keyNodeIds: ['dsa-big-o-complexity', 'dsa-arrays-linked-lists', 'dsa-stacks-queues', 'dsa-hash-tables'],
        focusNodeId: 'dsa-hash-tables',
        scenePrompt:
          'You need to check whether any two numbers in an unsorted list of 500,000 integers add up to 100. What runs in milliseconds instead of minutes?',
        choices: [
          {
            label: 'Check every pair (i, j) with two nested loops — O(n²)',
            feedback:
              '500,000² / 2 = 125 BILLION pairs! That stalls on a single CPU thread.',
            isBreakthrough: false,
          },
          {
            label: 'Scan once while checking if (100 − x) is already in a Hash Set — O(n)',
            feedback:
              'Instant win! Replacing the inner search loop with an O(1) Hash Table lookup drops 125 billion ops down to 500,000!',
            isBreakthrough: true,
          },
          {
            label: 'Store the numbers in a Linked List and compare every pair',
            feedback:
              'Still O(n²), AND pointer chasing makes cache performance even slower!',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'dsa-ch-2',
        number: 2,
        title: 'Cut the Universe in Half: Binary Search & O(n log n) Sorting',
        era: '1945–1961',
        setting: 'von Neumann’s EDVAC to Tony Hoare’s Quicksort',
        readMinutes: 3,
        paragraphs: [
          'If a billion records are sorted, how many checks does Binary Search need to locate any record? Not 500 million—just THIRTY! Cutting the remaining universe clean in half each step (log₂ 1,000,000,000 ≈ 30) is one of the most magical laws in mathematics.',
          'And how do we sort chaos cleanly in the first place? Divide-and-Conquer! John von Neumann’s Merge Sort splits an array in two, sorts each half, and smoothly zips them back together in guaranteed O(n log n). Tony Hoare’s Quicksort partitions items around a pivot right in-place for blistering cache speed—right at the mathematical Ω(n log n) speed limit!',
        ],
        ahaMoment:
          'Divide-and-Conquer turns quadratic walls into logarithmic elegance: halve the space for O(log n) search, and split-and-combine for O(n log n) sorting.',
        keyNodeIds: ['dsa-binary-search-divide', 'dsa-sorting-algorithms', 'paper-quicksort-1961'],
        focusNodeId: 'dsa-sorting-algorithms',
        scenePrompt:
          'A phone book has 1,000,000 sorted entries. Roughly how many pages do you open with Binary Search?',
        choices: [
          {
            label: 'About 20 pages (since 2²⁰ ≈ 1,048,576)!',
            feedback:
              'Bullseye! Every single flip cuts 50% of the remaining book away—turning a million-step scan into 20 instant checks.',
            isBreakthrough: true,
          },
          {
            label: 'About 500,000 pages',
            feedback:
              '500,000 is the average cost of a linear O(n) scan—Binary Search crushes that exponentially!',
            isBreakthrough: false,
          },
          {
            label: 'About 1,000 pages',
            feedback:
              'That would be √n—logarithmic O(log n) is vastly faster: just 20 steps!',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'dsa-ch-3',
        number: 3,
        title: 'Branching Engines: Balanced Trees, B+ Trees, Heaps & Tries',
        era: '1959–1970',
        setting: 'Database Storage Engines & Search Bars',
        readMinutes: 2,
        paragraphs: [
          'Sorted arrays are great for Binary Search—until you try inserting a new customer in the middle and have to shove 10 million rows to the right! Self-Balancing Trees (AVL, Red-Black, and disk-friendly B+ Trees) keep keys sorted dynamically with O(log n) search, insert, AND range queries ("all orders from May").',
          'Two specialized tree cousins unlock huge real-world powers: a Binary Min-Heap packs a priority queue inside a flat array so the single highest-priority task is ALWAYS at index 0, while a Prefix Trie walks character-by-character so autocomplete and LLM BPE tokenizers look up words in O(word length) no matter how massive the dictionary grows!',
        ],
        ahaMoment:
          'Balanced Trees keep dynamic data sorted in O(log n), Heaps serve top priority in O(1) peek / O(log n) pop, and Tries match prefixes in O(word length) regardless of dictionary size.',
        keyNodeIds: ['dsa-trees-bst-heaps', 'dsa-tries-strings'],
        focusNodeId: 'dsa-trees-bst-heaps',
        scenePrompt:
          'You are building an autocomplete dropdown for 5,000,000 product names. Which data structure finds all matches starting with "neur" in 4 steps?',
        choices: [
          {
            label: 'A Prefix Trie walking n → e → u → r directly to the matching subtree!',
            feedback:
              'Exact! Prefix lookup takes O(prefix length) steps—completely independent of the 5,000,000 total entries.',
            isBreakthrough: true,
          },
          {
            label: 'A plain Hash Table hashing the full product name',
            feedback:
              'Hash Tables nail exact matches, but scramble keys so they cannot efficiently find all strings sharing a prefix!',
            isBreakthrough: false,
          },
          {
            label: 'A LIFO Stack popping every item',
            feedback:
              'Popping 5,000,000 items on every keystroke would freeze the UI!',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'dsa-ch-4',
        number: 4,
        title: 'Navigating Connected Worlds: Graphs, BFS/DFS, Dijkstra & A*',
        era: '1959–1968',
        setting: 'Amsterdam Cafe & Stanford’s Shakey the Robot',
        readMinutes: 3,
        paragraphs: [
          'Real life isn’t a straight line—roads, social webs, build dependencies, and neural-network computation graphs are interconnected Graphs. Swap a Queue (BFS) for a Stack (DFS) and you switch from finding fewest-hop routes to detecting cycles and computing Topological Sort—the exact algorithm PyTorch runs in reverse to execute Backpropagation!',
          'When roads have travel times, Edsger Dijkstra paired BFS with a Min-Heap Priority Queue to always expand the closest frontier intersection next—finding optimal weighted routes in O((V + E) log V). Nine years later, A* Search added an admissible compass heuristic f(n) = g(n) + h(n), guiding GPS apps, video games, and 3D SLAM robots straight toward the goal!',
        ],
        ahaMoment:
          'BFS uses a Queue (unweighted shortest path), DFS uses a Stack (cycles & Topological Sort → Autograd!), Dijkstra upgrades the Queue to a Min-Heap (weighted routes), and A* aims a heuristic compass toward the goal.',
        keyNodeIds: ['dsa-graphs-bfs-dfs', 'dsa-shortest-paths-astar', 'paper-dijkstra-1959', 'paper-astar-1968'],
        focusNodeId: 'dsa-shortest-paths-astar',
        scenePrompt:
          'You upgrade unweighted BFS to handle real highway driving times (all positive minutes). What single data structure replaces the FIFO Queue?',
        choices: [
          {
            label: 'A Min-Heap Priority Queue ordered by shortest cumulative travel time (Dijkstra’s algorithm!)',
            feedback:
              'Spot on! Always settling the closest unvisited intersection next guarantees exact shortest weighted paths in O((V + E) log V).',
            isBreakthrough: true,
          },
          {
            label: 'A LIFO Stack',
            feedback:
              'A Stack gives DFS, which dives arbitrarily down long detours without respecting shortest weighted cost.',
            isBreakthrough: false,
          },
          {
            label: 'A Prefix Trie',
            feedback:
              'Tries match string prefixes rather than prioritizing minimum weighted graph distances.',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'dsa-ch-5',
        number: 5,
        title: 'Remembering the Past: Dynamic Programming, Greedy & Union-Find',
        era: '1956–Present',
        setting: 'RAND Bellman Equations to Modern AI & Compression',
        readMinutes: 3,
        paragraphs: [
          'When a problem branches into millions of overlapping choices—finding optimal DNA alignments, computing Git diffs, choosing items for a knapsack, or teaching a Reinforcement Learning agent to win a game—naive recursion explodes into O(2ⁿ) rework. Richard Bellman’s Dynamic Programming breaks the curse: solve each overlapping subproblem ONCE and cache it in a Memoization table (top-down) or fill a clean grid (bottom-up)!',
          'And when the Greedy Choice Property holds, you can go even leaner: Huffman compression builds optimal bit codes greedily, and Kruskal’s Minimum Spanning Tree sorts cables cheapest-first while Union-Find (DSU) with Path Compression checks connectivity in practically O(1) time (inverse Ackermann α(n) ≤ 4)!',
        ],
        ahaMoment:
          'Dynamic Programming remembers overlapping subproblems to crush O(2ⁿ) into polynomial time (and directly powers RL’s Bellman Equation!); Greedy + Union-Find solves provably local-optimal networks even faster.',
        keyNodeIds: ['dsa-dynamic-programming', 'dsa-greedy-union-find', 'q-learning-dqn', 'backpropagation'],
        focusNodeId: 'dsa-dynamic-programming',
        scenePrompt:
          'Your recursive Fibonacci / path optimizer recalculates the same subproblem 10,000,000 times and hangs. What fixes it immediately?',
        choices: [
          {
            label: 'Cache solved subproblems in a Memoization map or Bottom-Up DP table so each state computes only once!',
            feedback:
              'DSA Mastery unlocked! Eliminating redundant overlapping subproblems collapses exponential O(2ⁿ) explosions into crisp linear or polynomial speed.',
            isBreakthrough: true,
          },
          {
            label: 'Rename the function variables to shorter letters',
            feedback:
              'Variable names don’t change exponential call-tree growth—caching overlapping states does!',
            isBreakthrough: false,
          },
          {
            label: 'Run Quicksort on the recursion stack',
            feedback:
              'Sorting doesn’t deduplicate overlapping recursive subproblems—DP memoization does!',
            isBreakthrough: false,
          },
        ],
      },
    ],
  },

  /* ========================================================================
     7. BUSINESS INTELLIGENCE & ANALYTICS STORY
     ======================================================================== */
  'bi-analytics': {
    atlasId: 'bi-analytics',
    title: 'From Raw Receipts to Boardroom Clarity',
    subtitle: 'How Messy Operational Data Becomes Trusted Strategy & AI Analytics',
    tagline:
      'Walk step-by-step through the full Business Intelligence stack—from OLTP checkout databases and Kimball Star Schemas to Columnar Lakehouses, A/B experiments, and Text-to-SQL AI analysts.',
    protagonistLens: 'You are the lead Data & BI Architect transforming a noisy retail company into a data-driven powerhouse.',
    estimatedMinutes: 13,
    chapters: [
      {
        id: 'bi-ch-1',
        number: 1,
        title: 'Monday Morning Meltdown: OLTP vs. OLAP & Analytical SQL',
        era: '1970–1993',
        setting: 'Live E-Commerce Checkout Floor',
        readMinutes: 2,
        paragraphs: [
          'It is Black Friday morning. Thousands of shoppers are clicking "Buy Now" every second on your Postgres checkout database (OLTP). Suddenly, an analyst runs a giant 5-year revenue summary query straight against the live checkout tables—CPU spikes to 100%, tables lock, and customer orders freeze!',
          'That painful lesson forged the first law of Business Intelligence: separate OLTP (fast single-row app writes) from OLAP (dedicated analytical warehouses). Paired with E. F. Codd’s relational tables and Analytical SQL Window Functions (`SUM() OVER`, `LAG()`), analysts can compute rolling 30-day revenue and year-over-year trends over millions of rows without touching live checkout!',
        ],
        ahaMoment:
          'Never run heavy historical analytics on your live app database: separate OLTP (transactions) from OLAP (analysis) and unlock Window Functions for effortless trend math.',
        keyNodeIds: ['bi-foundations-oltp-olap', 'bi-relational-sql', 'paper-codd-1970'],
        focusNodeId: 'bi-foundations-oltp-olap',
        scenePrompt:
          'A finance analyst needs 3-year monthly cohort totals every hour, while checkout must respond in < 50 ms. What is the clean architectural fix?',
        choices: [
          {
            label: 'Sync orders into a separate OLAP analytical warehouse so dashboards never compete with live OLTP checkout!',
            feedback:
              'Spot on! Separating OLTP and OLAP protects customers while unlocking fast multi-million-row analytics.',
            isBreakthrough: true,
          },
          {
            label: 'Ban analysts from querying revenue data altogether',
            feedback:
              'Flying blind hurts the business—the goal is safe, fast, separated analytics!',
            isBreakthrough: false,
          },
          {
            label: 'Email raw CSV files manually every 10 minutes',
            feedback:
              'Manual CSVs break immediately, drift out of sync, and create security headaches.',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'bi-ch-2',
        number: 2,
        title: 'Taming the 200-Table Jungle: Star Schemas & Modern ELT',
        era: '1996–2016',
        setting: 'Kimball Modeling Room & dbt Pipelines',
        readMinutes: 3,
        paragraphs: [
          'Your warehouse is running, but analysts still complain: calculating profit requires joining 14 cryptic app tables, and one bad join accidentally double-counts revenue! Ralph Kimball’s Star Schema brings instant clarity: place measurable business events in one clean central Fact Table (`fact_sales`) surrounded by descriptive Dimension Tables (`dim_date`, `dim_product`, `dim_store`, `dim_customer`).',
          'Instead of fragile middle-tier scripts, Modern ELT loads raw data straight into the warehouse first and transforms it with version-controlled SQL DAGs (dbt)—running automated uniqueness, non-null, and freshness tests on every single commit!',
        ],
        ahaMoment:
          'Kimball Star Schemas turn 14-table join nightmares into crystal-clear 1-hop business queries, while Modern ELT/dbt keeps raw data safe and every transformation tested in Git.',
        keyNodeIds: ['bi-dimensional-star-schema', 'bi-etl-elt-pipelines'],
        focusNodeId: 'bi-dimensional-star-schema',
        scenePrompt:
          'A customer upgrades from "Basic" to "Enterprise" in July, and you still need Q1 reports to accurately show they were "Basic" in Q1. Which dimensional modeling pattern solves this?',
        choices: [
          {
            label: 'Slowly Changing Dimension Type 2 (keep a new versioned row with effective_from / effective_to dates)',
            feedback:
              'Bullseye! SCD Type 2 preserves full historical truth so past quarterly reports never silently rewrite history.',
            isBreakthrough: true,
          },
          {
            label: 'Overwrite their tier in-place and erase their Q1 history',
            feedback:
              'Overwriting (SCD Type 1) makes historical Q1 Enterprise revenue look artificially inflated!',
            isBreakthrough: false,
          },
          {
            label: 'Delete the customer’s Q1 orders',
            feedback:
              'Deleting orders corrupts financial accounting—versioned dimensions preserve both history and truth.',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'bi-ch-3',
        number: 3,
        title: '50× Speed at Fraction Cost: Columnar Parquet & The Lakehouse',
        era: '2012–2021',
        setting: 'Cloud Columnar Engines & Open Iceberg Lakehouses',
        readMinutes: 2,
        paragraphs: [
          'Your business explodes to 500 million rows and 120 columns. Why does `SELECT region, SUM(revenue)` finish in 0.4 seconds on Snowflake, BigQuery, or DuckDB? Because Columnar Storage (Apache Parquet) stores each column contiguously! The engine skips the other 118 columns completely, compresses repeated strings 10×, and skips entire date blocks using min/max Zone Maps.',
          'And instead of paying twice for a BI Warehouse AND a separate AI Data Lake, the Open Data Lakehouse (Apache Iceberg / Delta Lake) adds ACID transactions and Time Travel right onto cheap Parquet object storage—organizing Bronze (raw) → Silver (clean) → Gold (BI Star KPIs & ML features) in one unified house!',
        ],
        ahaMoment:
          'Columnar storage slashes disk reads by 95% via column pruning & SIMD vectors, and the Medallion Lakehouse unifies BI dashboards and AI training on one open ACID foundation.',
        keyNodeIds: ['bi-columnar-warehouses', 'bi-data-lakehouse', 'paper-lakehouse-2021'],
        focusNodeId: 'bi-data-lakehouse',
        scenePrompt:
          'Why did companies adopt Open Lakehouse formats (Apache Iceberg / Delta Lake) over raw uncataloged S3 Parquet folders?',
        choices: [
          {
            label: 'They add ACID transactions, schema enforcement, and Time Travel so BI dashboards never read half-written corrupt files!',
            feedback:
              'Exact! Open metadata transaction logs turn fragile raw file lakes into reliable, audit-ready BI + AI warehouses.',
            isBreakthrough: true,
          },
          {
            label: 'Because Iceberg turns all numbers into JPEG images',
            feedback:
              'Iceberg organizes crisp Parquet data files with atomic snapshot manifests.',
            isBreakthrough: false,
          },
          {
            label: 'Because object storage cannot store Parquet files without a proprietary vendor',
            feedback:
              'Open formats like Parquet + Iceberg specifically eliminate vendor lock-in!',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'bi-ch-4',
        number: 4,
        title: 'One Source of Truth: OLAP Slicing, Semantic KPIs & Visual Clarity',
        era: '1983–2022',
        setting: 'The Executive Strategy Room',
        readMinutes: 3,
        paragraphs: [
          'Finance and Sales walk into the quarterly board meeting with TWO different Revenue numbers—instant chaos! A Semantic Layer fixes metric drift permanently by defining every KPI (`Net Revenue`, `Gross Margin %`, `Net Dollar Retention`) ONCE in code so Power BI, Tableau, Looker, and Excel all speak the exact same truth.',
          'Now executives slice the OLAP cube (Roll-Up to Quarter, Slice to Europe, Drill-Down to Product Line) on calm, high-data-ink Tufte dashboards—spotting in 5 seconds that European Edge Hardware margin dropped to 28% while Cloud AI soared at 70%!',
        ],
        ahaMoment:
          'A governed Semantic Layer guarantees every team sees the exact same KPI definition, while clean Tufte visuals and OLAP Drill-Down expose root causes in 5 seconds.',
        keyNodeIds: ['bi-olap-cubes-slice-dice', 'paper-gray-datacube-1997', 'bi-kpi-metrics-semantic', 'bi-data-visualization-dashboards'],
        focusNodeId: 'bi-olap-cubes-slice-dice',
        scenePrompt:
          'Finance, Sales, and Marketing dashboards all report different "Gross Margin %" numbers for Q4. What fixes this permanently?',
        choices: [
          {
            label: 'Define Gross Margin % once inside a governed Semantic Layer consumed by every BI tool!',
            feedback:
              'Single source of truth unlocked! Centralizing canonical KPI logic eliminates conflicting boardroom spreadsheets forever.',
            isBreakthrough: true,
          },
          {
            label: 'Average the three conflicting numbers together before the meeting',
            feedback:
              'Averaging three broken formulas just creates a fourth wrong number!',
            isBreakthrough: false,
          },
          {
            label: 'Switch all charts to 3D exploding pie charts',
            feedback:
              '3D pie charts actually distort perception AND leave the conflicting underlying formulas unfixed!',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'bi-ch-5',
        number: 5,
        title: 'Proving Causality & Unleashing Governed AI Data Analysts',
        era: '2007–Present',
        setting: 'Experimentation Platform & Conversational AI BI',
        readMinutes: 3,
        paragraphs: [
          'Dashboards tell you WHAT happened—now prove WHAT CAUSED IT! Controlled A/B Testing randomly splits users into Control vs. Treatment with pre-set statistical power (never peeking early!) while Cohort Retention heatmaps make sure shiny new signups never hide quiet churn. Meanwhile, Data Governance & Observability watch freshness SLAs, column lineage, and RBAC/PII privacy automatically.',
          'Finally, connect your governed Semantic Layer to an AI Data Analyst via RAG & Tool Use: executives ask plain-English questions, the agent writes verified SQL respecting Row-Level Security, shows its exact query for 1-click audit, and highlights the real business drivers in seconds!',
        ],
        ahaMoment:
          'Modern BI culminates in three layers working in harmony: Controlled A/B Causality + Automated Data Governance + Semantic-Grounded AI Analysts that answer questions safely in seconds.',
        keyNodeIds: ['bi-ab-testing-causal', 'bi-data-governance-quality', 'bi-augmented-ai-analytics', 'rag', 'agentic-ai'],
        focusNodeId: 'bi-augmented-ai-analytics',
        scenePrompt:
          'You want executives to ask an AI Copilot plain-English revenue questions without hallucinated numbers or leaking confidential rows. What must sit between the LLM and the raw warehouse?',
        choices: [
          {
            label: 'A governed Semantic Layer (via RAG) + read-only SQL validation + Row-Level Security (RBAC)!',
            feedback:
              'BI Mastery complete! Semantic grounding + RBAC governance turns conversational AI from risky guesswork into trusted boardroom intelligence.',
            isBreakthrough: true,
          },
          {
            label: 'Give the LLM admin write access directly to 500 undocumented raw OLTP tables',
            feedback:
              'Undocumented raw tables cause rampant SQL hallucinations, and admin write access on live OLTP is a catastrophic security risk!',
            isBreakthrough: false,
          },
          {
            label: 'Hide the generated SQL so nobody can verify how the AI calculated the chart',
            feedback:
              'Showing transparent SQL citations builds executive trust and lets analysts verify every insight in 1 click!',
            isBreakthrough: false,
          },
        ],
      },
    ],
  },

  /* ========================================================================
     8. UNIFIED MULTIMODAL BRIDGE STORY
     ======================================================================== */
  unified: {
    atlasId: 'unified',
    title: 'The Grand Convergence',
    subtitle: 'When Five Separate Sciences Became One Unified Engine',
    tagline:
      'See the bird’s-eye story of how Pixels, Sound Waves, GPUs, Transformers, and 3D Spatial Worlds locked together like puzzle pieces.',
    protagonistLens: 'You are standing at the master corkboard tracing the crimson threads linking all five Atlases.',
    estimatedMinutes: 10,
    chapters: [
      {
        id: 'uni-ch-1',
        number: 1,
        title: 'One Secret Language: Everything Becomes a Tensor',
        era: 'The Universal Bridge',
        setting: 'The Multimodal Convergence Room',
        readMinutes: 2,
        paragraphs: [
          'For fifty years, Image Processing, Audio Acoustics, Natural Language, Computer Graphics, and AI lived in separate university buildings with separate textbooks. Then something astonishing happened: every single field discovered how to translate its world into the exact same currency—sequences of vectors (Tokens & Tensors).',
          'Text splits into subword tokens. Photos slice into 16×16 ViT patches. Sound paints itself into a 2D Mel-Spectrogram or discrete RVQ audio tokens. Video becomes 3D spacetime tubelets. Suddenly, ONE unified Transformer architecture can read words, see photos, hear laughter, and watch motion in the exact same vector space!',
        ],
        ahaMoment:
          'The great unification of modern AI: words, image patches, audio spectrograms, and video tubelets all speak the exact same mathematical language—vectors fed into Attention.',
        keyNodeIds: ['ip-digital-image', 'aud-mel-spectrogram', 'vit', 'tokenization', 'transformer'],
        focusNodeId: 'transformer',
        scenePrompt:
          'What breakthrough allowed a single Transformer architecture to process text, photos, audio, and video together?',
        choices: [
          {
            label: 'Converting every modality into uniform embedding tokens (subwords, image patches, Mel/RVQ audio tokens, 3D video tubelets)',
            feedback:
              'Exactly! Once every sensory stream is projected into shared vector tokens, Self-Attention fuses cross-modal meaning naturally.',
            isBreakthrough: true,
          },
          {
            label: 'Turning all text into JPEG images before typing',
            feedback:
              'Converting text to raw images is unnecessary—shared token embeddings unify all modalities natively.',
            isBreakthrough: false,
          },
          {
            label: 'Running separate incompatible programming languages for each sense',
            feedback:
              'Unification happened precisely because all modalities converged onto shared tensor & Transformer architectures!',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'uni-ch-2',
        number: 2,
        title: 'The Silicon Heartbeat Under Everything',
        era: 'The Hardware Engine',
        setting: 'From Gaming Shaders to Tensor Core Superclusters',
        readMinutes: 2,
        paragraphs: [
          'None of those breakthroughs would have left the chalkboard without GPU silicon. The exact parallel cores invented to shade video-game pixels accelerated 2D image convolutions via im2col, powered real-time 90 FPS VR stereo rendering, sorted millions of 3D Gaussian Splats, and scaled Self-Attention with Tensor Cores and FlashAttention.',
          'Every time silicon bandwidth and matrix throughput jumped 10×, algorithms that looked "impractical" five years earlier suddenly woke up and transformed the world.',
        ],
        ahaMoment:
          'Hardware and algorithms co-evolve: GPUs bridge Vision (im2col), AI (Tensor Cores + FlashAttention), Audio/Video (parallel diffusion), and XR (90 FPS stereo + 3DGS).',
        keyNodeIds: ['gpu-parallel-pixels', 'gpu-im2col-conv', 'gpu-tensor-cores', 'gpu-flash-attention'],
        focusNodeId: 'gpu-im2col-conv',
        scenePrompt:
          'Which single mathematical primitive sits at the heart of CNNs (via im2col), Transformers (QKV Attention), and 3D graphics transforms alike?',
        choices: [
          {
            label: 'Parallel Matrix Multiplication (GEMM) accelerated on GPUs & Tensor Cores',
            feedback:
              'You nailed the heartbeat of modern computing! Parallel matrix math is the shared engine powering all five fields.',
            isBreakthrough: true,
          },
          {
            label: 'Sorting alphabetical lists on a single CPU thread',
            feedback:
              'Single-threaded sorting doesn’t drive deep learning or 3D rasterization—massively parallel GEMM does!',
            isBreakthrough: false,
          },
          {
            label: 'Hand-written regular expressions',
            feedback:
              'Regex parses fixed text patterns, not neural vision, audio, or 3D rendering.',
            isBreakthrough: false,
          },
        ],
      },
      {
        id: 'uni-ch-3',
        number: 3,
        title: 'Seeing & Hearing in Living 3D Space',
        era: 'The Complete Loop',
        setting: 'Always-On Spatial AI Glasses',
        readMinutes: 2,
        paragraphs: [
          'Follow one single second inside tomorrow’s lightweight Spatial AI glasses: outward cameras capture your desk (Image & Video), Visual SLAM + Depth Occlusion map the 3D geometry (XR), microphones stream your voice into an Audio Codec (NLP & Audio), on-device + cluster Tensor Cores run a Multimodal Agentic AI with verified tools (AI + GPU), and Pancake/Waveguide optics paint a crisp 3D guide right onto the real world at 90 FPS.',
          'You now hold the complete map. Every single node you explore in NeuraAtlas—from a 1958 Perceptron or 1965 FFT to a 2025 Spatial AI Copilot—is part of one connected human story.',
        ],
        ahaMoment:
          'The five Atlases aren’t isolated islands—they are five chapters of one single technological symphony: Sensing → Silicon → Intelligence → Generation → Spatial Presence.',
        keyNodeIds: ['vid-generative-video', 'aud-audio-codecs', 'xr-neural-3d-worlds', 'xr-spatial-ai-agents', 'agentic-ai'],
        focusNodeId: 'xr-spatial-ai-agents',
        scenePrompt:
          'In an always-on Spatial AI Copilot, which combination of worlds works together every single frame?',
        choices: [
          {
            label: 'Vision/Video + Audio/NLP + Multimodal AI Agents + GPU Silicon + XR Spatial Optics & SLAM',
            feedback:
              'Grand Convergence complete! You’ve traced the full arc connecting all five NeuraAtlas worlds.',
            isBreakthrough: true,
          },
          {
            label: 'Only a text-only chatbot with no cameras, mics, or 3D tracking',
            feedback:
              'Without cameras, mics, SLAM, and optics, the AI can neither see your room nor anchor 3D guidance!',
            isBreakthrough: false,
          },
          {
            label: 'Only 2D pixel thresholding from 1979',
            feedback:
              'Classical vision laid the foundation, and today it works alongside neural audio, LLMs, GPUs, and XR!',
            isBreakthrough: false,
          },
        ],
      },
    ],
  },
};
