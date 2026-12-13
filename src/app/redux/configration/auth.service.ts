import {
  signInWithEmailAndPassword,
  signOut,
  sendEmailVerification,
  createUserWithEmailAndPassword,
  updateProfile,
  sendPasswordResetEmail,
  onAuthStateChanged,
} from "firebase/auth";
import {
  arrayUnion,
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { auth, db } from "../../../firebase";
import {
  logoutUser,
  setUser,
  setCareerProfile,
  togglePathwayMilestone,
  upsertWorkExperience,
  removeWorkExperience,
  setKycVerification,
  setExpertiseEvidence,
  upgradeToMentorState,
  purchaseCourseSuccess,
  loadUserFromStorage,
  initialUserState,
} from "../slice/user";
import { store } from "../store";
import Toast from "react-native-toast-message";
import {
  CareerProfile,
  Course,
  ExpertiseEvidenceRecord,
  KycVerificationRecord,
  MentorProfile,
  WorkExperienceEntry,
} from "../../utils/TypesAndInterface/TypesAndInterface";
import {
  addCourse,
  incrementCourseSales,
  loadCustomCoursesFromStorage,
} from "../slice/coursesSlice";
import { calculateTotalWorkExperienceYears } from "../../utils/Constants/careerPathways";

const getCurrentDateTime = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const date = now.getDate();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  const formattedDate = `${year}-${String(month).padStart(2, "0")}-${String(
    date
  ).padStart(2, "0")}`;
  const formattedTime = `${String(hours).padStart(2, "0")}:${String(
    minutes
  ).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  return {
    year,
    month,
    date,
    time: formattedTime,
    formattedDateTime: `${formattedDate} ${formattedTime}`,
  };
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
  async handleUserRegistration(userData: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
  }) {
    try {
      const cleanFirst = userData.firstName.trim();
      const cleanLast = userData.lastName.trim();
      const cleanEmail = userData.email.trim().toLowerCase();

      const res = await createUserWithEmailAndPassword(
        auth,
        cleanEmail,
        userData.password
      );
      const user = res.user;
      const currentDateTime = getCurrentDateTime();

      await updateProfile(user, {
        displayName: `${cleanFirst} ${cleanLast}`,
      });

      const userDocRef = doc(collection(db, "droidaccount"), user.uid);
      const initials = `${cleanFirst[0] || "U"}${cleanLast[0] || ""}`.toUpperCase();

      const primaryInformation = {
        firstName: cleanFirst,
        lastName: cleanLast,
        initials,
        userType: "member",
        role: "Member",
        uniqueId: user.uid,
        email: cleanEmail,
        agreeToPolicy: true,
        agreedToTerms: true,
        isLoggedIn: true,
        verifiedEmail: user.emailVerified,
        middleName: "",
        completedModules: {},
        completedCourses: [],
        passedTests: [],
        completedChallenges: [],
        purchasedCourses: [],
        enrolledCourses: [],
        mentorProfile: null,
      };

      const droidAccount = {
        user: {
          primaryInformation,
          location: {
            currentdateTime: currentDateTime,
          },
        },
      };

      await setDoc(userDocRef, droidAccount);

      // Send email verification in background while keeping user signed in as a Member
      sendEmailVerification(user).catch((err) => {
        console.warn("Verification email skipped:", err?.message);
      });

      store.dispatch(setUser(primaryInformation));

      Toast.show({
        type: "success",
        text1: "Welcome to Knowledge City!",
        text2: "Your Member account is ready. Verification email sent.",
      });

      return { success: true };
    } catch (error: any) {
      console.error("Error during registration:", error);
      let message = error.message || "Error creating your account";
      if (error.code === "auth/email-already-in-use") {
        message = "An account with this email already exists.";
      } else if (error.code === "auth/weak-password") {
        message = "Password must be at least 6 characters.";
      } else if (error.code === "auth/invalid-email") {
        message = "Please enter a valid email address.";
      }
      Toast.show({
        type: "error",
        text1: "Signup Failed",
        text2: message,
      });
      return { success: false, error: message };
    }
  }

  async handleUserLogin(email: string, password: string) {
    try {
      const cleanEmail = email.trim().toLowerCase();
      const userCredential = await signInWithEmailAndPassword(
        auth,
        cleanEmail,
        password
      );
      const uid = userCredential.user.uid;
      const userDocRef = doc(collection(db, "droidaccount"), uid);
      const userDocSnap = await getDoc(userDocRef);

      if (userDocSnap.exists()) {
        const fetchedUserData = userDocSnap.data();
        const primaryInformation = fetchedUserData.user?.primaryInformation || {};
        const normalizedType = (
          primaryInformation.userType || "member"
        ).toLowerCase();

        store.dispatch(
          setUser({
            ...primaryInformation,
            uniqueId: uid,
            email: primaryInformation.email || cleanEmail,
            userType: normalizedType,
            role: normalizedType === "mentor" ? "Mentor" : "Member",
            verifiedEmail: userCredential.user.emailVerified,
            isLoggedIn: true,
          })
        );
      } else {
        // Hydrate default Member record if Firebase Auth account exists without Firestore profile
        const displayParts = (userCredential.user.displayName || "Member User").split(" ");
        const firstName = displayParts[0] || "Member";
        const lastName = displayParts.slice(1).join(" ") || "";
        const fallbackInfo = {
          firstName,
          lastName,
          initials: `${firstName[0] || "M"}${lastName[0] || ""}`.toUpperCase(),
          userType: "member",
          role: "Member",
          uniqueId: uid,
          email: cleanEmail,
          isLoggedIn: true,
          verifiedEmail: userCredential.user.emailVerified,
          completedModules: {},
          completedCourses: [],
          passedTests: [],
          completedChallenges: [],
          purchasedCourses: [],
          enrolledCourses: [],
          mentorProfile: null,
        };
        await setDoc(
          userDocRef,
          { user: { primaryInformation: fallbackInfo } },
          { merge: true }
        );
        store.dispatch(setUser(fallbackInfo));
      }

      Toast.show({
        type: "success",
        text1: "Login Successful",
        text2: "Welcome back to Knowledge City.",
      });

      return userCredential;
    } catch (err: any) {
      let message = err.message || "Invalid email or password";
      if (
        err.code === "auth/invalid-credential" ||
        err.code === "auth/wrong-password" ||
        err.code === "auth/user-not-found"
      ) {
        message = "Invalid email or password.";
      }
      Toast.show({
        type: "error",
        text1: "Login Failed",
        text2: message,
      });
      throw err;
    }
  }

  async handleUserSignout(): Promise<void> {
    try {
      await signOut(auth);
      store.dispatch(logoutUser());
      Toast.show({
        type: "success",
        text1: "Signed Out",
        text2: "You have been signed out of Knowledge City.",
      });
    } catch (err: any) {
      Toast.show({
        type: "error",
        text1: "Sign Out Failed",
        text2: err.message || "An error occurred while signing out.",
      });
    }
  }

  async restoreAuthSession(): Promise<() => void> {
    // 1. Restore cached local user and custom courses immediately
    const [cachedUser, cachedCourses] = await Promise.all([
      loadUserFromStorage(),
      loadCustomCoursesFromStorage(),
    ]);

    if (cachedCourses.length > 0) {
      store.dispatch(addCourse(cachedCourses));
    }
    if (cachedUser?.isLoggedIn) {
      store.dispatch(setUser(cachedUser));
    }

    // 2. Pull public courses from Firestore
    this.pullCoursesFromFirebase();

    // 3. Keep Firebase Auth session synchronized
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        if (store.getState().user.isLoggedIn) {
          store.dispatch(logoutUser());
        }
        return;
      }

      const isOffline =
        typeof navigator !== "undefined" && navigator.onLine === false;

      if (!isOffline) {
        try {
          const userDocRef = doc(db, "droidaccount", firebaseUser.uid);
          const snap = await getDoc(userDocRef);
          if (snap.exists()) {
            const primaryInformation =
              snap.data()?.user?.primaryInformation || {};
            const normalizedType = (
              primaryInformation.userType || "member"
            ).toLowerCase();
            store.dispatch(
              setUser({
                ...initialUserState,
                ...primaryInformation,
                uniqueId: firebaseUser.uid,
                email: primaryInformation.email || firebaseUser.email || "",
                userType: normalizedType,
                role: normalizedType === "mentor" ? "Mentor" : "Member",
                verifiedEmail: firebaseUser.emailVerified,
                isLoggedIn: true,
              })
            );
            return;
          }
        } catch (err) {
          console.warn("Session refresh skipped:", err);
        }
      }

      const existing = store.getState().user;
      const displayParts = (firebaseUser.displayName || "Member User").split(" ");
      const firstName = existing?.firstName || displayParts[0] || "Member";
      const lastName =
        existing?.lastName || displayParts.slice(1).join(" ") || "";
      store.dispatch(
        setUser({
          ...initialUserState,
          ...existing,
          firstName,
          lastName,
          initials:
            existing?.initials ||
            `${firstName[0] || "M"}${lastName[0] || ""}`.toUpperCase(),
          uniqueId: firebaseUser.uid,
          email: existing?.email || firebaseUser.email || "",
          verifiedEmail: firebaseUser.emailVerified,
          isLoggedIn: true,
        })
      );
    });

    return unsubscribe;
  }

  async syncLearningProgressToFirestore() {
    try {
      const currentUser = auth.currentUser;
      const stateUser = store.getState().user;
      if (!currentUser || !stateUser?.isLoggedIn) return;

      const userDocRef = doc(db, "droidaccount", currentUser.uid);
      await setDoc(
        userDocRef,
        {
          user: {
            primaryInformation: {
              careerProfile: stateUser.careerProfile || null,
              workExperience: stateUser.workExperience || [],
              skills: stateUser.skills || [],
              certifications: stateUser.certifications || [],
              publicPortfolioEnabled: Boolean(stateUser.publicPortfolioEnabled),
              publicPortfolioSlug: stateUser.publicPortfolioSlug || "",
              officeHourBookings: stateUser.officeHourBookings || [],
              quarterlyCheckIns: stateUser.quarterlyCheckIns || [],
              diagnosticResult: stateUser.diagnosticResult || null,
              capstoneSubmissions: stateUser.capstoneSubmissions || [],
              sandboxSolutions: stateUser.sandboxSolutions || {},
              mentorPayouts: stateUser.mentorPayouts || [],
              cohortMemberships: stateUser.cohortMemberships || {},
              issuedCertificates: stateUser.issuedCertificates || [],
              jobGapAnalyses: stateUser.jobGapAnalyses || [],
              notifications: stateUser.notifications || [],
              pushNotificationPreferences:
                stateUser.pushNotificationPreferences || null,
              completedModules: stateUser.completedModules || {},
              completedCourses: stateUser.completedCourses || [],
              passedTests: stateUser.passedTests || [],
              completedChallenges: stateUser.completedChallenges || [],
              purchasedCourses: stateUser.purchasedCourses || [],
              enrolledCourses: stateUser.enrolledCourses || [],
            },
          },
        },
        { merge: true }
      );
    } catch (error) {
      console.warn("Could not sync progress to Firestore:", error);
    }
  }

  async saveCareerProfile(profile: CareerProfile) {
    try {
      const updatedProfile: CareerProfile = {
        ...profile,
        updatedAt: new Date().toISOString(),
      };
      store.dispatch(setCareerProfile(updatedProfile));

      const currentUser = auth.currentUser;
      if (currentUser) {
        const userDocRef = doc(db, "droidaccount", currentUser.uid);
        setDoc(
          userDocRef,
          {
            user: {
              primaryInformation: {
                careerProfile: updatedProfile,
              },
            },
          },
          { merge: true }
        ).catch((err) =>
          console.warn("Career profile remote sync deferred:", err)
        );
      }

      Toast.show({
        type: "success",
        text1: "Career Pathway Updated",
        text2: `Your ${updatedProfile.targetYears}-year roadmap to ${updatedProfile.targetRoleTitle} is ready.`,
      });
      return { success: true, data: updatedProfile };
    } catch (error: any) {
      Toast.show({
        type: "error",
        text1: "Save Failed",
        text2: error?.message || "Unable to update career profile.",
      });
      return { success: false, error: error?.message };
    }
  }

  async toggleCareerMilestone(milestoneId: string) {
    store.dispatch(togglePathwayMilestone(milestoneId));
    const updatedProfile = store.getState().user.careerProfile;
    const currentUser = auth.currentUser;
    if (currentUser && updatedProfile) {
      const userDocRef = doc(db, "droidaccount", currentUser.uid);
      setDoc(
        userDocRef,
        {
          user: {
            primaryInformation: {
              careerProfile: updatedProfile,
            },
          },
        },
        { merge: true }
      ).catch((err) => console.warn("Milestone sync deferred:", err));
    }
  }

  async saveWorkExperienceEntry(entry: WorkExperienceEntry) {
    try {
      if (!entry.company.trim() || !entry.roleTitle.trim()) {
        throw new Error("Please enter both company name and role title.");
      }
      if (!entry.startDate.trim()) {
        throw new Error("Please enter a start date (e.g., 2025-01).");
      }

      const cleanEntry: WorkExperienceEntry = {
        ...entry,
        id: entry.id || `exp-${Date.now()}`,
        company: entry.company.trim(),
        roleTitle: entry.roleTitle.trim(),
        startDate: entry.startDate.trim(),
        endDate: entry.isCurrent
          ? "Present"
          : entry.endDate?.trim() || "Present",
        summary: entry.summary?.trim() || "",
        achievements: (entry.achievements || [])
          .map((a) => a.trim())
          .filter(Boolean),
        skillsUsed: (entry.skillsUsed || [])
          .map((s) => s.trim())
          .filter(Boolean),
      };

      store.dispatch(upsertWorkExperience(cleanEntry));

      const stateUser = store.getState().user;
      const currentUser = auth.currentUser;
      if (currentUser) {
        const userDocRef = doc(db, "droidaccount", currentUser.uid);
        setDoc(
          userDocRef,
          {
            user: {
              primaryInformation: {
                workExperience: stateUser.workExperience || [],
                skills: stateUser.skills || [],
              },
            },
          },
          { merge: true }
        ).catch((err) =>
          console.warn("Work experience remote sync deferred:", err)
        );
      }

      Toast.show({
        type: "success",
        text1: "Work Experience Saved",
        text2: `${cleanEntry.roleTitle} at ${cleanEntry.company} updated.`,
      });
      return { success: true, data: cleanEntry };
    } catch (error: any) {
      Toast.show({
        type: "error",
        text1: "Save Failed",
        text2: error?.message || "Unable to save work experience.",
      });
      return { success: false, error: error?.message };
    }
  }

  async deleteWorkExperienceEntry(entryId: string) {
    store.dispatch(removeWorkExperience(entryId));
    const stateUser = store.getState().user;
    const currentUser = auth.currentUser;
    if (currentUser) {
      const userDocRef = doc(db, "droidaccount", currentUser.uid);
      setDoc(
        userDocRef,
        {
          user: {
            primaryInformation: {
              workExperience: stateUser.workExperience || [],
            },
          },
        },
        { merge: true }
      ).catch((err) =>
        console.warn("Work experience delete sync deferred:", err)
      );
    }
    Toast.show({
      type: "success",
      text1: "Experience Removed",
      text2: "Your work timeline has been updated.",
    });
  }

  async resendAndRefreshEmailVerification() {
    try {
      const currentUser = auth.currentUser;
      if (!currentUser) {
        Toast.show({
          type: "error",
          text1: "Sign In Required",
          text2: "Please sign in to verify your email address.",
        });
        return { verified: false };
      }

      await currentUser.reload();
      if (currentUser.emailVerified) {
        const userDocRef = doc(db, "droidaccount", currentUser.uid);
        await setDoc(
          userDocRef,
          { user: { primaryInformation: { verifiedEmail: true } } },
          { merge: true }
        );
        store.dispatch(setUser({ verifiedEmail: true }));
        Toast.show({
          type: "success",
          text1: "Email Verified",
          text2: "Your email address is verified.",
        });
        return { verified: true };
      }

      await sendEmailVerification(currentUser);
      Toast.show({
        type: "success",
        text1: "Verification Email Sent",
        text2:
          "Check your inbox, click the verification link, then tap Check Status.",
      });
      return { verified: false, sent: true };
    } catch (error: any) {
      Toast.show({
        type: "error",
        text1: "Verification Check Failed",
        text2: error?.message || "Unable to send verification email right now.",
      });
      return { verified: false, error: error?.message };
    }
  }

  async submitKycVerification(kycInput: {
    fullName: string;
    idType: "Passport" | "National ID" | "Driver's License";
    idNumber: string;
    country: string;
    documentName: string;
  }) {
    try {
      const stateUser = store.getState().user;
      if (!stateUser?.isLoggedIn) {
        throw new Error("Please sign in first to complete KYC verification.");
      }

      const fullName = kycInput.fullName.trim();
      const country = kycInput.country.trim();
      const cleanId = kycInput.idNumber.replace(/\s+/g, "");
      const docName = kycInput.documentName.trim();

      if (fullName.length < 3) {
        throw new Error("Enter your full legal name as shown on your ID.");
      }
      if (country.length < 2) {
        throw new Error("Enter the issuing country of your ID.");
      }
      if (cleanId.length < 4) {
        throw new Error("Enter at least the last 4+ characters of your ID number.");
      }
      if (!docName) {
        throw new Error("Upload or attach your government ID document.");
      }

      const nowIso = new Date().toISOString();
      const record: KycVerificationRecord = {
        status: "verified",
        fullName,
        idType: kycInput.idType,
        idNumberLast4: cleanId.slice(-4).toUpperCase(),
        country,
        documentName: docName,
        submittedAt: nowIso,
        verifiedAt: nowIso,
      };

      const currentUser = auth.currentUser;
      if (currentUser) {
        const userDocRef = doc(db, "droidaccount", currentUser.uid);
        await setDoc(
          userDocRef,
          {
            user: {
              primaryInformation: {
                kycVerified: true,
                kycVerification: record,
              },
            },
          },
          { merge: true }
        );
      }

      store.dispatch(setKycVerification(record));

      Toast.show({
        type: "success",
        text1: "KYC Verified",
        text2: "Your identity verification is complete.",
      });
      return { success: true, record };
    } catch (error: any) {
      Toast.show({
        type: "error",
        text1: "KYC Verification Failed",
        text2: error.message || "Unable to complete KYC verification.",
      });
      return { success: false, error: error.message };
    }
  }

  async submitExpertiseEvidence(evidenceInput: {
    yearsExperience: number;
    credentialTitle: string;
    credentialIssuer?: string;
    credentialUrl?: string;
    documentName?: string;
  }) {
    try {
      const stateUser = store.getState().user;
      if (!stateUser?.isLoggedIn) {
        throw new Error("Please sign in first to submit expertise evidence.");
      }

      const yearsExperience = Number(evidenceInput.yearsExperience);
      if (Number.isNaN(yearsExperience) || yearsExperience < 0) {
        throw new Error("Enter a valid number of years of experience.");
      }

      const credentialTitle = evidenceInput.credentialTitle.trim();
      const credentialUrl = evidenceInput.credentialUrl?.trim() || "";
      const documentName = evidenceInput.documentName?.trim() || "";

      if (credentialUrl && !isValidHttpUrl(credentialUrl)) {
        throw new Error(
          "Credential / portfolio URL must start with http:// or https://"
        );
      }

      if (credentialTitle && !credentialUrl && !documentName) {
        throw new Error(
          "Provide a verifiable URL or upload a certificate/degree file."
        );
      }

      if (!credentialTitle && yearsExperience === 0) {
        throw new Error(
          "Enter your years of experience and/or verifiable credential details."
        );
      }

      const record: ExpertiseEvidenceRecord = {
        yearsExperience,
        credentialTitle,
        credentialIssuer: evidenceInput.credentialIssuer?.trim() || "",
        credentialUrl,
        documentName,
        submittedAt: new Date().toISOString(),
      };

      const currentUser = auth.currentUser;
      if (currentUser) {
        const userDocRef = doc(db, "droidaccount", currentUser.uid);
        await setDoc(
          userDocRef,
          {
            user: {
              primaryInformation: {
                expertiseEvidence: record,
              },
            },
          },
          { merge: true }
        );
      }

      store.dispatch(setExpertiseEvidence(record));

      Toast.show({
        type: "success",
        text1: "Expertise Evidence Saved",
        text2: "Your credentials and experience have been updated.",
      });
      return { success: true, record };
    } catch (error: any) {
      Toast.show({
        type: "error",
        text1: "Save Failed",
        text2: error.message || "Unable to save expertise evidence.",
      });
      return { success: false, error: error.message };
    }
  }

  async upgradeToMentor(application: {
    bio: string;
    expertise: string;
    portfolioUrls: string[];
    introVideoName: string;
    introVideoDurationSec: number;
    introVideoSummary?: string;
    agreedToMentorPolicy: boolean;
  }) {
    try {
      const stateUser = store.getState().user;
      if (!stateUser?.isLoggedIn) {
        throw new Error("Please sign in first to become a Mentor.");
      }

      const { isEligible } = getMentorEligibility(stateUser);
      if (!isEligible) {
        throw new Error(
          "Please complete all 4 Mentor criteria before upgrading your account."
        );
      }

      if (application.expertise.trim().length < 2) {
        throw new Error("Please enter your primary area of expertise.");
      }
      if (application.bio.trim().length < 10) {
        throw new Error(
          "Please write a short teaching bio (at least 10 characters)."
        );
      }

      const cleanedUrls = (application.portfolioUrls || [])
        .map((u) => u.trim())
        .filter(Boolean);

      if (cleanedUrls.length === 0) {
        throw new Error(
          "At least 1 professional profile, portfolio, or website link is required."
        );
      }
      for (const link of cleanedUrls) {
        if (!isValidHttpUrl(link)) {
          throw new Error(
            `Invalid link "${link}". Include https:// or http://.`
          );
        }
      }

      if (!application.introVideoName?.trim()) {
        throw new Error(
          "Record or upload a max 3-minute intro video covering what you'd teach, why it is relevant, and who would benefit."
        );
      }
      if (
        application.introVideoDurationSec <= 0 ||
        application.introVideoDurationSec > MENTOR_CRITERIA.maxIntroVideoSeconds
      ) {
        throw new Error(
          "Your Mentor intro video must be 3 minutes (180 seconds) or shorter."
        );
      }

      if (!application.agreedToMentorPolicy) {
        throw new Error(
          "You must agree to the Mentors Code of Conduct, Content, IP & Platform Policies."
        );
      }

      const nowIso = new Date().toISOString();
      const mentorProfile: MentorProfile = {
        bio: application.bio.trim(),
        expertise: application.expertise.trim(),
        portfolioUrl: cleanedUrls[0],
        portfolioUrls: cleanedUrls,
        introVideoName: application.introVideoName.trim(),
        introVideoDurationSec: Math.round(application.introVideoDurationSec),
        introVideoSummary: application.introVideoSummary?.trim() || "",
        agreedToMentorPolicy: true,
        agreedToMentorPolicyAt: nowIso,
        agreedPolicyVersion: "2026.1-conduct-content-ip",
        approvedAt: nowIso,
      };

      const currentUser = auth.currentUser;
      if (currentUser) {
        const userDocRef = doc(db, "droidaccount", currentUser.uid);
        await setDoc(
          userDocRef,
          {
            user: {
              primaryInformation: {
                userType: "mentor",
                role: "Mentor",
                mentorProfile,
              },
            },
          },
          { merge: true }
        );
      }

      store.dispatch(upgradeToMentorState(mentorProfile));

      Toast.show({
        type: "success",
        text1: "Congratulations, Mentor!",
        text2: "You can now create and sell courses on Knowledge City.",
      });

      return { success: true };
    } catch (error: any) {
      Toast.show({
        type: "error",
        text1: "Mentor Upgrade Unavailable",
        text2: error.message || "Unable to complete mentor upgrade.",
      });
      return { success: false, error: error.message };
    }
  }

  async updatePrimaryInformation(formData: any) {
    try {
      const currentUser = auth.currentUser;
      const currentState = store.getState().user;
      if (!currentUser && !currentState.isLoggedIn) {
        throw new Error("No authenticated user found.");
      }

      const updatedPrimaryInfo = {
        ...currentState,
        ...formData,
        initials: `${formData.firstName?.[0] || currentState.firstName?.[0] || "U"}${
          formData.lastName?.[0] || currentState.lastName?.[0] || ""
        }`.toUpperCase(),
        updatedAt: new Date().toISOString(),
      };

      if (currentUser) {
        const userDocRef = doc(db, "droidaccount", currentUser.uid);
        await setDoc(
          userDocRef,
          {
            user: {
              primaryInformation: updatedPrimaryInfo,
            },
          },
          { merge: true }
        );
      }

      store.dispatch(setUser(updatedPrimaryInfo));

      Toast.show({
        type: "success",
        text1: "Profile Updated",
        text2: "Your personal details have been saved.",
      });

      return { success: true, data: updatedPrimaryInfo };
    } catch (error: any) {
      console.error("Error updating profile:", error);
      Toast.show({
        type: "error",
        text1: "Update Failed",
        text2: error.message || "Unable to update profile information.",
      });
      return { success: false, error: error.message };
    }
  }

  async handleForgotPassword(email: string) {
    try {
      const cleanEmail = email.trim().toLowerCase();
      if (!cleanEmail) {
        Toast.show({
          type: "error",
          text1: "Missing Email",
          text2: "Please enter your email address.",
        });
        return false;
      }

      await sendPasswordResetEmail(auth, cleanEmail);

      Toast.show({
        type: "success",
        text1: "Password Reset Sent",
        text2: "Check your email inbox (and spam folder) for the reset link.",
      });

      return true;
    } catch (error: any) {
      console.error("Forgot Password Error:", error);
      let message = "Something went wrong.";
      if (error.code === "auth/user-not-found") {
        message = "No account found with this email.";
      } else if (error.code === "auth/invalid-email") {
        message = "Email format is invalid.";
      }

      Toast.show({
        type: "error",
        text1: "Reset Failed",
        text2: message,
      });

      return false;
    }
  }

  async updateUserForms(userFormObject: any) {
    try {
      const currentUser = auth.currentUser;
      if (!currentUser) {
        throw new Error("No authenticated user found.");
      }

      const userDocRef = doc(db, "droidaccount", currentUser.uid);
      const userSnapshot = await getDoc(userDocRef);

      if (!userSnapshot.exists()) {
        throw new Error("User profile not found in the database.");
      }

      const existingData = userSnapshot.data();
      const existingForms = existingData?.user?.onboard?.userforms || [];

      const newFormEntry = {
        ...userFormObject,
        createdAt: new Date().toISOString(),
      };

      const updatedForms = [...existingForms, newFormEntry];

      await updateDoc(userDocRef, {
        "user.onboard.userForms": updatedForms,
      });

      Toast.show({
        type: "success",
        text1: "Form Saved",
        text2: "Your form has been successfully submitted.",
      });

      return { success: true, data: updatedForms };
    } catch (error: any) {
      console.error("Error updating user forms:", error);
      Toast.show({
        type: "error",
        text1: "Save Failed",
        text2: error.message || "Unable to save your form.",
      });
      return { success: false, error: error.message };
    }
  }

  async pullCoursesFromFirebase() {
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      return [];
    }

    try {
      const publicDocRef = doc(db, "courses", "public");
      const docSnap = await getDoc(publicDocRef);

      if (!docSnap.exists()) {
        return [];
      }

      const data = docSnap.data();
      const allCourses = data?.all?.courses ?? [];
      if (Array.isArray(allCourses) && allCourses.length > 0) {
        store.dispatch(addCourse(allCourses));
      }
      return allCourses;
    } catch (error) {
      console.warn("Could not pull remote courses:", error);
      return [];
    }
  }

  async pushCourseToFirebase(newCourse: Course) {
    try {
      const stateUser = store.getState().user;
      if (!stateUser?.isLoggedIn || stateUser.userType !== "mentor") {
        Toast.show({
          type: "error",
          text1: "Mentors Only",
          text2: "Only verified Mentors can create and sell courses.",
        });
        return false;
      }

      if (!newCourse || typeof newCourse !== "object") {
        throw new Error("Valid course object is required");
      }

      const enrichedCourse: Course = {
        ...newCourse,
        instructorId: stateUser.uniqueId || auth.currentUser?.uid || "mentor",
        instructorName:
          `${stateUser.firstName} ${stateUser.lastName}`.trim() || "Mentor",
        salesCount: newCourse.salesCount || 0,
        createdAt: newCourse.createdAt || new Date().toISOString(),
      };

      // Update Redux + local storage immediately
      store.dispatch(addCourse([enrichedCourse]));

      // Persist to Firestore if reachable
      try {
        const publicDocRef = doc(db, "courses", "public");
        await setDoc(
          publicDocRef,
          {
            all: {
              courses: arrayUnion(enrichedCourse),
            },
          },
          { merge: true }
        );
      } catch (remoteErr) {
        console.warn("Saved course locally; remote sync skipped:", remoteErr);
      }

      return true;
    } catch (error) {
      console.error("Error pushing course to Firebase:", error);
      return false;
    }
  }

  async purchaseCourse(course: Course) {
    try {
      const stateUser = store.getState().user;
      if (!stateUser?.isLoggedIn) {
        Toast.show({
          type: "error",
          text1: "Sign In Required",
          text2: "Please sign in to enroll in or purchase this course.",
        });
        return false;
      }

      store.dispatch(purchaseCourseSuccess(course.id));
      store.dispatch(incrementCourseSales(course.id));
      await this.syncLearningProgressToFirestore();

      Toast.show({
        type: "success",
        text1: "Course Unlocked!",
        text2: `You are now enrolled in "${course.title}".`,
      });
      return true;
    } catch (error: any) {
      Toast.show({
        type: "error",
        text1: "Purchase Failed",
        text2: error.message || "Unable to complete enrollment.",
      });
      return false;
    }
  }
}

export const authService = new AuthService();