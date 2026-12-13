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
    | "fullstack-engineering"
    | "product-design"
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
    positioningStatement?: string;
    completedPathwayMilestones: string[];
    updatedAt?: string;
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

    // Learning & Mentor Progression
    completedModules?: Record<string, string[]>;
    completedCourses?: string[];
    passedTests?: PassedTestRecord[];
    completedChallenges?: string[];
    purchasedCourses?: string[];
    enrolledCourses?: string[];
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

export interface NotificationItem {
    id: string;
    title?: string;
    message: string;
    date?: string;
    time?: string;
    type?: "success" | "error" | "info";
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