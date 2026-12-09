export type NodeCategory =
  | 'field'
  | 'subfield'
  | 'concept'
  | 'algorithm'
  | 'architecture'
  | 'model'
  | 'paper'
  | 'researcher'
  | 'dataset'
  | 'application';

export type RelationshipType =
  | 'IS_A'
  | 'PART_OF'
  | 'INTRODUCED_BY'
  | 'CITES'
  | 'BUILT_ON'
  | 'IMPROVES'
  | 'USES'
  | 'COMPARED_WITH'
  | 'PRECEDES'
  | 'APPLIED_TO';

export type VerificationStatus = 'verified' | 'inferred' | 'unverified';

export type AtlasId = 'ai-ml' | 'image-processing' | 'gpu-compute' | 'nlp-audio' | 'xr-spatial' | 'dsa-core' | 'bi-analytics' | 'unified';

export type UiThemeId = 'midnight' | 'sepia' | 'sage' | 'twilight';
export type TextScale = 'standard' | 'comfortable' | 'large';

export type DomainId =
  | 'foundations'
  | 'machine-learning'
  | 'deep-learning'
  | 'nlp'
  | 'audio-speech'
  | 'computer-vision'
  | 'image-processing'
  | 'video-animation'
  | 'gpu-hardware'
  | 'xr-spatial'
  | 'dsa'
  | 'business-intelligence'
  | 'generative-ai'
  | 'reinforcement-learning'
  | 'ai-safety';

export type InteractiveLabType =
  | 'neuron-sandbox'
  | 'gradient-descent'
  | 'attention-visualizer'
  | 'convolution-filter'
  | 'token-predictor'
  | 'ip-color-channels'
  | 'ip-histogram-contrast'
  | 'ip-spatial-kernel'
  | 'ip-morphology'
  | 'gpu-parallel-lab'
  | 'audio-spectrogram-lab'
  | 'xr-stereo-lab'
  | 'dsa-sorting-lab'
  | 'bi-kpi-olap-lab'
  | null;

export interface EvidenceSource {
  id: string;
  title: string;
  sourceType: 'paper' | 'textbook' | 'benchmark' | 'archive';
  year: number;
  identifier?: string; // e.g. arXiv:1706.03762 or DOI
  url: string;
  excerpt: string;
}

export interface QuizQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface NodeTechnicalDetails {
  formula?: string;
  formulaCaption?: string;
  pseudocode?: string;
  complexity?: string;
  keyProperties: string[];
  limitations: string[];
}

export interface NodeHistoryEntry {
  year: number;
  title: string;
  detail: string;
}

export interface PaperDetails {
  authors: string[];
  year: number;
  venue: string;
  doi?: string;
  arxivId?: string;
  url: string;
  citationsEstimate: string;
  abstract: string;
  keyContribution: string;
}

export interface KnowledgeNode {
  id: string;
  label: string;
  shortLabel?: string;
  category: NodeCategory;
  domains: DomainId[];
  year: number;
  tagline: string;
  /** Tier 0 (Absolute Beginner) to Tier 4 (Frontier) for bottom-up puzzle */
  puzzleTier: 0 | 1 | 2 | 3 | 4;
  /** Prerequisites in the bottom-up puzzle */
  prerequisites: string[];
  /** Which Atlas track(s) own this node (defaults to ['ai-ml'] if omitted) */
  atlases?: ('ai-ml' | 'image-processing' | 'gpu-compute' | 'nlp-audio' | 'xr-spatial' | 'dsa-core' | 'bi-analytics')[];
  /** Whether shown on the initial uncluttered Explore board for AI & ML */
  isStarterNode?: boolean;
  /** Whether shown on the initial uncluttered Explore board for Image Processing */
  isImageProcessingStarter?: boolean;
  /** Whether shown on the initial uncluttered Explore board for GPU & AI Hardware */
  isGpuStarter?: boolean;
  /** Whether shown on the initial uncluttered Explore board for NLP & Audio Processing */
  isNlpAudioStarter?: boolean;
  /** Whether shown on the initial uncluttered Explore board for VR, AR & Spatial Computing */
  isXrStarter?: boolean;
  /** Whether shown on the initial uncluttered Explore board for Data Structures & Algorithms */
  isDsaStarter?: boolean;
  /** Whether shown on the initial uncluttered Explore board for Business Intelligence */
  isBiStarter?: boolean;
  /** Beginner-friendly overview */
  beginnerSummary: string;
  analogy: string;
  whyItExists: string;
  /** Practical real-world example */
  realWorldExample: string;
  /** Deeper technical overview */
  technicalSummary: string;
  technical?: NodeTechnicalDetails;
  history: NodeHistoryEntry[];
  paperDetails?: PaperDetails;
  /** Optional interactive mini-lab for the Learn & Panel experience */
  interactiveLab?: InteractiveLabType;
  /** Knowledge check question to solve this puzzle piece */
  quiz?: QuizQuestion;
  /** Key takeaways */
  learningObjectives?: string[];
  /** Suggested external reading */
  references?: { label: string; url: string }[];
}

export interface KnowledgeEdge {
  id: string;
  source: string;
  target: string;
  type: RelationshipType;
  status: VerificationStatus;
  explanation: string;
  evidence: EvidenceSource[];
  verifiedDate?: string;
}

export interface GuidedPath {
  id: string;
  title: string;
  subtitle: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedMinutes: number;
  domain: DomainId;
  question: string;
  description: string;
  nodeIds: string[];
  narrativeSteps: {
    nodeId: string;
    clueTitle: string;
    insight: string;
    connectionNote: string;
  }[];
}

export type VisualMode = 'detective' | 'investigation' | 'academic';
export type LayoutMode = 'cose' | 'breadthfirst' | 'concentric';
export type NavSection = 'explore' | 'learn' | 'research' | 'paths' | 'library';
export type AudienceDepth = 'beginner' | 'technical';

export interface NodePositionMap {
  [nodeId: string]: { x: number; y: number };
}

export interface BoardSnapshot {
  id: string;
  name: string;
  createdAt: string;
  visibleNodeIds: string[];
  selectedNodeId: string | null;
  visualMode: VisualMode;
  layoutMode: LayoutMode;
  positions: NodePositionMap;
  note?: string;
}

export interface ExplorationHistoryEntry {
  visibleNodeIds: string[];
  selectedNodeId: string | null;
  selectedEdgeId: string | null;
  label: string;
}
