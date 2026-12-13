import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  CapstoneSubmission,
  CareerProfile,
  CohortPost,
  DiagnosticResult,
  DigitalCertificateRecord,
  ExpertiseEvidenceRecord,
  JobGapAnalysisRecord,
  KycVerificationRecord,
  MentorPayoutRecord,
  MentorProfile,
  NotificationItem,
  OfficeHourBooking,
  PassedTestRecord,
  PushNotificationPreferences,
  QuarterlyCheckIn,
  SandboxSolution,
  UserType,
  WorkExperienceEntry,
} from "../../utils/TypesAndInterface/TypesAndInterface";

const DEFAULT_PUSH_PREFS: PushNotificationPreferences = {
  enabled: true,
  permissionStatus: "default",
  pathwayReminders: true,
  mentorAlerts: true,
  courseUpdates: true,
  cohortActivity: true,
};

const getTodayIsoDate = (): string => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

const appendTodayActivity = (dates?: string[]): string[] => {
  const today = getTodayIsoDate();
  const existing = Array.isArray(dates) ? [...dates] : [];
  if (!existing.includes(today)) {
    existing.push(today);
  }
  return existing.slice(-120);
};

const STORAGE_KEY = "@user_data";

export const initialUserState: UserType = {
  firstName: "",
  lastName: "",
  middleName: "",
  initials: "",
  userType: "member",
  uniqueId: "",
  staffId: "",
  email: "",
  phone: "",
  agreeToPolicy: false,
  isLoggedIn: false,
  gender: "",
  dateOfBirth: "",
  disability: false,
  disabilityType: "",
  photoUrl: "",
  educationalLevel: "",
  referralName: "",
  secondaryEmail: "",
  securityQuestion: "",
  securityAnswer: "",
  verifiedEmail: false,
  verifyPhoneNumber: false,
  agreedToTerms: false,
  twoFactorSettings: false,
  password: "",
  role: "Member",
  streetNumber: "",
  streetName: "",
  city: "",
  state: "",
  country: "",
  organisationalType: "",
  isCompanyRegistered: "",
  dateOfRegistration: "",
  skills: [],
  certifications: [],
  accessLevel: "",
  permissions: [],
  notificationPreferences: {
    email: true,
  },

  careerProfile: null,
  workExperience: [],
  publicPortfolioEnabled: true,
  publicPortfolioSlug: "",
  officeHourBookings: [],
  quarterlyCheckIns: [],
  diagnosticResult: null,
  capstoneSubmissions: [],
  sandboxSolutions: {},
  mentorPayouts: [],
  cohortMemberships: {},
  issuedCertificates: [],
  jobGapAnalyses: [],
  notifications: [],
  pushNotificationPreferences: { ...DEFAULT_PUSH_PREFS },
  completedModules: {},
  completedCourses: [],
  passedTests: [],
  completedChallenges: [],
  purchasedCourses: [],
  enrolledCourses: [],
  activityDates: [],
  lastSyncedAt: "",
  kycVerified: false,
  kycVerification: null,
  expertiseEvidence: null,
  mentorProfile: null,

  position: "",
  department: "",
  employeeId: "",
  joinDate: "",
  performanceScore: 0,
  attendanceRate: 0,
  trainingProgress: 0,
  activeTasks: 0,
  employmentStatus: "",
  workLocation: "",
};

const saveUserToStorage = async (userData: UserType) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
  } catch (error) {
    console.error("Failed to save user data to storage:", error);
  }
};

export const loadUserFromStorage = async (): Promise<UserType> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      const validSession = Boolean(
        parsed?.isLoggedIn && (parsed?.uniqueId || parsed?.email)
      );
      return { ...initialUserState, ...parsed, isLoggedIn: validSession };
    }
  } catch (error) {
    console.error("Failed to load user data from storage:", error);
  }
  return initialUserState;
};

export const userSlice = createSlice({
  name: "user",
  initialState: initialUserState,
  reducers: {
    /**
     * Replaces Redux state cleanly from `initialUserState` + Firestore profile.
     * Prevents any stale fields from a previously signed-in user leaking across accounts.
     */
    hydrateAuthenticatedUser(_state, action: PayloadAction<Partial<UserType>>) {
      const normalizedUserType = (action.payload.userType || "member").toLowerCase();
      const freshState: UserType = {
        ...initialUserState,
        ...action.payload,
        password: "",
        securityAnswer: "",
        userType: normalizedUserType,
        role:
          action.payload.role ||
          (normalizedUserType === "mentor" ? "Mentor" : "Member"),
        notifications: Array.isArray(action.payload.notifications)
          ? action.payload.notifications
          : [],
        activityDates: Array.isArray(action.payload.activityDates)
          ? action.payload.activityDates
          : [],
        pushNotificationPreferences: {
          ...DEFAULT_PUSH_PREFS,
          ...(action.payload.pushNotificationPreferences || {}),
        },
        isLoggedIn: true,
      };
      saveUserToStorage(freshState);
      return freshState;
    },

    setUser(state, action: PayloadAction<Partial<UserType>>) {
      const normalizedUserType =
        (action.payload.userType || state.userType || "member").toLowerCase();
      const updatedState: UserType = {
        ...state,
        ...action.payload,
        password: "",
        securityAnswer: "",
        userType: normalizedUserType,
        role:
          action.payload.role ||
          (normalizedUserType === "mentor" ? "Mentor" : "Member"),
        careerProfile:
          action.payload.careerProfile !== undefined
            ? action.payload.careerProfile
            : state.careerProfile ?? null,
        workExperience:
          action.payload.workExperience ?? state.workExperience ?? [],
        publicPortfolioEnabled:
          action.payload.publicPortfolioEnabled ??
          state.publicPortfolioEnabled ??
          true,
        publicPortfolioSlug:
          action.payload.publicPortfolioSlug ?? state.publicPortfolioSlug ?? "",
        officeHourBookings:
          action.payload.officeHourBookings ?? state.officeHourBookings ?? [],
        quarterlyCheckIns:
          action.payload.quarterlyCheckIns ?? state.quarterlyCheckIns ?? [],
        diagnosticResult:
          action.payload.diagnosticResult !== undefined
            ? action.payload.diagnosticResult
            : state.diagnosticResult ?? null,
        capstoneSubmissions:
          action.payload.capstoneSubmissions ?? state.capstoneSubmissions ?? [],
        sandboxSolutions:
          action.payload.sandboxSolutions ?? state.sandboxSolutions ?? {},
        mentorPayouts:
          action.payload.mentorPayouts ?? state.mentorPayouts ?? [],
        cohortMemberships:
          action.payload.cohortMemberships ?? state.cohortMemberships ?? {},
        issuedCertificates:
          action.payload.issuedCertificates ?? state.issuedCertificates ?? [],
        jobGapAnalyses:
          action.payload.jobGapAnalyses ?? state.jobGapAnalyses ?? [],
        notifications:
          action.payload.notifications !== undefined
            ? action.payload.notifications
            : state.notifications ?? [],
        activityDates:
          action.payload.activityDates ?? state.activityDates ?? [],
        pushNotificationPreferences: {
          ...DEFAULT_PUSH_PREFS,
          ...(state.pushNotificationPreferences || {}),
          ...(action.payload.pushNotificationPreferences || {}),
        },
        completedModules:
          action.payload.completedModules ?? state.completedModules ?? {},
        completedCourses:
          action.payload.completedCourses ?? state.completedCourses ?? [],
        passedTests: action.payload.passedTests ?? state.passedTests ?? [],
        completedChallenges:
          action.payload.completedChallenges ?? state.completedChallenges ?? [],
        purchasedCourses:
          action.payload.purchasedCourses ?? state.purchasedCourses ?? [],
        enrolledCourses:
          action.payload.enrolledCourses ?? state.enrolledCourses ?? [],
        kycVerified:
          action.payload.kycVerified ??
          (action.payload.kycVerification?.status === "verified" ||
            state.kycVerified) ??
          false,
        kycVerification:
          action.payload.kycVerification !== undefined
            ? action.payload.kycVerification
            : state.kycVerification ?? null,
        expertiseEvidence:
          action.payload.expertiseEvidence !== undefined
            ? action.payload.expertiseEvidence
            : state.expertiseEvidence ?? null,
        mentorProfile:
          action.payload.mentorProfile !== undefined
            ? action.payload.mentorProfile
            : state.mentorProfile ?? null,
        isLoggedIn: action.payload.isLoggedIn ?? true,
      };
      saveUserToStorage(updatedState);
      return updatedState;
    },

    markModuleCompleted(
      state,
      action: PayloadAction<{
        courseId: string;
        moduleId: string;
        totalModules: number;
      }>
    ) {
      const { courseId, moduleId, totalModules } = action.payload;
      const completedMap = { ...(state.completedModules || {}) };
      const existing = completedMap[courseId] ? [...completedMap[courseId]] : [];
      if (!existing.includes(moduleId)) {
        existing.push(moduleId);
      }
      completedMap[courseId] = existing;
      state.completedModules = completedMap;

      const enrolled = state.enrolledCourses ? [...state.enrolledCourses] : [];
      if (!enrolled.includes(courseId)) {
        enrolled.push(courseId);
      }
      state.enrolledCourses = enrolled;

      if (totalModules > 0 && existing.length >= totalModules) {
        const courses = state.completedCourses ? [...state.completedCourses] : [];
        if (!courses.includes(courseId)) {
          courses.push(courseId);
        }
        state.completedCourses = courses;
      }
      state.activityDates = appendTodayActivity(state.activityDates);
      saveUserToStorage(state);
    },

    recordPassedTest(state, action: PayloadAction<PassedTestRecord>) {
      const list = state.passedTests ? [...state.passedTests] : [];
      const existingIdx = list.findIndex((t) => t.testId === action.payload.testId);
      if (existingIdx >= 0) {
        if (action.payload.percentage >= list[existingIdx].percentage) {
          list[existingIdx] = action.payload;
        }
      } else {
        list.push(action.payload);
      }
      state.passedTests = list;
      state.activityDates = appendTodayActivity(state.activityDates);
      saveUserToStorage(state);
    },

    markChallengeCompleted(state, action: PayloadAction<string>) {
      const list = state.completedChallenges ? [...state.completedChallenges] : [];
      if (!list.includes(action.payload)) {
        list.push(action.payload);
      }
      state.completedChallenges = list;
      state.activityDates = appendTodayActivity(state.activityDates);
      saveUserToStorage(state);
    },

    purchaseCourseSuccess(state, action: PayloadAction<string>) {
      const purchased = state.purchasedCourses ? [...state.purchasedCourses] : [];
      if (!purchased.includes(action.payload)) {
        purchased.push(action.payload);
      }
      state.purchasedCourses = purchased;

      const enrolled = state.enrolledCourses ? [...state.enrolledCourses] : [];
      if (!enrolled.includes(action.payload)) {
        enrolled.push(action.payload);
      }
      state.enrolledCourses = enrolled;
      saveUserToStorage(state);
    },

    enrollInCourse(state, action: PayloadAction<string>) {
      const enrolled = state.enrolledCourses ? [...state.enrolledCourses] : [];
      if (!enrolled.includes(action.payload)) {
        enrolled.push(action.payload);
      }
      state.enrolledCourses = enrolled;
      saveUserToStorage(state);
    },

    setCareerProfile(state, action: PayloadAction<CareerProfile>) {
      state.careerProfile = action.payload;
      saveUserToStorage(state);
    },

    togglePathwayMilestone(state, action: PayloadAction<string>) {
      const milestoneId = action.payload;
      const currentProfile: CareerProfile = state.careerProfile || {
        trackId: "frontend-engineering",
        currentRoleTitle: "Intern Frontend Engineer",
        currentLevel: "Intern",
        targetRoleTitle: "Intermediate Frontend Engineer",
        targetLevel: "Intermediate",
        targetYears: 3,
        completedPathwayMilestones: [],
      };
      const existing = currentProfile.completedPathwayMilestones || [];
      const updated = existing.includes(milestoneId)
        ? existing.filter((id) => id !== milestoneId)
        : [...existing, milestoneId];

      state.careerProfile = {
        ...currentProfile,
        completedPathwayMilestones: updated,
        updatedAt: new Date().toISOString(),
      };
      saveUserToStorage(state);
    },

    upsertWorkExperience(state, action: PayloadAction<WorkExperienceEntry>) {
      const list = state.workExperience ? [...state.workExperience] : [];
      const idx = list.findIndex((item) => item.id === action.payload.id);
      if (idx >= 0) {
        list[idx] = action.payload;
      } else {
        list.unshift(action.payload);
      }
      state.workExperience = list;
      // Also merge newly added work skills into profile skills
      if (action.payload.skillsUsed?.length) {
        const mergedSkills = [...(state.skills || [])];
        for (const sk of action.payload.skillsUsed) {
          if (sk && !mergedSkills.includes(sk)) {
            mergedSkills.push(sk);
          }
        }
        state.skills = mergedSkills;
      }
      saveUserToStorage(state);
    },

    removeWorkExperience(state, action: PayloadAction<string>) {
      state.workExperience = (state.workExperience || []).filter(
        (item) => item.id !== action.payload
      );
      saveUserToStorage(state);
    },

    updatePortfolioSettings(
      state,
      action: PayloadAction<{ enabled: boolean; slug: string }>
    ) {
      state.publicPortfolioEnabled = action.payload.enabled;
      state.publicPortfolioSlug = action.payload.slug;
      saveUserToStorage(state);
    },

    addOfficeHourBooking(state, action: PayloadAction<OfficeHourBooking>) {
      const list = state.officeHourBookings ? [...state.officeHourBookings] : [];
      list.unshift(action.payload);
      state.officeHourBookings = list;
      saveUserToStorage(state);
    },

    addQuarterlyCheckIn(state, action: PayloadAction<QuarterlyCheckIn>) {
      const list = state.quarterlyCheckIns ? [...state.quarterlyCheckIns] : [];
      list.unshift(action.payload);
      state.quarterlyCheckIns = list;
      saveUserToStorage(state);
    },

    saveDiagnosticResultState(state, action: PayloadAction<DiagnosticResult>) {
      state.diagnosticResult = action.payload;
      if (action.payload.testedOutMilestones.length > 0) {
        const currentProfile: CareerProfile = state.careerProfile || {
          trackId: action.payload.trackId,
          currentRoleTitle: "Intern Frontend Engineer",
          currentLevel: "Intern",
          targetRoleTitle: "Intermediate Frontend Engineer",
          targetLevel: "Intermediate",
          targetYears: 3,
          completedPathwayMilestones: [],
        };
        const merged = Array.from(
          new Set([
            ...(currentProfile.completedPathwayMilestones || []),
            ...action.payload.testedOutMilestones,
          ])
        );
        state.careerProfile = {
          ...currentProfile,
          completedPathwayMilestones: merged,
          updatedAt: new Date().toISOString(),
        };
      }
      saveUserToStorage(state);
    },

    upsertCapstoneSubmission(state, action: PayloadAction<CapstoneSubmission>) {
      const list = state.capstoneSubmissions
        ? [...state.capstoneSubmissions]
        : [];
      const idx = list.findIndex((c) => c.id === action.payload.id);
      if (idx >= 0) {
        list[idx] = action.payload;
      } else {
        list.unshift(action.payload);
      }
      state.capstoneSubmissions = list;
      state.activityDates = appendTodayActivity(state.activityDates);
      saveUserToStorage(state);
    },

    saveSandboxSolutionState(state, action: PayloadAction<SandboxSolution>) {
      const map = { ...(state.sandboxSolutions || {}) };
      map[action.payload.labId] = action.payload;
      state.sandboxSolutions = map;
      if (action.payload.completed) {
        state.activityDates = appendTodayActivity(state.activityDates);
      }
      saveUserToStorage(state);
    },

    addMentorPayoutRecord(state, action: PayloadAction<MentorPayoutRecord>) {
      const list = state.mentorPayouts ? [...state.mentorPayouts] : [];
      list.unshift(action.payload);
      state.mentorPayouts = list;
      saveUserToStorage(state);
    },

    joinStudyCohortState(state, action: PayloadAction<string>) {
      const map = { ...(state.cohortMemberships || {}) };
      if (!map[action.payload]) {
        map[action.payload] = {
          cohortId: action.payload,
          joinedAt: new Date().toISOString(),
          completedSprintIds: [],
          posts: [],
        };
      }
      state.cohortMemberships = map;
      saveUserToStorage(state);
    },

    toggleCohortSprintState(
      state,
      action: PayloadAction<{ cohortId: string; sprintId: string }>
    ) {
      const { cohortId, sprintId } = action.payload;
      const map = { ...(state.cohortMemberships || {}) };
      const membership = map[cohortId] || {
        cohortId,
        joinedAt: new Date().toISOString(),
        completedSprintIds: [],
        posts: [],
      };
      const done = membership.completedSprintIds.includes(sprintId)
        ? membership.completedSprintIds.filter((s) => s !== sprintId)
        : [...membership.completedSprintIds, sprintId];
      map[cohortId] = { ...membership, completedSprintIds: done };
      state.cohortMemberships = map;
      saveUserToStorage(state);
    },

    addCohortPostState(
      state,
      action: PayloadAction<{ cohortId: string; post: CohortPost }>
    ) {
      const { cohortId, post } = action.payload;
      const map = { ...(state.cohortMemberships || {}) };
      const membership = map[cohortId] || {
        cohortId,
        joinedAt: new Date().toISOString(),
        completedSprintIds: [],
        posts: [],
      };
      map[cohortId] = {
        ...membership,
        posts: [post, ...membership.posts],
      };
      state.cohortMemberships = map;
      saveUserToStorage(state);
    },

    issueCertificateState(
      state,
      action: PayloadAction<DigitalCertificateRecord>
    ) {
      const list = state.issuedCertificates ? [...state.issuedCertificates] : [];
      if (!list.some((c) => c.id === action.payload.id)) {
        list.unshift(action.payload);
      }
      state.issuedCertificates = list;
      saveUserToStorage(state);
    },

    addJobGapAnalysisState(state, action: PayloadAction<JobGapAnalysisRecord>) {
      const list = state.jobGapAnalyses ? [...state.jobGapAnalyses] : [];
      list.unshift(action.payload);
      state.jobGapAnalyses = list.slice(0, 10);
      saveUserToStorage(state);
    },

    addInAppNotification(state, action: PayloadAction<NotificationItem>) {
      const list = state.notifications ? [...state.notifications] : [];
      list.unshift(action.payload);
      state.notifications = list.slice(0, 50);
      saveUserToStorage(state);
    },

    markNotificationRead(state, action: PayloadAction<string>) {
      state.notifications = (state.notifications || []).map((n) =>
        n.id === action.payload ? { ...n, isRead: true } : n
      );
      saveUserToStorage(state);
    },

    markAllNotificationsRead(state) {
      state.notifications = (state.notifications || []).map((n) => ({
        ...n,
        isRead: true,
      }));
      saveUserToStorage(state);
    },

    deleteNotification(state, action: PayloadAction<string>) {
      state.notifications = (state.notifications || []).filter(
        (n) => n.id !== action.payload
      );
      saveUserToStorage(state);
    },

    clearAllNotifications(state) {
      state.notifications = [];
      saveUserToStorage(state);
    },

    updatePushPreferences(
      state,
      action: PayloadAction<Partial<PushNotificationPreferences>>
    ) {
      state.pushNotificationPreferences = {
        ...DEFAULT_PUSH_PREFS,
        ...(state.pushNotificationPreferences || {}),
        ...action.payload,
      };
      saveUserToStorage(state);
    },

    setKycVerification(state, action: PayloadAction<KycVerificationRecord>) {
      state.kycVerification = action.payload;
      state.kycVerified = action.payload.status === "verified";
      saveUserToStorage(state);
    },

    setExpertiseEvidence(
      state,
      action: PayloadAction<ExpertiseEvidenceRecord>
    ) {
      state.expertiseEvidence = action.payload;
      saveUserToStorage(state);
    },

    upgradeToMentorState(state, action: PayloadAction<MentorProfile>) {
      state.userType = "mentor";
      state.role = "Mentor";
      state.mentorProfile = action.payload;
      saveUserToStorage(state);
    },

    updateStaffInfo(
      state,
      action: PayloadAction<{
        position?: string;
        department?: string;
        employeeId?: string;
        joinDate?: string;
        employmentStatus?: string;
        workLocation?: string;
      }>
    ) {
      const updatedState = { ...state, ...action.payload };
      saveUserToStorage(updatedState);
      return updatedState;
    },

    updatePerformanceMetrics(
      state,
      action: PayloadAction<{
        performanceScore?: number;
        attendanceRate?: number;
        trainingProgress?: number;
        activeTasks?: number;
      }>
    ) {
      const updatedState = { ...state, ...action.payload };
      saveUserToStorage(updatedState);
      return updatedState;
    },

    updateNotificationPreferences(
      state,
      action: PayloadAction<Partial<typeof initialUserState.notificationPreferences>>
    ) {
      state.notificationPreferences = {
        ...state.notificationPreferences,
        ...action.payload,
      };
      saveUserToStorage(state);
    },

    addSkill(state, action: PayloadAction<string>) {
      if (!state.skills.includes(action.payload)) {
        state.skills.push(action.payload);
      }
      saveUserToStorage(state);
    },

    removeSkill(state, action: PayloadAction<string>) {
      state.skills = state.skills.filter((skill) => skill !== action.payload);
      saveUserToStorage(state);
    },

    addCertification(state, action: PayloadAction<string>) {
      if (!state.certifications.includes(action.payload)) {
        state.certifications.push(action.payload);
      }
      saveUserToStorage(state);
    },

    removeCertification(state, action: PayloadAction<string>) {
      state.certifications = state.certifications.filter(
        (cert) => cert !== action.payload
      );
      saveUserToStorage(state);
    },

    updateAccessLevel(
      state,
      action: PayloadAction<{
        accessLevel: string;
        permissions: string[];
      }>
    ) {
      state.accessLevel = action.payload.accessLevel;
      state.permissions = action.payload.permissions;
      saveUserToStorage(state);
    },

    logoutUser() {
      AsyncStorage.removeItem(STORAGE_KEY);
      return { ...initialUserState };
    },
  },
});

export const {
  hydrateAuthenticatedUser,
  setUser,
  markModuleCompleted,
  recordPassedTest,
  markChallengeCompleted,
  purchaseCourseSuccess,
  enrollInCourse,
  setCareerProfile,
  togglePathwayMilestone,
  upsertWorkExperience,
  removeWorkExperience,
  updatePortfolioSettings,
  addOfficeHourBooking,
  addQuarterlyCheckIn,
  saveDiagnosticResultState,
  upsertCapstoneSubmission,
  saveSandboxSolutionState,
  addMentorPayoutRecord,
  joinStudyCohortState,
  toggleCohortSprintState,
  addCohortPostState,
  issueCertificateState,
  addJobGapAnalysisState,
  addInAppNotification,
  markNotificationRead,
  markAllNotificationsRead,
  deleteNotification,
  clearAllNotifications,
  updatePushPreferences,
  setKycVerification,
  setExpertiseEvidence,
  upgradeToMentorState,
  updateStaffInfo,
  updatePerformanceMetrics,
  updateNotificationPreferences,
  addSkill,
  removeSkill,
  addCertification,
  removeCertification,
  updateAccessLevel,
  logoutUser,
} = userSlice.actions;

export default userSlice.reducer;