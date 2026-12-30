export type Vector3Tuple = [number, number, number];

export type RoomId =
  | 'overview'
  | 'foyer'
  | 'study'
  | 'experience'
  | 'studio'
  | 'lab'
  | 'terrace'
  | 'constellation';

export type InteriorRoomId = Exclude<RoomId, 'overview' | 'constellation'>;

export type AccentTone = 'champagne' | 'cyan' | 'lavender' | 'limestone';

export interface BoundingBox3D {
  min: Vector3Tuple;
  max: Vector3Tuple;
}

export interface RoomDoorwaySpec {
  id: string;
  from: InteriorRoomId | 'island-steps';
  to: InteriorRoomId;
  center: Vector3Tuple;
  width: number;
  height: number;
  axis: 'x' | 'z';
}

export interface RoomHotspotSpec {
  id: string;
  roomId: RoomId;
  label: string;
  sublabel?: string;
  position: Vector3Tuple;
  accent: AccentTone;
  targetRoomId?: RoomId;
  targetEntityId?: string;
}

export interface RoomCameraSpec {
  id: RoomId;
  numberLabel?: string;
  label: string;
  shortLabel: string;
  tagline: string;
  description: string;
  route: string;
  position: Vector3Tuple;
  lookAt: Vector3Tuple;
  fov: number;
  bounds: BoundingBox3D;
  minDistance: number;
  maxDistance: number;
  minPolarAngle: number;
  maxPolarAngle: number;
  minAzimuthAngle?: number;
  maxAzimuthAngle?: number;
  hotspots?: RoomHotspotSpec[];
}

export interface ResumeConfig {
  /** Set to e.g. '/resume/Khushi_Nataraj_Resume.pdf' once an official PDF is placed in public/ */
  pdfPath: string | null;
  isPlaceholder: boolean;
  fallbackMode: 'printable-dossier';
  label: string;
  configurationNote: string;
}

export interface HeroMetric {
  id: string;
  label: string;
  value: string;
  context: string;
}

export interface PersonalInterest {
  name: string;
  note: string;
}

export interface ProfileData {
  name: string;
  title: string;
  brandTagline: string;
  shortBio: string;
  extendedBio: string[];
  location: string;
  coordinates: string;
  avatarPath: string;
  primaryEmail: string;
  academicEmail: string;
  phone: string;
  linkedinUrl: string;
  linkedinHandle: string;
  githubUrl: string;
  githubHandle: string;
  legacyPortfolioUrl: string;
  liveDeploymentUrl: string;
  preferredTechnologies: string[];
  heroMetrics: HeroMetric[];
  interests: PersonalInterest[];
  resume: ResumeConfig;
}

export interface EducationEntry {
  id: string;
  institution: string;
  location: string;
  degree: string;
  field: string;
  period: string;
  cgpa: string;
  expectedGraduation: string;
  metrics: { label: string; value: string }[];
  coursework: string[];
  highlights: string[];
  lecternPosition: Vector3Tuple;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  issuedDate?: string;
  expiryDate?: string;
  validityLabel: string;
  /** Explicit null until user configures verified public credential URL */
  credentialUrl: string | null;
  isCredentialPlaceholder: boolean;
  placeholderNote: string;
  domain: 'ai-ml' | 'cloud-native' | 'cloud-devops' | 'kubernetes';
  accent: AccentTone;
  wallPosition: Vector3Tuple;
}

export interface AchievementEntry {
  id: string;
  title: string;
  category:
    | 'Global AI Research'
    | 'Technical Leadership'
    | 'National Hackathons'
    | 'Academic & Community';
  organization: string;
  period: string;
  metricBadge: string;
  summary: string;
  details: string[];
  relatedRoomId?: RoomId;
  relatedEntityId?: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  type:
    | 'enterprise-internship'
    | 'research-internship'
    | 'open-source'
    | 'technical-leadership';
  badge: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  metrics: { label: string; value: string }[];
  pedestalPosition: Vector3Tuple;
  accent: AccentTone;
  relatedProjectIds: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
  kind: 'github' | 'live' | 'demo-post';
}

/**
 * Complete verified project record & 8-part engineering case study.
 * Includes all 8 required case-study sections:
 * problem, solution, architecture, technologies, contribution, implementation, outcomes, links.
 */
export interface ProjectCaseStudy {
  id: string;
  title: string;
  shortTitle: string;
  period: string;
  category: 'Real-Time Systems' | 'AI / Deep Learning' | 'Cloud & DevOps' | 'Full-Stack Engineering';
  metricBadge: string;
  summary: string;
  featured: boolean;
  imageUrl?: string;
  terminalPosition: Vector3Tuple;
  relatedExperienceId?: string;
  // --- 8 Required Case Study Fields ---
  problem: string;
  solution: string;
  architecture: string;
  technologies: string[];
  contribution: string;
  implementation: string[];
  outcomes: string[];
  links: ProjectLink[];
}

export interface SkillItem {
  name: string;
  appliedIn: string;
  isPreferredStack?: boolean;
}

export type SkillDomainId =
  | 'cloud-devops'
  | 'system-design'
  | 'ai-ml-genai'
  | 'fullstack-apps'
  | 'data-persistence'
  | 'cs-core-ai-native';

export interface SkillDomain {
  id: SkillDomainId;
  zoneIndex: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  accent: AccentTone;
  accentHex: string;
  bayPosition: Vector3Tuple;
  skills: SkillItem[];
  relatedProjectIds: string[];
}

export type PipelineStageId =
  | 'languages-cs-core'
  | 'fullstack-dev'
  | 'databases-data'
  | 'ai-genai'
  | 'ai-assisted'
  | 'system-design'
  | 'cloud-devops';

export interface PipelineStage {
  id: PipelineStageId;
  stepNumber: number;
  title: string;
  shortLabel: string;
  phase: 'source' | 'ci' | 'artifact' | 'orchestration' | 'cloud';
  summary: string;
  technicalDetails: string[];
  tools: string[];
  verificationGate: string;
  experienceAnchor: string;
  tableNodePosition: Vector3Tuple;
  accentHex: string;
}

export type ConstellationCategory =
  | 'project'
  | 'experience'
  | 'skill'
  | 'certification'
  | 'honour'
  | 'domain';

export interface ConstellationCategoryMeta {
  id: ConstellationCategory;
  label: string;
  accentHex: string;
  hubPosition: Vector3Tuple;
  roofAnchorPosition: Vector3Tuple;
}

export interface ConstellationNode {
  id: string;
  label: string;
  shortLabel?: string;
  category: ConstellationCategory;
  summary: string;
  tags: string[];
  position: Vector3Tuple;
  /** Visual prominence 1 (leaf) to 5 (flagship hub) */
  weight: 1 | 2 | 3 | 4 | 5;
  hasOrbitalRing?: boolean;
  accentHex: string;
  linkedRoomId: InteriorRoomId;
  linkedEntityId?: string;
  externalUrl?: string;
}

export interface ConstellationEdge {
  id: string;
  source: string;
  target: string;
  relationship: string;
  /** Visual filament weight from 0.2 (ambient) to 1.0 (primary architecture thread) */
  strength: number;
}

export interface PortfolioDataset {
  profile: ProfileData;
  rooms: Record<RoomId, RoomCameraSpec>;
  doorways: RoomDoorwaySpec[];
  education: EducationEntry[];
  certifications: CertificationEntry[];
  achievements: AchievementEntry[];
  experiences: ExperienceEntry[];
  projects: ProjectCaseStudy[];
  skillDomains: SkillDomain[];
  pipelineStages: PipelineStage[];
  constellationCategories: ConstellationCategoryMeta[];
  constellationNodes: ConstellationNode[];
  constellationEdges: ConstellationEdge[];
}
