import { KnowledgeEdge, KnowledgeNode } from '../types/knowledge';

export const IMAGE_PROCESSING_NODES: KnowledgeNode[] = [
  // ===================== TIER 0: PIXELS & REPRESENTATION =====================
  {
    id: 'ip-digital-image',
    label: 'Digital Image & Pixels',
    shortLabel: 'Pixels & Sampling',
    category: 'field',
    domains: ['image-processing', 'computer-vision'],
    atlases: ['image-processing'],
    year: 1957,
    tagline: 'Representing continuous real-world light as a discrete 2D matrix of quantized numerical pixels.',
    puzzleTier: 0,
    prerequisites: [],
    isImageProcessingStarter: true,
    interactiveLab: 'ip-color-channels',
    beginnerSummary:
      'A digital image is simply a spreadsheet of numbers! A camera samples continuous light into a grid of tiny squares called pixels (sampling) and rounds each pixel’s brightness into an integer like 0–255 (quantization).',
    analogy:
      'Turning a smooth watercolor painting into a mosaic of colored glass tiles—more tiles (higher resolution) and more shades (higher bit depth) capture finer detail.',
    whyItExists:
      'Computers cannot process continuous analog light waves directly; digitizing light into matrices lets mathematical algorithms enhance, compress, and analyze visual scenes.',
    realWorldExample:
      'Every smartphone JPEG, medical MRI slice, satellite photo, and camera sensor outputs a 2D or 3D numeric pixel array.',
    technicalSummary:
      'Models an image as a discrete 2D multi-channel intensity grid governed by Nyquist-Shannon spatial sampling and b-bit integer quantization.',
    technical: {
      formula: 'I \\in \\{0, \\dots, 255\\}^{H \\times W \\times C}',
      formulaCaption: 'Height × Width × Channels tensor representation of an 8-bit digital image.',
      keyProperties: [
        'Spatial resolution (H × W) governs sharpest detail resolvable without aliasing',
        'Bit depth (e.g., 8-bit = 256 levels, 16-bit medical = 65,536 levels) governs tonal precision',
      ],
      limitations: [
        'Undersampling high-frequency patterns causes Moiré aliasing artifacts',
      ],
    },
    history: [
      { year: 1957, title: 'First Digital Scan (Russell Kirsch)', detail: 'Scanned a 176×176 binary photo of his infant son on SEAC at NIST.' },
      { year: 1964, title: 'JPL Ranger 7 Moon Images', detail: 'NASA pioneered digital image restoration & contrast enhancement on lunar photos.' },
    ],
    quiz: {
      prompt: 'What are the two core steps that convert continuous real-world light into a digital image?',
      options: [
        'Spatial sampling (dividing space into a pixel grid) and quantization (rounding brightness into discrete numbers)',
        'Training a neural network and deleting colors',
        'Sorting pixels alphabetically',
      ],
      correctIndex: 0,
      explanation:
        'Sampling discretizes coordinates (x, y) into pixels, while quantization discretizes brightness values (e.g. 0 to 255).',
    },
  },
  {
    id: 'ip-color-spaces',
    label: 'Color Spaces (RGB, Grayscale, HSV)',
    shortLabel: 'Color Spaces',
    category: 'concept',
    domains: ['image-processing'],
    atlases: ['image-processing'],
    year: 1931,
    tagline: 'Different mathematical coordinate systems for encoding color—separating brightness from hue when needed.',
    puzzleTier: 0,
    prerequisites: ['ip-digital-image'],
    isImageProcessingStarter: true,
    interactiveLab: 'ip-color-channels',
    beginnerSummary:
      'Screens display color by mixing Red, Green, and Blue (RGB). But if you want to detect a red stop sign in both bright sun and shadow, RGB mixes brightness and color together—so engineers convert to HSV (Hue, Saturation, Value) or Grayscale luminance!',
    analogy:
      'RGB is mixing paint tubes; HSV is describing color like a human artist: "Which rainbow tint (Hue), how vivid (Saturation), and how bright (Value)?"',
    whyItExists:
      'Choosing the right color space makes tracking colored objects, compressing video (YCbCr), and detecting edges dramatically simpler and lighting-invariant.',
    realWorldExample:
      'Green-screen chroma keying uses HSV/YCbCr; JPEG compresses chroma channels at half resolution because human eyes notice brightness far more than color!',
    technicalSummary:
      'Perceptual grayscale weights channels by human photopic sensitivity: Y = 0.299R + 0.587G + 0.114B. HSV/CIELAB decouple chromaticity from luminance.',
    technical: {
      formula: 'Y = 0.299\\,R + 0.587\\,G + 0.114\\,B',
      formulaCaption: 'ITU-R BT.601 luminance formula reflecting human eyes’ peak sensitivity to green.',
      keyProperties: [
        'Green carries ~59% of perceived brightness',
        'HSV isolates Hue from lighting shadows; CIELAB is approximately perceptually uniform',
      ],
      limitations: [
        'HSV Hue wraps circularly at 0°/360° and becomes unstable near pure black or white',
      ],
    },
    history: [
      { year: 1931, title: 'CIE XYZ Color Space', detail: 'First mathematically defined human color perception standard.' },
      { year: 1978, title: 'HSV Formalized (Alvy Ray Smith)', detail: 'Became the standard intuitive color model for graphics and vision.' },
    ],
    quiz: {
      prompt: 'Why does the standard grayscale formula weight Green (0.587) much higher than Blue (0.114)?',
      options: [
        'Human eyes have far greater luminance sensitivity to green wavelengths than deep blue',
        'Computer monitors do not contain blue pixels',
        'Green numbers take less computer memory',
      ],
      correctIndex: 0,
      explanation:
        'Human photoreceptor sensitivity peaks in the green-yellow band—so equal-energy green looks dramatically brighter to our eyes than blue.',
    },
  },
  {
    id: 'ip-histograms',
    label: 'Image Histograms & Contrast Equalization',
    shortLabel: 'Histograms',
    category: 'concept',
    domains: ['image-processing'],
    atlases: ['image-processing'],
    year: 1974,
    tagline: 'Counting how many pixels live at every brightness level—and stretching them to rescue dark or washed-out photos.',
    puzzleTier: 1,
    prerequisites: ['ip-color-spaces'],
    isImageProcessingStarter: true,
    interactiveLab: 'ip-histogram-contrast',
    beginnerSummary:
      'A histogram is a bar chart showing how dark or bright an image’s pixels are. If all bars bunch up on the dark left side, the photo is underexposed. Histogram Equalization spreads those pixel values evenly across 0–255 to reveal hidden detail!',
    analogy:
      'Taking a choir where everyone is whispering in a narrow pitch range and spreading their voices evenly across the full musical scale so every note stands out clearly.',
    whyItExists:
      'Medical X-rays, low-light security footage, and satellite images often hide crucial structures inside a tiny slice of brightness values.',
    realWorldExample:
      'Radiologists use CLAHE (Contrast Limited Adaptive Histogram Equalization) to reveal subtle fractures and lung nodules in X-rays.',
    technicalSummary:
      'Remaps pixel intensities through the Cumulative Distribution Function (CDF) of the image histogram, flattening and expanding the output intensity range.',
    technical: {
      formula: 's_k = \\operatorname{round}\\!\\left((L - 1)\\sum_{j=0}^{k} \\frac{n_j}{N}\\right)',
      formulaCaption: 'Discrete CDF transform for Histogram Equalization over L intensity levels.',
      keyProperties: [
        'Point operation: depends only on global (or local tile in CLAHE) intensity statistics',
        'CLAHE clips histogram peaks to avoid amplifying background sensor noise',
      ],
      limitations: [
        'Global equalization can wash out scenes with both very bright sky and dark shadows',
      ],
    },
    history: [
      { year: 1974, title: 'Digital Histogram Equalization', detail: 'Hall & Hummel formalize global CDF contrast enhancement.' },
      { year: 1994, title: 'CLAHE (Zuiderveld)', detail: 'Adaptive tiled contrast limiting becomes the medical imaging gold standard.' },
    ],
  },
  {
    id: 'ip-thresholding',
    label: 'Thresholding & Otsu’s Method',
    shortLabel: 'Thresholding',
    category: 'algorithm',
    domains: ['image-processing'],
    atlases: ['image-processing'],
    year: 1979,
    tagline: 'Turning grayscale images into crisp black-and-white foreground masks—with Otsu automatically finding the ideal cutoff.',
    puzzleTier: 1,
    prerequisites: ['ip-histograms'],
    isImageProcessingStarter: true,
    interactiveLab: 'ip-histogram-contrast',
    beginnerSummary:
      'Need to separate dark ink text from a bright paper page? Pick a cutoff number T (say 128): every pixel darker than T becomes black (object), and every pixel brighter becomes white (background). Otsu’s Method inspects the histogram and automatically chooses the mathematically sharpest cutoff T!',
    analogy:
      'Drawing a single height line to separate a group of kids from a group of adults so the two groups are as cleanly separated as possible.',
    whyItExists:
      'Clean foreground/background binary masks are the prerequisite for document OCR, barcode scanning, and counting cells under a microscope.',
    realWorldExample:
      'Mobile document scanners turning crumpled receipts into crisp black-and-white PDFs using adaptive thresholding.',
    technicalSummary:
      'Otsu’s algorithm exhaustively finds threshold t* maximizing between-class variance σ²_B(t) = ω_0(t)ω_1(t)[μ_0(t) − μ_1(t)]².',
    technical: {
      formula: 't^* = \\arg\\max_{t}\\; \\omega_0(t)\\,\\omega_1(t)\\bigl(\\mu_0(t) - \\mu_1(t)\\bigr)^{2}',
      formulaCaption: 'Otsu’s between-class variance objective over bimodal intensity histograms.',
      keyProperties: [
        'Parameter-free optimal threshold for bimodal histograms',
        'Adaptive thresholding computes local T(x, y) to handle uneven shadows across a page',
      ],
      limitations: [
        'Global Otsu fails when lighting has a strong gradient or objects have overlapping intensities',
      ],
    },
    history: [
      { year: 1979, title: 'Nobuyuki Otsu (IEEE TSMC)', detail: 'Published A Threshold Selection Method from Gray-Level Histograms.' },
    ],
  },

  // ===================== TIER 2: SPATIAL FILTERING & CONVOLUTION =====================
  {
    id: 'ip-spatial-filtering',
    label: 'Spatial Filtering & Gaussian Blur',
    shortLabel: 'Spatial Filters',
    category: 'concept',
    domains: ['image-processing'],
    atlases: ['image-processing'],
    year: 1965,
    tagline: 'Replacing every pixel with a smart weighted average of its neighbors to smooth noise or sharpen crisp details.',
    puzzleTier: 2,
    prerequisites: ['ip-digital-image'],
    isImageProcessingStarter: true,
    interactiveLab: 'ip-spatial-kernel',
    beginnerSummary:
      'Camera photos always contain grainy sensor noise. A Spatial Filter visits every pixel, peeks at its 3×3 or 5×5 neighborhood, and blends them: averaging neighbors smooths out noise (Gaussian Blur), while boosting the center against neighbors sharpens edges!',
    analogy:
      'Smoothing a bumpy sandcastle with a soft brush (Gaussian Blur) vs. tracing its ridges with a fine chisel (Sharpening).',
    whyItExists:
      'Nearly every vision pipeline blurs away random pixel noise first so edge detectors don’t trigger on tiny speckles.',
    realWorldExample:
      'Smartphone portrait bokeh blur, photo denoisers, and Unsharp Masking in Photoshop.',
    technicalSummary:
      'Applies a weighted neighborhood window—Gaussian kernels G(x,y) = (1/2πσ²)exp(−(x²+y²)/2σ²) smooth isotropically without ringing; Median filters remove salt-and-pepper outliers while preserving edges.',
    technical: {
      formula: 'G_{\\sigma}(x, y) = \\frac{1}{2\\pi\\sigma^{2}}\\exp\\!\\left(-\\frac{x^{2} + y^{2}}{2\\sigma^{2}}\\right)',
      formulaCaption: '2D Gaussian smoothing kernel parameterized by blur radius σ.',
      keyProperties: [
        'Gaussian 2D filter is separable into two fast 1D passes: O(k) instead of O(k²)',
        'Bilateral filtering smooths flat areas while refusing to blur across sharp intensity edges',
      ],
      limitations: [
        'Linear smoothing blurs genuine fine edges alongside noise',
      ],
    },
    history: [
      { year: 1971, title: 'Median Filtering (Tukey)', detail: 'Non-linear outlier removal preserves crisp step edges.' },
      { year: 1998, title: 'Bilateral Filter (Tomasi & Manduchi)', detail: 'Edge-preserving smoothing widely used in HDR and computational photography.' },
    ],
  },
  {
    id: 'ip-2d-convolution',
    label: '2D Spatial Convolution',
    shortLabel: '2D Convolution',
    category: 'algorithm',
    domains: ['image-processing', 'computer-vision', 'deep-learning'],
    atlases: ['image-processing'],
    year: 1965,
    tagline: 'The mathematical engine sliding a small kernel matrix across an entire image—the direct ancestor of CNNs.',
    puzzleTier: 2,
    prerequisites: ['ip-spatial-filtering'],
    isImageProcessingStarter: true,
    interactiveLab: 'ip-spatial-kernel',
    beginnerSummary:
      '2D Convolution is the single most versatile machine in Image Processing. You pick a tiny 3×3 grid of numbers (a "kernel"), slide it across every pixel of an image, multiply overlapping numbers, and add them up. Change those 9 numbers and the exact same loop blurs, sharpens, embosses, or detects edges!',
    analogy:
      'A universal magic stamp: keep the exact same sliding motion, swap the 9-number lens inside, and you get totally different visual X-rays of the photo.',
    whyItExists:
      'Unified blurring, sharpening, template matching, and edge detection under one clean linear operator—and decades later, deep learning simply made those 9 kernel numbers learnable inside CNNs!',
    realWorldExample:
      'Photoshop filters, OpenCV `cv2.filter2D`, GPU shaders, and every convolutional layer in AlexNet and ResNet.',
    technicalSummary:
      'Computes (I * K)[y, x] = Σ_u Σ_v I[y−u, x−v]·K[u, v]. Linear and shift-invariant (LSI); corresponds to elementwise multiplication in the Fourier frequency domain (Convolution Theorem).',
    technical: {
      formula: '(I * K)[y, x] = \\sum_{u=-r}^{r}\\sum_{v=-r}^{r} I[y - u,\\, x - v]\\, K[u, v]',
      formulaCaption: 'Discrete 2D spatial convolution with kernel K of radius r.',
      keyProperties: [
        'Classical Image Processing hand-designs K; CNNs learn K via Backpropagation!',
        'Convolution Theorem: spatial convolution equals fast multiplication in Frequency Domain',
      ],
      limitations: [
        'Border pixels require padding strategies (zero, reflect, replicate)',
      ],
    },
    history: [
      { year: 1965, title: 'Discrete Image Filtering', detail: 'Adopted from linear systems theory into digital image processing.' },
      { year: 1989, title: 'Bridge to CNNs (LeCun)', detail: 'Hand-crafted kernels replaced by backpropagation-learned convolutional filters.' },
    ],
    quiz: {
      prompt: 'What is the fundamental bridge between classical 2D Convolution and a deep Convolutional Neural Network (CNN)?',
      options: [
        'Classical image processing hand-designs the 3×3 kernel numbers, whereas a CNN learns optimal kernel numbers automatically from data',
        'CNNs do not use pixel grids or filters at all',
        'Classical 2D convolution only works on audio files',
      ],
      correctIndex: 0,
      explanation:
        'They run the exact same sliding dot-product math! Deep learning unlocked automatic discovery of thousands of specialized filters instead of relying only on human-crafted ones like Sobel.',
    },
  },
  {
    id: 'ip-sobel-edges',
    label: 'Image Gradients & Sobel Edge Detection',
    shortLabel: 'Sobel Edges',
    category: 'algorithm',
    domains: ['image-processing', 'computer-vision'],
    atlases: ['image-processing'],
    year: 1968,
    tagline: 'Measuring sharp brightness jumps horizontally (Gx) and vertically (Gy) to trace object outlines.',
    puzzleTier: 2,
    prerequisites: ['ip-2d-convolution'],
    isImageProcessingStarter: true,
    interactiveLab: 'ip-spatial-kernel',
    beginnerSummary:
      'Where does an object begin or end in a photo? Wherever pixel brightness jumps suddenly! The Sobel operator runs two tiny 3×3 kernels—one finds vertical edges (left-to-right jumps), one finds horizontal edges (top-to-bottom jumps)—and combines them into a glowing outline map.',
    analogy:
      'Tracing a photograph on tracing paper by only drawing lines where dark shadows meet bright surfaces.',
    whyItExists:
      'Edges strip away 90% of redundant flat-color pixels while preserving the essential geometry of shapes, lanes, and objects.',
    realWorldExample:
      'Lane-line detection in driver-assist cameras, industrial defect inspection, and the gradient core inside Canny & HOG.',
    technicalSummary:
      'Convolves with orthogonal horizontal and vertical 3×3 derivative kernels (Gx and Gy) to compute both gradient edge magnitude and perpendicular orientation angle θ.',
    technical: {
      formula: '|\\nabla I| = \\sqrt{G_x^{2} + G_y^{2}}, \\qquad \\theta = \\operatorname{atan2}(G_y, G_x)',
      formulaCaption: 'Edge strength (magnitude) and perpendicular edge direction (angle θ).',
      keyProperties: [
        'Combines central difference differentiation with 1-2-1 smoothing for noise resilience',
        'Produces both edge strength and exact gradient direction θ',
      ],
      limitations: [
        'Produces thick blurry edges rather than crisp 1-pixel-thin contours (solved by Canny)',
      ],
    },
    history: [
      { year: 1968, title: 'Irwin Sobel & Gary Feldman (SAIL)', detail: 'Presented the 3×3 isotropic image gradient operator at Stanford AI Lab.' },
    ],
  },
  {
    id: 'ip-canny-edge',
    label: 'Canny Edge Detector',
    shortLabel: 'Canny Edge',
    category: 'algorithm',
    domains: ['image-processing', 'computer-vision'],
    atlases: ['image-processing'],
    year: 1986,
    tagline: 'The 4-stage gold standard of edge detection: Gaussian blur, gradients, thinning (NMS), and double-threshold linking.',
    puzzleTier: 2,
    prerequisites: ['ip-sobel-edges', 'ip-spatial-filtering'],
    isImageProcessingStarter: true,
    beginnerSummary:
      'Sobel finds blurry thick edges and breaks faint lines into pieces. John Canny engineered a masterpiece 4-step pipeline: (1) blur noise, (2) compute Sobel gradients, (3) shave thick ridges down to crisp 1-pixel lines, and (4) keep weak edges ONLY if they connect to strong edges!',
    analogy:
      'First sketching rough outlines with charcoal, erasing stray smudges, sharpening every line to a razor-thin 1-pixel ink stroke, and connecting dotted pieces that belong to the same wall.',
    whyItExists:
      'Formulated edge detection mathematically around three criteria: low false positives, exact edge localization, and single thin response per true edge.',
    realWorldExample:
      'ControlNet Canny conditioning for Stable Diffusion, robotics structural mapping, and automated circuit-board inspection.',
    technicalSummary:
      'Gaussian smoothing → Sobel magnitude/angle → Non-Maximum Suppression (NMS) along gradient angle → Hysteresis double thresholding (T_high, T_low).',
    technical: {
      keyProperties: [
        'Non-Maximum Suppression thins wide gradient ridges to clean 1-pixel contours',
        'Hysteresis thresholding suppresses isolated noise while preserving continuous faint boundaries',
      ],
      limitations: [
        'Sensitive to choice of σ, T_low, and T_high across wildly different lighting conditions',
      ],
    },
    history: [
      { year: 1986, title: 'John Canny (IEEE TPAMI)', detail: 'A Computational Approach to Edge Detection — still used daily 40 years later.' },
    ],
  },

  // ===================== TIER 3: MORPHOLOGY, FREQUENCY & MULTI-SCALE =====================
  {
    id: 'ip-morphology',
    label: 'Morphological Operations (Erosion & Dilation)',
    shortLabel: 'Morphology',
    category: 'algorithm',
    domains: ['image-processing'],
    atlases: ['image-processing'],
    year: 1964,
    tagline: 'Shrinking (Erosion) and expanding (Dilation) shapes with a structuring probe to erase noise specks or seal holes.',
    puzzleTier: 3,
    prerequisites: ['ip-thresholding'],
    isImageProcessingStarter: true,
    interactiveLab: 'ip-morphology',
    beginnerSummary:
      'After thresholding an image into black-and-white shapes, you often get tiny stray white dust dots and tiny dark pinholes inside objects. Erosion nibbles 1 pixel off every boundary (erasing stray dust!), and Dilation grows boundaries outward (sealing holes!). Combine them as Opening and Closing to clean masks cleanly.',
    analogy:
      'Erosion is sandblasting a rough sculpture to knock off tiny loose pebbles; Dilation is dipping it in a thin coat of paint to fill tiny cracks.',
    whyItExists:
      'Raw pixel thresholds are almost always noisy; morphological cleanup produces solid, countable, connected object shapes.',
    realWorldExample:
      'Separating touching blood cells in automated hematology, cleaning license-plate characters before OCR, and refining segmentation masks.',
    technicalSummary:
      'Set-theoretic shape operators using structuring element B: Erosion A ⊖ B = {z | B_z ⊆ A}; Dilation A ⊕ B = {z | (B̂)_z ∩ A ≠ ∅}; Opening = (A ⊖ B) ⊕ B; Closing = (A ⊕ B) ⊖ B.',
    technical: {
      formula: '\\operatorname{Open}(A, B) = (A \\ominus B) \\oplus B, \\qquad \\operatorname{Close}(A, B) = (A \\oplus B) \\ominus B',
      formulaCaption: 'Opening removes small bright noise; Closing fills small dark holes while preserving overall area.',
      keyProperties: [
        'Opening removes foreground speckles without permanently shrinking large objects',
        'Closing bridges tiny gaps and fills interior pinholes',
      ],
      limitations: [
        'Structuring element shape & size must match the scale of artifacts to clean',
      ],
    },
    history: [
      { year: 1964, title: 'Matheron & Serra (École des Mines)', detail: 'Founded Mathematical Morphology to analyze porous rock & mineral micrographs.' },
    ],
  },
  {
    id: 'ip-fourier-fft',
    label: 'Frequency Domain & 2D Fourier Transform (FFT)',
    shortLabel: '2D Fourier (FFT)',
    category: 'concept',
    domains: ['image-processing'],
    atlases: ['image-processing'],
    year: 1965,
    tagline: 'Decomposing any image into smooth low-frequency waves and sharp high-frequency ripples—turning hard filters instant.',
    puzzleTier: 3,
    prerequisites: ['ip-2d-convolution'],
    isImageProcessingStarter: true,
    beginnerSummary:
      'Just as a musical chord splits into bass notes and treble notes, any image splits into Low Frequencies (smooth skies, broad shapes) and High Frequencies (crisp edges, fine textures, static noise). In the Frequency Domain, removing periodic scanner stripes or running huge blurs becomes effortless!',
    analogy:
      'Using a graphic audio equalizer on a photograph: turn down the treble (High Frequencies) to blur softly, or notch out one annoying hum frequency to erase periodic interference stripes!',
    whyItExists:
      'Solves periodic noise removal, enables fast large-kernel convolution via the Convolution Theorem, and forms the mathematical backbone of JPEG (DCT) and MRI reconstruction.',
    realWorldExample:
      'MRI scanners literally capture raw measurements in the 2D Fourier Frequency Domain ("k-space") and run an Inverse FFT to produce your medical scan!',
    technicalSummary:
      'Transforms a 2D spatial pixel array into its complex spatial-frequency spectrum in O(N log N) time via the Cooley-Tukey Fast Fourier Transform.',
    technical: {
      formula: 'F(u, v) = \\sum_{x=0}^{M-1}\\sum_{y=0}^{N-1} I(x, y)\\, e^{-i 2\\pi \\left(\\frac{ux}{M} + \\frac{vy}{N}\\right)}',
      formulaCaption: '2D Discrete Fourier Transform separating spatial image into complex frequency spectrum.',
      keyProperties: [
        'Center of shifted spectrum holds DC / low frequencies; outer ring holds sharp edges & noise',
        'JPEG uses the real-valued cousin DCT (Discrete Cosine Transform) on 8×8 blocks',
      ],
      limitations: [
        'Global Fourier basis discards where in the image a frequency occurred (addressed by Wavelets)',
      ],
    },
    history: [
      { year: 1822, title: 'Joseph Fourier', detail: 'Introduces harmonic decomposition of functions.' },
      { year: 1965, title: 'Cooley-Tukey FFT Algorithm', detail: 'Reduces complexity from O(N²) to O(N log N), making digital signal & image processing practical.' },
    ],
  },
  {
    id: 'ip-image-pyramids',
    label: 'Image Pyramids & Multi-Scale Space',
    shortLabel: 'Image Pyramids',
    category: 'concept',
    domains: ['image-processing', 'computer-vision'],
    atlases: ['image-processing'],
    year: 1983,
    tagline: 'Stacking successively blurred and shrunken copies of an image so algorithms recognize objects at any distance.',
    puzzleTier: 3,
    prerequisites: ['ip-spatial-filtering'],
    isImageProcessingStarter: true,
    beginnerSummary:
      'A face close to the camera spans 400 pixels; across the room it spans 30 pixels. By creating a pyramid of half-size copies (Gaussian & Laplacian Pyramids), a small fixed-size detector spots objects seamlessly whether they are huge or tiny!',
    analogy:
      'Looking at a map from satellite view, city view, and street view simultaneously so you catch both highways and doorways.',
    whyItExists:
      'Real-world objects appear at arbitrary scales; multi-scale pyramids also unlock seamless panorama photo blending (Laplacian blending).',
    realWorldExample:
      'Seamless panorama stitching in smartphone cameras, SIFT scale-invariance, and Feature Pyramid Networks (FPN) in modern object detectors.',
    technicalSummary:
      'Gaussian Pyramid iteratively smooths and downsamples by 2×; Laplacian Pyramid stores band-pass difference levels L_i = G_i − Expand(G_{i+1}) enabling multi-band image blending.',
    history: [
      { year: 1983, title: 'Burt & Adelson (IEEE Trans. Comm.)', detail: 'Introduced The Laplacian Pyramid as a Compact Image Code.' },
    ],
  },
  {
    id: 'ip-segmentation',
    label: 'Image Segmentation & Watershed',
    shortLabel: 'Segmentation',
    category: 'concept',
    domains: ['image-processing', 'computer-vision'],
    atlases: ['image-processing'],
    year: 1979,
    tagline: 'Partitioning an image into meaningful pixel-accurate regions by flooding topographic intensity valleys.',
    puzzleTier: 3,
    prerequisites: ['ip-thresholding', 'ip-morphology'],
    isImageProcessingStarter: true,
    beginnerSummary:
      'Thresholding only gives foreground vs. background. Segmentation labels every individual object separately—like separating 20 overlapping coins on a table. The Watershed algorithm treats brightness as mountain elevation and slowly floods valleys from markers; dams built where puddles meet become exact object borders!',
    analogy:
      'Pouring colored rainwater into a miniature 3D topographic map and drawing a fence wherever two different colored lakes touch.',
    whyItExists:
      'Essential whenever exact pixel boundaries matter: measuring tumor volume, separating touching microscope cells, or isolating road vs. sidewalk.',
    realWorldExample:
      'Classical Watershed & GrabCut evolved into modern deep segmentation models like U-Net and Meta’s Segment Anything (SAM).',
    technicalSummary:
      'Classical region-based (Watershed, Region Growing, Graph Cuts / GrabCut) and modern semantic/instance neural segmentation partition domain Ω into disjoint coherent regions.',
    history: [
      { year: 1979, title: 'Beucher & Lantuéjoul', detail: 'Introduced morphological Watershed segmentation.' },
      { year: 2015, title: 'U-Net (Ronneberger et al.)', detail: 'Deep encoder-decoder with skip connections transforms biomedical segmentation.' },
    ],
  },

  // ===================== TIER 4: CLASSICAL FEATURES -> BRIDGE TO DEEP VISION =====================
  {
    id: 'ip-sift-hog',
    label: 'Feature Descriptors (SIFT & HOG)',
    shortLabel: 'SIFT & HOG',
    category: 'algorithm',
    domains: ['image-processing', 'computer-vision'],
    atlases: ['image-processing'],
    year: 2004,
    tagline: 'Extracting rotation- and scale-invariant keypoint fingerprints to match panoramas and detect objects before CNNs.',
    puzzleTier: 4,
    prerequisites: ['ip-image-pyramids', 'ip-sobel-edges'],
    isImageProcessingStarter: true,
    beginnerSummary:
      'How does your phone stitch 5 shaky handheld photos into one seamless panorama? SIFT finds unmistakable corner landmarks across scale pyramids and builds a 128-number "gradient fingerprint" around each corner that stays identical even if you tilt, zoom, or brighten the camera!',
    analogy:
      'Matching two torn maps taken at different angles by spotting distinctive crossroads and measuring the compass angles of roads around each intersection.',
    whyItExists:
      'Dominated computer vision for a decade before 2012’s AlexNet—and SIFT/ORB still power fast 3D SLAM, AR tracking, and panorama stitching today!',
    realWorldExample:
      'Panorama photo stitching, 3D photogrammetry, drone visual odometry (SLAM), and pre-deep-learning pedestrian detection (HOG + SVM).',
    technicalSummary:
      'SIFT detects Difference-of-Gaussians (DoG) scale-space extrema, assigns dominant gradient orientation, and builds a normalized 4×4×8 = 128-D local orientation histogram descriptor.',
    technical: {
      keyProperties: [
        'Invariant to scale, 2D rotation, and affine illumination changes',
        'HOG (Dalal & Triggs, 2005) aggregates dense cell gradient orientations for object detection',
      ],
      limitations: [
        'Hand-engineered descriptors struggle with dramatic semantic intra-class variation (e.g., 1,000 ImageNet categories)—where learned CNN features excelled',
      ],
    },
    history: [
      { year: 1999, title: 'David Lowe introduces SIFT (ICCV)', detail: 'Expanded in his landmark 2004 IJCV paper.' },
      { year: 2005, title: 'HOG Pedestrian Detector', detail: 'Dalal & Triggs set the pre-CNN gold standard for object detection.' },
    ],
  },

  // ===================== SEMINAL IMAGE PROCESSING PAPERS =====================
  {
    id: 'paper-canny-1986',
    label: 'A Computational Approach to Edge Detection (1986)',
    shortLabel: 'Canny Paper (1986)',
    category: 'paper',
    domains: ['image-processing', 'computer-vision'],
    atlases: ['image-processing'],
    year: 1986,
    tagline: 'John Canny’s foundational paper formalizing optimal edge detection, NMS thinning, and hysteresis.',
    puzzleTier: 2,
    prerequisites: ['ip-canny-edge'],
    isImageProcessingStarter: true,
    beginnerSummary: 'Defined the mathematical gold standard for edge detection still built into OpenCV and modern AI conditioning pipelines.',
    analogy: 'The engineering blueprint for turning noisy gradients into razor-sharp outlines.',
    whyItExists: 'Replaced ad-hoc edge heuristics with a provably optimal multi-stage edge detector.',
    realWorldExample: 'Over 45,000 citations across robotics, medical imaging, and generative AI.',
    technicalSummary: 'Optimizes SNR, localization, and single-response criteria via Gaussian first derivative approximation + NMS + hysteresis.',
    paperDetails: {
      authors: ['John F. Canny'],
      year: 1986,
      venue: 'IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI)',
      doi: '10.1109/TPAMI.1986.4767851',
      url: 'https://ieeexplore.ieee.org/document/4767851',
      citationsEstimate: '48,000+',
      abstract:
        'Defines mathematical detection and localization criteria for edge detectors, deriving an optimal operator well-approximated by the first derivative of a Gaussian followed by non-maximum suppression and hysteresis thresholding.',
      keyContribution: 'Created the enduring multi-stage Canny Edge Detector.',
    },
    history: [{ year: 1986, title: 'Published in IEEE TPAMI', detail: 'Derived during Canny’s master’s work at MIT AI Lab.' }],
  },
  {
    id: 'paper-otsu-1979',
    label: 'A Threshold Selection Method from Gray-Level Histograms (1979)',
    shortLabel: 'Otsu Paper (1979)',
    category: 'paper',
    domains: ['image-processing'],
    atlases: ['image-processing'],
    year: 1979,
    tagline: 'Nobuyuki Otsu’s nonparametric algorithm automatically finding the cleanest foreground/background cutoff.',
    puzzleTier: 1,
    prerequisites: ['ip-thresholding'],
    beginnerSummary: 'Showed how to automatically pick the sharpest black-and-white threshold directly from an image’s histogram without human guesswork.',
    analogy: 'Auto-focus for binary image masks.',
    whyItExists: 'Eliminated manual per-image threshold tuning in automated document and microscopy pipelines.',
    realWorldExample: 'Standard `cv2.THRESH_OTSU` flag in OpenCV worldwide.',
    technicalSummary: 'Selects threshold maximizing between-class variance using only zeroth- and first-order cumulative histogram moments.',
    paperDetails: {
      authors: ['Nobuyuki Otsu'],
      year: 1979,
      venue: 'IEEE Transactions on Systems, Man, and Cybernetics',
      doi: '10.1109/TSMC.1979.4310076',
      url: 'https://ieeexplore.ieee.org/document/4310076',
      citationsEstimate: '60,000+',
      abstract:
        'Presents a nonparametric and unsupervised method of automatic threshold selection for picture segmentation by maximizing separability of resultant classes in gray levels.',
      keyContribution: 'Automatic variance-maximizing histogram thresholding.',
    },
    history: [{ year: 1979, title: 'Published in IEEE TSMC', detail: 'Became one of the most widely implemented algorithms in image processing.' }],
  },
  {
    id: 'paper-sift-2004',
    label: 'Distinctive Image Features from Scale-Invariant Keypoints (2004)',
    shortLabel: 'SIFT Paper (2004)',
    category: 'paper',
    domains: ['image-processing', 'computer-vision'],
    atlases: ['image-processing'],
    year: 2004,
    tagline: 'David Lowe’s landmark paper uniting scale pyramids and local gradient histograms into SIFT.',
    puzzleTier: 4,
    prerequisites: ['ip-sift-hog'],
    isImageProcessingStarter: true,
    beginnerSummary: 'Enabled computers to match the exact same physical object across wildly different camera zooms, rotations, and lighting.',
    analogy: 'Giving every visual landmark an unmistakable barcode resilient to camera shake.',
    whyItExists: 'Solved reliable keypoint correspondence for 3D reconstruction, panoramas, and classical object recognition.',
    realWorldExample: 'Still fundamental in 3D SfM (COLMAP), AR, and satellite registration.',
    technicalSummary: 'Uses Difference-of-Gaussians scale-space extrema + subpixel localization + 128-D orientation-normalized gradient descriptors.',
    paperDetails: {
      authors: ['David G. Lowe'],
      year: 2004,
      venue: 'International Journal of Computer Vision (IJCV), 60(2), 91–110',
      doi: '10.1023/B:VISI.0000029664.99615.94',
      url: 'https://link.springer.com/article/10.1023/B:VISI.0000029664.99615.94',
      citationsEstimate: '82,000+',
      abstract:
        'Presents a method for extracting distinctive invariant features from images that can be used to perform reliable matching between different views of an object or scene across scale, rotation, and illumination changes.',
      keyContribution: 'Defined the gold-standard classical local feature descriptor (SIFT).',
    },
    history: [{ year: 2004, title: 'Published in IJCV', detail: 'Won the Longuet-Higgins Prize for fundamental computer vision impact.' }],
  },
  {
    id: 'paper-fft-1965',
    label: 'An Algorithm for the Machine Calculation of Complex Fourier Series (1965)',
    shortLabel: 'Cooley-Tukey FFT (1965)',
    category: 'paper',
    domains: ['image-processing'],
    atlases: ['image-processing'],
    year: 1965,
    tagline: 'Cooley & Tukey’s Fast Fourier Transform unlocked real-time digital signal and image processing.',
    puzzleTier: 3,
    prerequisites: ['ip-fourier-fft'],
    beginnerSummary: 'Cut the math needed to switch images into the Frequency Domain by thousands of times—making digital image filtering, JPEG, and MRI possible.',
    analogy: 'Turning a week-long manual calculation into a millisecond divide-and-conquer shortcut.',
    whyItExists: 'Naive O(N²) Fourier transforms were far too slow for megapixel images.',
    realWorldExample: 'Named one of the Top 10 Algorithms of the 20th Century.',
    technicalSummary: 'Divide-and-conquer factorization reducing DFT computation from O(N²) to O(N log N).',
    paperDetails: {
      authors: ['James W. Cooley', 'John W. Tukey'],
      year: 1965,
      venue: 'Mathematics of Computation, 19(90), 297–301',
      doi: '10.1090/S0025-5718-1965-0178586-1',
      url: 'https://www.ams.org/journals/mcom/1965-19-090/S0025-5718-1965-0178586-1/',
      citationsEstimate: '32,000+',
      abstract:
        'Describes an algorithm for calculating complex Fourier series requiring dramatically fewer multiply-add operations, enabling fast spectral analysis and convolution on digital computers.',
      keyContribution: 'Popularized the O(N log N) Fast Fourier Transform (FFT).',
    },
    history: [{ year: 1965, title: 'Published in Mathematics of Computation', detail: 'Revolutionized imaging, radar, audio, and telecommunications.' }],
  },
];

export const IMAGE_PROCESSING_EDGES: KnowledgeEdge[] = [
  // ================= INTERNAL IMAGE PROCESSING LINEAGE =================
  {
    id: 'e-ip-color-pix',
    source: 'ip-color-spaces',
    target: 'ip-digital-image',
    type: 'PART_OF',
    status: 'verified',
    verifiedDate: '2025-01-20',
    explanation: 'Color spaces define how each pixel’s numeric channels encode brightness and chromaticity inside a digital image.',
    evidence: [
      {
        id: 'ev-ip-col-1',
        title: 'Digital Image Processing (Gonzalez & Woods, 4th Ed.)',
        sourceType: 'textbook',
        year: 2018,
        url: 'https://www.imageprocessingplace.com/',
        excerpt: 'Color models provide a standard mathematical specification of colors as points in a 3D pixel coordinate system.',
      },
    ],
  },
  {
    id: 'e-ip-hist-color',
    source: 'ip-histograms',
    target: 'ip-color-spaces',
    type: 'USES',
    status: 'verified',
    verifiedDate: '2025-01-20',
    explanation: 'Image histograms tabulate intensity frequencies—typically on grayscale luminance or the Value channel of HSV to preserve color balance.',
    evidence: [
      {
        id: 'ev-ip-hist-1',
        title: 'Digital Image Processing (Chapter 3: Intensity Transformations)',
        sourceType: 'textbook',
        year: 2018,
        url: 'https://www.imageprocessingplace.com/',
        excerpt: 'Histogram equalization operates on intensity channels to expand dynamic contrast without shifting hue.',
      },
    ],
  },
  {
    id: 'e-ip-thresh-hist',
    source: 'ip-thresholding',
    target: 'ip-histograms',
    type: 'USES',
    status: 'verified',
    verifiedDate: '2025-01-20',
    explanation: 'Otsu’s method analyzes the pixel intensity histogram to choose the threshold maximizing foreground/background variance.',
    evidence: [
      {
        id: 'ev-ip-thr-1',
        title: 'A Threshold Selection Method from Gray-Level Histograms (Otsu, 1979)',
        sourceType: 'paper',
        year: 1979,
        identifier: 'DOI:10.1109/TSMC.1979.4310076',
        url: 'https://ieeexplore.ieee.org/document/4310076',
        excerpt: 'Utilizes only the zeroth- and first-order cumulative moments of the gray-level histogram.',
      },
    ],
  },
  {
    id: 'e-ip-thresh-paper',
    source: 'ip-thresholding',
    target: 'paper-otsu-1979',
    type: 'INTRODUCED_BY',
    status: 'verified',
    verifiedDate: '2025-01-20',
    explanation: 'Automatic variance-maximizing thresholding was formally introduced by Nobuyuki Otsu in 1979.',
    evidence: [
      {
        id: 'ev-ip-otsu-p',
        title: 'IEEE TSMC (1979)',
        sourceType: 'paper',
        year: 1979,
        identifier: 'DOI:10.1109/TSMC.1979.4310076',
        url: 'https://ieeexplore.ieee.org/document/4310076',
        excerpt: 'Nobuyuki Otsu (1979), Electrotechnical Laboratory, Tokyo.',
      },
    ],
  },
  {
    id: 'e-ip-filt-pix',
    source: 'ip-spatial-filtering',
    target: 'ip-digital-image',
    type: 'APPLIED_TO',
    status: 'verified',
    verifiedDate: '2025-01-20',
    explanation: 'Spatial filtering operates directly on local pixel neighborhoods to suppress sensor noise or enhance fine detail.',
    evidence: [
      {
        id: 'ev-ip-flt-1',
        title: 'Digital Image Processing (Gonzalez & Woods)',
        sourceType: 'textbook',
        year: 2018,
        url: 'https://www.imageprocessingplace.com/',
        excerpt: 'Spatial domain methods manipulate pixels directly within an image plane via neighborhood masks.',
      },
    ],
  },
  {
    id: 'e-ip-conv-filt',
    source: 'ip-2d-convolution',
    target: 'ip-spatial-filtering',
    type: 'USES',
    status: 'verified',
    verifiedDate: '2025-01-20',
    explanation: '2D spatial convolution is the mathematical operation that applies linear smoothing, sharpening, and derivative spatial filters.',
    evidence: [
      {
        id: 'ev-ip-conv-1',
        title: 'Computer Vision: Algorithms and Applications (Szeliski, Ch. 3)',
        sourceType: 'textbook',
        year: 2022,
        url: 'https://szeliski.org/Book/',
        excerpt: 'Linear shift-invariant spatial filters are implemented via discrete 2D convolution with a kernel mask.',
      },
    ],
  },
  {
    id: 'e-ip-sobel-conv',
    source: 'ip-sobel-edges',
    target: 'ip-2d-convolution',
    type: 'USES',
    status: 'verified',
    verifiedDate: '2025-01-20',
    explanation: 'Sobel edge detection convolves the image with two fixed 3×3 derivative kernels (Gx and Gy) to measure horizontal and vertical gradients.',
    evidence: [
      {
        id: 'ev-ip-sob-1',
        title: 'A 3×3 Isotropic Gradient Operator for Image Processing (Sobel & Feldman, 1968)',
        sourceType: 'paper',
        year: 1968,
        url: 'https://www.researchgate.net/publication/239398674',
        excerpt: 'Combines 3×3 spatial convolution differentiation with orthogonal smoothing.',
      },
    ],
  },
  {
    id: 'e-ip-canny-sobel',
    source: 'ip-canny-edge',
    target: 'ip-sobel-edges',
    type: 'IMPROVES',
    status: 'verified',
    verifiedDate: '2025-01-20',
    explanation: 'Canny improves upon raw Sobel edge maps by adding Gaussian denoising, Non-Maximum Suppression thinning, and double-threshold hysteresis.',
    evidence: [
      {
        id: 'ev-ip-can-1',
        title: 'A Computational Approach to Edge Detection (Canny, 1986)',
        sourceType: 'paper',
        year: 1986,
        identifier: 'DOI:10.1109/TPAMI.1986.4767851',
        url: 'https://ieeexplore.ieee.org/document/4767851',
        excerpt: 'Suppresses non-maximal ridge pixels and links weak contour segments connected to strong edges.',
      },
    ],
  },
  {
    id: 'e-ip-canny-paper',
    source: 'ip-canny-edge',
    target: 'paper-canny-1986',
    type: 'INTRODUCED_BY',
    status: 'verified',
    verifiedDate: '2025-01-20',
    explanation: 'The Canny Edge Detector was introduced by John F. Canny in IEEE TPAMI (1986).',
    evidence: [
      {
        id: 'ev-ip-can-p',
        title: 'IEEE TPAMI, Vol. PAMI-8, No. 6 (1986)',
        sourceType: 'paper',
        year: 1986,
        identifier: 'DOI:10.1109/TPAMI.1986.4767851',
        url: 'https://ieeexplore.ieee.org/document/4767851',
        excerpt: 'Defines optimal edge detection criteria and the hysteresis contour-linking algorithm.',
      },
    ],
  },
  {
    id: 'e-ip-morph-thresh',
    source: 'ip-morphology',
    target: 'ip-thresholding',
    type: 'BUILT_ON',
    status: 'verified',
    verifiedDate: '2025-01-20',
    explanation: 'Binary morphological operations (Erosion, Dilation, Opening, Closing) clean and refine foreground masks produced by thresholding.',
    evidence: [
      {
        id: 'ev-ip-mor-1',
        title: 'Image Analysis and Mathematical Morphology (Serra, 1982)',
        sourceType: 'textbook',
        year: 1982,
        url: 'https://www.sciencedirect.com/book/9780126372403',
        excerpt: 'Probes binary object sets with structuring elements to filter geometric noise and fill holes.',
      },
    ],
  },
  {
    id: 'e-ip-seg-morph',
    source: 'ip-segmentation',
    target: 'ip-morphology',
    type: 'USES',
    status: 'verified',
    verifiedDate: '2025-01-20',
    explanation: 'Watershed segmentation originated directly inside Mathematical Morphology to separate touching objects accurately.',
    evidence: [
      {
        id: 'ev-ip-seg-1',
        title: 'Use of Watersheds in Contour Detection (Beucher & Lantuéjoul, 1979)',
        sourceType: 'paper',
        year: 1979,
        url: 'https://www.cmm.minesparis.psl.eu/~beucher/publi/watershed.pdf',
        excerpt: 'Applies morphological topographic flooding to delineate disjoint image regions.',
      },
    ],
  },
  {
    id: 'e-ip-fft-conv',
    source: 'ip-fourier-fft',
    target: 'ip-2d-convolution',
    type: 'COMPARED_WITH',
    status: 'verified',
    verifiedDate: '2025-01-20',
    explanation: 'By the Convolution Theorem, 2D spatial convolution equals fast elementwise multiplication in the Fourier Frequency Domain.',
    evidence: [
      {
        id: 'ev-ip-fft-1',
        title: 'Digital Image Processing (Chapter 4: Filtering in the Frequency Domain)',
        sourceType: 'textbook',
        year: 2018,
        url: 'https://www.imageprocessingplace.com/',
        excerpt: 'Large spatial kernels run dramatically faster via 2D FFT multiplication and inverse FFT.',
      },
    ],
  },
  {
    id: 'e-ip-fft-paper',
    source: 'ip-fourier-fft',
    target: 'paper-fft-1965',
    type: 'INTRODUCED_BY',
    status: 'verified',
    verifiedDate: '2025-01-20',
    explanation: 'Fast O(N log N) computation of the Discrete Fourier Transform was popularized by Cooley and Tukey (1965).',
    evidence: [
      {
        id: 'ev-ip-fftp-1',
        title: 'Mathematics of Computation (1965)',
        sourceType: 'paper',
        year: 1965,
        identifier: 'DOI:10.1090/S0025-5718-1965-0178586-1',
        url: 'https://www.ams.org/journals/mcom/1965-19-090/S0025-5718-1965-0178586-1/',
        excerpt: 'Enabled practical digital frequency-domain filtering for large 2D images.',
      },
    ],
  },
  {
    id: 'e-ip-pyr-filt',
    source: 'ip-image-pyramids',
    target: 'ip-spatial-filtering',
    type: 'BUILT_ON',
    status: 'verified',
    verifiedDate: '2025-01-20',
    explanation: 'Gaussian and Laplacian image pyramids repeatedly apply Gaussian smoothing before downsampling to avoid aliasing across scales.',
    evidence: [
      {
        id: 'ev-ip-pyr-1',
        title: 'The Laplacian Pyramid as a Compact Image Code (Burt & Adelson, 1983)',
        sourceType: 'paper',
        year: 1983,
        identifier: 'DOI:10.1109/TCOM.1983.1095851',
        url: 'https://ieeexplore.ieee.org/document/1095851',
        excerpt: 'Successive Gaussian low-pass filtering and subsampling builds an alias-free multi-scale representation.',
      },
    ],
  },
  {
    id: 'e-ip-sift-pyr',
    source: 'ip-sift-hog',
    target: 'ip-image-pyramids',
    type: 'USES',
    status: 'verified',
    verifiedDate: '2025-01-20',
    explanation: 'SIFT searches Difference-of-Gaussians (DoG) scale pyramids to locate repeatable keypoints invariant to camera zoom.',
    evidence: [
      {
        id: 'ev-ip-sift-1',
        title: 'Distinctive Image Features from Scale-Invariant Keypoints (Lowe, 2004)',
        sourceType: 'paper',
        year: 2004,
        identifier: 'DOI:10.1023/B:VISI.0000029664.99615.94',
        url: 'https://link.springer.com/article/10.1023/B:VISI.0000029664.99615.94',
        excerpt: 'Identifies scale-space extrema across Difference-of-Gaussian octaves.',
      },
    ],
  },
  {
    id: 'e-ip-sift-sobel',
    source: 'ip-sift-hog',
    target: 'ip-sobel-edges',
    type: 'USES',
    status: 'verified',
    verifiedDate: '2025-01-20',
    explanation: 'Both SIFT and HOG construct their feature descriptors directly from local image gradient magnitudes and orientations.',
    evidence: [
      {
        id: 'ev-ip-sift-2',
        title: 'Distinctive Image Features from Scale-Invariant Keypoints (Section 6)',
        sourceType: 'paper',
        year: 2004,
        identifier: 'DOI:10.1023/B:VISI.0000029664.99615.94',
        url: 'https://link.springer.com/article/10.1023/B:VISI.0000029664.99615.94',
        excerpt: 'Accumulates local image gradient orientations into 4×4 spatial orientation histogram bins.',
      },
    ],
  },
  {
    id: 'e-ip-sift-paper',
    source: 'ip-sift-hog',
    target: 'paper-sift-2004',
    type: 'INTRODUCED_BY',
    status: 'verified',
    verifiedDate: '2025-01-20',
    explanation: 'SIFT was formally published by David G. Lowe in IJCV (2004).',
    evidence: [
      {
        id: 'ev-ip-sift-p',
        title: 'IJCV 60(2):91–110 (2004)',
        sourceType: 'paper',
        year: 2004,
        identifier: 'DOI:10.1023/B:VISI.0000029664.99615.94',
        url: 'https://link.springer.com/article/10.1023/B:VISI.0000029664.99615.94',
        excerpt: 'David G. Lowe, University of British Columbia.',
      },
    ],
  },

  // ================= CROSS-ATLAS BRIDGES (IMAGE PROCESSING <-> AI & DEEP LEARNING!) =================
  {
    id: 'e-bridge-pix-cv',
    source: 'ip-digital-image',
    target: 'computer-vision',
    type: 'PRECEDES',
    status: 'verified',
    verifiedDate: '2025-01-20',
    explanation: 'Digital pixel matrices and image processing pipelines form the sensory input foundation for all of Computer Vision.',
    evidence: [
      {
        id: 'ev-br-1',
        title: 'Computer Vision: Algorithms and Applications (Szeliski)',
        sourceType: 'textbook',
        year: 2022,
        url: 'https://szeliski.org/Book/',
        excerpt: 'Low-level digital image formation and filtering precede high-level visual recognition.',
      },
    ],
  },
  {
    id: 'e-bridge-conv-cnn',
    source: 'cnn',
    target: 'ip-2d-convolution',
    type: 'BUILT_ON',
    status: 'verified',
    verifiedDate: '2025-01-20',
    explanation: 'Convolutional Neural Networks take classical 2D spatial convolution and replace fixed human-crafted kernels with learned multi-layer filter banks.',
    evidence: [
      {
        id: 'ev-br-2',
        title: 'Gradient-Based Learning Applied to Document Recognition (LeCun et al., 1998)',
        sourceType: 'paper',
        year: 1998,
        identifier: 'DOI:10.1109/5.726791',
        url: 'https://ieeexplore.ieee.org/document/726791',
        excerpt: 'Early CNN layers automatically learn oriented edge detectors remarkably similar to classical Gabor and Sobel filters.',
      },
    ],
  },
  {
    id: 'e-bridge-alexnet-sift',
    source: 'alexnet',
    target: 'ip-sift-hog',
    type: 'IMPROVES',
    status: 'verified',
    verifiedDate: '2025-01-20',
    explanation: 'On ImageNet 2012, AlexNet’s learned deep features cut error by >10.8% over the best SIFT/Fisher-vector hand-crafted pipelines.',
    evidence: [
      {
        id: 'ev-br-3',
        title: 'ImageNet Classification with Deep CNNs (Krizhevsky et al., 2012)',
        sourceType: 'paper',
        year: 2012,
        identifier: 'DOI:10.1145/3065386',
        url: 'https://papers.nips.cc/paper_files/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html',
        excerpt: 'End-to-end learned CNN filters decisively outperformed SIFT + Fisher Vector baselines in ILSVRC-2012.',
      },
    ],
  },
  {
    id: 'e-bridge-canny-sd',
    source: 'ip-canny-edge',
    target: 'stable-diffusion',
    type: 'USES',
    status: 'verified',
    verifiedDate: '2025-01-20',
    explanation: 'Classical Canny edge maps are widely used in ControlNet to steer Stable Diffusion’s exact structural layout during image generation.',
    evidence: [
      {
        id: 'ev-br-4',
        title: 'Adding Conditional Control to Text-to-Image Diffusion Models / ControlNet (Zhang et al., 2023)',
        sourceType: 'paper',
        year: 2023,
        identifier: 'arXiv:2302.05543',
        url: 'https://arxiv.org/abs/2302.05543',
        excerpt: 'Conditions pretrained Stable Diffusion directly on classical Canny edge maps for precise geometric control.',
      },
    ],
  },
];
