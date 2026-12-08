import { KnowledgeEdge, KnowledgeNode } from '../types/knowledge';

/**
 * 5th Atlas: Virtual Reality (VR), Augmented Reality (AR) & Spatial Computing (XR)
 * Bridges Computer Vision, GPU Rendering, 3D Spatial Audio & Embodied AI.
 */
export const XR_SPATIAL_NODES: KnowledgeNode[] = [
  {
    id: 'xr-virtuality-continuum',
    label: 'VR, AR, MR & Spatial Computing',
    shortLabel: 'VR / AR / XR',
    category: 'field',
    domains: ['xr-spatial', 'foundations'],
    atlases: ['xr-spatial'],
    year: 1994,
    puzzleTier: 0,
    isXrStarter: true,
    interactiveLab: 'xr-stereo-lab',
    tagline: 'Milgram’s Reality-Virtuality Continuum—from transparent AR glasses to camera-passthrough MR and fully immersive VR.',
    beginnerSummary:
      'Think of a slider from 0% digital to 100% digital. On the left is the real world. Slide slightly right and you get Augmented Reality (AR): lightweight glasses overlaying navigation arrows onto real streets. Slide to the middle for Mixed Reality (MR): digital objects sit behind your real sofa and cast real shadows. Slide to 100% for Virtual Reality (VR): your entire vision and hearing transport into a synthetic 3D world!',
    technicalSummary:
      'Paul Milgram & Fumio Kishino (1994) defined the Reality-Virtuality Continuum spanning Real Environment → Augmented Reality (optical see-through / passthrough) → Mixed Reality (world-locked 3D occlusion & physics) → Virtual Reality (full stereo immersion). Spatial Computing unifies all XR systems via 6-DoF tracking, low-latency GPU stereo rendering, and 3D spatial audio.',
    analogy:
      'AR is painting transparent sticky notes onto reality; MR is inviting a holographic robot that physically hides behind your couch; VR is stepping through a portal into another universe.',
    whyItExists:
      'Breaks computing out of flat 2D rectangles (phones & monitors) into human-scale 3D physical space—uniting Vision, GPUs, 3D Audio, and AI.',
    realWorldExample:
      'Meta Quest 3 & Apple Vision Pro (VR + Video Passthrough MR), HoloLens / Magic Leap / Meta Orion prototype (Optical AR glasses), and surgical / flight simulators.',
    prerequisites: [],
    technical: {
      formula: '\\text{Immersion}(x) \\in \\underbrace{[0,\\; 0.3]}_{\\text{AR Overlay}} \\cup \\underbrace{(0.3,\\; 0.8]}_{\\text{Mixed Reality}} \\cup \\underbrace{(0.8,\\; 1.0]}_{\\text{Full VR}}',
      formulaCaption: 'Milgram’s Virtuality Continuum classifies XR by the blend ratio of physical photons vs. computer-generated 3D pixels.',
      keyProperties: [
        'Unifies VR (full replacement), AR (lightweight overlay), and MR (physically anchored blending)',
        'Requires tight harmony between Optics, Vision SLAM, GPU Rendering (<20 ms), and 3D Audio',
        'OpenXR (Khronos Group) provides a universal cross-headset open standard',
      ],
      limitations: [
        'Balancing headset weight, battery life, bright outdoor optics, and high-res GPU heat remains a hard physics tradeoff',
      ],
    },
    history: [
      { year: 1968, title: 'Ivan Sutherland’s "Sword of Damocles"', detail: 'Built the first head-mounted 3D see-through wireframe AR/VR headset.' },
      { year: 1994, title: 'Milgram & Kishino Virtuality Continuum', detail: 'Formally defined AR, Mixed Reality, and VR on a unified spectrum.' },
      { year: 2023, title: 'Modern Spatial Computing Era', detail: 'High-res micro-OLED passthrough headsets (Vision Pro, Quest 3) merged VR and MR.' },
    ],
    learningObjectives: [
      'Distinguish VR, AR, and Mixed Reality along the Virtuality Continuum',
      'Identify the four pillars powering XR: Optics, 6-DoF Tracking, GPU Rendering & 3D Audio',
    ],
    quiz: {
      prompt: 'What distinguishes Mixed Reality (MR) from simple heads-up AR overlays?',
      options: [
        'MR anchors 3D virtual objects to real room geometry with depth occlusion and lighting so they interact with physical surfaces',
        'MR only displays black-and-white text',
        'MR removes all tracking sensors',
      ],
      correctIndex: 0,
      explanation: 'Mixed Reality understands real-world 3D surfaces (via SLAM & depth) so holograms stay locked to tables and hide behind real furniture.',
    },
  },

  {
    id: 'xr-stereoscopy-optics',
    label: 'Stereoscopic 3D, Lenses & Vergence',
    shortLabel: 'Stereo Optics',
    category: 'concept',
    domains: ['xr-spatial', 'image-processing'],
    atlases: ['xr-spatial'],
    year: 1968,
    puzzleTier: 0,
    isXrStarter: true,
    interactiveLab: 'xr-stereo-lab',
    tagline: 'Rendering two slightly offset camera views (IPD ~63 mm) through pancake lenses to trick the brain into real 3D depth.',
    beginnerSummary:
      'Your left and right eyes sit about 63 millimeters apart—so each eye sees a slightly shifted view of the world! VR/AR headsets render TWO separate images every frame (one for each eye) and bend the light through ultra-thin "pancake" lenses so a tiny screen 2 cm from your face looks like a giant 3D room miles wide.',
    technicalSummary:
      'Binocular stereopsis reconstructs depth Z = f·B / d from horizontal retinal disparity d between stereo cameras separated by Interpupillary Distance B (~58–72 mm). Modern headsets replace bulky Fresnel lenses with polarization-folded Pancake optics (halving thickness) and apply inverse barrel distortion shaders to pre-cancel lens chromatic aberration.',
    analogy:
      'Hold a finger in front of your nose and blink left-right: it jumps sideways! Near objects jump a lot (large disparity); distant mountains barely move—that jump is how VR builds 3D depth.',
    whyItExists:
      'Without accurate dual-eye stereo projection and distortion-corrected lenses, a headset would feel like a flat TV strapped to your nose instead of a real 3D place.',
    realWorldExample:
      'Apple Vision Pro dual 4K micro-OLED displays (~34 PPD) and Meta Quest 3 pancake lenses with adjustable IPD dial.',
    prerequisites: ['xr-virtuality-continuum'],
    technical: {
      formula: 'd = x_L - x_R = \\frac{f \\cdot B}{Z}, \\qquad \\text{PPD} = \\frac{\\text{Horizontal Pixels}}{\\text{Horizontal FoV (deg)}}',
      formulaCaption: 'Closer objects (smaller Z) produce larger left-right pixel disparity d; human "retina" clarity requires ~60 Pixels Per Degree (PPD).',
      keyProperties: [
        'Dual-eye rendering doubles GPU geometry/pixel work (accelerated via Single-Pass Stereo)',
        'Pancake lenses fold optical paths 3× inside <20 mm for slim headsets',
        'Inverse GPU barrel-distortion shader cancels optical pincushion warping before display',
      ],
      limitations: [
        'Vergence-Accommodation Conflict (VAC): eyes cross for near objects while lenses stay focused at ~1.5–2 m, causing eye fatigue (solved by varifocal/lightfield optics)',
      ],
    },
    history: [
      { year: 1838, title: 'Charles Wheatstone Mirror Stereoscope', detail: 'Proved binocular horizontal disparity creates vivid 3D depth perception.' },
      { year: 2022, title: 'Pancake Lenses & Micro-OLED', detail: 'Replaced heavy Fresnel optics with razor-sharp edge-to-edge folded optics.' },
    ],
    learningObjectives: [
      'Compute how eye spacing (IPD) and distance Z control stereo disparity',
      'Explain why VR headsets need barrel-distortion correction and what causes eye fatigue (VAC)',
    ],
    quiz: {
      prompt: 'As a virtual object moves CLOSER to your eyes in VR, what happens to its horizontal disparity between the Left and Right eye screens?',
      options: [
        'Horizontal disparity increases (d = f·B / Z), causing your eyes to converge inward',
        'Horizontal disparity drops to zero',
        'Only the left eye renders the object',
      ],
      correctIndex: 0,
      explanation: 'Disparity is inversely proportional to depth Z: nearby objects shift dramatically between eyes while far stars sit at the same pixel.',
    },
  },

  {
    id: 'xr-6dof-tracking-imu',
    label: '6-DoF Pose Tracking & IMU Sensor Fusion',
    shortLabel: '6-DoF & IMU',
    category: 'algorithm',
    domains: ['xr-spatial', 'image-processing'],
    atlases: ['xr-spatial'],
    year: 1995,
    puzzleTier: 1,
    isXrStarter: true,
    tagline: 'Tracking all 6 Degrees of Freedom (pitch, yaw, roll + X, Y, Z) at 1,000 Hz by fusing cameras with gyroscopes.',
    beginnerSummary:
      'Early cheap VR (3-DoF) only knew which way you rotated your head—if you leaned forward to peek under a table, the whole room awkwardly moved with you! Modern 6-DoF headsets track both rotation AND movement (left/right, up/down, forward/back) by fusing 1,000 Hz microchip gyroscopes (IMU) with 60 Hz cameras so drift disappears.',
    technicalSummary:
      'A rigid-body 6-DoF pose lives in the Lie group SE(3): a 3D rotation matrix R ∈ SO(3) (or unit quaternion q) plus 3D translation t ∈ ℝ³. High-rate MEMS Inertial Measurement Units (gyroscope + accelerometer at 500–1,000 Hz) provide ultra-low-latency short-term motion but drift quadratically when integrated; an Extended Kalman Filter (EKF) or factor graph fuses IMU pre-integration with optical camera tracking to stay millimeter-accurate.',
    analogy:
      'Closing your eyes and feeling your balance with your inner ear (IMU: instant, but drifts after 5 seconds) paired with glancing at room landmarks with your eyes (Cameras: corrects drift every 16 ms).',
    whyItExists:
      'Delivers rock-solid, zero-drift head and controller positioning essential for natural immersion and preventing simulator sickness.',
    realWorldExample:
      'Leaning around virtual corners in Half-Life: Alyx or walking freely around a room-scale AR workspace with zero external wall beacons.',
    prerequisites: ['xr-virtuality-continuum', 'xr-stereoscopy-optics'],
    technical: {
      formula: 'T_{wc} = \\begin{bmatrix} R & \\mathbf{t} \\\\ \\mathbf{0}^\\top & 1 \\end{bmatrix} \\in SE(3), \\qquad \\mathbf{p}_{\\text{world}} = R\\,\\mathbf{p}_{\\text{head}} + \\mathbf{t}',
      formulaCaption: 'Every frame transforms the headset’s 6-DoF rotation R and position t in SE(3) to align the virtual camera with your physical head.',
      keyProperties: [
        '3-DoF = rotation only (yaw/pitch/roll); 6-DoF adds full 3D room translation (X/Y/Z)',
        'IMU runs at ~1,000 Hz (1 ms updates) while cameras run at 30–90 Hz to cancel drift',
        'Inside-Out tracking puts wide-angle cameras right on the headset—no external towers needed',
      ],
      limitations: [
        'Pure optical tracking struggles in pitch-black rooms or facing blank white featureless walls',
      ],
    },
    history: [
      { year: 1968, title: 'Mechanical & Ultrasonic Head Trackers', detail: 'Sutherland’s ceiling-mounted arm mechanically measured early 6-DoF pose.' },
      { year: 2019, title: 'Consumer Inside-Out 6-DoF (Oculus Quest)', detail: '4 onboard wide-angle cameras + IMU eliminated external PC base stations.' },
    ],
    learningObjectives: [
      'Contrast 3-DoF rotation-only headsets with full 6-DoF room-scale headsets',
      'Explain why XR fuses fast-drifting IMUs with slower-but-accurate camera vision',
    ],
    quiz: {
      prompt: 'Why can’t a VR headset rely ONLY on a gyroscope/accelerometer (IMU) for 6-DoF position tracking without cameras?',
      options: [
        'Double-integrating tiny accelerometer noise causes massive position drift within seconds unless optical cameras continually correct it',
        'IMUs only work underwater',
        'IMUs cannot measure rotation',
      ],
      correctIndex: 0,
      explanation: 'Sensor fusion pairs the IMU’s instant 1,000 Hz responsiveness with camera visual landmarks to eliminate drift completely.',
    },
  },

  {
    id: 'xr-visual-slam',
    label: 'Visual-Inertial SLAM & Spatial Anchors',
    shortLabel: 'Visual SLAM',
    category: 'algorithm',
    domains: ['xr-spatial', 'image-processing', 'computer-vision'],
    atlases: ['xr-spatial'],
    year: 2007,
    puzzleTier: 2,
    isXrStarter: true,
    tagline: 'Building a live 3D map of an unknown room while tracking your exact millimeter pose inside it—the brain of AR!',
    beginnerSummary:
      'Put on an AR headset in a brand-new coffee shop and pin a virtual clock onto the wall. How does the headset remember where that wall is when you walk away and come back? **Visual-Inertial SLAM** (Simultaneous Localization and Mapping) spots distinct visual corners (like SIFT/ORB features!), triangulates them into a live 3D point cloud map, and locks your pose to that map in real time!',
    technicalSummary:
      'Visual-Inertial SLAM (VIO/SLAM) solves a chicken-and-egg nonlinear optimization: estimating camera poses {T_k} and 3D landmark positions {X_j} simultaneously by minimizing visual reprojection error plus IMU pre-integration residuals via sparse Bundle Adjustment (Levenberg-Marquardt). Loop closure recognizes previously visited corners to eliminate accumulated room-scale drift.',
    analogy:
      'A cartographer exploring an unmapped cave by flashlight—sketching stalactites onto a map while using those exact stalactites to measure every step they take.',
    whyItExists:
      'Directly bridges Classical Image Processing (keypoints, SIFT/ORB, epipolar geometry) into ARKit, ARCore, Quest, Vision Pro, and autonomous robots!',
    realWorldExample:
      'Pinning persistent virtual monitors around your desk in Apple Vision Pro / Meta Quest, Pokémon GO AR anchoring, and Roomba/drone navigation.',
    prerequisites: ['xr-6dof-tracking-imu', 'ip-sift-hog'],
    technical: {
      formula: '\\min_{\\{T_k\\},\\,\\{X_j\\}} \\sum_{k,j} \\rho\\!\\Big(\\,\\big\\|\\mathbf{u}_{k,j} - \\pi(T_k X_j)\\big\\|_2^2\\,\\Big) + \\sum_k \\big\\| r_{\\text{IMU}}(T_{k-1}, T_k) \\big\\|^2',
      formulaCaption: 'Bundle Adjustment jointly refines all camera poses T_k and 3D map points X_j to minimize 2D pixel reprojection error plus IMU error.',
      keyProperties: [
        'Bridges classical Image Processing keypoints (ORB/SIFT/FAST) directly into 3D AR',
        'Loop closure snaps accumulated drift to zero when revisiting a known corner',
        'Persists Spatial Anchors so virtual objects reappear in the exact spot tomorrow',
      ],
      limitations: [
        'Dynamic crowds, mirrors, and drastic lighting changes (day vs. night) challenge visual relocalization',
      ],
    },
    history: [
      { year: 2007, title: 'PTAM (Klein & Murray, ISMAR 2007)', detail: 'Split tracking and mapping into parallel CPU threads—launching real-time monocular AR.' },
      { year: 2015, title: 'ORB-SLAM (Mur-Artal et al.)', detail: 'Unified fast ORB keypoints, bundle adjustment, and bag-of-words loop closure.' },
    ],
    learningObjectives: [
      'Explain the Simultaneous Localization and Mapping (SLAM) loop in plain English',
      'See how classical image keypoints (SIFT/ORB) anchor virtual objects into physical rooms',
    ],
    quiz: {
      prompt: 'What problem does "Loop Closure" solve inside Visual SLAM for Augmented Reality?',
      options: [
        'When you walk around a room and recognize a previously mapped corner, it corrects accumulated tracking drift across the entire 3D map',
        'It closes all open browser tabs',
        'It disables stereo depth rendering',
      ],
      correctIndex: 0,
      explanation: 'Recognizing a previously visited visual landmark creates a geometric constraint that snaps global map drift back to millimeter accuracy.',
    },
  },

  {
    id: 'xr-depth-occlusion',
    label: 'Depth Sensing, LiDAR & AR Occlusion',
    shortLabel: 'Depth & Occlusion',
    category: 'concept',
    domains: ['xr-spatial', 'image-processing', 'computer-vision'],
    atlases: ['xr-spatial'],
    year: 2010,
    puzzleTier: 2,
    isXrStarter: true,
    tagline: 'Measuring real-world 3D distance per pixel (LiDAR & Stereo) so virtual objects realistically hide BEHIND real furniture.',
    beginnerSummary:
      'Put a cartoon dog in your living room with old smartphone AR and it floats awkwardly *on top* of your coffee table even when it walks behind it—breaking the illusion instantly! Depth sensors (Time-of-Flight LiDAR lasers + stereo depth matching) measure the exact distance of every real pixel so the GPU’s Z-buffer hides virtual pixels whenever real furniture is closer!',
    technicalSummary:
      'Active Time-of-Flight (dToF LiDAR) measures nanosecond photon return times Z = c·Δt / 2, while passive stereo matching & neural monocular depth networks (Depth Anything) estimate dense depth maps Z(x, y). Meshing depth into a real-time 3D scene mesh enables GPU hardware Z-buffer occlusion, realistic shadows on real floors, and virtual balls bouncing off real walls.',
    analogy:
      'Giving your AR headset bat-like laser sonar so it knows your hand is 40 cm away and the hologram is 120 cm away—so your real hand naturally blocks the hologram!',
    whyItExists:
      'Depth Occlusion is the single biggest perceptual trigger that makes Mixed Reality feel physically real instead of pasted onto the camera feed.',
    realWorldExample:
      'iPhone Pro & Apple Vision Pro dToF LiDAR scanner, Meta Quest 3 depth projector, and neural hand occlusion in passthrough MR.',
    prerequisites: ['xr-visual-slam', 'ip-segmentation'],
    technical: {
      formula: 'Z_{\\text{ToF}} = \\frac{c \\cdot \\Delta t}{2}, \\qquad \\text{Render Virtual Pixel} \\iff Z_{\\text{virtual}}(x, y) < Z_{\\text{real}}(x, y)',
      formulaCaption: 'Hardware Z-buffer depth testing hides virtual pixels whenever the real-world LiDAR/stereo surface is closer to the camera.',
      keyProperties: [
        'Enables physically believable occlusion (virtual objects passing behind real hands & sofas)',
        'Powers physics collisions (virtual objects resting on real tables & bouncing off walls)',
        'Fuses active LiDAR accuracy with dense neural/stereo edge precision',
      ],
      limitations: [
        'Glass windows, shiny mirrors, and bright sunlight scatter infrared ToF/LiDAR pulses',
      ],
    },
    history: [
      { year: 2010, title: 'Microsoft Kinect Structured-Light Depth', detail: 'Brought affordable real-time 3D depth cameras into millions of homes and vision labs.' },
      { year: 2020, title: 'Mobile dToF LiDAR & Neural Depth', detail: 'Enabled instant room meshing and smooth per-pixel AR occlusion on consumer devices.' },
    ],
    learningObjectives: [
      'Explain how Time-of-Flight LiDAR and stereo matching build real-time depth maps',
      'Understand how Z-buffer comparison creates convincing AR occlusion',
    ],
    quiz: {
      prompt: 'How does a Mixed Reality headset make a virtual character realistically disappear behind your real-world couch?',
      options: [
        'It compares the virtual pixel’s depth against the real room’s LiDAR/stereo depth map and hides virtual pixels farther than the couch',
        'It turns off the headset screen whenever you sit down',
        'It blurs the entire room with a Gaussian filter',
      ],
      correctIndex: 0,
      explanation: 'Comparing real-world depth Z_real against virtual depth Z_virtual in the GPU Z-buffer creates crisp physical occlusion.',
    },
  },

  {
    id: 'xr-rendering-latency',
    label: 'Motion-to-Photon Latency & Timewarp',
    shortLabel: 'Latency & Timewarp',
    category: 'algorithm',
    domains: ['xr-spatial', 'gpu-hardware', 'video-animation'],
    atlases: ['xr-spatial'],
    year: 2014,
    puzzleTier: 2,
    isXrStarter: true,
    tagline: 'Why VR must update both 4K eyes in under 20 ms—and how GPU Asynchronous Timewarp eliminates motion sickness!',
    beginnerSummary:
      'Turn your head in VR: if the picture lags behind by even 50 milliseconds (1/20th of a second), your inner ear and eyes disagree and you instantly feel dizzy! XR engineers target under **20 ms Motion-to-Photon latency** at 90–120 FPS. Right before pixels light up, a last-millisecond GPU trick called **Asynchronous Timewarp** warps the rendered frame using the latest 1,000 Hz gyroscope reading!',
    technicalSummary:
      'Motion-to-Photon (MTP) latency sums IMU capture, pose prediction, dual-eye GPU rendering, display scan-out, and low-persistence OLED illumination (<2 ms flash to prevent retinal smear). Asynchronous Timewarp (ATW) reprojects the finished frame via a homography on the GPU 1 ms before scan-out for pure rotation, while Asynchronous Spacewarp (ASW) leverages GPU Optical Flow motion vectors to synthesize missing frames when apps drop below 90 FPS.',
    analogy:
      'An emergency shock absorber on the GPU: even if a heavy 3D game hiccups for 1 frame, Timewarp & Optical Flow smoothly shift the image in the final millisecond so your eyes never see a stutter.',
    whyItExists:
      'Direct bridge between GPU Parallel Rendering, Video Optical Flow, and human vestibular neuroscience—making modern VR comfortable for hours.',
    realWorldExample:
      'Meta Quest ASW 2.0 (using depth + optical flow), Apple Vision Pro R1 coprocessor achieving ~12 ms camera-to-photon passthrough latency.',
    prerequisites: ['xr-6dof-tracking-imu', 'gpu-parallel-pixels', 'vid-optical-flow'],
    technical: {
      formula: 't_{\\text{MTP}} = t_{\\text{IMU}} + t_{\\text{render}} + t_{\\text{warp}} + t_{\\text{scan}} < 20\\text{ ms}, \\qquad \\mathbf{p}^{\\prime} = K\\, (R_{\\text{new}} R_{\\text{old}}^\\top)\\, K^{-1} \\mathbf{p}',
      formulaCaption: 'Asynchronous Timewarp applies a 3D rotational homography right before display scan-out using the freshest gyroscope orientation.',
      keyProperties: [
        'Low-persistence displays flash pixels for ~1–2 ms per frame to eliminate motion blur',
        'Asynchronous Timewarp decouples head-rotation smoothness from game frame drops',
        'Dedicated spatial silicon (like Apple R1) keeps camera passthrough around ~12 ms',
      ],
      limitations: [
        'Pure rotational Timewarp cannot fix translational parallax errors without depth buffers (Positional Timewarp / ASW 2.0)',
      ],
    },
    history: [
      { year: 2013, title: 'Low-Persistence OLED & <20 ms Rule (Abrash / Carmack)', detail: 'Proved low persistence + sub-20ms MTP latency unlocks genuine "presence".' },
      { year: 2016, title: 'Asynchronous Timewarp & Spacewarp (ATW / ASW)', detail: 'Used GPU reprojection and optical flow to keep VR silky smooth at 90 Hz.' },
    ],
    learningObjectives: [
      'Explain why Motion-to-Photon latency under 20 ms prevents VR motion sickness',
      'Understand how GPU Timewarp and Optical Flow Spacewarp hide frame drops',
    ],
    quiz: {
      prompt: 'What does Asynchronous Timewarp (ATW) do on the GPU right before a VR frame flashes onto the lenses?',
      options: [
        'It warps the rendered image using the freshest millisecond gyroscope orientation so head turns stay lag-free even if the app hiccups',
        'It doubles the audio volume',
        'It compresses the game into a JPEG file',
      ],
      correctIndex: 0,
      explanation: 'Last-millisecond rotational reprojection decouples smooth head tracking from occasional GPU frame drops.',
    },
  },

  {
    id: 'xr-foveated-rendering',
    label: 'Eye Tracking & Foveated Rendering',
    shortLabel: 'Foveated Render',
    category: 'algorithm',
    domains: ['xr-spatial', 'gpu-hardware', 'computer-vision'],
    atlases: ['xr-spatial'],
    year: 2012,
    puzzleTier: 2,
    isXrStarter: true,
    interactiveLab: 'xr-stereo-lab',
    tagline: 'Exploiting human biology: rendering crisp 4K only in the tiny 5° spot your eye looks at to slash GPU work by 70%!',
    beginnerSummary:
      'Your eye is NOT a uniform 4K camera! Only a tiny dime-sized patch in the dead center of your gaze (the **fovea**, ~5° wide) sees sharp detail—everything in your outer peripheral vision is naturally blurry. **Dynamic Foveated Rendering** tracks your pupils with tiny infrared cameras and tells the GPU to render full sharpness ONLY where you are looking, running 3×–4× faster with zero visible quality loss!',
    technicalSummary:
      'Human visual acuity drops sharply with eccentricity θ from the fovea. Dynamic Foveated Rendering (DFR) pairs low-latency (<10 ms) infrared corneal-reflection eye tracking with GPU Variable Rate Shading (VRS) or multi-layer inset rendering (rendering a high-res inner foveal frustum + low-res wide peripheral frustum), reducing fragment shading load by 60–85% on dual-4K XR displays.',
    analogy:
      'A smart spotlight that only illuminates crisp brushstrokes right where your eyes glance, saving 70% of the GPU’s electricity across the blurry edges of your vision.',
    whyItExists:
      'Makes dual-4K / 8K 90–120 Hz VR/AR displays physically possible on mobile-power headset GPUs!',
    realWorldExample:
      'PlayStation VR2 (3.6× GPU boost in games like No Man’s Sky), Apple Vision Pro’s core rendering pipeline, and NVIDIA Variable Rate Shading.',
    prerequisites: ['xr-stereoscopy-optics', 'xr-rendering-latency', 'gpu-tensor-cores'],
    technical: {
      formula: '\\text{Shading Load} = A_{\\text{fovea}} \\cdot 1.0 + A_{\\text{mid}} \\cdot \\frac{1}{4} + A_{\\text{periph}} \\cdot \\frac{1}{16} \\;\\approx\\; 0.25\\text{–}0.35 \\times \\text{Full Res}',
      formulaCaption: 'Variable Rate Shading concentrates 100% pixel resolution in the 5° fovea while cutting outer peripheral shading 4×–16×.',
      keyProperties: [
        'Slashes GPU pixel-shading cost by 60–80% on high-resolution micro-OLED headsets',
        'Eye tracking simultaneously unlocks instant Gaze + Pinch UI selection and lifelike avatar eye contact',
        'Must track gaze saccades in <10 ms so your eye never catches blurry pixels',
      ],
      limitations: [
        'Requires fast, accurate per-user eye calibration (tricky with some prescriptions or mascara)',
      ],
    },
    history: [
      { year: 2012, title: 'Guenter et al. (SIGGRAPH 2012)', detail: 'Demonstrated 5×–6× pixel shading speedups with imperceptible eye-tracked foveation.' },
      { year: 2023, title: 'Mainstream Consumer DFR (PSVR2 & Vision Pro)', detail: 'Made eye-tracked dynamic foveation a cornerstone of modern high-PPD headsets.' },
    ],
    learningObjectives: [
      'Understand why human foveal biology lets GPUs skip 70% of full-resolution pixels',
      'Test live gaze-driven resolution rings in the interactive Stereo & Foveated Rendering Lab',
    ],
    quiz: {
      prompt: 'How does Dynamic Foveated Rendering achieve a 3×–4× GPU speedup on dual-4K VR headsets without looking blurry to the user?',
      options: [
        'It tracks where your pupils are looking and renders full resolution only inside your sharp 5° foveal center while lowering peripheral pixel density',
        'It lowers the headset refresh rate to 10 FPS',
        'It turns off the right eye display',
      ],
      correctIndex: 0,
      explanation: 'Human peripheral vision naturally has low spatial resolution, so matching GPU shading rate to eye gaze saves massive compute invisibly.',
    },
  },

  {
    id: 'xr-hand-body-tracking',
    label: 'Hand Tracking, Gaze & Spatial Interaction',
    shortLabel: 'Hand & Gaze UI',
    category: 'architecture',
    domains: ['xr-spatial', 'computer-vision', 'deep-learning'],
    atlases: ['xr-spatial'],
    year: 2019,
    puzzleTier: 2,
    isXrStarter: true,
    tagline: 'Using lightweight neural vision models to track 21 3D finger joints + eye gaze so your bare hands become the controller.',
    beginnerSummary:
      'In Spatial Computing, there is no mouse or touchscreen! Instead, tiny infrared cameras on the headset watch your hands through real-time neural networks (CNNs & transformers running on the headset NPU) to estimate all 21 finger joints in 3D space—combining effortless **Eye Gaze** (just look at a button) with a tiny relaxed **Finger Pinch** in your lap!',
    technicalSummary:
      'Articulated 3D hand pose estimation runs lightweight multi-view CNN/Transformer detectors on monochrome IR stereo cameras to regress 21 3D skeletal keypoints + kinematic mesh constraints (MANO model) at 60–90 Hz under <5 ms NPU budgets. Multimodal fusion of eye gaze vectors + pinch gestures + direct 3D touch enables low-fatigue ergonomic spatial UIs.',
    analogy:
      'Your eyes act as an effortless laser cursor across the room, and tapping thumb-to-index-finger acts as an invisible wireless mouse click.',
    whyItExists:
      'Replaces clunky plastic controllers for everyday AR/MR productivity, accessibility, and natural 3D object manipulation.',
    realWorldExample:
      'Apple Vision Pro Gaze + Pinch OS navigation, Meta Quest bare-hand typing & piano apps, and surgical gesture control without touching sterile screens.',
    prerequisites: ['xr-foveated-rendering', 'cnn'],
    technical: {
      formula: '\\hat{\\mathbf{J}}_{3D} = f_{\\theta}^{\\text{NPU}}(I_{L}, I_{R}) \\in \\mathbb{R}^{21 \\times 3}, \\qquad \\text{Pinch} \\iff \\|\\mathbf{j}_{\\text{thumb}} - \\mathbf{j}_{\\text{index}}\\|_2 < \\tau',
      formulaCaption: 'Multi-view neural inference predicts 21 3D hand joints per hand in real time; finger-tip distance triggers crisp pinch events.',
      keyProperties: [
        'Gaze + Pinch eliminates "gorilla arm" fatigue caused by holding arms outstretched in midair',
        'Multi-view stereo IR cameras resolve finger self-occlusion cleanly',
        'Runs continuously on low-power edge NPUs alongside SLAM & rendering',
      ],
      limitations: [
        'Bare hands lack physical haptic feedback (tactile click/recoil) compared to vibrating VR controllers',
      ],
    },
    history: [
      { year: 2019, title: 'Quest Standalone Optical Hand Tracking', detail: 'Brought controller-free neural 3D hand tracking to mobile standalone headsets.' },
      { year: 2023, title: 'Eye Gaze + Micro-Pinch Spatial OS', detail: 'Established zero-fatigue gaze-targeting + lap-level pinch as a new interaction standard.' },
    ],
    learningObjectives: [
      'Understand how real-time vision CNNs regress 21 3D hand joints from stereo IR cameras',
      'Explain why Gaze + Pinch solves mid-air arm fatigue in AR/MR interfaces',
    ],
    quiz: {
      prompt: 'Why do modern Spatial Computing headsets pair Eye Gaze targeting with a lap-level Finger Pinch instead of forcing you to point at distant menus?',
      options: [
        'It eliminates arm fatigue ("gorilla arm") while making UI selection as fast as your eyes can glance',
        'Cameras cannot see fingers above waist height',
        'Eye tracking uses zero sensors',
      ],
      correctIndex: 0,
      explanation: 'Eyes move effortlessly in milliseconds, while subtle lap-level pinches keep hands completely comfortable for hours.',
    },
  },

  {
    id: 'xr-spatial-audio-hrtf',
    label: '3D Spatial Audio & HRTF Acoustics',
    shortLabel: '3D Spatial Audio',
    category: 'algorithm',
    domains: ['xr-spatial', 'audio-speech'],
    atlases: ['xr-spatial'],
    year: 1993,
    puzzleTier: 2,
    isXrStarter: true,
    tagline: 'Convolving mono sound with Head-Related Transfer Functions (HRTF) so audio physically floats above, behind, or beside you!',
    beginnerSummary:
      'Close your eyes and snap your fingers behind your left ear—how did your brain know it came from behind and slightly above? Two tiny physics clues: the sound hits your left ear 0.5 milliseconds sooner, AND the ridges of your outer ear shape the frequencies differently depending on elevation! **3D Spatial Audio** simulates that exact outer-ear filter (**HRTF**) live as you rotate your head!',
    technicalSummary:
      'Binaural spatial audio synthesizes Left/Right ear signals by convolving a mono 3D sound source s(t) with direction-dependent Head-Related Impulse Responses h_L(t; θ, φ) and h_R(t; θ, φ) (captured via acoustic mannequins or personalized ear scans), modeling Interaural Time Difference (ITD), Interaural Level Difference (ILD), and pinna spectral notches—augmented by ray-traced room reverb/occlusion from the AR room mesh.',
    analogy:
      'Using math to bend headphones into invisible 3D speakers floating at exact GPS coordinates around your room—even behind your back.',
    whyItExists:
      'Directly bridges Audio Processing into VR/AR: 3D sound cues direct your attention to things OUTSIDE your visual field of view, dramatically multiplying presence!',
    realWorldExample:
      'Hearing footsteps sneak up behind you in VR, Apple Spatial Audio personalized via iPhone ear scan, and realistic echo bouncing off your real AR living room walls.',
    prerequisites: ['xr-6dof-tracking-imu', 'aud-waveform-sampling'],
    technical: {
      formula: 'y_L(t) = (s * h_L(\\cdot;\\, \\theta, \\phi))(t), \\qquad y_R(t) = (s * h_R(\\cdot;\\, \\theta, \\phi))(t), \\qquad \\Delta t_{\\text{ITD}} \\approx \\frac{r}{c}(\\theta + \\sin\\theta)',
      formulaCaption: 'Binaural convolution with directional HRTF filters h_L/h_R encodes azimuth θ, elevation φ, and head-shadow timing Δt_ITD.',
      keyProperties: [
        'Bridges 1D Audio Processing & FFT convolution directly into 6-DoF Spatial Computing',
        'Delivers 360° awareness beyond the headset’s visual Field of View',
        'Audio ray-tracing bounces sound off your real SLAM room mesh for believable AR acoustics',
      ],
      limitations: [
        'Every person’s outer ear shape (pinna) is unique—generic HRTFs can cause front-back confusion unless personalized',
      ],
    },
    history: [
      { year: 1993, title: 'Wenzel et al. & MIT KEMAR HRTF Dataset', detail: 'Published open directional ear-impulse measurements enabling real-time 3D binaural audio.' },
      { year: 2022, title: 'Personalized iPhone Ear-Scan HRTF & Acoustic Ray Tracing', detail: 'Brought customized pinna profiles and real-room acoustic simulation to consumer XR.' },
    ],
    learningObjectives: [
      'Explain ITD, ILD, and HRTF pinna filtering for 3D sound localization',
      'See how 1D Audio FFT convolution unites with 6-DoF head tracking in XR',
    ],
    quiz: {
      prompt: 'How does 3D Spatial Audio make a virtual bird sound like it is flying ABOVE and BEHIND your head through normal headphones?',
      options: [
        'By convolving the mono sound with directional Head-Related Transfer Functions (HRTFs) that mimic head-shadow timing and outer-ear frequency shaping',
        'By playing the sound only at 20 Hz bass',
        'By turning off head tracking',
      ],
      correctIndex: 0,
      explanation: 'Directional HRTF convolution recreates exact interaural timing, level, and pinna frequency cues dynamically as you turn your head.',
    },
  },

  {
    id: 'xr-passthrough-optics',
    label: 'Video Passthrough vs. Optical Waveguides',
    shortLabel: 'Passthrough vs. AR',
    category: 'architecture',
    domains: ['xr-spatial', 'gpu-hardware'],
    atlases: ['xr-spatial'],
    year: 2016,
    puzzleTier: 3,
    isXrStarter: true,
    tagline: 'The great AR hardware battle: high-res opaque Video Passthrough headsets vs. featherweight transparent Waveguide glasses.',
    beginnerSummary:
      'There are two wildly different ways to build Augmented Reality! **Video Passthrough (VST)** headsets (Quest 3, Vision Pro) block your eyes, film the real room with cameras, mix in 3D graphics, and show the blended video in 12 ms—giving rich opaque holograms and full VR too! **Optical See-Through (OST)** glasses (HoloLens, Orion) shine micro-projectors through clear glass **Waveguides** straight into your eye—featherlight like real glasses, though bright outdoor black holograms are physically hard!',
    technicalSummary:
      'Video See-Through (VST) composites virtual pixels directly over low-latency rectified camera frames—enabling arbitrary per-pixel occlusion (true dark shadows) and wide FoV (~100°+) at the cost of camera dynamic range and headset bulk. Optical See-Through (OST) uses diffractive/reflective waveguides (or Silicon Carbide high-index lenses) with microLED projectors for direct zero-latency photons from reality, but is additive-only (hard to render pure black) and FoV-limited (~50°–70°).',
    analogy:
      'Video Passthrough is looking through an ultra-fast studio camera monitor; Optical Waveguides are wearing clear prescription sunglasses that project glowing light directly onto the glass.',
    whyItExists:
      'Explains why today’s mixed-reality ski-goggle headsets look so different from tomorrow’s all-day AI smart glasses.',
    realWorldExample:
      'Apple Vision Pro & Meta Quest 3 (Video Passthrough MR) vs. Microsoft HoloLens 2, XREAL & Meta Orion (Optical Waveguide AR glasses).',
    prerequisites: ['xr-stereoscopy-optics', 'xr-depth-occlusion', 'xr-rendering-latency'],
    technical: {
      formula: 'n_{\\text{glass}} \\sin\\theta_i \\ge 1 \\;(\\text{Total Internal Reflection}), \\qquad I_{\\text{OST}} = I_{\\text{real}} + I_{\\text{proj}}',
      formulaCaption: 'Optical waveguides trap micro-projector light via Total Internal Reflection inside thin glass; because light adds, rendering pitch-black shadows requires dimmers.',
      keyProperties: [
        'VST (Passthrough): supports full VR + opaque MR shadows + wide 100°+ FoV',
        'OST (Waveguides): true eye contact, zero real-world latency, lightweight everyday glasses form factor',
        'High-index materials (like Silicon Carbide) & microLEDs are pushing waveguide FoV above 70°',
      ],
      limitations: [
        'OST waveguides suffer from low optical efficiency (~1–5%) and rainbow diffraction artifacts',
        'VST headsets face battery weight, camera motion blur in dim light, and social isolation',
      ],
    },
    history: [
      { year: 2016, title: 'Microsoft HoloLens 1 Waveguides', detail: 'Pioneered self-contained holographic optical see-through AR computing.' },
      { year: 2024, title: 'Dual-Path Frontier (Vision Pro VST & Orion SiC Waveguides)', detail: 'Showcased peak Video Passthrough alongside wide-FoV true AR glasses prototypes.' },
    ],
    learningObjectives: [
      'Compare Video See-Through (VST) passthrough headsets with Optical See-Through (OST) waveguide glasses',
      'Explain why additive optical projectors struggle to render pure black shadows outdoors',
    ],
    quiz: {
      prompt: 'Why is it much easier to render dark opaque shadows and solid virtual walls in Video Passthrough MR than in transparent Optical Waveguide AR glasses?',
      options: [
        'Video Passthrough controls every pixel displayed to your eye, whereas optical waveguides only ADD projected light on top of real-world light',
        'Optical waveguides cannot display green light',
        'Video Passthrough uses no cameras',
      ],
      correctIndex: 0,
      explanation: 'Because optical projection is additive (I_real + I_proj), subtracting real sunlight to make pure black requires special electrochromic pixel dimmers.',
    },
  },

  {
    id: 'xr-neural-3d-worlds',
    label: 'NeRF, 3D Gaussian Splatting & Neural Worlds',
    shortLabel: 'Neural 3D / 3DGS',
    category: 'architecture',
    domains: ['xr-spatial', 'video-animation', 'generative-ai', 'gpu-hardware'],
    atlases: ['xr-spatial'],
    year: 2023,
    puzzleTier: 3,
    isXrStarter: true,
    tagline: 'Turning casual phone photos into photorealistic, walkthrough 3D VR/AR worlds rendered at 100+ FPS on GPUs!',
    beginnerSummary:
      'Building a photorealistic 3D museum or street by hand in Blender takes artists months! **NeRF** (2020) proved a neural network could learn a glowing 3D radiance field from just 50 photos—and **3D Gaussian Splatting** (2023) made it 100× faster by representing the world as millions of soft, translucent, colored 3D ellipsoids ("splats") sorted in parallel on CUDA GPUs at 100+ FPS in VR!',
    technicalSummary:
      'Neural Radiance Fields (NeRF) optimize an MLP mapping 5D coordinates (x, y, z, θ, φ) to density σ and color c via differentiable volume ray-marching—stunning quality, but too slow (<5 FPS) for 90 Hz stereo VR. 3D Gaussian Splatting (3DGS, Kerbl et al., 2023) represents scenes as explicit anisotropic 3D Gaussians with spherical-harmonic view-dependent color, rasterized via tile-based CUDA sorting at >100 FPS in stereo 4K.',
    analogy:
      'Instead of building a room from rigid triangular Lego bricks (meshes), paint the entire 3D room out of millions of floating, glowing semi-transparent 3D brush strokes that shimmer accurately from any angle!',
    whyItExists:
      'Directly unites Photography/Image Processing, GPU CUDA Rasterization, Generative AI, and VR/AR—letting anyone capture or generate photorealistic walkthrough 3D spaces.',
    realWorldExample:
      'Walking inside captured family memories on Vision Pro/Quest, Luma AI / Polycam 3D captures, digital twins, and World Labs / generative 3D environments.',
    prerequisites: ['xr-rendering-latency', 'vid-animation-rigging', 'gpu-cuda-simt'],
    technical: {
      formula: 'C = \\sum_{i \\in \\mathcal{N}} c_i \\,\\alpha_i \\prod_{j=1}^{i-1}(1 - \\alpha_j), \\qquad G(\\mathbf{x}) = \\exp\\!\\left(-\\tfrac{1}{2}(\\mathbf{x}-\\boldsymbol{\\mu})^\\top \\Sigma^{-1}(\\mathbf{x}-\\boldsymbol{\\mu})\\right)',
      formulaCaption: 'Tile-based GPU alpha-blending composites depth-sorted 3D Gaussian splats in milliseconds for real-time stereo VR.',
      keyProperties: [
        '100+ FPS photorealistic novel-view rendering—fast enough for 90 Hz dual-eye VR!',
        'Captures reflections, glass, hair, and fine foliage that traditional triangle meshes struggle with',
        'Extends to 4D Dynamic Gaussian Splatting for volumetric walkthrough videos',
      ],
      limitations: [
        'Millions of splats consume high GPU VRAM and lack built-in solid physics colliders without mesh extraction',
      ],
    },
    history: [
      { year: 2020, title: 'NeRF (Mildenhall et al., ECCV 2020)', detail: 'Sparked the neural 3D reconstruction revolution using differentiable volumetric MLPs.' },
      { year: 2023, title: '3D Gaussian Splatting (SIGGRAPH 2023)', detail: 'Replaced slow neural ray-marching with explicit CUDA splat rasterization at 100+ FPS.' },
    ],
    learningObjectives: [
      'Compare implicit NeRF ray-marching with explicit 3D Gaussian Splatting on GPUs',
      'See why 3DGS unlocked real-time photorealistic walkthroughs inside VR/AR headsets',
    ],
    quiz: {
      prompt: 'Why did 3D Gaussian Splatting (2023) become a game-changer for VR compared to original NeRF?',
      options: [
        'Tile-based GPU rasterization of explicit 3D Gaussians runs at 100+ FPS (meeting VR’s 90 Hz dual-eye requirement) instead of slow ray-marching',
        '3D Gaussian Splatting only renders 2D text',
        '3D Gaussian Splatting requires no GPU',
      ],
      correctIndex: 0,
      explanation: 'Fast explicit CUDA splat rasterization delivers NeRF-grade photorealism at stereo VR frame rates.',
    },
  },

  {
    id: 'xr-spatial-ai-agents',
    label: 'Embodied Spatial AI & AR Copilots',
    shortLabel: 'Spatial AI Agents',
    category: 'application',
    domains: ['xr-spatial', 'generative-ai', 'nlp'],
    atlases: ['xr-spatial'],
    year: 2024,
    puzzleTier: 4,
    isXrStarter: true,
    tagline: 'When Multimodal LLMs gain 3D eyes and ears—seeing your room, hearing your voice, and projecting live holographic help!',
    beginnerSummary:
      'Imagine fixing a bike or wiring a circuit while wearing lightweight AR glasses: a **Spatial AI Copilot** sees what you see (Live Video + 3D SLAM Depth), hears your question (Whisper / Native Audio LLM), understands your tools, and draws a glowing 3D arrow pinned right onto the exact screw you need to turn next! This is where ALL five NeuraAtlas worlds converge.',
    technicalSummary:
      'Embodied Spatial AI couples live egocentric video + 3D semantic scene graphs (SLAM + 3D object detection/SAM 2) with streaming Audio-Vision-Language Models (VLMs) and tool-using agents. Low-latency edge-cloud offloading keeps 6-DoF spatial overlays locked at 90 Hz locally while reasoning models ground instructions directly onto 3D world coordinates.',
    analogy:
      'Having an expert mentor looking over your shoulder 24/7 who can point with a floating 3D laser pointer directly at real objects on your desk.',
    whyItExists:
      'Represents the grand multimodal destination uniting AI Agents, Computer Vision, Audio/NLP, GPU Compute, and AR/VR Spatial Computing.',
    realWorldExample:
      'Project Astra / Gemini Live AR glasses demos, Ray-Ban Meta multimodal AI glasses, surgical AR navigation, and industrial technician copilots.',
    prerequisites: ['xr-depth-occlusion', 'xr-hand-body-tracking', 'xr-spatial-audio-hrtf', 'agentic-ai'],
    technical: {
      formula: '\\text{Action}_{3D}(t) = \\pi_{\\text{VLM}}\\Big(\\underbrace{I_{1:t},\\, Z_t,\\, T_{wc}}_{\\text{3D Vision + SLAM}},\\; \\underbrace{A_{1:t}}_{\\text{Speech Audio}},\\; \\mathcal{M}_{\\text{scene}}\\Big)',
      formulaCaption: 'A Spatial AI policy conditions multimodal reasoning on live egocentric video, 3D SLAM pose, depth maps, speech audio, and persistent room memory.',
      keyProperties: [
        'Converges all 5 NeuraAtlas tracks: AI Agents + Vision/Video + Audio/NLP + GPUs + XR',
        'Grounds LLM reasoning in real 3D coordinates ("that wrench on the left shelf")',
        'Delivers hands-free assistance for medicine, engineering, accessibility, and education',
      ],
      limitations: [
        'Always-on cameras & microphones raise major bystander privacy, security, and battery-thermal challenges',
      ],
    },
    history: [
      { year: 2023, title: 'Multimodal Smart Glasses (Audio + Camera VLMs)', detail: 'First everyday glasses answering live questions about what the wearer sees.' },
      { year: 2024, title: 'Real-Time Spatial Copilots (Project Astra / Orion)', detail: 'Merged streaming vision-audio LLMs with persistent 3D world-locked AR overlays.' },
    ],
    learningObjectives: [
      'Trace how Vision SLAM, Speech Audio, GPU Rendering, and Agentic LLMs unite in Spatial AI',
      'Identify the privacy, latency, and grounding challenges of always-on AR copilots',
    ],
    quiz: {
      prompt: 'Why does a Spatial AI AR Copilot need Visual SLAM & Depth in addition to a standard Multimodal LLM?',
      options: [
        'So it can anchor holographic arrows and labels accurately onto real 3D physical coordinates that stay locked as you move your head',
        'Because LLMs cannot output English words',
        'To disable stereo audio completely',
      ],
      correctIndex: 0,
      explanation: 'Multimodal LLMs understand what is in the scene, while 6-DoF SLAM & Depth pin overlays accurately into physical 3D space.',
    },
  },

  // ================= LANDMARK XR & SPATIAL COMPUTING PAPERS =================
  {
    id: 'paper-sutherland-1968',
    label: 'A Head-Mounted Three Dimensional Display (Sutherland, 1968)',
    shortLabel: 'Sutherland HMD (1968)',
    category: 'paper',
    domains: ['xr-spatial', 'computer-vision', 'foundations'],
    atlases: ['xr-spatial'],
    year: 1968,
    puzzleTier: 0,
    isXrStarter: true,
    tagline: 'The birth of both VR and AR—Ivan Sutherland’s "Sword of Damocles" tracked a user’s head to float 3D wireframes in midair.',
    beginnerSummary:
      'In 1968—before personal computers even existed—computer graphics pioneer Ivan Sutherland suspended a heavy headset from the ceiling ("The Sword of Damocles") with miniature CRT tubes and half-silvered mirrors. As you turned your head, custom hardware drew a 3D wireframe cube floating right in the middle of the room—inventing BOTH VR and AR in a single landmark paper!',
    technicalSummary:
      'Sutherland (AFIPS FJCC 1968) presented the first head-mounted optical see-through 3D display featuring mechanical/ultrasonic 6-DoF head tracking, real-time perspective clipping divider hardware, and stereo projection—establishing the mathematical pipeline still used by modern XR.',
    analogy:
      'The 1903 Wright Flyer of Virtual & Augmented Reality—every modern headset descends directly from this 1968 prototype.',
    whyItExists:
      'Founded the entire disciplines of Virtual Reality, Augmented Reality, and Interactive 3D Computer Graphics.',
    realWorldExample:
      'Modern 3D clipping frustums, head-tracked perspective matrices, and optical see-through AR glasses trace straight back to Sutherland’s 1968 paper.',
    prerequisites: ['xr-virtuality-continuum'],
    paperDetails: {
      authors: ['Ivan E. Sutherland'],
      year: 1968,
      venue: 'AFIPS Fall Joint Computer Conference (1968)',
      doi: '10.1145/1476589.1476686',
      url: 'https://doi.org/10.1145/1476589.1476686',
      citationsEstimate: '5,500+',
      abstract:
        'Describes a head-mounted three-dimensional display presenting perspective wireframe images that change realistically as the user moves, laying the foundation for virtual and augmented reality.',
      keyContribution:
        'Built the first head-tracked stereo optical see-through 3D display and real-time perspective pipeline.',
    },
    history: [
      { year: 1968, title: 'Harvard / Utah Prototype Unveiled', detail: 'Demonstrated live head-tracked 3D cubes floating in physical space.' },
    ],
  },

  {
    id: 'paper-orb-slam-2015',
    label: 'ORB-SLAM: Versatile Real-Time Monocular SLAM (2015)',
    shortLabel: 'ORB-SLAM Paper (2015)',
    category: 'paper',
    domains: ['xr-spatial', 'image-processing', 'computer-vision'],
    atlases: ['xr-spatial'],
    year: 2015,
    puzzleTier: 2,
    isXrStarter: true,
    tagline: 'The gold-standard open SLAM architecture combining fast ORB keypoints, bundle adjustment, and instant loop closure.',
    beginnerSummary:
      'How do AR headsets and robots map a room accurately in real time without melting the battery? Mur-Artal et al. designed ORB-SLAM (2015), using ultra-fast binary image keypoints (ORB) across three parallel threads—Tracking, Local Mapping, and Loop Closing—setting the architectural blueprint for modern AR tracking.',
    technicalSummary:
      'Mur-Artal, Montiel & Tardós (IEEE Transactions on Robotics, 2015) introduced a feature-based SLAM system reusing fast ORB descriptors for tracking, mapping, relocalization, and DBoW2 loop closure with covisibility graphs and pose-graph optimization—later extended to stereo, RGB-D, and IMU fusion (ORB-SLAM3).',
    analogy:
      'Published the clean, ultra-fast open blueprint for how cameras build a rock-solid 3D map of any room.',
    whyItExists:
      'Bridged classical Image Processing feature descriptors straight into real-time 6-DoF AR and robotics localization.',
    realWorldExample:
      'Studied in every robotics/XR course and directly inspired mobile ARKit/ARCore & headset VIO tracking engines.',
    prerequisites: ['xr-visual-slam', 'ip-sift-hog'],
    paperDetails: {
      authors: ['Raúl Mur-Artal', 'J. M. M. Montiel', 'Juan D. Tardós'],
      year: 2015,
      venue: 'IEEE Transactions on Robotics (2015)',
      arxivId: 'arXiv:1502.00956',
      doi: '10.1109/TRO.2015.2463671',
      url: 'https://arxiv.org/abs/1502.00956',
      citationsEstimate: '14,000+',
      abstract:
        'Presents ORB-SLAM, a versatile and accurate monocular SLAM system operating in real time across indoor and outdoor environments with automatic relocalization and loop closing.',
      keyContribution:
        'Established the 3-thread covisibility-graph architecture that defined modern real-time visual SLAM for AR and robotics.',
    },
    history: [
      { year: 2015, title: 'IEEE TRO Best Paper Award', detail: 'Open-source release became the #1 benchmark and teaching reference for visual SLAM.' },
    ],
  },

  {
    id: 'paper-3dgs-2023',
    label: '3D Gaussian Splatting for Real-Time Radiance Fields (2023)',
    shortLabel: '3DGS Paper (2023)',
    category: 'paper',
    domains: ['xr-spatial', 'video-animation', 'gpu-hardware'],
    atlases: ['xr-spatial'],
    year: 2023,
    puzzleTier: 3,
    isXrStarter: true,
    tagline: 'SIGGRAPH 2023 breakthrough that unlocked 100+ FPS photorealistic 3D scenes on GPUs for VR & Spatial Computing.',
    beginnerSummary:
      'This 2023 SIGGRAPH paper took the 3D & VR world by storm: instead of querying a slow neural network millions of times per pixel like NeRF, Kerbl et al. optimized millions of soft 3D Gaussian ellipsoids and wrote a blazing-fast tiled CUDA rasterizer—hitting 100+ FPS photorealistic 3D walkthroughs on a single GPU!',
    technicalSummary:
      'Kerbl, Kopanas, Leimkühler & Drettakis (ACM TOG / SIGGRAPH 2023) introduced anisotropic 3D Gaussians initialized from SfM point clouds, adaptive density control (splitting/cloning/pruning), and a differentiable tile-based GPU rasterizer delivering state-of-the-art novel-view synthesis at real-time stereo VR speeds.',
    analogy:
      'Turned slow neural 3D photography into an instant 100 FPS holodeck renderer for VR headsets.',
    whyItExists:
      'Bridged multi-view computer vision, CUDA GPU rasterization, and photorealistic Virtual Reality.',
    realWorldExample:
      'Powers modern 3D scene capture apps, Unreal/Unity VR plugins, and real-time spatial memory playback.',
    prerequisites: ['xr-neural-3d-worlds', 'gpu-cuda-simt'],
    paperDetails: {
      authors: ['Bernhard Kerbl', 'Georgios Kopanas', 'Thomas Leimkühler', 'George Drettakis'],
      year: 2023,
      venue: 'ACM Transactions on Graphics (SIGGRAPH 2023)',
      arxivId: 'arXiv:2308.04079',
      doi: '10.1145/3592433',
      url: 'https://arxiv.org/abs/2308.04079',
      citationsEstimate: '5,000+',
      abstract:
        'Introduces 3D Gaussian Splatting for real-time radiance field rendering, achieving competitive visual quality with fast training and >100 FPS 1080p novel-view synthesis via a visibility-aware GPU rasterizer.',
      keyContribution:
        'Made photorealistic neural 3D scene capture fast enough for real-time 90 Hz Virtual & Augmented Reality.',
    },
    history: [
      { year: 2023, title: 'SIGGRAPH 2023 Release', detail: 'Ignited an explosion of real-time VR/AR 3D reconstruction and 4D volumetric video tools.' },
    ],
  },
];

/**
 * Verified internal XR causal chain + cross-atlas bridges linking
 * VR/AR/XR <-> Image/Video Processing <-> GPU Silicon <-> Audio Processing <-> AI!
 */
export const XR_SPATIAL_EDGES: KnowledgeEdge[] = [
  // ---- Internal XR Evolution & Architecture Chain ----
  {
    id: 'e-xr-sutherland-root',
    source: 'paper-sutherland-1968',
    target: 'xr-virtuality-continuum',
    type: 'PRECEDES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Ivan Sutherland’s 1968 head-tracked optical display pioneered the real-time 3D perspective foundation of both VR and AR.',
    evidence: [
      {
        id: 'ev-xr-1',
        title: 'A Head-Mounted Three Dimensional Display (Sutherland, AFIPS 1968)',
        sourceType: 'paper',
        year: 1968,
        identifier: 'DOI: 10.1145/1476589.1476686',
        url: 'https://doi.org/10.1145/1476589.1476686',
        excerpt: 'Demonstrated the first head-tracked stereo 3D display floating wireframes in physical space.',
      },
    ],
  },
  {
    id: 'e-xr-stereo-root',
    source: 'xr-virtuality-continuum',
    target: 'xr-stereoscopy-optics',
    type: 'USES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Every VR and AR headset relies on binocular stereoscopy and precision optics to transform tiny micro-displays into convincing 3D depth.',
    evidence: [
      {
        id: 'ev-xr-2',
        title: 'Virtual Reality (Steven M. LaValle — Cambridge Univ. Press / Free Online)',
        sourceType: 'textbook',
        year: 2023,
        url: 'https://lavalle.pl/vr/',
        excerpt: 'Derives binocular disparity, lens distortion shaders, and the vergence-accommodation conflict.',
      },
    ],
  },
  {
    id: 'e-xr-6dof-root',
    source: 'xr-virtuality-continuum',
    target: 'xr-6dof-tracking-imu',
    type: 'USES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Spatial Computing requires full 6-DoF SE(3) pose tracking (rotation + translation) fused at 1,000 Hz so the virtual camera matches your physical head.',
    evidence: [
      {
        id: 'ev-xr-3',
        title: 'Virtual Reality (Steven M. LaValle) — Tracking & Sensor Fusion',
        sourceType: 'textbook',
        year: 2023,
        url: 'https://lavalle.pl/vr/',
        excerpt: 'Explains IMU integration drift and optical-inertial 6-DoF sensor fusion.',
      },
    ],
  },
  {
    id: 'e-xr-slam-6dof',
    source: 'xr-6dof-tracking-imu',
    target: 'xr-visual-slam',
    type: 'BUILT_ON',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Visual-Inertial SLAM fuses 1,000 Hz IMU readings with visual room landmarks to achieve millimeter-accurate inside-out 6-DoF tracking and persistent AR anchors.',
    evidence: [
      {
        id: 'ev-xr-4',
        title: 'ORB-SLAM: A Versatile and Accurate Monocular SLAM System (IEEE TRO)',
        sourceType: 'paper',
        year: 2015,
        identifier: 'arXiv:1502.00956',
        url: 'https://arxiv.org/abs/1502.00956',
        excerpt: 'Unifies keypoint tracking, local bundle adjustment, and loop closure for real-time 6-DoF AR.',
      },
    ],
  },
  {
    id: 'e-xr-slam-paper',
    source: 'xr-visual-slam',
    target: 'paper-orb-slam-2015',
    type: 'INTRODUCED_BY',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'ORB-SLAM (Mur-Artal et al., 2015) defined the real-time multi-threaded visual SLAM architecture widely adopted across AR and robotics.',
    evidence: [
      {
        id: 'ev-xr-5',
        title: 'ORB-SLAM (IEEE TRO 2015)',
        sourceType: 'paper',
        year: 2015,
        identifier: 'DOI: 10.1109/TRO.2015.2463671',
        url: 'https://doi.org/10.1109/TRO.2015.2463671',
        excerpt: 'Demonstrates robust real-time tracking, relocalization, and loop closing.',
      },
    ],
  },
  {
    id: 'e-xr-depth-slam',
    source: 'xr-visual-slam',
    target: 'xr-depth-occlusion',
    type: 'APPLIED_TO',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Combining SLAM camera poses with LiDAR / stereo depth maps reconstructs dense 3D room meshes so virtual objects realistically hide behind real furniture.',
    evidence: [
      {
        id: 'ev-xr-6',
        title: 'KinectFusion: Real-Time Dense Surface Mapping and Tracking (ISMAR 2011)',
        sourceType: 'paper',
        year: 2011,
        identifier: 'DOI: 10.1109/ISMAR.2011.6092378',
        url: 'https://doi.org/10.1109/ISMAR.2011.6092378',
        excerpt: 'Demonstrated real-time dense 3D room reconstruction and physical AR occlusion on GPUs.',
      },
    ],
  },
  {
    id: 'e-xr-latency-stereo',
    source: 'xr-stereoscopy-optics',
    target: 'xr-rendering-latency',
    type: 'USES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Dual-eye high-resolution displays must refresh at 90–120 Hz under 20 ms Motion-to-Photon latency using GPU Timewarp to avoid motion sickness.',
    evidence: [
      {
        id: 'ev-xr-7',
        title: 'Virtual Reality (LaValle) — Visual Rendering & Latency',
        sourceType: 'textbook',
        year: 2023,
        url: 'https://lavalle.pl/vr/',
        excerpt: 'Analyzes low-persistence displays, motion-to-photon budgets, and post-rendering image warp.',
      },
    ],
  },
  {
    id: 'e-xr-foveated-latency',
    source: 'xr-rendering-latency',
    target: 'xr-foveated-rendering',
    type: 'IMPROVES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Dynamic Foveated Rendering cuts dual-4K GPU shading cost by ~70% by matching pixel density to human eye gaze, helping headsets stay locked at 90–120 FPS.',
    evidence: [
      {
        id: 'ev-xr-8',
        title: 'Foveated 3D Graphics (Guenter et al., SIGGRAPH 2012)',
        sourceType: 'paper',
        year: 2012,
        identifier: 'DOI: 10.1145/2366145.2366183',
        url: 'https://doi.org/10.1145/2366145.2366183',
        excerpt: 'Proves eye-tracked multi-layer foveated rendering accelerates GPU shading 5×–6× invisibly.',
      },
    ],
  },
  {
    id: 'e-xr-hand-foveated',
    source: 'xr-foveated-rendering',
    target: 'xr-hand-body-tracking',
    type: 'APPLIED_TO',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'The exact same eye-tracking cameras enabling Foveated Rendering fuse with neural 3D Hand Tracking to create effortless Gaze + Pinch spatial interaction.',
    evidence: [
      {
        id: 'ev-xr-9',
        title: 'OpenXR 1.1 Specification — Hand & Eye Gaze Interaction Profiles (Khronos Group)',
        sourceType: 'archive',
        year: 2024,
        url: 'https://registry.khronos.org/OpenXR/specs/1.1/html/xrspec.html',
        excerpt: 'Standardizes 6-DoF eye gaze rays and 26-joint articulated hand tracking across XR platforms.',
      },
    ],
  },
  {
    id: 'e-xr-audio-6dof',
    source: 'xr-6dof-tracking-imu',
    target: 'xr-spatial-audio-hrtf',
    type: 'USES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      '6-DoF head orientation updates directional HRTF audio filters hundreds of times per second so virtual voices stay locked in 3D space as you turn around.',
    evidence: [
      {
        id: 'ev-xr-10',
        title: 'Localization Using Nonindividualized Head-Related Transfer Functions (Wenzel et al., JASA)',
        sourceType: 'paper',
        year: 1993,
        identifier: 'DOI: 10.1121/1.407089',
        url: 'https://doi.org/10.1121/1.407089',
        excerpt: 'Establishes directional HRTF filtering for immersive 3D virtual acoustic displays.',
      },
    ],
  },
  {
    id: 'e-xr-passthrough-depth',
    source: 'xr-depth-occlusion',
    target: 'xr-passthrough-optics',
    type: 'USES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Video Passthrough MR composites depth-occluded virtual objects directly over low-latency camera feeds, contrasting with transparent additive Optical Waveguides.',
    evidence: [
      {
        id: 'ev-xr-11',
        title: 'Optical See-Through vs. Video See-Through AR Displays (Rolland & Fuchs, Presence)',
        sourceType: 'paper',
        year: 2000,
        identifier: 'DOI: 10.1162/105474600566808',
        url: 'https://doi.org/10.1162/105474600566808',
        excerpt: 'Formalizes the optical, occlusion, and latency tradeoffs between VST and OST headsets.',
      },
    ],
  },
  {
    id: 'e-xr-neural-latency',
    source: 'xr-rendering-latency',
    target: 'xr-neural-3d-worlds',
    type: 'APPLIED_TO',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      '3D Gaussian Splatting brought neural scene reconstruction past VR’s 90 Hz stereo rendering bar via fast tile-based CUDA rasterization.',
    evidence: [
      {
        id: 'ev-xr-12',
        title: '3D Gaussian Splatting for Real-Time Radiance Field Rendering (SIGGRAPH 2023)',
        sourceType: 'paper',
        year: 2023,
        identifier: 'arXiv:2308.04079',
        url: 'https://arxiv.org/abs/2308.04079',
        excerpt: 'Achieves >100 FPS photorealistic 3D novel-view rendering on modern GPUs.',
      },
    ],
  },
  {
    id: 'e-xr-3dgs-paper',
    source: 'xr-neural-3d-worlds',
    target: 'paper-3dgs-2023',
    type: 'INTRODUCED_BY',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Kerbl et al. (SIGGRAPH 2023) introduced explicit 3D Gaussian Splatting, transforming real-time neural worlds for VR/AR.',
    evidence: [
      {
        id: 'ev-xr-13',
        title: '3D Gaussian Splatting for Real-Time Radiance Field Rendering',
        sourceType: 'paper',
        year: 2023,
        identifier: 'DOI: 10.1145/3592433',
        url: 'https://doi.org/10.1145/3592433',
        excerpt: 'Demonstrates explicit Gaussian primitives with differentiable GPU rasterization.',
      },
    ],
  },
  {
    id: 'e-xr-spatial-ai-passthrough',
    source: 'xr-passthrough-optics',
    target: 'xr-spatial-ai-agents',
    type: 'APPLIED_TO',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Always-on AR glasses and MR headsets give Multimodal AI Agents real-time 3D vision, spatial audio, and holographic overlay output.',
    evidence: [
      {
        id: 'ev-xr-14',
        title: 'Ego4D / Aria Egocentric Multimodal Spatial Understanding (CVPR)',
        sourceType: 'paper',
        year: 2022,
        identifier: 'arXiv:2110.07058',
        url: 'https://arxiv.org/abs/2110.07058',
        excerpt: 'Benchmarks first-person 3D episodic memory, audio-visual grounding, and AR assistant reasoning.',
      },
    ],
  },
  {
    id: 'e-xr-spatial-ai-hand',
    source: 'xr-hand-body-tracking',
    target: 'xr-spatial-ai-agents',
    type: 'USES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Spatial AI Copilots combine gaze direction and pointing/hand pose so saying "What is this part?" resolves to the exact 3D object you are looking at.',
    evidence: [
      {
        id: 'ev-xr-15',
        title: 'OpenXR Specification — Multimodal Gaze & Hand Grounding',
        sourceType: 'archive',
        year: 2024,
        url: 'https://registry.khronos.org/OpenXR/specs/1.1/html/xrspec.html',
        excerpt: 'Provides synchronized 3D gaze rays and hand joint poses for spatial interaction.',
      },
    ],
  },

  // ---- CROSS-ATLAS BRIDGES: XR <-> IMAGE/VIDEO, GPU, AUDIO & AI ----
  {
    id: 'e-bridge-xr-sift-slam',
    source: 'ip-sift-hog',
    target: 'xr-visual-slam',
    type: 'APPLIED_TO',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Scale- and rotation-invariant visual keypoints (SIFT, FAST, ORB) from Classical Image Processing are the exact landmarks Visual SLAM tracks to map your room in 3D!',
    evidence: [
      {
        id: 'ev-xr-br-1',
        title: 'ORB-SLAM: A Versatile and Accurate Monocular SLAM System',
        sourceType: 'paper',
        year: 2015,
        identifier: 'arXiv:1502.00956',
        url: 'https://arxiv.org/abs/1502.00956',
        excerpt: 'Uses rotation-invariant ORB feature descriptors for tracking, mapping, and loop closure.',
      },
    ],
  },
  {
    id: 'e-bridge-xr-flow-timewarp',
    source: 'vid-optical-flow',
    target: 'xr-rendering-latency',
    type: 'APPLIED_TO',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'VR Asynchronous Spacewarp (ASW) uses real-time GPU Optical Flow motion vectors to synthesize smooth intermediate frames whenever a scene dips below 90 FPS.',
    evidence: [
      {
        id: 'ev-xr-br-2',
        title: 'RAFT / Optical Flow Motion-Compensated Frame Synthesis',
        sourceType: 'paper',
        year: 2020,
        identifier: 'arXiv:2003.12039',
        url: 'https://arxiv.org/abs/2003.12039',
        excerpt: 'Dense pixel velocity fields enable low-latency motion-compensated VR frame reprojection.',
      },
    ],
  },
  {
    id: 'e-bridge-xr-gpu-render',
    source: 'gpu-parallel-pixels',
    target: 'xr-rendering-latency',
    type: 'APPLIED_TO',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Parallel GPU pixel shaders execute dual-eye 4K rendering, lens barrel-distortion pre-warping, and Timewarp within VR’s strict 11 ms frame budget.',
    evidence: [
      {
        id: 'ev-xr-br-3',
        title: 'NVIDIA VRWorks — Single Pass Stereo & Variable Rate Shading',
        sourceType: 'archive',
        year: 2023,
        url: 'https://developer.nvidia.com/vrworks',
        excerpt: 'Accelerates dual-eye VR geometry, foveated shading, and low-latency warp on GPU silicon.',
      },
    ],
  },
  {
    id: 'e-bridge-xr-audio-hrtf',
    source: 'aud-waveform-sampling',
    target: 'xr-spatial-audio-hrtf',
    type: 'APPLIED_TO',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      '3D Spatial Audio applies fast real-time FFT convolution on 48 kHz PCM waveforms using directional HRTF filters to place sound anywhere in 3D space.',
    evidence: [
      {
        id: 'ev-xr-br-4',
        title: 'Spatial Audio & Binaural HRTF Synthesis (JASA)',
        sourceType: 'paper',
        year: 1993,
        identifier: 'DOI: 10.1121/1.407089',
        url: 'https://doi.org/10.1121/1.407089',
        excerpt: 'Convolves sampled audio waveforms with directional head-related impulse responses.',
      },
    ],
  },
  {
    id: 'e-bridge-xr-anim-3dgs',
    source: 'vid-animation-rigging',
    target: 'xr-neural-3d-worlds',
    type: 'IMPROVES',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      '3D Gaussian Splatting extends traditional 3D animation meshes into photorealistic, real-time captured & animated neural 3D environments for VR/AR.',
    evidence: [
      {
        id: 'ev-xr-br-5',
        title: '3D Gaussian Splatting for Real-Time Radiance Field Rendering',
        sourceType: 'paper',
        year: 2023,
        identifier: 'arXiv:2308.04079',
        url: 'https://arxiv.org/abs/2308.04079',
        excerpt: 'Unlocks real-time photorealistic 3D scene rendering directly from photography.',
      },
    ],
  },
  {
    id: 'e-bridge-xr-agents-spatial',
    source: 'agentic-ai',
    target: 'xr-spatial-ai-agents',
    type: 'APPLIED_TO',
    status: 'verified',
    verifiedDate: '2026-03-01',
    explanation:
      'Embodied Spatial AI puts tool-using Multimodal AI Agents directly inside AR glasses—grounded in live 3D SLAM geometry, gaze, and speech.',
    evidence: [
      {
        id: 'ev-xr-br-6',
        title: 'Ego4D: Around the World in 3,000 Hours of Egocentric Video (CVPR 2022)',
        sourceType: 'paper',
        year: 2022,
        identifier: 'arXiv:2110.07058',
        url: 'https://arxiv.org/abs/2110.07058',
        excerpt: 'Establishes first-person egocentric perception benchmarks for embodied AR AI assistants.',
      },
    ],
  },
];
