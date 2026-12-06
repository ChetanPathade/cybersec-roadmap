// Core data model types for the Cybersecurity Roadmap Website

export type SkillLevel = "beginner" | "intermediate" | "advanced";
export type ResourceType = "video" | "article" | "course" | "lab" | "documentation";
export type ExamFormat = "hands-on" | "theory-based" | "mixed";
export type DifficultyLevel = "entry" | "intermediate" | "expert";
export type ToolCategory =
  | "reconnaissance"
  | "exploitation"
  | "red-team"
  | "defense"
  | "analysis"
  | "forensics"
  | "cloud-security"
  | "osint"
  | "mobile-security"
  | "ai-security"
  | "automation"
  | "general";
export type CareerLevel = "entry" | "mid" | "senior" | "lead" | "executive";
export type InterviewType = "technical" | "behavioral" | "scenario-based";

export interface Resource {
  id: string;
  title: string;
  url: string;
  type: ResourceType;
  platform: string;
  subDomain: string;
  skillLevel: SkillLevel;
  description: string;
  estimatedMinutes: number;
  tags: string[];
  dateAdded: string;
  lastVerified: string;
  isFlagged: boolean;
  learningPathStep?: string;
  /** Optional section heading within a skill level, e.g. "Agents & MCP security". */
  topic?: string;
}

export interface Certification {
  id: string;
  name: string;
  organization: string;
  costUSD: number;
  examFormat: ExamFormat;
  difficultyLevel: DifficultyLevel;
  industryRecognition: DifficultyLevel;
  subDomains: string[];
  description: string;
  url: string;
  isFree: boolean;
  platform?: string;
  estimatedHours?: number;
  enrollmentUrl?: string;
  lastVerified: string;
  affiliateUrl?: string;
  /** True when the price could not be confirmed on the vendor's own page. */
  priceApproximate?: boolean;
}

export interface YouTubeChannel {
  id: string;
  name: string;
  url: string;
  subDomain: string;
  description: string;
  subscriberRange?: string;
  lastVerified: string;
}

export interface LearningPathStep {
  id: string;
  order: number;
  title: string;
  description: string;
  resourceIds: string[];
  instagramEmbedUrl?: string;
}

export interface LearningPath {
  id: string;
  subDomain: string;
  skillLevel: SkillLevel;
  prerequisiteDescription: string;
  estimatedTime: {
    value: number;
    unit: "hours" | "weeks";
  };
  steps: LearningPathStep[];
}

export interface SubDomain {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  relatedDomains: string[];
  prerequisites: string[];
  learningPaths: string[];
}

export interface CareerRole {
  title: string;
  level: CareerLevel;
  yearsExperience: string;
  recommendedSubDomains: string[];
  recommendedCertifications: string[];
  description: string;
}

export interface CareerPath {
  id: string;
  slug: string;
  title: string;
  description: string;
  roles: CareerRole[];
  relatedSubDomains: string[];
  salaryBenchmarkUrls: string[];
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  url: string;
  subDomains: string[];
  category: ToolCategory;
  isFree: boolean;
  isOpenSource: boolean;
  freeAlternative?: string;
  tutorialUrls: string[];
  /** Optional sub-section within a category, e.g. "Guardrails & runtime defense". */
  group?: string;
  /** Set when the upstream project is archived or has had no commits for 18+ months. */
  status?: "archived" | "unmaintained";
}

export interface ChallengeTask {
  day: number;
  title: string;
  description: string;
  resourceIds?: string[];
}

export interface Challenge {
  id: string;
  slug: string;
  name: string;
  durationDays: number;
  subDomain: string;
  description: string;
  instagramUrl: string;
  isActive: boolean;
  startDate?: string;
  tasks: ChallengeTask[];
}

export interface Cheatsheet {
  id: string;
  title: string;
  subDomain: string;
  description: string;
  fileName: string;
  pageCount: number;
  tags: string[];
}

export interface AuthorProfile {
  name: string;
  title: string;
  bio: string;
  extendedBio: string;
  photoUrl: string;
  instagramHandle: string;
  instagramUrl: string;
  linkedinUrl: string;
  twitterUrl: string;
  githubUrl: string;
  credentials: string[];
  disclaimer?: string;
  supportLinks: {
    kofi?: string;
    buyMeACoffee?: string;
    githubSponsors?: string;
  };
}

export interface WeeklyPick {
  resourceId: string;
  curatorNote: string;
  weekStartDate: string;
  weekEndDate: string;
  instagramPostUrl?: string;
}

export interface WeeklyPickArchive {
  current: WeeklyPick;
  history: WeeklyPick[];
}

export interface InterviewResource {
  title: string;
  url: string;
  type: "blog" | "video" | "github-repo";
}

export interface InterviewCategory {
  type: InterviewType;
  topics: string[];
  resources: InterviewResource[];
}

export interface InterviewPrep {
  id: string;
  role: string;
  categories: InterviewCategory[];
  relatedLearningPaths: string[];
}

export interface QuizOption {
  text: string;
  scores: Record<string, number>;
  nextQuestionId?: string;
}

export interface QuizQuestion {
  id: string;
  order: number;
  text: string;
  options: QuizOption[];
}

export interface QuizOutcome {
  subDomainSlug: string;
  recommendedResources: string[];
  learningPathId: string;
  description: string;
}

export interface QuizData {
  questions: QuizQuestion[];
  outcomes: QuizOutcome[];
}

// Local storage types
export interface PathProgress {
  pathId: string;
  completedSteps: string[];
  startedAt: string;
  lastActivityAt: string;
}

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastActivityDate: string;
  milestones: number[];
}

// Search types
export interface SearchableItem {
  id: string;
  title: string;
  description: string;
  type: "resource" | "certification" | "channel" | "tool" | "subdomain" | "career";
  subDomain: string;
  url?: string;
  tags?: string[];
  platform?: string;
  skillLevel?: SkillLevel;
}

export interface SearchFilters {
  subDomain?: string;
  skillLevel?: SkillLevel;
  resourceType?: ResourceType;
}

export interface CTFPlatform {
  id: string;
  name: string;
  url: string;
  description: string;
  subDomains: string[];
  skillLevel: SkillLevel;
  challengeType: "jeopardy" | "attack-defense" | "boot2root" | "forensics" | "mixed";
  isFree: boolean;
  lastVerified: string;
}
