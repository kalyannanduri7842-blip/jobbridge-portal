export type RoleName = 'ADMIN' | 'JOB_SEEKER';
export type EmploymentType = 'FULL_TIME' | 'PART_TIME' | 'INTERNSHIP' | 'CONTRACT' | 'REMOTE';
export type JobStatus = 'DRAFT' | 'PUBLISHED' | 'CLOSED';
export type ApplicationStatus = 'APPLIED' | 'UNDER_REVIEW' | 'SHORTLISTED' | 'INTERVIEW' | 'SELECTED' | 'REJECTED';

export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}

export interface AuthUserView {
  userId: number;
  fullName: string;
  email: string;
  role: RoleName;
  city: string | null;
}

export interface AuthResponse {
  accessToken: string;
  expiresInSeconds: number;
  user: AuthUserView;
}

export interface Job {
  id: number;
  title: string;
  companyName: string;
  category: string;
  description: string;
  responsibilities: string | null;
  location: string;
  requiredQualification: string;
  requiredSkills: string;
  experienceRequired: string;
  salaryRange: string;
  employmentType: EmploymentType;
  vacancies: number;
  applicationDeadline: string;
  applicationMethod: string;
  status: JobStatus;
  openForApplication: boolean;
  applicationCount: number;
  savedByCurrentUser: boolean;
  appliedByCurrentUser: boolean;
  publishedAt: string | null;
  createdAt: string;
}

export interface StatusHistoryItem {
  id: number;
  status: ApplicationStatus;
  remarks: string | null;
  changedByName: string;
  changedAt: string;
}

export interface ApplicationItem {
  id: number;
  referenceNumber: string;
  jobId: number;
  jobTitle: string;
  companyName: string;
  jobLocation: string;
  jobSeekerUserId: number;
  candidateName: string;
  candidateEmail: string;
  candidateMobile: string;
  candidateCity: string;
  candidateQualification: string;
  candidateSkills: string;
  candidateExperienceLevel: string;
  coverNote: string | null;
  resumeId: number;
  resumeFileName: string;
  resumeSizeBytes: number;
  status: ApplicationStatus;
  adminRemarks: string | null;
  appliedAt: string;
  updatedAt: string;
  history: StatusHistoryItem[];
}

export interface ProfileData {
  userId: number;
  fullName: string;
  email: string;
  mobileNumber: string;
  city: string;
  qualification: string;
  skills: string;
  experienceLevel: string;
  activeResume: {
    id: number;
    originalFileName: string;
    fileSize: number;
    uploadedAt: string;
  } | null;
  createdAt: string;
}

export interface NotificationItem {
  id: number;
  title: string;
  message: string;
  category: string;
  relatedRoute: string | null;
  read: boolean;
  readAt: string | null;
  createdAt: string;
}

export interface NotificationsPayload {
  unreadCount: number;
  items: NotificationItem[];
}

export interface PublicHomeData {
  openJobsCount: number;
  companiesCount: number;
  recentJobs: Job[];
  popularCategories: { category: string; count: number }[];
}

export interface AdminDashboardData {
  totalJobs: number;
  publishedJobs: number;
  draftJobs: number;
  closedJobs: number;
  totalApplications: number;
  pendingApplications: number;
  shortlistedCandidates: number;
  totalJobSeekers: number;
  recentJobs: Job[];
  recentApplications: ApplicationItem[];
}

export interface JobSeekerDashboardData {
  availableJobsCount: number;
  appliedJobsCount: number;
  pendingApplicationsCount: number;
  shortlistedApplicationsCount: number;
  savedJobsCount: number;
  recentJobs: Job[];
  recentApplications: ApplicationItem[];
}
