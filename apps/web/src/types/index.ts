// ============================================
// CVLAB - Types TypeScript
// ============================================

// ============================================
// USER
// ============================================

export interface User {
  id: string;
  email: string;
  name: string | null;
  phone: string | null;
  avatar: string | null;
  credits: number;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export type UserRole = "USER" | "ADMIN" | "SUPERADMIN";

// ============================================
// CV & TEMPLATES
// ============================================

export interface CVTemplate {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  thumbnail: string;
  category: TemplateCategory;
  isActive: boolean;
  isPremium: boolean;
  sortOrder: number;
}

export type TemplateCategory =
  | "PROFESSIONAL"
  | "CREATIVE"
  | "MINIMAL"
  | "MODERN"
  | "EXECUTIVE"
  | "ATS_FRIENDLY";

export interface BuiltCV {
  id: string;
  userId: string;
  templateId: string;
  title: string;
  personalInfo: PersonalInfo;
  summary: string | null;
  experiences: Experience[];
  education: Education[];
  skills: SkillCategory[];
  languages: Language[];
  certifications: Certification[];
  projects: Project[];
  customSections: CustomSection[];
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
  fontSize: number;
  lineSpacing: number;
  lastExportedAt: Date | null;
  exportCount: number;
  atsScore: number | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
  linkedin?: string;
  website?: string;
  photo?: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location?: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
  achievements: string[];
}

export interface Education {
  id: string;
  degree: string;
  field?: string;
  school: string;
  location?: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description?: string;
  gpa?: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  skills: Skill[];
}

export interface Skill {
  id: string;
  name: string;
  level?: number; // 1-5
}

export interface Language {
  id: string;
  name: string;
  level: LanguageLevel;
}

export type LanguageLevel =
  | "NATIVE"
  | "FLUENT"
  | "ADVANCED"
  | "INTERMEDIATE"
  | "BEGINNER";

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date?: string;
  expirationDate?: string;
  credentialId?: string;
  credentialUrl?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  url?: string;
  technologies: string[];
  startDate?: string;
  endDate?: string;
}

export interface CustomSection {
  id: string;
  title: string;
  content: string;
}

// ============================================
// CV ANALYSIS
// ============================================

export interface CVAnalysis {
  id: string;
  userId: string;
  builtCvId: string;
  jobTitle: string;
  jobDescription: string;
  company: string | null;
  score: number;
  atsScore: number | null;
  strengths: string[];
  weaknesses: string[];
  recommendations: Recommendation[];
  keywords: KeywordAnalysis;
  redFlags: RedFlag[];
  summary: string | null;
  matchPercentage: number | null;
  detailedScores: DetailedScores | null;
  creditsUsed: number;
  createdAt: Date;
}

export interface Recommendation {
  id: string;
  priority: "high" | "medium" | "low";
  text: string;
  impact?: string;
}

export interface KeywordAnalysis {
  matched: string[];
  missing: string[];
}

export interface RedFlag {
  id: string;
  type: "gap" | "job_hopping" | "unproven_skill" | "other";
  severity: "high" | "medium" | "low";
  message: string;
  suggestion: string;
}

export interface DetailedScores {
  technical: number;
  experience: number;
  education: number;
  ats: number;
}

// ============================================
// JOB OFFERS
// ============================================

export interface JobOffer {
  id: string;
  externalId: string | null;
  source: string;
  title: string;
  company: string;
  companyLogo: string | null;
  description: string;
  descriptionHtml: string | null;
  locationCity: string | null;
  locationCountry: string;
  isRemote: boolean;
  contractType: ContractType | null;
  experienceLevel: ExperienceLevel | null;
  salaryMin: number | null;
  salaryMax: number | null;
  salaryCurrency: string;
  salaryPeriod: string | null;
  skills: string[];
  categories: string[];
  applicationUrl: string | null;
  applicationEmail: string | null;
  postedAt: Date | null;
  expiresAt: Date | null;
  isFeatured: boolean;
  isActive: boolean;
  viewsCount: number;
  applicationsCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export type ContractType =
  | "CDI"
  | "CDD"
  | "FREELANCE"
  | "STAGE"
  | "ALTERNANCE"
  | "INTERIM";

export type ExperienceLevel = "JUNIOR" | "CONFIRMED" | "SENIOR" | "EXPERT";

export interface JobMatch {
  id: string;
  userId: string;
  jobOfferId: string;
  builtCvId: string | null;
  matchScore: number;
  matchDetails: MatchDetails | null;
  status: JobMatchStatus;
  createdAt: Date;
  updatedAt: Date;
  jobOffer?: JobOffer;
}

export interface MatchDetails {
  skills: number;
  experience: number;
  location: number;
  overall: number;
}

export type JobMatchStatus =
  | "NEW"
  | "VIEWED"
  | "SAVED"
  | "APPLIED"
  | "NOT_INTERESTED";

// ============================================
// APPLICATIONS
// ============================================

export interface Application {
  id: string;
  userId: string;
  jobOfferId: string | null;
  builtCvId: string | null;
  coverLetterId: string | null;
  jobTitle: string;
  companyName: string;
  jobUrl: string | null;
  status: ApplicationStatus;
  statusHistory: StatusHistoryEntry[];
  appliedAt: Date;
  responseAt: Date | null;
  notes: string | null;
  nextAction: string | null;
  nextActionAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  jobOffer?: JobOffer;
  coverLetter?: CoverLetter;
}

export type ApplicationStatus =
  | "DRAFT"
  | "APPLIED"
  | "VIEWED"
  | "INTERVIEW"
  | "OFFER"
  | "REJECTED"
  | "ACCEPTED"
  | "WITHDRAWN";

export interface StatusHistoryEntry {
  status: ApplicationStatus;
  date: string;
  note?: string;
}

// ============================================
// COVER LETTERS
// ============================================

export interface CoverLetter {
  id: string;
  userId: string;
  title: string;
  company: string;
  position: string;
  content: string;
  tone: "professional" | "dynamic" | "creative";
  language: string;
  creditsUsed: number;
  createdAt: Date;
  updatedAt: Date;
}

// ============================================
// INTERVIEW PREP
// ============================================

export interface Interview {
  id: string;
  userId: string;
  company: string;
  position: string;
  interviewDate: Date | null;
  interviewType: "in-person" | "video" | "phone";
  commonQuestions: InterviewQuestion[];
  technicalQuestions: InterviewQuestion[];
  questionsToAsk: string[];
  keyPoints: string[];
  companyResearch: CompanyResearch | null;
  creditsUsed: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface InterviewQuestion {
  id: string;
  question: string;
  suggestedAnswer: string;
  tips?: string;
}

export interface CompanyResearch {
  description: string;
  values: string[];
  recentNews: string[];
  culture?: string;
}

// ============================================
// TRANSACTIONS & CREDITS
// ============================================

export interface Transaction {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  credits: number;
  status: TransactionStatus;
  paymentMethod: PaymentMethod;
  gatewayId: string;
  gatewayData: Record<string, unknown> | null;
  receiptUrl: string | null;
  packName: string | null;
  errorMessage: string | null;
  createdAt: Date;
  completedAt: Date | null;
}

export type TransactionStatus = "PENDING" | "SUCCESS" | "FAILED" | "REFUNDED";

export type PaymentMethod =
  | "ORANGE_MONEY"
  | "MTN_MONEY"
  | "MOOV_MONEY"
  | "WAVE"
  | "VISA"
  | "MASTERCARD";

export interface CreditPack {
  id: string;
  name: string;
  credits: number;
  price: number;
  currency: string;
  description: string;
  popular?: boolean;
  features: string[];
}

// ============================================
// NOTIFICATIONS
// ============================================

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: NotificationType;
  isRead: boolean;
  actionUrl: string | null;
  data: Record<string, unknown> | null;
  createdAt: Date;
}

export type NotificationType =
  | "INFO"
  | "SUCCESS"
  | "WARNING"
  | "ERROR"
  | "JOB_MATCH"
  | "JOB_ALERT"
  | "CREDIT_LOW"
  | "PROMOTION";

// ============================================
// API RESPONSES
// ============================================

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasMore: boolean;
}

// ============================================
// FILTERS
// ============================================

export interface JobFilters {
  query?: string;
  locations?: string[];
  contractTypes?: ContractType[];
  experienceLevels?: ExperienceLevel[];
  salaryMin?: number;
  salaryMax?: number;
  remoteOnly?: boolean;
  categories?: string[];
  page?: number;
  pageSize?: number;
  sortBy?: "relevance" | "date" | "salary";
}
