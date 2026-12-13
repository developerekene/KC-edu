import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  setDoc,
  where,
} from "firebase/firestore";
import { auth, db } from "../../firebase";
import {
  CareerProfile,
  CareerTrackId,
  Course,
  LiveCohortMemberRecord,
  LiveCohortPostRecord,
  OfficeHourBooking,
  PublicMentorDirectoryRecord,
} from "../utils/TypesAndInterface/TypesAndInterface";
import {
  CAREER_TRACKS,
  getDefaultCareerProfile,
} from "../utils/Constants/careerPathways";

export enum FirestoreOperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
}

const VALID_TRACK_IDS = new Set<string>(CAREER_TRACKS.map((t) => t.id));

const FORBIDDEN_PERSIST_KEYS = new Set([
  "password",
  "securityAnswer",
  "accessToken",
  "confirmPassword",
]);

export const sanitizeText = (value: unknown, maxLen = 500): string => {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
};

export const sanitizeUrlValue = (raw?: string): string => {
  if (!raw || typeof raw !== "string") return "";
  const trimmed = raw.trim();
  if (!trimmed) return "";
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString().slice(0, 500);
    }
    return "";
  } catch {
    return "";
  }
};

/**
 * Recursively removes undefined values and sensitive keys (passwords, secrets)
 * so Firestore never receives invalid payloads or sensitive credentials.
 */
export const sanitizeForFirestore = (input: any, depth = 0): any => {
  if (depth > 10 || input === null || input === undefined) return null;
  if (typeof input === "string") return input.slice(0, 8000);
  if (typeof input === "number") return Number.isFinite(input) ? input : 0;
  if (typeof input === "boolean") return input;

  if (Array.isArray(input)) {
    return input
      .filter((item) => item !== undefined)
      .slice(0, 250)
      .map((item) => sanitizeForFirestore(item, depth + 1));
  }

  if (typeof input === "object") {
    const clean: Record<string, any> = {};
    for (const [key, val] of Object.entries(input)) {
      if (val === undefined || FORBIDDEN_PERSIST_KEYS.has(key)) continue;
      clean[key] = sanitizeForFirestore(val, depth + 1);
    }
    return clean;
  }

  return null;
};

const isPermissionDeniedError = (error: unknown): boolean => {
  const code = (error as any)?.code || "";
  const msg = error instanceof Error ? error.message : String(error || "");
  return (
    code === "permission-denied" ||
    msg.includes("Missing or insufficient permissions")
  );
};

export const logFirestoreError = (
  operation: FirestoreOperationType,
  path: string,
  error: unknown,
  uid?: string
) => {
  const errMsg = error instanceof Error ? error.message : String(error);
  const resolvedUid = uid || auth?.currentUser?.uid || "anon";
  console.error(
    `[Firestore ${operation.toUpperCase()}] path=${path} uid=${resolvedUid} error=${errMsg}`
  );
};

export const normalizeTrackId = (raw?: string): CareerTrackId => {
  if (raw && VALID_TRACK_IDS.has(raw)) {
    return raw as CareerTrackId;
  }
  return "frontend-engineering";
};

export const normalizeCareerProfile = (raw?: any): CareerProfile => {
  if (!raw || typeof raw !== "object") {
    return getDefaultCareerProfile("frontend-engineering");
  }
  const trackId = normalizeTrackId(raw.trackId);
  const fallback = getDefaultCareerProfile(trackId);
  const targetYears: 1 | 2 | 3 =
    raw.targetYears === 1 || raw.targetYears === 2 || raw.targetYears === 3
      ? raw.targetYears
      : 3;
  const weeklyHours =
    typeof raw.weeklyStudyGoalHours === "number" &&
    raw.weeklyStudyGoalHours >= 2 &&
    raw.weeklyStudyGoalHours <= 40
      ? Math.round(raw.weeklyStudyGoalHours)
      : 6;

  return {
    trackId,
    currentRoleTitle: sanitizeText(raw.currentRoleTitle, 120) || fallback.currentRoleTitle,
    currentLevel: raw.currentLevel || fallback.currentLevel,
    targetRoleTitle: sanitizeText(raw.targetRoleTitle, 120) || fallback.targetRoleTitle,
    targetLevel: raw.targetLevel || fallback.targetLevel,
    targetYears,
    weeklyStudyGoalHours: weeklyHours,
    careerGoalConfigured: Boolean(raw.careerGoalConfigured ?? raw.updatedAt),
    positioningStatement: sanitizeText(raw.positioningStatement, 400),
    completedPathwayMilestones: Array.isArray(raw.completedPathwayMilestones)
      ? raw.completedPathwayMilestones.filter((x: any) => typeof x === "string")
      : [],
    updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : undefined,
  };
};

/**
 * Strictly whitelists fields allowed to be persisted to `droidaccount/{uid}`.
 * Plaintext passwords, security answers, and transient access tokens are NEVER stored.
 */
export const buildSafeUserDocument = (user: any, uid: string) => {
  const firstName = sanitizeText(user.firstName, 80);
  const lastName = sanitizeText(user.lastName, 80);
  const computedInitials =
    firstName || lastName
      ? `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
      : sanitizeText(user.initials, 4).toUpperCase() || "KC";

  return sanitizeForFirestore({
    uniqueId: uid,
    email: sanitizeText(user.email, 160).toLowerCase(),
    userType: user.userType === "mentor" ? "mentor" : "member",
    firstName,
    lastName,
    middleName: sanitizeText(user.middleName, 80),
    initials: computedInitials,
    dateOfBirth: sanitizeText(user.dateOfBirth, 40),
    gender: sanitizeText(user.gender, 40),
    country: sanitizeText(user.country, 80),
    city: sanitizeText(user.city, 80),
    state: sanitizeText(user.state, 80),
    address: sanitizeText(user.address, 200),
    secondaryEmail: sanitizeText(user.secondaryEmail, 160),
    phone: sanitizeText(user.phone, 40),
    verifiedEmail: Boolean(user.verifiedEmail),
    verifiedPhone: Boolean(user.verifiedPhone),
    kycVerified: Boolean(user.kycVerified),
    kycVerification: user.kycVerification || null,
    expertiseEvidence: user.expertiseEvidence || null,
    mentorProfile: user.mentorProfile || null,
    careerProfile: normalizeCareerProfile(user.careerProfile),
    workExperience: Array.isArray(user.workExperience) ? user.workExperience : [],
    skills: Array.isArray(user.skills)
      ? user.skills.filter((s: any) => typeof s === "string").slice(0, 60)
      : [],
    certifications: Array.isArray(user.certifications)
      ? user.certifications.filter((s: any) => typeof s === "string").slice(0, 40)
      : [],
    enrolledCourses: Array.isArray(user.enrolledCourses) ? user.enrolledCourses : [],
    completedModules:
      user.completedModules && typeof user.completedModules === "object"
        ? user.completedModules
        : {},
    completedCourses: Array.isArray(user.completedCourses) ? user.completedCourses : [],
    passedTests: Array.isArray(user.passedTests) ? user.passedTests : [],
    completedChallenges: Array.isArray(user.completedChallenges)
      ? user.completedChallenges
      : [],
    purchasedCourses: Array.isArray(user.purchasedCourses) ? user.purchasedCourses : [],
    activityDates: Array.isArray(user.activityDates)
      ? Array.from(
          new Set(
            user.activityDates.filter((d: any) => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d))
          )
        ).slice(-120)
      : [],
    officeHourBookings: Array.isArray(user.officeHourBookings)
      ? user.officeHourBookings
      : [],
    quarterlyCheckIns: Array.isArray(user.quarterlyCheckIns)
      ? user.quarterlyCheckIns
      : [],
    diagnosticResult: user.diagnosticResult || null,
    capstoneSubmissions: Array.isArray(user.capstoneSubmissions)
      ? user.capstoneSubmissions
      : [],
    sandboxSolutions:
      user.sandboxSolutions && typeof user.sandboxSolutions === "object"
        ? user.sandboxSolutions
        : {},
    mentorPayouts: Array.isArray(user.mentorPayouts) ? user.mentorPayouts : [],
    cohortMemberships:
      user.cohortMemberships && typeof user.cohortMemberships === "object"
        ? user.cohortMemberships
        : {},
    issuedCertificates: Array.isArray(user.issuedCertificates)
      ? user.issuedCertificates
      : [],
    jobGapAnalyses: Array.isArray(user.jobGapAnalyses) ? user.jobGapAnalyses : [],
    publicPortfolioEnabled:
      typeof user.publicPortfolioEnabled === "boolean"
        ? user.publicPortfolioEnabled
        : true,
    publicPortfolioSlug: sanitizeText(user.publicPortfolioSlug, 80),
    notifications: Array.isArray(user.notifications)
      ? user.notifications.slice(0, 60)
      : [],
    pushNotificationPreferences: user.pushNotificationPreferences || {
      enabled: true,
      permissionStatus: "default",
      pathwayReminders: true,
      mentorAlerts: true,
      courseUpdates: true,
      cohortActivity: true,
    },
    onboard: {
      userForms: Boolean(user.onboard?.userForms ?? user.onboard?.userforms),
      companyForms: Boolean(user.onboard?.companyForms),
      projectForms: Boolean(user.onboard?.projectForms),
      agreementForm: Boolean(user.onboard?.agreementForm),
      hasCompany: Boolean(user.onboard?.hasCompany),
    },
    lastSyncedAt: new Date().toISOString(),
  });
};

/**
 * Safely hydrates a user profile retrieved from Firestore + Firebase Auth,
 * ensuring type safety and never carrying over sensitive or stale fields.
 */
export const hydrateUserDocument = (
  rawDoc: Record<string, any> | null,
  authUser: { uid: string; email?: string | null; emailVerified?: boolean; displayName?: string | null }
) => {
  const data = rawDoc || {};
  const fallbackNames = (authUser.displayName || "").trim().split(/\s+/);
  const firstName = sanitizeText(data.firstName, 80) || fallbackNames[0] || "";
  const lastName =
    sanitizeText(data.lastName, 80) || fallbackNames.slice(1).join(" ") || "";
  const initials =
    firstName || lastName
      ? `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
      : sanitizeText(data.initials, 4).toUpperCase() || "KC";

  return {
    uniqueId: authUser.uid,
    email: sanitizeText(data.email || authUser.email || "", 160).toLowerCase(),
    isLoggedIn: true,
    userType: data.userType === "mentor" ? "mentor" : "member",
    firstName,
    lastName,
    middleName: sanitizeText(data.middleName, 80),
    initials,
    dateOfBirth: sanitizeText(data.dateOfBirth, 40),
    gender: sanitizeText(data.gender, 40),
    country: sanitizeText(data.country, 80),
    city: sanitizeText(data.city, 80),
    state: sanitizeText(data.state, 80),
    address: sanitizeText(data.address, 200),
    secondaryEmail: sanitizeText(data.secondaryEmail, 160),
    phone: sanitizeText(data.phone, 40),
    password: "",
    securityAnswer: "",
    verifiedEmail: Boolean(authUser.emailVerified || data.verifiedEmail),
    verifiedPhone: Boolean(data.verifiedPhone),
    kycVerified: Boolean(data.kycVerified || data.kycVerification?.status === "verified"),
    kycVerification: data.kycVerification || null,
    expertiseEvidence: data.expertiseEvidence || null,
    mentorProfile: data.mentorProfile || null,
    careerProfile: normalizeCareerProfile(data.careerProfile),
    workExperience: Array.isArray(data.workExperience) ? data.workExperience : [],
    skills: Array.isArray(data.skills) ? data.skills : [],
    certifications: Array.isArray(data.certifications) ? data.certifications : [],
    enrolledCourses: Array.isArray(data.enrolledCourses) ? data.enrolledCourses : [],
    completedModules:
      data.completedModules && typeof data.completedModules === "object"
        ? data.completedModules
        : {},
    completedCourses: Array.isArray(data.completedCourses) ? data.completedCourses : [],
    passedTests: Array.isArray(data.passedTests) ? data.passedTests : [],
    completedChallenges: Array.isArray(data.completedChallenges)
      ? data.completedChallenges
      : [],
    purchasedCourses: Array.isArray(data.purchasedCourses) ? data.purchasedCourses : [],
    activityDates: Array.isArray(data.activityDates) ? data.activityDates : [],
    lastSyncedAt: data.lastSyncedAt || new Date().toISOString(),
    officeHourBookings: Array.isArray(data.officeHourBookings)
      ? data.officeHourBookings
      : [],
    quarterlyCheckIns: Array.isArray(data.quarterlyCheckIns)
      ? data.quarterlyCheckIns
      : [],
    diagnosticResult: data.diagnosticResult || null,
    capstoneSubmissions: Array.isArray(data.capstoneSubmissions)
      ? data.capstoneSubmissions
      : [],
    sandboxSolutions:
      data.sandboxSolutions && typeof data.sandboxSolutions === "object"
        ? data.sandboxSolutions
        : {},
    mentorPayouts: Array.isArray(data.mentorPayouts) ? data.mentorPayouts : [],
    cohortMemberships:
      data.cohortMemberships && typeof data.cohortMemberships === "object"
        ? data.cohortMemberships
        : {},
    issuedCertificates: Array.isArray(data.issuedCertificates)
      ? data.issuedCertificates
      : [],
    jobGapAnalyses: Array.isArray(data.jobGapAnalyses) ? data.jobGapAnalyses : [],
    publicPortfolioEnabled:
      typeof data.publicPortfolioEnabled === "boolean"
        ? data.publicPortfolioEnabled
        : true,
    publicPortfolioSlug: sanitizeText(data.publicPortfolioSlug, 80),
    notifications: Array.isArray(data.notifications) ? data.notifications : [],
    pushNotificationPreferences: data.pushNotificationPreferences || {
      enabled: true,
      permissionStatus: "default",
      pathwayReminders: true,
      mentorAlerts: true,
      courseUpdates: true,
      cohortActivity: true,
    },
    onboard: {
      userForms: Boolean(data.onboard?.userForms ?? data.onboard?.userforms),
      companyForms: Boolean(data.onboard?.companyForms),
      projectForms: Boolean(data.onboard?.projectForms),
      agreementForm: Boolean(data.onboard?.agreementForm),
      hasCompany: Boolean(data.onboard?.hasCompany),
    },
  };
};

// ============================================================================
// USER PROFILE REPOSITORY (`droidaccount/{uid}`)
// ============================================================================

export const fetchUserDocument = async (
  uid: string
): Promise<Record<string, any> | null> => {
  const path = `droidaccount/${uid}`;
  try {
    const snap = await getDoc(doc(db, "droidaccount", uid));
    return snap.exists() ? (snap.data() as Record<string, any>) : null;
  } catch (error) {
    logFirestoreError(FirestoreOperationType.GET, path, error, uid);
    throw error;
  }
};

export const saveUserDocument = async (
  uid: string,
  userState: any
): Promise<boolean> => {
  const path = `droidaccount/${uid}`;
  try {
    const safePayload = buildSafeUserDocument(userState, uid);
    await setDoc(doc(db, "droidaccount", uid), safePayload, { merge: true });
    return true;
  } catch (error) {
    logFirestoreError(FirestoreOperationType.WRITE, path, error, uid);
    return false;
  }
};

// ============================================================================
// PUBLIC VERIFIED MENTORS DIRECTORY (`mentors/{uid}`) — ZERO DUMMY MENTORS
// ============================================================================

export const publishMentorDirectoryProfile = async (
  record: PublicMentorDirectoryRecord
): Promise<boolean> => {
  const path = `mentors/${record.uid}`;
  try {
    const clean = sanitizeForFirestore({
      uid: record.uid,
      name: sanitizeText(record.name, 100),
      initials: sanitizeText(record.initials, 4).toUpperCase() || "M",
      title: sanitizeText(record.title, 120),
      expertise: sanitizeText(record.expertise, 200),
      bio: sanitizeText(record.bio, 600),
      trackId: normalizeTrackId(record.trackId),
      rateUsd: Math.max(0, Math.min(500, Number(record.rateUsd) || 0)),
      specialties: (record.specialties || [])
        .map((s) => sanitizeText(s, 60))
        .filter(Boolean)
        .slice(0, 6),
      availableSlots: (record.availableSlots || [])
        .map((s) => sanitizeText(s, 80))
        .filter(Boolean)
        .slice(0, 6),
      coursesCount: Math.max(0, Number(record.coursesCount) || 0),
      updatedAt: new Date().toISOString(),
    });
    await setDoc(doc(db, "mentors", record.uid), clean, { merge: true });
    return true;
  } catch (error) {
    logFirestoreError(FirestoreOperationType.WRITE, path, error, record.uid);
    return false;
  }
};

export const fetchVerifiedMentorsFromFirestore = async (
  trackId?: CareerTrackId
): Promise<PublicMentorDirectoryRecord[]> => {
  const uid = auth?.currentUser?.uid;
  if (!uid) {
    return [];
  }
  const path = "mentors";
  try {
    const ref = collection(db, "mentors");
    const q = trackId
      ? query(ref, where("trackId", "==", trackId), limit(50))
      : query(ref, limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() as any;
      return {
        uid: data.uid || d.id,
        name: sanitizeText(data.name, 100) || "Verified Mentor",
        initials: sanitizeText(data.initials, 4) || "VM",
        title: sanitizeText(data.title, 120) || "Knowledge City Mentor",
        expertise: sanitizeText(data.expertise, 200),
        bio: sanitizeText(data.bio, 600),
        trackId: normalizeTrackId(data.trackId),
        rateUsd: Number(data.rateUsd) || 0,
        specialties: Array.isArray(data.specialties) ? data.specialties : [],
        availableSlots:
          Array.isArray(data.availableSlots) && data.availableSlots.length > 0
            ? data.availableSlots
            : ["Flexible · Schedule via Mentor Message"],
        coursesCount: Number(data.coursesCount) || 0,
        updatedAt: data.updatedAt || "",
      };
    });
  } catch (error) {
    if (isPermissionDeniedError(error)) {
      console.warn(
        `[Firestore LIST] Skipping mentors directory until Firestore rules allow read on '${path}'.`
      );
      return [];
    }
    logFirestoreError(FirestoreOperationType.LIST, path, error, uid);
    return [];
  }
};

// ============================================================================
// OFFICE HOURS BOOKINGS (`bookings/{bookingId}`)
// ============================================================================

export const persistOfficeHourBooking = async (
  booking: OfficeHourBooking,
  memberUid: string
): Promise<boolean> => {
  const path = `bookings/${booking.id}`;
  try {
    await setDoc(
      doc(db, "bookings", booking.id),
      sanitizeForFirestore({
        ...booking,
        memberUid,
      }),
      { merge: true }
    );
    return true;
  } catch (error) {
    logFirestoreError(FirestoreOperationType.CREATE, path, error, memberUid);
    return false;
  }
};

// ============================================================================
// LIVE STUDY COHORTS & GUILDS (`cohorts/{cohortId}/members` & `posts`)
// ============================================================================

export const fetchLiveCohortActivity = async (
  cohortId: string
): Promise<{
  members: LiveCohortMemberRecord[];
  posts: LiveCohortPostRecord[];
}> => {
  const uid = auth?.currentUser?.uid;
  if (!uid) {
    return { members: [], posts: [] };
  }
  try {
    const [membersSnap, postsSnap] = await Promise.all([
      getDocs(query(collection(db, "cohorts", cohortId, "members"), limit(50))),
      getDocs(
        query(
          collection(db, "cohorts", cohortId, "posts"),
          orderBy("createdAt", "desc"),
          limit(40)
        )
      ),
    ]);

    const members: LiveCohortMemberRecord[] = membersSnap.docs
      .map((d) => {
        const data = d.data() as any;
        return {
          uid: data.uid || d.id,
          name: sanitizeText(data.name, 80) || "Member",
          role: sanitizeText(data.role, 80) || "Member",
          completedSprints: Number(data.completedSprints) || 0,
          xp: Number(data.xp) || 0,
          updatedAt: data.updatedAt || "",
        };
      })
      .sort((a, b) => b.xp - a.xp);

    const posts: LiveCohortPostRecord[] = postsSnap.docs.map((d) => {
      const data = d.data() as any;
      return {
        id: data.id || d.id,
        uid: data.uid || "",
        author: sanitizeText(data.author, 80) || "Member",
        role: sanitizeText(data.role, 80) || "Member",
        message: sanitizeText(data.message, 600),
        createdAt: data.createdAt || new Date().toISOString(),
      };
    });

    return { members, posts };
  } catch (error) {
    if (isPermissionDeniedError(error)) {
      console.warn(
        `[Firestore LIST] Skipping cohorts/${cohortId} until Firestore rules allow read.`
      );
      return { members: [], posts: [] };
    }
    logFirestoreError(
      FirestoreOperationType.LIST,
      `cohorts/${cohortId}`,
      error,
      uid
    );
    return { members: [], posts: [] };
  }
};

export const upsertCohortMemberRecord = async (
  cohortId: string,
  member: LiveCohortMemberRecord
): Promise<boolean> => {
  const path = `cohorts/${cohortId}/members/${member.uid}`;
  try {
    await setDoc(
      doc(db, "cohorts", cohortId, "members", member.uid),
      sanitizeForFirestore(member),
      { merge: true }
    );
    return true;
  } catch (error) {
    logFirestoreError(FirestoreOperationType.WRITE, path, error, member.uid);
    return false;
  }
};

export const publishCohortCheckInPost = async (
  cohortId: string,
  post: LiveCohortPostRecord
): Promise<boolean> => {
  const path = `cohorts/${cohortId}/posts/${post.id}`;
  try {
    await setDoc(
      doc(db, "cohorts", cohortId, "posts", post.id),
      sanitizeForFirestore(post)
    );
    return true;
  } catch (error) {
    logFirestoreError(FirestoreOperationType.CREATE, path, error, post.uid);
    return false;
  }
};

// ============================================================================
// MENTOR-PUBLISHED COURSES (`courses/{courseId}` + legacy `courses/public`)
// ============================================================================

export const fetchPublishedCoursesFromFirestore = async (): Promise<Course[]> => {
  try {
    const snap = await getDocs(collection(db, "courses"));
    const byId = new Map<string, Course>();

    snap.docs.forEach((docSnap) => {
      const data = docSnap.data() as any;
      // Backwards-compatible support for legacy `courses/public` array doc
      if (docSnap.id === "public" && Array.isArray(data.courses)) {
        data.courses.forEach((c: Course) => {
          if (c?.id) byId.set(c.id, c);
        });
      } else if (data?.id && data?.title) {
        byId.set(data.id, data as Course);
      }
    });

    return Array.from(byId.values());
  } catch (error) {
    if (isPermissionDeniedError(error)) {
      console.warn(
        "[Firestore LIST] Using built-in course catalog until Firestore rules allow reading 'courses'."
      );
      return [];
    }
    logFirestoreError(FirestoreOperationType.LIST, "courses", error);
    return [];
  }
};

export const saveCourseToFirestore = async (
  course: Course,
  instructorUid: string
): Promise<boolean> => {
  const path = `courses/${course.id}`;
  try {
    await setDoc(
      doc(db, "courses", course.id),
      sanitizeForFirestore({
        ...course,
        instructorId: instructorUid,
        updatedAt: new Date().toISOString(),
      }),
      { merge: true }
    );
    return true;
  } catch (error) {
    logFirestoreError(FirestoreOperationType.WRITE, path, error, instructorUid);
    return false;
  }
};

// ============================================================================
// BACKPACK LIVE SESSIONS (`backpack_sessions/{sessionId}` & `messages`)
// ============================================================================

export interface BackpackLiveSessionRecord {
  id: string;
  hostUid: string;
  hostName: string;
  hostInitials: string;
  hostRole: string;
  title: string;
  topic: string;
  isScreenSharing: boolean;
  isVideoEnabled: boolean;
  isAudioEnabled: boolean;
  status: "live" | "ended";
  startedAt: string;
  endedAt?: string;
}

export interface BackpackChatMessageRecord {
  id: string;
  sessionId: string;
  uid: string;
  author: string;
  initials: string;
  text: string;
  createdAt: string;
}

export const fetchActiveBackpackSessions = async (): Promise<
  BackpackLiveSessionRecord[]
> => {
  const uid = auth?.currentUser?.uid;
  if (!uid) {
    return [];
  }
  const path = "backpack_sessions";
  try {
    const snap = await getDocs(
      query(
        collection(db, "backpack_sessions"),
        where("status", "==", "live"),
        limit(30)
      )
    );
    return snap.docs
      .map((d) => {
        const data = d.data() as any;
        return {
          id: data.id || d.id,
          hostUid: data.hostUid || "",
          hostName: sanitizeText(data.hostName, 80) || "Host",
          hostInitials: sanitizeText(data.hostInitials, 4) || "KC",
          hostRole: sanitizeText(data.hostRole, 80) || "Member",
          title: sanitizeText(data.title, 140) || "Live Backpack Talk",
          topic: sanitizeText(data.topic, 60) || "Tech Talk",
          isScreenSharing: Boolean(data.isScreenSharing),
          isVideoEnabled: Boolean(data.isVideoEnabled),
          isAudioEnabled: Boolean(data.isAudioEnabled),
          status: data.status === "ended" ? "ended" : "live",
          startedAt: data.startedAt || new Date().toISOString(),
          endedAt: data.endedAt,
        } as BackpackLiveSessionRecord;
      })
      .sort((a, b) => (b.startedAt || "").localeCompare(a.startedAt || ""));
  } catch (error) {
    if (isPermissionDeniedError(error)) {
      console.warn(
        `[Firestore LIST] Skipping '${path}' until Firestore rules allow read.`
      );
      return [];
    }
    logFirestoreError(FirestoreOperationType.LIST, path, error, uid);
    return [];
  }
};

export const upsertBackpackSession = async (
  session: BackpackLiveSessionRecord
): Promise<boolean> => {
  const uid = auth?.currentUser?.uid;
  if (!uid) return false;
  const path = `backpack_sessions/${session.id}`;
  try {
    await setDoc(
      doc(db, "backpack_sessions", session.id),
      sanitizeForFirestore({
        ...session,
        hostUid: uid,
      }),
      { merge: true }
    );
    return true;
  } catch (error) {
    if (isPermissionDeniedError(error)) {
      console.warn(
        `[Firestore WRITE] Running Backpack Live locally until rules allow '${path}'.`
      );
      return false;
    }
    logFirestoreError(FirestoreOperationType.WRITE, path, error, uid);
    return false;
  }
};

export const fetchBackpackChatMessages = async (
  sessionId: string
): Promise<BackpackChatMessageRecord[]> => {
  const uid = auth?.currentUser?.uid;
  if (!uid || !sessionId) return [];
  const path = `backpack_sessions/${sessionId}/messages`;
  try {
    const snap = await getDocs(
      query(
        collection(db, "backpack_sessions", sessionId, "messages"),
        orderBy("createdAt", "asc"),
        limit(60)
      )
    );
    return snap.docs.map((d) => {
      const data = d.data() as any;
      return {
        id: data.id || d.id,
        sessionId,
        uid: data.uid || "",
        author: sanitizeText(data.author, 80) || "Member",
        initials: sanitizeText(data.initials, 4) || "KC",
        text: sanitizeText(data.text, 500),
        createdAt: data.createdAt || new Date().toISOString(),
      };
    });
  } catch (error) {
    if (isPermissionDeniedError(error)) {
      return [];
    }
    logFirestoreError(FirestoreOperationType.LIST, path, error, uid);
    return [];
  }
};

export const postBackpackChatMessage = async (
  sessionId: string,
  message: BackpackChatMessageRecord
): Promise<boolean> => {
  const uid = auth?.currentUser?.uid;
  if (!uid || !sessionId) return false;
  const path = `backpack_sessions/${sessionId}/messages/${message.id}`;
  try {
    await setDoc(
      doc(db, "backpack_sessions", sessionId, "messages", message.id),
      sanitizeForFirestore({
        ...message,
        uid,
      })
    );
    return true;
  } catch (error) {
    if (isPermissionDeniedError(error)) {
      return false;
    }
    logFirestoreError(FirestoreOperationType.CREATE, path, error, uid);
    return false;
  }
};

