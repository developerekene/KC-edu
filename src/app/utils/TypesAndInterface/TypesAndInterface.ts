export type PassedTestRecord = {
    testId: string;
    score: number;
    total: number;
    percentage: number;
    passedAt: string;
};

export type KycVerificationRecord = {
    status: "unverified" | "verified";
    fullName: string;
    idType: "Passport" | "National ID" | "Driver's License";
    idNumberLast4: string;
    country: string;
    documentName?: string;
    submittedAt: string;
    verifiedAt?: string;
};

export type ExpertiseEvidenceRecord = {
    yearsExperience: number;
    credentialTitle: string;
    credentialIssuer?: string;
    credentialUrl?: string;
    documentName?: string;
    submittedAt: string;
};

export type MentorProfile = {
    bio: string;
    expertise: string;
    portfolioUrl?: string;
    portfolioUrls: string[];
    introVideoName: string;
    introVideoDurationSec: number;
    introVideoSummary?: string;
    agreedToMentorPolicy: boolean;
    agreedToMentorPolicyAt: string;
    agreedPolicyVersion?: string;
    approvedAt: string;
};

export type CareerLevel =
    | "Intern"
    | "Junior"
    | "Intermediate"
    | "Senior"
    | "Lead / Mentor";

export type CareerTrackId =
    | "frontend-engineering"
    | "backend-engineering"
    | "fullstack-engineering"
    | "product-design"
    | "data-analytics"
    | "cloud-devops"
    | "cybersecurity"
    | "critical-thinking-leadership";

export type CareerStageId = "year-1" | "year-2" | "year-3";

export type WorkExperienceEntry = {
    id: string;
    company: string;
    roleTitle: string;
    level?: CareerLevel;
    startDate: string;
    endDate?: string;
    isCurrent?: boolean;
    summary?: string;
    achievements: string[];
    skillsUsed: string[];
};

export type CareerProfile = {
    trackId: CareerTrackId;
    currentRoleTitle: string;
    currentLevel: CareerLevel;
    targetRoleTitle: string;
    targetLevel: CareerLevel;
    targetYears: 1 | 2 | 3;
    weeklyStudyGoalHours?: number;
    careerGoalConfigured?: boolean;
    positioningStatement?: string;
    completedPathwayMilestones: string[];
    updatedAt?: string;
};

export type PublicMentorDirectoryRecord = {
    uid: string;
    name: string;
    initials: string;
    title: string;
    expertise: string;
    bio: string;
    trackId: CareerTrackId;
    rateUsd: number;
    specialties: string[];
    availableSlots: string[];
    coursesCount: number;
    updatedAt: string;
};

export type LiveCohortPostRecord = {
    id: string;
    uid: string;
    author: string;
    role: string;
    message: string;
    createdAt: string;
};

export type LiveCohortMemberRecord = {
    uid: string;
    name: string;
    role: string;
    completedSprints: number;
    xp: number;
    updatedAt: string;
};

export type OfficeHourBooking = {
    id: string;
    mentorId: string;
    mentorName: string;
    mentorTitle: string;
    sessionTopic: string;
    dateLabel: string;
    timeSlot: string;
    priceUsd: number;
    notes: string;
    status: "confirmed" | "completed";
    bookedAt: string;
};

export type QuarterlyCheckIn = {
    id: string;
    quarterLabel: string;
    createdAt: string;
    wins: string[];
    rubricScores: Record<string, number>;
    averageScore: number;
    topGaps: string[];
    next90DayFocus: string;
};

export type DiagnosticResult = {
    trackId: CareerTrackId;
    completedAt: string;
    overallScore: number;
    skillScores: Record<string, number>;
    recommendedStartStage: CareerStageId;
    testedOutMilestones: string[];
};

export type CapstoneSubmission = {
    id: string;
    stageId: CareerStageId;
    trackId: CareerTrackId;
    title: string;
    repoOrLiveUrl: string;
    summary: string;
    submittedAt: string;
    status: "graded" | "submitted";
    score: number;
    rubricBreakdown: { criterion: string; score: number; max: number; note: string }[];
    mentorFeedback: string;
};

export type SandboxSolution = {
    labId: string;
    code: string;
    passedCount: number;
    totalCount: number;
    completed: boolean;
    updatedAt: string;
};

export type MentorPayoutRecord = {
    id: string;
    amount: number;
    method: string;
    destination: string;
    requestedAt: string;
    status: "processing" | "paid";
};

export type CohortPost = {
    id: string;
    author: string;
    role: string;
    message: string;
    createdAt: string;
};

export type CohortMembership = {
    cohortId: string;
    joinedAt: string;
    completedSprintIds: string[];
    posts: CohortPost[];
};

export type DigitalCertificateRecord = {
    id: string;
    verificationCode: string;
    title: string;
    category: "Course" | "Assessment" | "Coding Lab" | "Capstone" | "District";
    trackName: string;
    recipientName: string;
    issuedAt: string;
    scoreLabel?: string;
};

export type JobGapAnalysisRecord = {
    id: string;
    targetTitle: string;
    companyName?: string;
    matchPct: number;
    matchedSkills: string[];
    missingSkills: string[];
    recommendedCourseIds: string[];
    positioningTips: string[];
    analyzedAt: string;
};

export type UserType = {
    firstName: string;
    lastName: string;
    middleName: string;
    initials: string;
    userType: string; // "member" | "mentor"
    uniqueId: string;
    staffId: string;
    email: string;
    phone: string;
    agreeToPolicy: boolean;
    isLoggedIn: boolean;
    gender: string;
    dateOfBirth: string;
    disability: boolean;
    disabilityType: string;
    photoUrl: string;
    educationalLevel: string;
    referralName: string;
    secondaryEmail: string;
    securityQuestion: string;
    securityAnswer: string;
    verifiedEmail: boolean;
    verifyPhoneNumber: boolean;
    agreedToTerms: boolean;
    twoFactorSettings: boolean;
    password: string;
    role?: string;
    streetNumber: string;
    streetName: string;
    city: string;
    state: string;
    country: string;
    organisationalType: string;
    isCompanyRegistered: string;
    dateOfRegistration: string;
    skills: string[];
    certifications: string[];
    accessLevel: string;
    permissions: string[];
    notificationPreferences: {
        email: boolean;
    };

    // Career Positioning & Work Experience
    careerProfile?: CareerProfile | null;
    workExperience?: WorkExperienceEntry[];

    // Extended Career Growth & Mentor Ecosystem Suite
    publicPortfolioEnabled?: boolean;
    publicPortfolioSlug?: string;
    officeHourBookings?: OfficeHourBooking[];
    quarterlyCheckIns?: QuarterlyCheckIn[];
    diagnosticResult?: DiagnosticResult | null;
    capstoneSubmissions?: CapstoneSubmission[];
    sandboxSolutions?: Record<string, SandboxSolution>;
    mentorPayouts?: MentorPayoutRecord[];
    cohortMemberships?: Record<string, CohortMembership>;
    issuedCertificates?: DigitalCertificateRecord[];
    jobGapAnalyses?: JobGapAnalysisRecord[];
    notifications?: NotificationItem[];
    pushNotificationPreferences?: PushNotificationPreferences;

    // Learning & Mentor Progression
    completedModules?: Record<string, string[]>;
    completedCourses?: string[];
    passedTests?: PassedTestRecord[];
    completedChallenges?: string[];
    purchasedCourses?: string[];
    enrolledCourses?: string[];
    activityDates?: string[];
    lastSyncedAt?: string;
    kycVerified?: boolean;
    kycVerification?: KycVerificationRecord | null;
    expertiseEvidence?: ExpertiseEvidenceRecord | null;
    mentorProfile?: MentorProfile | null;

    // Essential fields for Staff Homepage
    position?: string;
    department?: string;
    employeeId?: string;
    joinDate?: string;

    // Optional performance metrics
    performanceScore?: number;
    attendanceRate?: number;
    trainingProgress?: number;
    activeTasks?: number;
    employmentStatus?: string;
    workLocation?: string;
};

export interface PushNotificationPreferences {
    enabled: boolean;
    permissionStatus: "default" | "granted" | "denied" | "unsupported";
    pathwayReminders: boolean;
    mentorAlerts: boolean;
    courseUpdates: boolean;
    cohortActivity: boolean;
}

export interface NotificationItem {
    id: string;
    title?: string;
    message: string;
    date?: string;
    time?: string;
    createdAt?: string;
    type?: "success" | "error" | "info";
    category?: "pathway" | "course" | "mentor" | "cohort" | "system";
    actionRoute?: string;
    actionParams?: Record<string, any>;
    isRead: boolean;
}

export interface Topic {
    title: string;
    description: string;
    keyPoints?: string[];
    content?: string;
    practical?: string;
}

export interface Module {
    id: string;
    title: string;
    summary: string;
    challengePrompt: string;
    challengeGuidance?: string[];
    topics: Topic[];
}

export interface Course {
    id: string;
    title: string;
    level: string;
    description: string;
    intro: string;
    estimatedTime: string;
    color: string;
    outcomes: string[];
    modules: Module[];
    price?: number;
    isFree?: boolean;
    instructorId?: string;
    instructorName?: string;
    salesCount?: number;
    createdAt?: string;
    careerTrack?: CareerTrackId;
    targetCareerStage?: CareerStageId;
    skillsTaught?: string[];
}