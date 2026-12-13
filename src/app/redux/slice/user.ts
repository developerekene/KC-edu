import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  CareerProfile,
  ExpertiseEvidenceRecord,
  KycVerificationRecord,
  MentorProfile,
  PassedTestRecord,
  UserType,
  WorkExperienceEntry,
} from "../../utils/TypesAndInterface/TypesAndInterface";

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
  completedModules: {},
  completedCourses: [],
  passedTests: [],
  completedChallenges: [],
  purchasedCourses: [],
  enrolledCourses: [],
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
    setUser(state, action: PayloadAction<Partial<UserType>>) {
      const normalizedUserType =
        (action.payload.userType || state.userType || "member").toLowerCase();
      const updatedState: UserType = {
        ...state,
        ...action.payload,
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
      saveUserToStorage(state);
    },

    markChallengeCompleted(state, action: PayloadAction<string>) {
      const list = state.completedChallenges ? [...state.completedChallenges] : [];
      if (!list.includes(action.payload)) {
        list.push(action.payload);
      }
      state.completedChallenges = list;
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