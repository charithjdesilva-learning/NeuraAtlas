# NeuraAtlas — Interactive Knowledge Map & Visual Investigation Board

**Created by Charith J De Silva**

Explore Artificial Intelligence, Image & Video Processing, GPU & AI Hardware, NLP & Audio Processing, and VR/AR Spatial Computing the way investigators explore a complex case: pin exhibits on a corkboard, follow crimson causal threads, inspect verified primary research papers, play with live interactive labs, and master every topic from the bottom up — online or **100% offline as an installable Android / mobile PWA**.

## 8 Knowledge Atlases Included

1. **AI & Machine Learning** (`7 boards`) — Symbolic AI, ML foundations, Neural Networks, CNNs, Attention & Transformers, Frontier LLMs, Diffusion & Agents.
2. **Image & Video Processing** (`4 boards`) — Pixels, 2D Convolution & Filtering, Frequency Domain (FFT), Morphological Ops, Optical Flow, Object Tracking, Animation Rigging & Generative Video (3D DiT).
3. **GPU & AI Hardware** (`3 boards`) — CPU vs. GPU SIMT architecture, CUDA warps, `im2col`, Tensor Cores, Mixed Precision (FP16/BF16), FlashAttention SRAM tiling, KV-Cache bandwidth & NVLink clusters.
4. **NLP & Audio Processing** (`3 boards`) — Waveform sampling & Nyquist, Mel-Spectrograms, MFCCs, Whisper ASR, Neural Vocoders, RVQ Audio Codecs, TF-IDF/BM25, Syntax/NER & Seq2Seq.
5. **VR, AR & Spatial Computing** (`3 boards`) — Virtuality Continuum, Stereoscopy & Pancake Optics, 6DoF IMU Tracking, Visual SLAM, Depth Occlusion, Motion-to-Photon Latency, Eye-Tracked Foveated Rendering, Spatial Audio (HRTF) & 3D Gaussian Splatting.
6. **Data Structures & Algorithms** (`3 boards`) — Big-O Complexity, RAM Arrays vs. Linked Lists, Stacks/Queues, Hash Tables, Binary Search, Merge/Quicksort/Timsort (with live Sorting & Search Race Lab), Balanced BSTs/B+ Trees/Heaps, Prefix Tries, Graphs (BFS/DFS/DAG Topological Sort), Dijkstra & A*, Dynamic Programming & Greedy/Union-Find.
7. **Business Intelligence & Analytics** (`3 boards`) — OLTP vs. OLAP, Analytical SQL & Window Functions, Kimball Star Schemas, Modern ELT/dbt, Columnar Parquet Warehouses, Open Iceberg Data Lakehouses, OLAP Slice/Dice (with live OLAP & Semantic KPI Lab), Semantic Layer, Executive Dashboards, A/B Testing & Cohorts, Data Governance & Agentic Text-to-SQL AI BI.
8. **Unified Multimodal Bridge** (`1 board`) — Traces direct bridges connecting Business Intelligence, DSA, GPU silicon, Vision/Video, Audio/NLP, Spatial XR, and Frontier AI.

## Key Features

- **Detective Corkboard & Investigation Canvas**: Custom SVG exhibit visual plates, animated red-string causal connections, smooth cubic ease-out camera & layout transitions, collapsible **Atlas Map** radar minimap, and native 2-finger pinch-to-zoom on both desktop trackpads and mobile touchscreens.
- **Guided Focus · Root-to-Target Navigator**: Click **Focus** or **Trace from Root** on any concept to trace its prerequisite chain from the foundation root, pinpoint where to start based on solved mastery, and step forward to the goal.
- **Learn & Verify Hub**: Direct DOI/arXiv resolvers, Google Scholar, Semantic Scholar, Papers With Code, OpenCV, NVIDIA, Hugging Face Audio, LaValle VR Textbook links, and 1-click BibTeX export.
- **Bottom-Up Puzzle Academy & Live Labs**: Interactive labs including Artificial Neuron Sandbox, Gradient Descent Valley, Self-Attention Explorer, 2D Image Filter Kernel Lab, GPU Parallelism Lab, Audio Waveform & Mel-Spectrogram Lab, and XR Stereo Parallax & Eye-Tracked Foveated Rendering Lab.
- **Mobile-Adaptive Offline Android PWA**: Complete Web App Manifest (`manifest.webmanifest`), PNG Android launcher & maskable icons, bottom tab bar, mobile bottom-sheet inspector, and auto-generated Service Worker (`dist/sw.js`) that precaches all app bundles, KaTeX math fonts, textures, and icons for 100% offline use.

## Quick Start

```bash
# Install dependencies
npm --prefix frontend install

# Start development server
npm run dev

# Typecheck & build production offline-first PWA
npm run typecheck
npm run build

# Preview production build (with full offline Service Worker precache)
npm run preview
```

## Installing on Android (Offline Mode)

1. Serve the production build over HTTPS (e.g., GitHub Pages, Cloudflare Pages, Vercel, or Netlify) and open it in **Google Chrome on Android**.
2. Tap **Install App** in the header (or Chrome menu `⋮` → **Add to Home screen / Install app**).
3. Launch **NeuraAtlas** from your Android home screen or app drawer — it opens fullscreen and works completely offline.
