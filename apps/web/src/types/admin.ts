// ============================================
// CVLAB - Types Admin
// ============================================

import { PaymentMethod, TransactionStatus, UserRole } from "./index";

// ============================================
// SETTINGS & CONFIGURATIONS
// ============================================

export interface SystemSetting {
  id: string;
  key: string;
  value: unknown;
  category: SettingCategory;
  label: string;
  description?: string;
  type: SettingType;
  options?: { value: string; label: string }[];
  validation?: SettingValidation;
  updatedAt: Date;
  updatedBy?: string;
}

export type SettingCategory =
  | "general"
  | "pricing"
  | "integrations"
  | "seo"
  | "email"
  | "security"
  | "notifications";

export type SettingType =
  | "text"
  | "number"
  | "boolean"
  | "select"
  | "textarea"
  | "json"
  | "password"
  | "color"
  | "url";

export interface SettingValidation {
  required?: boolean;
  min?: number;
  max?: number;
  pattern?: string;
  message?: string;
}

export interface CreditPackConfig {
  id: string;
  name: string;
  credits: number;
  price: number;
  currency: string;
  description: string;
  features: string[];
  isActive: boolean;
  isPopular: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface IntegrationConfig {
  id: string;
  name: string;
  type: IntegrationType;
  isEnabled: boolean;
  apiKey?: string;
  secretKey?: string;
  webhookUrl?: string;
  settings: Record<string, unknown>;
  lastSyncAt?: Date;
  status: IntegrationStatus;
}

export type IntegrationType =
  | "payment_cinetpay"
  | "ai_gemini"
  | "job_adzuna"
  | "email_smtp"
  | "analytics_google"
  | "storage_cloudinary";

export type IntegrationStatus = "active" | "inactive" | "error" | "pending";

// ============================================
// AUDIT LOGS
// ============================================

export interface AuditLog {
  id: string;
  userId: string | null;
  action: AuditAction;
  resource: string | null;
  resourceId: string | null;
  details: AuditDetails | null;
  ipAddress: string | null;
  userAgent: string | null;
  createdAt: Date;
  user?: {
    id: string;
    name: string | null;
    email: string;
    role: UserRole;
  };
}

export type AuditAction =
  // Auth actions
  | "user.login"
  | "user.logout"
  | "user.register"
  | "user.password_reset"
  | "user.password_change"
  // Admin actions
  | "admin.user.create"
  | "admin.user.update"
  | "admin.user.delete"
  | "admin.user.suspend"
  | "admin.user.unsuspend"
  | "admin.user.credits_add"
  | "admin.user.credits_remove"
  // Job actions
  | "admin.job.create"
  | "admin.job.update"
  | "admin.job.delete"
  | "admin.job.approve"
  | "admin.job.reject"
  | "admin.job.feature"
  | "admin.job.unfeature"
  // CV actions
  | "admin.template.create"
  | "admin.template.update"
  | "admin.template.delete"
  | "admin.template.activate"
  | "admin.template.deactivate"
  // Settings actions
  | "admin.settings.update"
  | "admin.pricing.update"
  | "admin.integration.update"
  // Transaction actions
  | "admin.transaction.refund"
  | "admin.transaction.void"
  // Content actions
  | "admin.blog.create"
  | "admin.blog.update"
  | "admin.blog.delete"
  | "admin.blog.publish"
  | "admin.blog.unpublish"
  // User actions
  | "cv.create"
  | "cv.update"
  | "cv.delete"
  | "cv.export"
  | "analysis.create"
  | "cover_letter.create"
  | "interview_prep.create"
  | "application.create"
  | "application.update"
  | "credits.purchase"
  | "credits.use";

export interface AuditDetails {
  before?: Record<string, unknown>;
  after?: Record<string, unknown>;
  reason?: string;
  metadata?: Record<string, unknown>;
}

export interface AuditLogFilters {
  userId?: string;
  action?: AuditAction;
  resource?: string;
  startDate?: Date;
  endDate?: Date;
  ipAddress?: string;
  page?: number;
  pageSize?: number;
}

// ============================================
// CV & TEMPLATE MANAGEMENT
// ============================================

export interface TemplateStats {
  templateId: string;
  templateName: string;
  usageCount: number;
  exportCount: number;
  avgAtsScore: number | null;
  lastUsedAt: Date | null;
  popularityRank: number;
}

export interface CVModerationItem {
  id: string;
  cvId: string;
  cvTitle: string;
  userId: string;
  userName: string | null;
  userEmail: string;
  templateName: string;
  status: CVModerationStatus;
  flags: CVFlag[];
  reviewedBy: string | null;
  reviewedAt: Date | null;
  notes: string | null;
  createdAt: Date;
}

export type CVModerationStatus = "pending" | "approved" | "flagged" | "rejected";

export interface CVFlag {
  type: CVFlagType;
  severity: "low" | "medium" | "high";
  message: string;
  field?: string;
  detectedAt: Date;
}

export type CVFlagType =
  | "inappropriate_content"
  | "suspicious_info"
  | "spam"
  | "duplicate"
  | "fake_credentials"
  | "policy_violation";

export interface TemplateFormData {
  name: string;
  slug: string;
  description: string | null;
  thumbnail: string;
  category: string;
  isActive: boolean;
  isPremium: boolean;
  sortOrder: number;
}

// ============================================
// JOB MODERATION
// ============================================

export interface JobModerationItem {
  id: string;
  jobId: string;
  title: string;
  company: string;
  source: string;
  status: JobModerationStatus;
  flags: JobFlag[];
  reviewedBy: string | null;
  reviewedAt: Date | null;
  notes: string | null;
  submittedAt: Date;
  jobOffer: {
    id: string;
    title: string;
    company: string;
    description: string;
    locationCity: string | null;
    locationCountry: string;
    contractType: string | null;
    isActive: boolean;
    isFeatured: boolean;
    viewsCount: number;
    applicationsCount: number;
  };
}

export type JobModerationStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "flagged"
  | "expired";

export interface JobFlag {
  type: JobFlagType;
  severity: "low" | "medium" | "high";
  message: string;
  detectedAt: Date;
  autoDetected: boolean;
}

export type JobFlagType =
  | "spam"
  | "scam"
  | "inappropriate"
  | "duplicate"
  | "misleading_salary"
  | "fake_company"
  | "policy_violation"
  | "expired"
  | "low_quality";

export interface JobSourceStats {
  source: string;
  totalJobs: number;
  activeJobs: number;
  pendingJobs: number;
  rejectedJobs: number;
  lastSyncAt: Date | null;
  syncStatus: "success" | "failed" | "in_progress" | "never";
}

export interface JobModerationAction {
  action: "approve" | "reject" | "flag" | "feature" | "unfeature" | "delete";
  jobId: string;
  reason?: string;
  notes?: string;
}

// ============================================
// FINANCE
// ============================================

export interface FinanceDashboardData {
  overview: FinanceOverview;
  revenueByPeriod: RevenueDataPoint[];
  transactionsByStatus: TransactionStatusBreakdown;
  paymentMethodBreakdown: PaymentMethodBreakdown[];
  topPacks: PackSalesData[];
  recentTransactions: TransactionItem[];
}

export interface FinanceOverview {
  totalRevenue: number;
  totalTransactions: number;
  successfulTransactions: number;
  failedTransactions: number;
  refundedAmount: number;
  pendingAmount: number;
  averageTransactionValue: number;
  totalCreditsIssued: number;
  periodComparison: {
    revenueChange: number;
    transactionsChange: number;
  };
}

export interface RevenueDataPoint {
  date: string;
  revenue: number;
  transactions: number;
}

export interface TransactionStatusBreakdown {
  success: number;
  failed: number;
  pending: number;
  refunded: number;
}

export interface PaymentMethodBreakdown {
  method: PaymentMethod;
  count: number;
  amount: number;
  percentage: number;
}

export interface PackSalesData {
  packName: string;
  soldCount: number;
  revenue: number;
  percentage: number;
}

export interface TransactionItem {
  id: string;
  userId: string;
  userName: string | null;
  userEmail: string;
  amount: number;
  currency: string;
  credits: number;
  status: TransactionStatus;
  paymentMethod: PaymentMethod;
  packName: string | null;
  gatewayId: string;
  errorMessage: string | null;
  createdAt: Date;
  completedAt: Date | null;
}

export interface TransactionFilters {
  status?: TransactionStatus;
  paymentMethod?: PaymentMethod;
  startDate?: Date;
  endDate?: Date;
  minAmount?: number;
  maxAmount?: number;
  userId?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}

export interface RefundRequest {
  transactionId: string;
  reason: string;
  amount?: number;
  partial?: boolean;
}

export interface CreditAdjustment {
  userId: string;
  amount: number;
  reason: string;
  type: "add" | "remove";
}

// ============================================
// MESSAGES
// ============================================

export interface ContactMessageItem {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  isRead: boolean;
  respondedAt: Date | null;
  userId: string | null;
  createdAt: Date;
}

export interface MessageFilters {
  isRead?: boolean;
  startDate?: Date;
  endDate?: Date;
  search?: string;
  page?: number;
  pageSize?: number;
}

// ============================================
// ANALYTICS
// ============================================

export interface AnalyticsDashboardData {
  users: UserAnalytics;
  cvs: CVAnalyticsData;
  jobs: JobAnalyticsData;
  revenue: RevenueAnalytics;
}

export interface UserAnalytics {
  totalUsers: number;
  newUsersToday: number;
  newUsersThisWeek: number;
  newUsersThisMonth: number;
  activeUsers: number;
  userGrowth: { date: string; count: number }[];
}

export interface CVAnalyticsData {
  totalCVs: number;
  cvsCreatedToday: number;
  totalExports: number;
  avgAtsScore: number;
  templateUsage: { template: string; count: number }[];
}

export interface JobAnalyticsData {
  totalJobs: number;
  activeJobs: number;
  totalApplications: number;
  avgMatchScore: number;
  jobsBySource: { source: string; count: number }[];
}

export interface RevenueAnalytics {
  totalRevenue: number;
  revenueToday: number;
  revenueThisWeek: number;
  revenueThisMonth: number;
  avgTransactionValue: number;
}

// ============================================
// ADMIN DASHBOARD
// ============================================

export interface AdminDashboardStats {
  users: {
    total: number;
    newToday: number;
    active: number;
  };
  cvs: {
    total: number;
    createdToday: number;
    exports: number;
  };
  jobs: {
    total: number;
    active: number;
    pendingModeration: number;
  };
  revenue: {
    today: number;
    thisMonth: number;
    pendingTransactions: number;
  };
  messages: {
    unread: number;
  };
}

export interface AdminNotification {
  id: string;
  type: AdminNotificationType;
  title: string;
  message: string;
  severity: "info" | "warning" | "error" | "success";
  actionUrl?: string;
  isRead: boolean;
  createdAt: Date;
}

export type AdminNotificationType =
  | "new_user"
  | "new_payment"
  | "failed_payment"
  | "new_message"
  | "job_pending"
  | "system_alert"
  | "low_credits"
  | "suspicious_activity";
