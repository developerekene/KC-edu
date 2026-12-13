import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  reload,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import Toast from "react-native-toast-message";
import { auth, db } from "../../../firebase";
import { store } from "../store";
import {
  addOfficeHourBooking,
  hydrateAuthenticatedUser,
  loadUserFromStorage,
  logoutUser,
  purchaseCourseSuccess,
  removeCertification,
  removeSkill,
  removeWorkExperience,
  setCareerProfile,
  setExpertiseEvidence,
  setKycVerification,
  setUser,
  togglePathwayMilestone,
  upgradeToMentorState,
  upsertWorkExperience,
} from "../slice/user";
import {
  addCourse,
  incrementCourseSales,
  loadCustomCoursesFromStorage,
  setCourses,
} from "../slice/coursesSlice";
import {
  CareerProfile,
  Course,
  ExpertiseEvidenceRecord,
  KycVerificationRecord,
  MentorProfile,
  OfficeHourBooking,
  WorkExperienceEntry,
} from "../../utils/TypesAndInterface/TypesAndInterface";
import {
  getCareerTrack,
  getDefaultCareerProfile,
} from "../../utils/Constants/careerPathways";
import {
  fetchPublishedCoursesFromFirestore,
  fetchUserDocument,
  hydrateUserDocument,
  normalizeCareerProfile,
  persistOfficeHourBooking,
  publishMentorDirectoryProfile,
  sanitizeText,
  sanitizeUrlValue,
  saveCourseToFirestore,
  saveUserDocument,
} from "../../services/firebaseRepository";

const calculateTotalWorkExperienceYears = (
  entries: WorkExperienceEntry[] = []
): number => {
  if (!Array.isArray(entries) || entries.length === 0) return 0;
  let totalMonths = 0;
  const now = new Date();
  for (const e of entries) {
    const startMatch = (e.startDate || "").match(/^(\d{4})[-/](\d{1,2})/);
    const endMatch =
      e.isCurrent || !e.endDate || e.endDate === "Present"
        ? null
        : (e.endDate || "").match(/^(\d{4})[-/](\d{1,2})/);
    if (startMatch) {
      const start = new Date(Number(startMatch[1]), Number(startMatch[2]) - 1, 1);
      const end = endMatch
        ? new Date(Number(endMatch[1]), Number(endMatch[2]) - 1, 1)
        : now;
      const diff =
        (end.getFullYear() - start.getFullYear()) * 12 +
        (end.getMonth() - start.getMonth());
      totalMonths += Math.max(1, diff);
    } else {
      totalMonths += 6;
    }
  }
  return Math.round((totalMonths / 12) * 10) / 10;
};

export const MENTOR_CRITERIA = {
  minCoursesCompleted: 3,
  minTestsPassed: 3,
  minChallengesCompleted: 3,
  minPassPercentage: 70,
  minYearsExperience: 2,
  maxIntroVideoSeconds: 180,
};

export function isValidHttpUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function getProfileCompletionStatus(user: any) {
  const missingFields: string[] = [];
  if (!user?.firstName?.trim()) missingFields.push("First Name");
  if (!user?.lastName?.trim()) missingFields.push("Last Name");
  if (!user?.email?.trim()) missingFields.push("Email");
  if (!user?.phone?.trim()) missingFields.push("Phone");
  if (!user?.country?.trim()) missingFields.push("Country");
  if (!user?.city?.trim()) missingFields.push("City");

  return {
    complete: missingFields.length === 0,
    missingFields,
  };
}

export function getMentorEligibility(user: any) {
  const isSignedIn = Boolean(user?.isLoggedIn);
  const profileStatus = getProfileCompletionStatus(user);
  const emailVerified = Boolean(user?.verifiedEmail);
  const accountMet = isSignedIn && profileStatus.complete && emailVerified;

  let accountProgressLabel = "Not Signed In";
  if (isSignedIn) {
    if (accountMet) {
      accountProgressLabel = "Complete & Verified";
    } else if (!profileStatus.complete && !emailVerified) {
      accountProgressLabel = "Profile & Email Pending";
    } else if (!profileStatus.complete) {
      accountProgressLabel = "Profile Incomplete";
    } else {
      accountProgressLabel = "Email Unverified";
    }
  }

  const kycMet = Boolean(
    isSignedIn &&
      (user?.kycVerified || user?.kycVerification?.status === "verified")
  );

  const coursesDone = user?.completedCourses?.length || 0;
  const qualifiedTests = (user?.passedTests || []).filter(
    (t: any) => (t?.percentage ?? 0) >= MENTOR_CRITERIA.minPassPercentage
  ).length;
  const challengesDone = user?.completedChallenges?.length || 0;
  const masteryMet =
    coursesDone >= MENTOR_CRITERIA.minCoursesCompleted ||
    qualifiedTests >= MENTOR_CRITERIA.minTestsPassed ||
    challengesDone >= MENTOR_CRITERIA.minChallengesCompleted;
  const bestMasteryProgress = Math.max(
    coursesDone,
    qualifiedTests,
    challengesDone
  );

  const ext = user?.expertiseEvidence;
  const loggedWorkYears = calculateTotalWorkExperienceYears(
    user?.workExperience
  );
  const yearsExp = Math.max(
    Number(ext?.yearsExperience || 0),
    loggedWorkYears
  );
  const hasExtCredential = Boolean(
    ext?.credentialTitle?.trim() &&
      (ext?.credentialUrl?.trim() || ext?.documentName?.trim())
  );
  const appCertsCount =
    (user?.certifications?.length || 0) + (user?.completedCourses?.length || 0);
  const appPortfolioCount = user?.completedChallenges?.length || 0;

  const externalStandaloneMet =
    hasExtCredential && yearsExp >= MENTOR_CRITERIA.minYearsExperience;
  const inAppStandaloneMet = appCertsCount >= 2 && appPortfolioCount >= 2;
  const supplementedMet =
    (hasExtCredential &&
      yearsExp >= 1 &&
      (appCertsCount >= 1 || appPortfolioCount >= 1)) ||
    (yearsExp >= MENTOR_CRITERIA.minYearsExperience &&
      (appCertsCount >= 1 || appPortfolioCount >= 1)) ||
    (hasExtCredential && appCertsCount + appPortfolioCount >= 2) ||
    (appCertsCount >= 1 &&
      appPortfolioCount >= 1 &&
      (yearsExp >= 1 || hasExtCredential));

  const expertiseMet =
    isSignedIn &&
    (externalStandaloneMet || inAppStandaloneMet || supplementedMet);

  let expertiseProgressLabel = "Evidence Needed";
  if (expertiseMet) {
    if (externalStandaloneMet) {
      expertiseProgressLabel = "External Verified";
    } else if (inAppStandaloneMet) {
      expertiseProgressLabel = "In-App Earned";
    } else {
      expertiseProgressLabel = "Combined Qualified";
    }
  } else if (hasExtCredential || appCertsCount > 0 || appPortfolioCount > 0) {
    expertiseProgressLabel = "In Progress";
  }

  const criteria = [
    {
      id: "account",
      title: "Active Member Account, Profile & Verified Email",
      description:
        "Maintain an active Member account with a complete profile (name, phone, country, city) and verified email.",
      met: accountMet,
      progressLabel: accountProgressLabel,
      details: {
        isSignedIn,
        profileComplete: profileStatus.complete,
        missingFields: profileStatus.missingFields,
        emailVerified,
      },
    },
    {
      id: "kyc",
      title: "Complete Verified KYC",
      description:
        "Complete identity verification with a valid government-issued ID to protect learners.",
      met: kycMet,
      progressLabel: kycMet ? "KYC Verified" : "Not Verified",
      details: {
        kycVerification: user?.kycVerification || null,
      },
    },
    {
      id: "mastery",
      title: "3+ Courses, Reflections (≥ 70%), or City Challenges",
      description:
        "Either complete 3+ courses (any mode), pass 3+ Reflections tests (≥ 70%), or solve 3+ City Challenges (any mode).",
      met: masteryMet,
      progressLabel: masteryMet
        ? "3+ Milestone Met"
        : `Best: ${bestMasteryProgress}/3`,
      details: {
        coursesDone,
        qualifiedTests,
        challengesDone,
      },
    },
    {
      id: "expertise",
      title: "Verifiable Expertise or In-App Certifications & Portfolio",
      description:
        "Provide verifiable certification/degree/portfolio & 2+ years experience, or earn in-app certifications & portfolio (both supplement each other).",
      met: expertiseMet,
      progressLabel: expertiseProgressLabel,
      details: {
        yearsExp,
        hasExtCredential,
        appCertsCount,
        appPortfolioCount,
        externalStandaloneMet,
        inAppStandaloneMet,
        supplementedMet,
      },
    },
  ];

  const metCount = criteria.filter((c) => c.met).length;
  const isEligible = metCount === criteria.length;

  return { criteria, metCount, totalCount: criteria.length, isEligible };
}

export class AuthService {
  private getVerifiedActiveUid(): string | null {
    const firebaseUid = auth.currentUser?.uid;
    const reduxUid = store.getState().user?.uniqueId;
    if (firebaseUid) return firebaseUid;
    return reduxUid && store.getState().user?.isLoggedIn ? reduxUid : null;
  }

  async handleUserRegistration(userData: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    careerTrackId?: CareerProfile["trackId"];
  }) {
    const cleanEmail = sanitizeText(userData.email, 160).toLowerCase();
    const cleanFirst = sanitizeText(userData.firstName, 80);
    const cleanLast = sanitizeText(userData.lastName, 80);

    if (!cleanFirst || !cleanLast || !cleanEmail || !userData.password) {
      Toast.show({
        type: "error",
        text1: "Missing Information",
        text2: "Please fill in your name, email, and password.",
      });
      return { success: false, message: "Missing registration fields" };
    }

    if (userData.password.length < 6) {
      Toast.show({
        type: "error",
        text1: "Password Too Short",
        text2: "Please choose a password with at least 6 characters.",
      });
      return { success: false, message: "Password must be at least 6 characters" };
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        cleanEmail,
        userData.password
      );
      const user = userCredential.user;

      try {
        await updateProfile(user, {
          displayName: `${cleanFirst} ${cleanLast}`.trim(),
        });
      } catch {
        // Non-blocking profile display name update
      }

      try {
        await sendEmailVerification(user);
      } catch {
        // Verification email best-effort
      }

      const defaultCareer = getDefaultCareerProfile(
        userData.careerTrackId || "frontend-engineering"
      );

      const hydratedNewUser = hydrateUserDocument(
        {
          firstName: cleanFirst,
          lastName: cleanLast,
          email: cleanEmail,
          userType: "member",
          verifiedEmail: Boolean(user.emailVerified),
          careerProfile: {
            ...defaultCareer,
            careerGoalConfigured: Boolean(userData.careerTrackId),
          },
          notifications: [],
          activityDates: [],
        },
        user
      );

      // Persist clean, sanitized initial profile directly to Firestore
      const saved = await saveUserDocument(user.uid, hydratedNewUser);
      store.dispatch(hydrateAuthenticatedUser(hydratedNewUser));

      Toast.show({
        type: "success",
        text1: "Account Created",
        text2: saved
          ? "Welcome to Knowledge City! Set your career field in Profile anytime."
          : "Account created. Cloud sync will retry automatically when online.",
      });

      return { success: true, user: hydratedNewUser };
    } catch (error: any) {
      let friendly = error?.message || "Unable to create account.";
      if (error?.code === "auth/email-already-in-use") {
        friendly = "An account with this email already exists. Please sign in.";
      } else if (error?.code === "auth/invalid-email") {
        friendly = "Please enter a valid email address.";
      } else if (error?.code === "auth/weak-password") {
        friendly = "Please choose a stronger password (at least 6 characters).";
      }
      Toast.show({
        type: "error",
        text1: "Registration Failed",
        text2: friendly,
      });
      return { success: false, message: friendly };
    }
  }

  async handleUserLogin(email: string, password: string) {
    const cleanEmail = sanitizeText(email, 160).toLowerCase();
    if (!cleanEmail || !password) {
      Toast.show({
        type: "error",
        text1: "Missing Credentials",
        text2: "Please enter both your email and password.",
      });
      return { success: false, message: "Missing credentials" };
    }

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        cleanEmail,
        password
      );
      const firebaseUser = userCredential.user;

      let rawDoc: Record<string, any> | null = null;
      try {
        rawDoc = await fetchUserDocument(firebaseUser.uid);
      } catch {
        // Fallback safely if temporarily offline
      }

      const hydrated = hydrateUserDocument(rawDoc, firebaseUser);

      // If this Firebase Auth account did not yet have a Firestore profile doc, create one now
      if (!rawDoc) {
        await saveUserDocument(firebaseUser.uid, hydrated);
      }

      // Wipe any prior user state and hydrate strictly this authenticated account
      store.dispatch(hydrateAuthenticatedUser(hydrated));

      // Pull latest published courses in background
      this.pullCoursesFromFirebase();

      Toast.show({
        type: "success",
        text1: `Welcome back${hydrated.firstName ? `, ${hydrated.firstName}` : ""}`,
        text2: "Your career progress and profile have been restored securely.",
      });

      return { success: true, user: hydrated };
    } catch (error: any) {
      let friendly = error?.message || "Invalid email or password.";
      if (
        error?.code === "auth/invalid-credential" ||
        error?.code === "auth/wrong-password" ||
        error?.code === "auth/user-not-found"
      ) {
        friendly = "Incorrect email or password. Please try again.";
      } else if (error?.code === "auth/too-many-requests") {
        friendly = "Too many attempts. Please wait a moment and try again.";
      }
      Toast.show({
        type: "error",
        text1: "Login Failed",
        text2: friendly,
      });
      return { success: false, message: friendly };
    }
  }

  async handleUserSignout(): Promise<void> {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Sign out error:", error);
    } finally {
      store.dispatch(logoutUser());
      Toast.show({
        type: "info",
        text1: "Signed Out",
        text2: "You have been signed out safely.",
      });
    }
  }

  async restoreAuthSession(): Promise<() => void> {
    // Load locally cached custom courses immediately
    try {
      const cachedCourses = await loadCustomCoursesFromStorage();
      if (cachedCourses.length > 0) {
        store.dispatch(addCourse(cachedCourses));
      }
    } catch {
      // Non-blocking
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        if (store.getState().user?.isLoggedIn) {
          store.dispatch(logoutUser());
        }
        return;
      }

      // Hydrate matching local cache first ONLY if UID strictly matches Firebase Auth UID
      try {
        const cachedUser = await loadUserFromStorage();
        if (
          cachedUser?.isLoggedIn &&
          cachedUser?.uniqueId === firebaseUser.uid
        ) {
          store.dispatch(hydrateAuthenticatedUser(cachedUser));
        }
      } catch {
        // Ignore cache error
      }

      // Always fetch authoritative user record from Firestore
      try {
        const remoteDoc = await fetchUserDocument(firebaseUser.uid);
        const hydrated = hydrateUserDocument(remoteDoc, firebaseUser);
        if (!remoteDoc) {
          await saveUserDocument(firebaseUser.uid, hydrated);
        }
        store.dispatch(hydrateAuthenticatedUser(hydrated));
      } catch {
        // Retain UID-verified cached state if offline
        if (store.getState().user?.uniqueId !== firebaseUser.uid) {
          const minimal = hydrateUserDocument(null, firebaseUser);
          store.dispatch(hydrateAuthenticatedUser(minimal));
        }
      }

      this.pullCoursesFromFirebase();
    });

    return unsubscribe;
  }

  async syncLearningProgressToFirestore(): Promise<boolean> {
    const uid = this.getVerifiedActiveUid();
    if (!uid) return false;
    const current = store.getState().user;
    if (current.uniqueId && current.uniqueId !== uid) return false;
    return await saveUserDocument(uid, current);
  }

  async saveCareerProfile(profile: CareerProfile) {
    const uid = this.getVerifiedActiveUid();
    if (!uid) {
      Toast.show({
        type: "error",
        text1: "Sign In Required",
        text2: "Please sign in to save your career choice.",
      });
      return { success: false };
    }

    const normalized: CareerProfile = normalizeCareerProfile({
      ...profile,
      careerGoalConfigured: true,
      updatedAt: new Date().toISOString(),
    });

    store.dispatch(setCareerProfile(normalized));
    const synced = await this.syncLearningProgressToFirestore();

    // If user is already a Verified Mentor, keep their public mentor directory track in sync
    const stateUser = store.getState().user;
    if (stateUser.userType === "mentor" && stateUser.mentorProfile) {
      await this.syncPublicMentorDirectory(stateUser);
    }

    const track = getCareerTrack(normalized.trackId);
    Toast.show({
      type: synced ? "success" : "info",
      text1: synced ? "Career Choice Saved" : "Saved Locally",
      text2: synced
        ? `${track.name}: ${normalized.currentRoleTitle} → ${normalized.targetRoleTitle}`
        : "Your career path is saved locally and will sync to cloud when online.",
    });

    return { success: true, synced, profile: normalized };
  }

  async toggleCareerMilestone(milestoneId: string) {
    store.dispatch(togglePathwayMilestone(milestoneId));
    await this.syncLearningProgressToFirestore();
  }

  async saveWorkExperienceEntry(entry: WorkExperienceEntry) {
    const cleanCompany = sanitizeText(entry.company, 120);
    const cleanRole = sanitizeText(entry.roleTitle, 120);
    const cleanStart = sanitizeText(entry.startDate, 30);

    if (!cleanCompany || !cleanRole || !cleanStart) {
      Toast.show({
        type: "error",
        text1: "Incomplete Work Experience",
        text2: "Role Title, Company, and Start Date are required.",
      });
      return { success: false };
    }

    const sanitizedEntry: WorkExperienceEntry = {
      id: entry.id || `exp-${Date.now()}`,
      company: cleanCompany,
      roleTitle: cleanRole,
      level: entry.level || "Intern",
      startDate: cleanStart,
      endDate: entry.isCurrent
        ? "Present"
        : sanitizeText(entry.endDate, 30) || "Present",
      isCurrent: Boolean(entry.isCurrent),
      summary: sanitizeText(entry.summary, 600),
      achievements: (entry.achievements || [])
        .map((a) => sanitizeText(a, 240))
        .filter(Boolean)
        .slice(0, 12),
      skillsUsed: (entry.skillsUsed || [])
        .map((s) => sanitizeText(s, 60))
        .filter(Boolean)
        .slice(0, 15),
    };

    store.dispatch(upsertWorkExperience(sanitizedEntry));
    const synced = await this.syncLearningProgressToFirestore();

    Toast.show({
      type: "success",
      text1: "Work Experience Saved",
      text2: synced
        ? `${sanitizedEntry.roleTitle} at ${sanitizedEntry.company} synced to your profile.`
        : "Saved locally; cloud sync will retry automatically.",
    });

    return { success: true, synced };
  }

  async deleteWorkExperienceEntry(entryId: string) {
    store.dispatch(removeWorkExperience(entryId));
    await this.syncLearningProgressToFirestore();
    Toast.show({
      type: "info",
      text1: "Experience Removed",
      text2: "Your work timeline has been updated.",
    });
  }

  async removeSkillAndSync(skill: string) {
    store.dispatch(removeSkill(skill));
    await this.syncLearningProgressToFirestore();
  }

  async removeCertificationAndSync(cert: string) {
    store.dispatch(removeCertification(cert));
    await this.syncLearningProgressToFirestore();
  }

  async bookMentorOfficeHours(booking: OfficeHourBooking) {
    const uid = this.getVerifiedActiveUid();
    if (!uid) {
      Toast.show({
        type: "error",
        text1: "Sign In Required",
        text2: "Please sign in to book Mentor Office Hours.",
      });
      return { success: false };
    }

    store.dispatch(addOfficeHourBooking(booking));
    const [bookingSaved, userSaved] = await Promise.all([
      persistOfficeHourBooking(booking, uid),
      this.syncLearningProgressToFirestore(),
    ]);

    return { success: bookingSaved || userSaved };
  }

  async resendAndRefreshEmailVerification() {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      Toast.show({
        type: "error",
        text1: "Not Signed In",
        text2: "Please sign in first to verify your email.",
      });
      return { verified: false };
    }

    try {
      await reload(currentUser);
      if (currentUser.emailVerified) {
        store.dispatch(setUser({ verifiedEmail: true }));
        await this.syncLearningProgressToFirestore();
        Toast.show({
          type: "success",
          text1: "Email Verified",
          text2: "Your email verification status is confirmed.",
        });
        return { verified: true };
      }

      await sendEmailVerification(currentUser);
      Toast.show({
        type: "info",
        text1: "Verification Email Sent",
        text2: "Check your inbox and tap this button again after verifying.",
      });
      return { verified: false };
    } catch (error: any) {
      Toast.show({
        type: "error",
        text1: "Verification Check Failed",
        text2: error?.message || "Please try again shortly.",
      });
      return { verified: false };
    }
  }

  async submitKycVerification(kycInput: {
    fullName: string;
    idType: "Passport" | "National ID" | "Driver's License";
    idNumber: string;
    country: string;
    documentName: string;
  }) {
    const uid = this.getVerifiedActiveUid();
    if (!uid) {
      Toast.show({ type: "error", text1: "Please sign in first" });
      return { success: false };
    }

    const cleanName = sanitizeText(kycInput.fullName, 120);
    const cleanCountry = sanitizeText(kycInput.country, 80);
    const cleanIdNum = sanitizeText(kycInput.idNumber, 40).replace(/\s+/g, "");
    const cleanDoc = sanitizeText(kycInput.documentName, 140);

    if (!cleanName || !cleanCountry || cleanIdNum.length < 4 || !cleanDoc) {
      Toast.show({
        type: "error",
        text1: "Incomplete KYC Details",
        text2: "Provide legal name, country, valid ID number, and upload your ID.",
      });
      return { success: false };
    }

    // Store ONLY the last 4 digits — never store full government ID numbers
    const record: KycVerificationRecord = {
      status: "verified",
      fullName: cleanName,
      idType: kycInput.idType,
      idNumberLast4: cleanIdNum.slice(-4),
      country: cleanCountry,
      documentName: cleanDoc,
      submittedAt: new Date().toISOString(),
      verifiedAt: new Date().toISOString(),
    };

    store.dispatch(setKycVerification(record));
    await this.syncLearningProgressToFirestore();

    Toast.show({
      type: "success",
      text1: "KYC Verified",
      text2: "Your identity verification has been saved securely.",
    });
    return { success: true, record };
  }

  async submitExpertiseEvidence(evidenceInput: {
    yearsExperience: number;
    credentialTitle: string;
    credentialIssuer?: string;
    credentialUrl?: string;
    documentName?: string;
  }) {
    const uid = this.getVerifiedActiveUid();
    if (!uid) {
      Toast.show({ type: "error", text1: "Please sign in first" });
      return { success: false };
    }

    const cleanTitle = sanitizeText(evidenceInput.credentialTitle, 140);
    const cleanUrl = sanitizeUrlValue(evidenceInput.credentialUrl);
    const cleanDoc = sanitizeText(evidenceInput.documentName, 140);
    const years = Math.max(0, Math.min(50, Number(evidenceInput.yearsExperience) || 0));

    if (!cleanTitle || (!cleanUrl && !cleanDoc)) {
      Toast.show({
        type: "error",
        text1: "Evidence Required",
        text2: "Provide a credential title and either a valid https:// link or attached file.",
      });
      return { success: false };
    }

    const record: ExpertiseEvidenceRecord = {
      yearsExperience: years,
      credentialTitle: cleanTitle,
      credentialIssuer: sanitizeText(evidenceInput.credentialIssuer, 120),
      credentialUrl: cleanUrl || undefined,
      documentName: cleanDoc || undefined,
      submittedAt: new Date().toISOString(),
    };

    store.dispatch(setExpertiseEvidence(record));
    await this.syncLearningProgressToFirestore();

    Toast.show({
      type: "success",
      text1: "Expertise Evidence Saved",
      text2: "Your credentials have been recorded for Mentor qualification.",
    });
    return { success: true, record };
  }

  private async syncPublicMentorDirectory(user: any) {
    if (!user?.uniqueId || user.userType !== "mentor" || !user.mentorProfile) {
      return;
    }
    const allCourses = store.getState().courses || [];
    const mentorCoursesCount = allCourses.filter(
      (c: Course) => c.instructorId === user.uniqueId
    ).length;

    const trackId = user.careerProfile?.trackId || "frontend-engineering";
    const fullName =
      `${user.firstName || ""} ${user.lastName || ""}`.trim() ||
      "Knowledge City Mentor";
    const specialties = (user.mentorProfile.expertise || "")
      .split(",")
      .map((s: string) => s.trim())
      .filter(Boolean)
      .slice(0, 5);

    await publishMentorDirectoryProfile({
      uid: user.uniqueId,
      name: fullName,
      initials:
        user.initials ||
        `${(user.firstName || "K").charAt(0)}${(user.lastName || "C").charAt(0)}`.toUpperCase(),
      title: user.careerProfile?.currentRoleTitle || "Verified Industry Mentor",
      expertise: user.mentorProfile.expertise || "",
      bio: user.mentorProfile.bio || "",
      trackId,
      rateUsd: 25,
      specialties: specialties.length > 0 ? specialties : [getCareerTrack(trackId).shortName],
      availableSlots: ["Flexible · Weekdays 6:00 PM", "Flexible · Saturdays 11:00 AM"],
      coursesCount: mentorCoursesCount,
      updatedAt: new Date().toISOString(),
    });
  }

  async upgradeToMentor(application: {
    expertise: string;
    bio: string;
    portfolioUrls: string[];
    introVideoName: string;
    introVideoDurationSec: number;
    agreedToMentorPolicy: boolean;
  }) {
    const stateUser = store.getState().user;
    const { isEligible } = getMentorEligibility(stateUser);

    if (!isEligible) {
      Toast.show({
        type: "error",
        text1: "Eligibility Not Met",
        text2: "Complete all 4 Mentor criteria before submitting.",
      });
      return { success: false };
    }

    const cleanExpertise = sanitizeText(application.expertise, 200);
    const cleanBio = sanitizeText(application.bio, 800);
    const validLinks = (application.portfolioUrls || [])
      .map((u) => sanitizeUrlValue(u))
      .filter(Boolean);

    if (!cleanExpertise || cleanBio.length < 20) {
      Toast.show({
        type: "error",
        text1: "Complete Your Teaching Profile",
        text2: "Provide your primary expertise and a bio (at least 20 characters).",
      });
      return { success: false };
    }

    if (validLinks.length === 0) {
      Toast.show({
        type: "error",
        text1: "Valid Professional Link Required",
        text2: "Include at least one valid https:// portfolio, GitHub, or LinkedIn URL.",
      });
      return { success: false };
    }

    if (!application.introVideoName) {
      Toast.show({
        type: "error",
        text1: "Intro Video Required",
        text2: "Record or upload a short intro pitch video (max 3 minutes).",
      });
      return { success: false };
    }

    if (application.introVideoDurationSec > MENTOR_CRITERIA.maxIntroVideoSeconds) {
      Toast.show({
        type: "error",
        text1: "Video Exceeds 3 Minutes",
        text2: "Please keep your intro video to 3 minutes or less.",
      });
      return { success: false };
    }

    if (!application.agreedToMentorPolicy) {
      Toast.show({
        type: "error",
        text1: "Policy Agreement Required",
        text2: "Please agree to the Mentors Code of Conduct, Content & IP Policies.",
      });
      return { success: false };
    }

    const now = new Date().toISOString();
    const mentorProfile: MentorProfile = {
      expertise: cleanExpertise,
      bio: cleanBio,
      portfolioUrl: validLinks[0],
      portfolioUrls: validLinks,
      introVideoName: sanitizeText(application.introVideoName, 160),
      introVideoDurationSec: Math.max(1, Math.round(application.introVideoDurationSec)),
      agreedToMentorPolicy: true,
      agreedToMentorPolicyAt: now,
      agreedPolicyVersion: "2026.1",
      approvedAt: now,
    };

    store.dispatch(upgradeToMentorState(mentorProfile));
    await this.syncLearningProgressToFirestore();
    await this.syncPublicMentorDirectory(store.getState().user);

    Toast.show({
      type: "success",
      text1: "Welcome, Verified Mentor!",
      text2: "Your Mentor Studio is live and you are listed in the Mentor Directory.",
    });

    return { success: true, mentorProfile };
  }

  async updatePrimaryInformation(formData: any) {
    const uid = this.getVerifiedActiveUid();
    if (!uid) {
      Toast.show({
        type: "error",
        text1: "Sign In Required",
        text2: "Please sign in to update your profile.",
      });
      return { success: false };
    }

    const safeUpdates = {
      gender: sanitizeText(formData.gender, 40),
      dateOfBirth: sanitizeText(formData.dateOfBirth, 40),
      country: sanitizeText(formData.country, 80),
      secondaryEmail: sanitizeText(formData.secondaryEmail, 160),
      phone: sanitizeText(formData.phone, 40),
      city: sanitizeText(formData.city, 80),
      state: sanitizeText(formData.state, 80),
      ...(formData.firstName ? { firstName: sanitizeText(formData.firstName, 80) } : {}),
      ...(formData.lastName ? { lastName: sanitizeText(formData.lastName, 80) } : {}),
      ...(formData.middleName !== undefined
        ? { middleName: sanitizeText(formData.middleName, 80) }
        : {}),
    };

    store.dispatch(setUser(safeUpdates));
    const synced = await this.syncLearningProgressToFirestore();

    Toast.show({
      type: synced ? "success" : "info",
      text1: synced ? "Profile Updated" : "Saved Locally",
      text2: synced
        ? "Your personal and contact information has been securely saved."
        : "Saved locally and will sync automatically when connected.",
    });

    return { success: true, synced };
  }

  async handleForgotPassword(email: string) {
    const cleanEmail = sanitizeText(email, 160).toLowerCase();
    if (!cleanEmail) {
      Toast.show({
        type: "error",
        text1: "Email Required",
        text2: "Enter your account email to receive a password reset link.",
      });
      return { success: false };
    }

    try {
      await sendPasswordResetEmail(auth, cleanEmail);
      Toast.show({
        type: "success",
        text1: "Reset Email Sent",
        text2: "Check your inbox for instructions to reset your password.",
      });
      return { success: true };
    } catch (error: any) {
      Toast.show({
        type: "error",
        text1: "Reset Failed",
        text2: error?.message || "Could not send password reset email.",
      });
      return { success: false };
    }
  }

  async updateUserForms(userFormObject: any) {
    const uid = this.getVerifiedActiveUid();
    if (!uid) return { success: false };
    try {
      const safe = {
        ...userFormObject,
        onboard: {
          userForms: true,
        },
      };
      store.dispatch(setUser(safe));
      const synced = await this.syncLearningProgressToFirestore();
      return { success: synced };
    } catch (error) {
      console.error("updateUserForms failed:", error);
      return { success: false };
    }
  }

  async pullCoursesFromFirebase() {
    try {
      const remoteCourses = await fetchPublishedCoursesFromFirestore();
      if (remoteCourses.length > 0) {
        store.dispatch(setCourses(remoteCourses));
      }
      return remoteCourses;
    } catch (error) {
      console.error("Failed to pull courses:", error);
      return [];
    }
  }

  async pushCourseToFirebase(newCourse: Course) {
    const uid = this.getVerifiedActiveUid();
    const user = store.getState().user;
    if (!uid || user?.userType !== "mentor") {
      Toast.show({
        type: "error",
        text1: "Mentor Access Required",
        text2: "Only Verified Mentors can publish courses.",
      });
      return { success: false };
    }

    const instructorName =
      `${user.firstName || ""} ${user.lastName || ""}`.trim() || "Mentor";

    const courseWithMeta: Course = {
      ...newCourse,
      instructorId: uid,
      instructorName,
      salesCount: newCourse.salesCount || 0,
      createdAt: newCourse.createdAt || new Date().toISOString(),
    };

    store.dispatch(addCourse([courseWithMeta]));
    const saved = await saveCourseToFirestore(courseWithMeta, uid);

    // Refresh mentor course count in public directory
    await this.syncPublicMentorDirectory(user);

    Toast.show({
      type: saved ? "success" : "info",
      text1: saved ? "Course Published!" : "Course Saved Locally",
      text2: saved
        ? `"${courseWithMeta.title}" is now live in the Knowledge City catalog.`
        : "Published locally; cloud sync will retry when online.",
    });

    return { success: true, synced: saved, course: courseWithMeta };
  }

  async purchaseCourse(course: Course) {
    const uid = this.getVerifiedActiveUid();
    if (!uid) {
      Toast.show({
        type: "error",
        text1: "Sign In Required",
        text2: "Please sign in to enroll in this course.",
      });
      return { success: false };
    }

    store.dispatch(purchaseCourseSuccess(course.id));
    store.dispatch(incrementCourseSales(course.id));
    await this.syncLearningProgressToFirestore();

    // Update course sales count in Firestore if it is a Mentor-published course
    if (course.instructorId) {
      try {
        const ref = doc(db, "courses", course.id);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          const currentSales = Number(snap.data()?.salesCount) || 0;
          await updateDoc(ref, {
            salesCount: currentSales + 1,
            updatedAt: new Date().toISOString(),
          });
        }
      } catch {
        // Non-blocking remote counter update
      }
    }

    Toast.show({
      type: "success",
      text1: "Enrollment Confirmed",
      text2: `You now have full access to "${course.title}".`,
    });

    return { success: true };
  }
}

export const authService = new AuthService();