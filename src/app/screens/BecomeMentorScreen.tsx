import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import Toast from "react-native-toast-message";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";
import {
  authService,
  getMentorEligibility,
  MENTOR_CRITERIA,
} from "../redux/configration/auth.service";
import {
  pickDocumentFile,
  SelectedVideoResult,
} from "../utils/mentorMediaHelper";
import { MentorVideoPitchBox } from "../utils/MentorVideoPitchBox";
import { MentorAnalyticsWallet } from "../components/career";

const ID_TYPES: Array<"Passport" | "National ID" | "Driver's License"> = [
  "Passport",
  "National ID",
  "Driver's License",
];

const BecomeMentorScreen: React.FC<any> = ({ navigation }) => {
  const user = useSelector((state: RootState) => state.user);
  const allCourses = useSelector((state: RootState) => state.courses);

  // Mentor Application Form State
  const [expertise, setExpertise] = useState(
    user.mentorProfile?.expertise || ""
  );
  const [bio, setBio] = useState(user.mentorProfile?.bio || "");
  const [portfolioUrls, setPortfolioUrls] = useState<string[]>(
    user.mentorProfile?.portfolioUrls?.length
      ? user.mentorProfile.portfolioUrls
      : user.mentorProfile?.portfolioUrl
        ? [user.mentorProfile.portfolioUrl]
        : [""]
  );
  const [introVideo, setIntroVideo] = useState<SelectedVideoResult | null>(
    user.mentorProfile?.introVideoName
      ? {
          name: user.mentorProfile.introVideoName,
          durationSec: user.mentorProfile.introVideoDurationSec || 60,
          source: "upload",
        }
      : null
  );
  const [agreedToPolicy, setAgreedToPolicy] = useState(
    Boolean(user.mentorProfile?.agreedToMentorPolicy)
  );
  const [submitting, setSubmitting] = useState(false);

  // KYC Modal State
  const [kycModalVisible, setKycModalVisible] = useState(false);
  const [kycFullName, setKycFullName] = useState(
    user.kycVerification?.fullName ||
      `${user.firstName || ""} ${user.lastName || ""}`.trim()
  );
  const [kycIdType, setKycIdType] = useState<
    "Passport" | "National ID" | "Driver's License"
  >(user.kycVerification?.idType || "National ID");
  const [kycIdNumber, setKycIdNumber] = useState("");
  const [kycCountry, setKycCountry] = useState(
    user.kycVerification?.country || user.country || ""
  );
  const [kycDocName, setKycDocName] = useState(
    user.kycVerification?.documentName || ""
  );
  const [kycSubmitting, setKycSubmitting] = useState(false);

  // Expertise Evidence Modal State
  const [evidenceModalVisible, setEvidenceModalVisible] = useState(false);
  const [yearsExperience, setYearsExperience] = useState(
    user.expertiseEvidence?.yearsExperience !== undefined
      ? String(user.expertiseEvidence.yearsExperience)
      : ""
  );
  const [credentialTitle, setCredentialTitle] = useState(
    user.expertiseEvidence?.credentialTitle || ""
  );
  const [credentialIssuer, setCredentialIssuer] = useState(
    user.expertiseEvidence?.credentialIssuer || ""
  );
  const [credentialUrl, setCredentialUrl] = useState(
    user.expertiseEvidence?.credentialUrl || ""
  );
  const [credentialDocName, setCredentialDocName] = useState(
    user.expertiseEvidence?.documentName || ""
  );
  const [evidenceSubmitting, setEvidenceSubmitting] = useState(false);

  // Policy Modal State
  const [policyModalVisible, setPolicyModalVisible] = useState(false);
  const [checkingEmail, setCheckingEmail] = useState(false);

  const isMentor = user.isLoggedIn && user.userType === "mentor";
  const { criteria, metCount, totalCount, isEligible } =
    getMentorEligibility(user);
  const progressPct = Math.round((metCount / totalCount) * 100);

  const mentorCourses = allCourses.filter(
    (c) => c.instructorId && c.instructorId === user.uniqueId
  );
  const totalSales = mentorCourses.reduce(
    (sum, c) => sum + (c.salesCount || 0),
    0
  );
  const totalRevenue = mentorCourses.reduce(
    (sum, c) => sum + (c.salesCount || 0) * (c.price || 0),
    0
  );

  const handleCheckEmail = async () => {
    setCheckingEmail(true);
    await authService.resendAndRefreshEmailVerification();
    setCheckingEmail(false);
  };

  const handlePickKycDoc = async () => {
    const file = await pickDocumentFile("image/*,.pdf");
    if (file) {
      setKycDocName(file.name);
      Toast.show({
        type: "success",
        text1: "Document Attached",
        text2: file.name,
      });
    } else if (Platform.OS !== "web") {
      setKycDocName(`id-document-${Date.now()}.pdf`);
    }
  };

  const handlePickCredentialDoc = async () => {
    const file = await pickDocumentFile("image/*,.pdf");
    if (file) {
      setCredentialDocName(file.name);
      Toast.show({
        type: "success",
        text1: "Certificate Attached",
        text2: file.name,
      });
    } else if (Platform.OS !== "web") {
      setCredentialDocName(`credential-${Date.now()}.pdf`);
    }
  };

  const handleSubmitKyc = async () => {
    setKycSubmitting(true);
    const res = await authService.submitKycVerification({
      fullName: kycFullName,
      idType: kycIdType,
      idNumber: kycIdNumber,
      country: kycCountry,
      documentName: kycDocName,
    });
    setKycSubmitting(false);
    if (res.success) {
      setKycModalVisible(false);
    }
  };

  const handleSubmitEvidence = async () => {
    setEvidenceSubmitting(true);
    const parsedYears = yearsExperience.trim() ? Number(yearsExperience) : 0;
    const res = await authService.submitExpertiseEvidence({
      yearsExperience: parsedYears,
      credentialTitle,
      credentialIssuer,
      credentialUrl,
      documentName: credentialDocName,
    });
    setEvidenceSubmitting(false);
    if (res.success) {
      setEvidenceModalVisible(false);
    }
  };

  const handleLinkChange = (idx: number, text: string) => {
    setPortfolioUrls((prev) => prev.map((item, i) => (i === idx ? text : item)));
  };

  const handleAddLink = () => {
    setPortfolioUrls((prev) => [...prev, ""]);
  };

  const handleRemoveLink = (idx: number) => {
    setPortfolioUrls((prev) =>
      prev.length <= 1 ? prev : prev.filter((_, i) => i !== idx)
    );
  };

  const handleUpgrade = async () => {
    setSubmitting(true);
    const res = await authService.upgradeToMentor({
      expertise,
      bio,
      portfolioUrls,
      introVideoName: introVideo?.name || "",
      introVideoDurationSec: introVideo?.durationSec || 0,
      agreedToMentorPolicy: agreedToPolicy,
    });
    setSubmitting(false);
    if (res.success) {
      navigation.navigate("CreateCoursePage");
    }
  };

  const renderCriterionActions = (item: (typeof criteria)[number]) => {
    if (item.id === "account") {
      if (!user.isLoggedIn) {
        return (
          <TouchableOpacity
            style={styles.criteriaBtn}
            onPress={() => navigation.navigate("LoginScreen")}
          >
            <Text style={styles.criteriaBtnText}>Sign In / Join →</Text>
          </TouchableOpacity>
        );
      }

      const details = item.details as {
        profileComplete: boolean;
        missingFields: string[];
        emailVerified: boolean;
      };

      return (
        <View style={{ marginTop: 10, gap: 6 }}>
          <View style={styles.subChecklist}>
            <Text style={styles.subCheckText}>
              {details.profileComplete ? "✓" : "○"} Profile Complete
              {!details.profileComplete && details.missingFields.length > 0
                ? ` (Add: ${details.missingFields.join(", ")})`
                : ""}
            </Text>
            <Text style={styles.subCheckText}>
              {details.emailVerified ? "✓" : "○"} Email Verified
            </Text>
          </View>
          <View style={styles.actionRow}>
            {!details.profileComplete && (
              <TouchableOpacity
                style={styles.criteriaBtn}
                onPress={() => navigation.navigate("ProfileScreen")}
              >
                <Text style={styles.criteriaBtnText}>Complete Profile →</Text>
              </TouchableOpacity>
            )}
            {!details.emailVerified && (
              <TouchableOpacity
                style={styles.criteriaBtn}
                onPress={handleCheckEmail}
                disabled={checkingEmail}
              >
                <Text style={styles.criteriaBtnText}>
                  {checkingEmail ? "Checking..." : "Verify / Refresh Email →"}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      );
    }

    if (item.id === "kyc") {
      if (item.met) {
        return user.kycVerification ? (
          <Text style={styles.metMetaText}>
            {user.kycVerification.idType} ending in{" "}
            {user.kycVerification.idNumberLast4} · {user.kycVerification.country}
          </Text>
        ) : null;
      }

      return (
        <TouchableOpacity
          style={styles.criteriaBtn}
          onPress={() => {
            if (!user.isLoggedIn) {
              navigation.navigate("LoginScreen");
            } else {
              setKycModalVisible(true);
            }
          }}
        >
          <Text style={styles.criteriaBtnText}>
            {user.isLoggedIn ? "Complete KYC Verification →" : "Sign In First →"}
          </Text>
        </TouchableOpacity>
      );
    }

    if (item.id === "mastery") {
      const details = item.details as {
        coursesDone: number;
        qualifiedTests: number;
        challengesDone: number;
      };

      return (
        <View style={{ marginTop: 10, gap: 8 }}>
          <View style={styles.trackGrid}>
            <View
              style={[
                styles.trackPill,
                details.coursesDone >= 3 && styles.trackPillMet,
              ]}
            >
              <Text style={styles.trackPillText}>
                Courses: {details.coursesDone}/3
              </Text>
            </View>
            <View
              style={[
                styles.trackPill,
                details.qualifiedTests >= 3 && styles.trackPillMet,
              ]}
            >
              <Text style={styles.trackPillText}>
                Tests ≥70%: {details.qualifiedTests}/3
              </Text>
            </View>
            <View
              style={[
                styles.trackPill,
                details.challengesDone >= 3 && styles.trackPillMet,
              ]}
            >
              <Text style={styles.trackPillText}>
                Challenges: {details.challengesDone}/3
              </Text>
            </View>
          </View>

          {!item.met && (
            <View style={styles.actionRow}>
              <TouchableOpacity
                style={styles.criteriaBtn}
                onPress={() => navigation.navigate("CoursesCentralPage")}
              >
                <Text style={styles.criteriaBtnText}>Courses →</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.criteriaBtn}
                onPress={() => navigation.navigate("ReflectionsCentralPage")}
              >
                <Text style={styles.criteriaBtnText}>Reflections →</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.criteriaBtn}
                onPress={() => navigation.navigate("ChallengeCentralPage")}
              >
                <Text style={styles.criteriaBtnText}>Challenges →</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      );
    }

    if (item.id === "expertise") {
      const details = item.details as {
        yearsExp: number;
        hasExtCredential: boolean;
        appCertsCount: number;
        appPortfolioCount: number;
      };

      return (
        <View style={{ marginTop: 10, gap: 8 }}>
          <View style={styles.subChecklist}>
            <Text style={styles.subCheckText}>
              External: {details.hasExtCredential ? "Credential added" : "None"}{" "}
              · {details.yearsExp} yr(s) experience
            </Text>
            <Text style={styles.subCheckText}>
              In-App: {details.appCertsCount} cert(s)/completed course(s) ·{" "}
              {details.appPortfolioCount} portfolio challenge(s)
            </Text>
          </View>

          <View style={styles.actionRow}>
            <TouchableOpacity
              style={styles.criteriaBtn}
              onPress={() => {
                if (!user.isLoggedIn) {
                  navigation.navigate("LoginScreen");
                } else {
                  setEvidenceModalVisible(true);
                }
              }}
            >
              <Text style={styles.criteriaBtnText}>
                {user.isLoggedIn
                  ? details.hasExtCredential || details.yearsExp > 0
                    ? "Update Evidence →"
                    : "Submit Expertise Evidence →"
                  : "Sign In First →"}
              </Text>
            </TouchableOpacity>
            {!item.met && (
              <TouchableOpacity
                style={styles.criteriaBtn}
                onPress={() => navigation.navigate("CoursesCentralPage")}
              >
                <Text style={styles.criteriaBtnText}>Earn In-App →</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      );
    }

    return null;
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {isMentor ? "Mentor Studio" : "Become a Mentor"}
        </Text>
        <View style={{ width: 48 }} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: 80 }}
        showsVerticalScrollIndicator={false}
      >
        {isMentor ? (
          <>
            <View style={styles.mentorHero}>
              <View style={styles.rolePill}>
                <Text style={styles.rolePillText}>VERIFIED MENTOR</Text>
              </View>
              <Text style={styles.heroTitle}>
                Welcome, {user.firstName || "Mentor"}!
              </Text>
              <Text style={styles.heroSubtitle}>
                You can create, publish, and sell interactive courses to
                Knowledge City Members.
              </Text>

              <View style={styles.statsGrid}>
                <View style={styles.statBox}>
                  <Text style={styles.statValue}>{mentorCourses.length}</Text>
                  <Text style={styles.statLabel}>Courses</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statValue}>{totalSales}</Text>
                  <Text style={styles.statLabel}>Enrollments</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statValue}>
                    ${totalRevenue.toFixed(2)}
                  </Text>
                  <Text style={styles.statLabel}>Revenue</Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.primaryBtn}
                onPress={() => navigation.navigate("CreateCoursePage")}
              >
                <Text style={styles.primaryBtnText}>
                  + Create & Sell New Course
                </Text>
              </TouchableOpacity>
            </View>

            <MentorAnalyticsWallet
              onOpenCreateCourse={() => navigation.navigate("CreateCoursePage")}
            />

            {user.mentorProfile && (
              <View style={styles.card}>
                <Text style={styles.sectionTitle}>Mentor Profile</Text>
                <Text style={styles.label}>Expertise</Text>
                <Text style={styles.bodyText}>
                  {user.mentorProfile.expertise}
                </Text>
                <Text style={[styles.label, { marginTop: 12 }]}>Bio</Text>
                <Text style={styles.bodyText}>{user.mentorProfile.bio}</Text>

                {(user.mentorProfile.portfolioUrls?.length ||
                  user.mentorProfile.portfolioUrl) && (
                  <>
                    <Text style={[styles.label, { marginTop: 12 }]}>
                      Professional Profiles & Portfolio Links
                    </Text>
                    {(user.mentorProfile.portfolioUrls?.length
                      ? user.mentorProfile.portfolioUrls
                      : [user.mentorProfile.portfolioUrl || ""]
                    )
                      .filter(Boolean)
                      .map((url, idx) => (
                        <Text key={idx} style={styles.linkText}>
                          • {url}
                        </Text>
                      ))}
                  </>
                )}

                {user.mentorProfile.introVideoName && (
                  <>
                    <Text style={[styles.label, { marginTop: 12 }]}>
                      Intro Pitch Video
                    </Text>
                    <Text style={styles.bodyText}>
                      {user.mentorProfile.introVideoName} (
                      {user.mentorProfile.introVideoDurationSec}s)
                    </Text>
                  </>
                )}

                <TouchableOpacity
                  style={styles.reviewPoliciesBtn}
                  onPress={() => setPolicyModalVisible(true)}
                >
                  <Ionicons
                    name="document-text-outline"
                    size={16}
                    color="#1D4ED8"
                  />
                  <Text style={styles.reviewPoliciesText}>
                    Review Mentor Policies (Conduct, Content & IP)
                  </Text>
                </TouchableOpacity>
              </View>
            )}

            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Your Published Courses</Text>
              {mentorCourses.length === 0 ? (
                <Text style={styles.mutedText}>
                  You haven’t published a course yet. Tap “Create & Sell New
                  Course” above to launch your first course.
                </Text>
              ) : (
                mentorCourses.map((course) => (
                  <TouchableOpacity
                    key={course.id}
                    style={styles.courseRow}
                    onPress={() =>
                      navigation.navigate("CourseDescription", { course })
                    }
                  >
                    <View style={{ flex: 1 }}>
                      <Text style={styles.courseTitle}>{course.title}</Text>
                      <Text style={styles.courseMeta}>
                        {course.level} ·{" "}
                        {course.price && course.price > 0
                          ? `$${course.price.toFixed(2)}`
                          : "Free"}{" "}
                        · {course.salesCount || 0} enrolled
                      </Text>
                    </View>
                    <Ionicons name="arrow-forward" size={18} color="#2563EB" />
                  </TouchableOpacity>
                ))
              )}
            </View>
          </>
        ) : (
          <>
            <View style={styles.memberHero}>
              <View style={styles.memberBadge}>
                <Text style={styles.memberBadgeText}>
                  CURRENT ROLE: {user.isLoggedIn ? "MEMBER" : "GUEST"}
                </Text>
              </View>
              <Text style={styles.heroTitle}>Become a Knowledge City Mentor</Text>
              <Text style={styles.heroSubtitle}>
                Every master starts as a learner and the greatest masters are
                forever learners. Join as a member and start your journey to
                Grand Mentor status. Complete the 4 criteria below to unlock
                course creation and sell courses on Knowledge City.
              </Text>

              <View style={styles.progressWrap}>
                <View style={styles.progressBarBg}>
                  <View
                    style={[
                      styles.progressBarFill,
                      { width: `${progressPct}%` as any },
                    ]}
                  />
                </View>
                <Text style={styles.progressText}>
                  {metCount} of {totalCount} Criteria Fulfilled ({progressPct}%)
                </Text>
              </View>
            </View>

            <Text style={styles.sectionTitle}>Mentor Qualification Criteria</Text>
            {criteria.map((item) => (
              <View
                key={item.id}
                style={[
                  styles.criteriaCard,
                  item.met && styles.criteriaCardMet,
                ]}
              >
                <View style={styles.criteriaHeader}>
                  <Ionicons
                    name={
                      item.met
                        ? "checkmark-circle"
                        : "checkmark-circle-outline"
                    }
                    size={22}
                    color={item.met ? "#16A34A" : "#94A3B8"}
                  />
                  <View style={{ flex: 1, marginLeft: 10 }}>
                    <Text style={styles.criteriaTitle}>{item.title}</Text>
                    <Text style={styles.criteriaDesc}>{item.description}</Text>
                  </View>
                  <Text
                    style={[
                      styles.criteriaStatus,
                      item.met ? styles.statusMet : styles.statusPending,
                    ]}
                  >
                    {item.progressLabel}
                  </Text>
                </View>

                {renderCriterionActions(item)}
              </View>
            ))}

            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Mentor Application</Text>
              <Text style={styles.mutedText}>
                {isEligible
                  ? "All 4 criteria fulfilled! Complete your teaching profile, intro video, links, and policy agreement below to become a Mentor."
                  : "Complete all 4 criteria above to unlock submission of your Mentor application."}
              </Text>

              <Text style={styles.inputLabel}>Primary Expertise *</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., Web Development, JavaScript, Critical Thinking"
                value={expertise}
                onChangeText={setExpertise}
              />

              <Text style={styles.inputLabel}>Teaching Bio *</Text>
              <TextInput
                style={[styles.input, { height: 90 }]}
                placeholder="Tell Members what you teach and your experience..."
                multiline
                value={bio}
                onChangeText={setBio}
              />

              <Text style={styles.inputLabel}>
                Professional Profile / Portfolio / Website Links (Required) *
              </Text>
              <Text style={styles.fieldHelper}>
                Add at least 1 valid profile, portfolio, GitHub, LinkedIn, or
                personal website link.
              </Text>
              {portfolioUrls.map((link, idx) => (
                <View key={idx} style={styles.linkRow}>
                  <TextInput
                    style={[styles.input, { flex: 1 }]}
                    placeholder="https://linkedin.com/in/... or https://yourportfolio.com"
                    autoCapitalize="none"
                    value={link}
                    onChangeText={(txt: string) => handleLinkChange(idx, txt)}
                  />
                  {portfolioUrls.length > 1 && (
                    <TouchableOpacity
                      style={styles.removeLinkBtn}
                      onPress={() => handleRemoveLink(idx)}
                    >
                      <Ionicons
                        name="trash-outline"
                        size={18}
                        color="#EF4444"
                      />
                    </TouchableOpacity>
                  )}
                </View>
              ))}
              <TouchableOpacity
                style={styles.addLinkBtn}
                onPress={handleAddLink}
              >
                <Ionicons name="add-circle-outline" size={16} color="#2563EB" />
                <Text style={styles.addLinkText}>
                  Add Another Professional Link
                </Text>
              </TouchableOpacity>

              <Text style={styles.inputLabel}>
                Intro Video Recording (Max 3 Minutes) *
              </Text>
              <MentorVideoPitchBox
                value={introVideo}
                onChange={setIntroVideo}
                maxSeconds={MENTOR_CRITERIA.maxIntroVideoSeconds}
              />

              <View style={styles.policyRow}>
                <TouchableOpacity
                  style={styles.checkboxHitArea}
                  onPress={() => setAgreedToPolicy((prev) => !prev)}
                >
                  <Ionicons
                    name={agreedToPolicy ? "checkbox" : "square-outline"}
                    size={22}
                    color={agreedToPolicy ? "#2563EB" : "#64748B"}
                  />
                  <Text style={styles.policyText}>
                    I agree to the Knowledge City{" "}
                    <Text
                      style={styles.policyLink}
                      onPress={() => setPolicyModalVisible(true)}
                    >
                      Mentors Code of Conduct, Content, IP & Platform Policies
                    </Text>
                    . *
                  </Text>
                </TouchableOpacity>
                <Text style={styles.policyCoverageHint}>
                  Includes Conduct, Content Quality, Intellectual Property (IP)
                  Ownership & Licensing, Payouts/Refunds, and Privacy.
                </Text>
              </View>

              <TouchableOpacity
                style={[
                  styles.primaryBtn,
                  (!isEligible || submitting) && { opacity: 0.55 },
                ]}
                disabled={!isEligible || submitting}
                onPress={handleUpgrade}
              >
                <Text style={styles.primaryBtnText}>
                  {submitting
                    ? "Upgrading Account..."
                    : isEligible
                      ? "Submit Mentor Application"
                      : `Complete ${totalCount - metCount} More Criteria`}
                </Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </ScrollView>

      {/* KYC VERIFICATION MODAL */}
      <Modal
        visible={kycModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setKycModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Complete Verified KYC</Text>
              <TouchableOpacity onPress={() => setKycModalVisible(false)}>
                <Ionicons name="close" size={22} color="#334155" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.modalSubtitle}>
                Verify your legal identity to keep Knowledge City trusted for
                learners. Only the last 4 ID characters are stored.
              </Text>

              <Text style={styles.inputLabel}>Full Legal Name *</Text>
              <TextInput
                style={styles.input}
                placeholder="Name as shown on government ID"
                value={kycFullName}
                onChangeText={setKycFullName}
              />

              <Text style={styles.inputLabel}>Issuing Country *</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., United States, Nigeria, United Kingdom"
                value={kycCountry}
                onChangeText={setKycCountry}
              />

              <Text style={styles.inputLabel}>Government ID Type *</Text>
              <View style={styles.pillChoiceRow}>
                {ID_TYPES.map((type) => (
                  <TouchableOpacity
                    key={type}
                    style={[
                      styles.pillChoice,
                      kycIdType === type && styles.pillChoiceActive,
                    ]}
                    onPress={() => setKycIdType(type)}
                  >
                    <Text
                      style={[
                        styles.pillChoiceText,
                        kycIdType === type && styles.pillChoiceTextActive,
                      ]}
                    >
                      {type}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.inputLabel}>ID Number *</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter ID / Passport number"
                value={kycIdNumber}
                onChangeText={setKycIdNumber}
              />

              <Text style={styles.inputLabel}>
                Government ID Scan / Photo *
              </Text>
              <TouchableOpacity
                style={styles.fileBtn}
                onPress={handlePickKycDoc}
              >
                <Ionicons name="document-attach-outline" size={18} color="#1D4ED8" />
                <Text style={styles.fileBtnText}>
                  {kycDocName
                    ? `Attached: ${kycDocName}`
                    : "Upload Government ID (PDF / Image)"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.primaryBtn, kycSubmitting && { opacity: 0.6 }]}
                disabled={kycSubmitting}
                onPress={handleSubmitKyc}
              >
                <Text style={styles.primaryBtnText}>
                  {kycSubmitting ? "Verifying KYC..." : "Verify & Save KYC"}
                </Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* EXPERTISE EVIDENCE MODAL */}
      <Modal
        visible={evidenceModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setEvidenceModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Verifiable Expertise</Text>
              <TouchableOpacity
                onPress={() => setEvidenceModalVisible(false)}
              >
                <Ionicons name="close" size={22} color="#334155" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.modalSubtitle}>
                Submit verifiable certifications, degrees, or external portfolios
                plus experience — or combine them with your in-app Knowledge
                City certifications & challenges.
              </Text>

              <View style={styles.inAppSummaryBox}>
                <Text style={styles.inAppSummaryTitle}>
                  Current In-App Progress (Supplements External Evidence)
                </Text>
                <Text style={styles.inAppSummaryText}>
                  • Completed Courses: {user.completedCourses?.length || 0} ·
                  Certifications: {user.certifications?.length || 0}
                </Text>
                <Text style={styles.inAppSummaryText}>
                  • Portfolio Challenges Solved:{" "}
                  {user.completedChallenges?.length || 0}
                </Text>
              </View>

              <Text style={styles.inputLabel}>Years of Experience</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., 2, 4, 5"
                keyboardType="numeric"
                value={yearsExperience}
                onChangeText={setYearsExperience}
              />

              <Text style={styles.inputLabel}>
                Certification / Degree / Portfolio Title
              </Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., B.Sc Computer Science, AWS Certified Developer"
                value={credentialTitle}
                onChangeText={setCredentialTitle}
              />

              <Text style={styles.inputLabel}>
                Issuing Institution / Organization
              </Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., University / Coursera / Employer"
                value={credentialIssuer}
                onChangeText={setCredentialIssuer}
              />

              <Text style={styles.inputLabel}>
                Verifiable Credential or Portfolio URL
              </Text>
              <TextInput
                style={styles.input}
                placeholder="https://..."
                autoCapitalize="none"
                value={credentialUrl}
                onChangeText={setCredentialUrl}
              />

              <Text style={styles.inputLabel}>
                Or Upload Certificate / Degree File
              </Text>
              <TouchableOpacity
                style={styles.fileBtn}
                onPress={handlePickCredentialDoc}
              >
                <Ionicons name="cloud-upload-outline" size={18} color="#1D4ED8" />
                <Text style={styles.fileBtnText}>
                  {credentialDocName
                    ? `Attached: ${credentialDocName}`
                    : "Attach Certificate / Degree (PDF / Image)"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.primaryBtn,
                  evidenceSubmitting && { opacity: 0.6 },
                ]}
                disabled={evidenceSubmitting}
                onPress={handleSubmitEvidence}
              >
                <Text style={styles.primaryBtnText}>
                  {evidenceSubmitting
                    ? "Saving Evidence..."
                    : "Save Expertise Evidence"}
                </Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* MENTORS CODE OF CONDUCT, CONTENT, IP & PLATFORM POLICIES MODAL */}
      <Modal
        visible={policyModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setPolicyModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                Mentors Code of Conduct, Content & IP Policies
              </Text>
              <TouchableOpacity onPress={() => setPolicyModalVisible(false)}>
                <Ionicons name="close" size={22} color="#334155" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.policySectionBox}>
                <Text style={styles.policyHeading}>
                  1. Intellectual Property (IP) Ownership & Licensing
                </Text>
                <Text style={styles.policyClause}>
                  • Mentor Ownership: You retain ownership of all original
                  course videos, written lessons, challenges, and code assets
                  you create and upload to Knowledge City.
                </Text>
                <Text style={styles.policyClause}>
                  • Platform License: By publishing a course, you grant Knowledge
                  City a non-exclusive, worldwide, royalty-bearing license to
                  host, stream, format, display, and market your course to
                  enrolled Members while your course remains published.
                </Text>
                <Text style={styles.policyClause}>
                  • Originality & Third-Party Rights: You warrant that every
                  lesson, slide, diagram, code snippet, and media asset is your
                  original work or properly licensed for commercial educational
                  use. Plagiarism, pirated courses, and unauthorized copyrighted
                  material are strictly prohibited and subject to DMCA takedown.
                </Text>
              </View>

              <View style={styles.policySectionBox}>
                <Text style={styles.policyHeading}>
                  2. Content Quality & Course Standards
                </Text>
                <Text style={styles.policyClause}>
                  All published courses, coding exercises, and assessments must
                  be technically accurate, aligned with declared learning
                  outcomes, kept reasonably up to date, and free of spam,
                  malicious code, or misleading claims.
                </Text>
              </View>

              <View style={styles.policySectionBox}>
                <Text style={styles.policyHeading}>
                  3. Mentors Code of Conduct & Learner Safety
                </Text>
                <Text style={styles.policyClause}>
                  Mentors must uphold an inclusive, respectful, and supportive
                  learning environment. Harassment, hate speech, abuse, academic
                  dishonesty, or deceptive earnings promises are prohibited.
                </Text>
              </View>

              <View style={styles.policySectionBox}>
                <Text style={styles.policyHeading}>
                  4. Fair Pricing, Revenue Share & Refunds
                </Text>
                <Text style={styles.policyClause}>
                  Course pricing, scope, and level must accurately reflect what
                  Members receive. Mentor payouts follow verified KYC clearing
                  schedules and are subject to Knowledge City&apos;s learner
                  refund window and applicable tax compliance.
                </Text>
              </View>

              <View style={styles.policySectionBox}>
                <Text style={styles.policyHeading}>
                  5. Learner Data Privacy & Non-Solicitation
                </Text>
                <Text style={styles.policyClause}>
                  You may not harvest, export, sell, or misuse Member personal
                  information, nor solicit enrolled learners off-platform to
                  bypass Knowledge City billing or safety protections.
                </Text>
              </View>

              <View style={styles.policySectionBox}>
                <Text style={styles.policyHeading}>
                  6. KYC Accuracy & Enforcement
                </Text>
                <Text style={styles.policyClause}>
                  Verified KYC details and expertise credentials must remain
                  truthful and current. Knowledge City may audit, unpublish, or
                  revoke Mentor privileges for breaches of these policies.
                </Text>
              </View>

              {!isMentor && (
                <TouchableOpacity
                  style={styles.primaryBtn}
                  onPress={() => {
                    setAgreedToPolicy(true);
                    setPolicyModalVisible(false);
                  }}
                >
                  <Text style={styles.primaryBtnText}>
                    I Agree to All Mentor Policies (Conduct, Content & IP)
                  </Text>
                </TouchableOpacity>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default BecomeMentorScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 36,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  back: { fontSize: 16, fontWeight: "700", color: "#0F172A" },
  headerTitle: { fontSize: 18, fontWeight: "900", color: "#0F172A" },
  scroll: { flex: 1, paddingHorizontal: 16, paddingTop: 16 },
  memberHero: {
    backgroundColor: "#EEF2FF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 20,
  },
  mentorHero: {
    backgroundColor: "#ECFDF5",
    borderRadius: 18,
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#A7F3D0",
  },
  memberBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#1E293B",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 10,
  },
  memberBadgeText: { color: "#FFFFFF", fontSize: 11, fontWeight: "800" },
  rolePill: {
    alignSelf: "flex-start",
    backgroundColor: "#059669",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 10,
  },
  rolePillText: { color: "#FFFFFF", fontSize: 11, fontWeight: "800" },
  heroTitle: { fontSize: 22, fontWeight: "900", color: "#0F172A" },
  heroSubtitle: {
    fontSize: 14,
    color: "#334155",
    marginTop: 6,
    lineHeight: 20,
  },
  progressWrap: { marginTop: 14 },
  progressBarBg: {
    height: 8,
    backgroundColor: "#CBD5E1",
    borderRadius: 999,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#2563EB",
    borderRadius: 999,
  },
  progressText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#1E293B",
    marginTop: 6,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "900",
    color: "#0F172A",
    marginBottom: 12,
  },
  criteriaCard: {
    backgroundColor: "#F8FAFC",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  criteriaCardMet: {
    backgroundColor: "#F0FDF4",
    borderColor: "#BBF7D0",
  },
  criteriaHeader: { flexDirection: "row", alignItems: "flex-start" },
  criteriaTitle: { fontSize: 15, fontWeight: "800", color: "#0F172A" },
  criteriaDesc: { fontSize: 13, color: "#475569", marginTop: 2, lineHeight: 18 },
  criteriaStatus: { fontSize: 11, fontWeight: "800", marginLeft: 8 },
  statusMet: { color: "#15803D" },
  statusPending: { color: "#64748B" },
  subChecklist: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 9,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 4,
  },
  subCheckText: { fontSize: 12, color: "#334155", fontWeight: "600" },
  metMetaText: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: "700",
    color: "#15803D",
  },
  trackGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  trackPill: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  trackPillMet: {
    backgroundColor: "#DCFCE7",
    borderColor: "#86EFAC",
  },
  trackPillText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#0F172A",
  },
  actionRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  criteriaBtn: {
    alignSelf: "flex-start",
    backgroundColor: "#DBEAFE",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    marginTop: 4,
  },
  criteriaBtnText: { fontSize: 12, fontWeight: "800", color: "#1D4ED8" },
  card: {
    backgroundColor: "#F8FAFC",
    borderRadius: 16,
    padding: 16,
    marginTop: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  mutedText: { fontSize: 13, color: "#475569", marginBottom: 12, lineHeight: 19 },
  fieldHelper: { fontSize: 11, color: "#64748B", marginBottom: 6 },
  label: { fontSize: 12, fontWeight: "800", color: "#475569" },
  bodyText: { fontSize: 14, color: "#0F172A", marginTop: 4, lineHeight: 20 },
  linkText: { fontSize: 13, color: "#2563EB", marginTop: 4, fontWeight: "600" },
  inputLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#334155",
    marginTop: 12,
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    color: "#0F172A",
  },
  linkRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  removeLinkBtn: {
    padding: 10,
    backgroundColor: "#FEE2E2",
    borderRadius: 10,
  },
  addLinkBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    alignSelf: "flex-start",
    paddingVertical: 4,
  },
  addLinkText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#2563EB",
  },
  policyRow: {
    marginTop: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#CBD5E1",
  },
  checkboxHitArea: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  policyText: {
    flex: 1,
    fontSize: 13,
    color: "#334155",
    lineHeight: 19,
  },
  policyLink: {
    color: "#2563EB",
    fontWeight: "800",
    textDecorationLine: "underline",
  },
  primaryBtn: {
    marginTop: 16,
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  primaryBtnText: { color: "#FFFFFF", fontWeight: "900", fontSize: 15 },
  statsGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 14,
    gap: 8,
  },
  statBox: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#D1FAE5",
  },
  statValue: { fontSize: 18, fontWeight: "900", color: "#0F172A" },
  statLabel: { fontSize: 11, fontWeight: "700", color: "#475569", marginTop: 2 },
  courseRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  courseTitle: { fontSize: 15, fontWeight: "800", color: "#0F172A" },
  courseMeta: { fontSize: 12, color: "#475569", marginTop: 2 },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.55)",
    justifyContent: "flex-end",
  },
  modalSheet: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    padding: 20,
    maxHeight: "86%",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  modalTitle: { fontSize: 18, fontWeight: "900", color: "#0F172A", flex: 1 },
  modalSubtitle: {
    fontSize: 13,
    color: "#475569",
    lineHeight: 19,
    marginBottom: 10,
  },
  pillChoiceRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  pillChoice: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: "#F1F5F9",
    borderWidth: 1,
    borderColor: "#CBD5E1",
  },
  pillChoiceActive: {
    backgroundColor: "#DBEAFE",
    borderColor: "#2563EB",
  },
  pillChoiceText: { fontSize: 12, fontWeight: "700", color: "#334155" },
  pillChoiceTextActive: { color: "#1D4ED8" },
  fileBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#EEF2FF",
    borderWidth: 1,
    borderColor: "#C7D2FE",
    borderRadius: 12,
    padding: 13,
  },
  fileBtnText: { fontSize: 13, fontWeight: "700", color: "#1D4ED8", flex: 1 },
  inAppSummaryBox: {
    backgroundColor: "#EEF2FF",
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    gap: 4,
  },
  inAppSummaryTitle: { fontSize: 12, fontWeight: "800", color: "#1E293B" },
  inAppSummaryText: { fontSize: 12, color: "#334155" },
  policyCoverageHint: {
    fontSize: 11,
    color: "#64748B",
    marginTop: 6,
    marginLeft: 32,
    lineHeight: 16,
  },
  reviewPoliciesBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
  },
  reviewPoliciesText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1D4ED8",
  },
  policySectionBox: {
    backgroundColor: "#F8FAFC",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  policyHeading: {
    fontSize: 14,
    fontWeight: "900",
    color: "#0F172A",
    marginBottom: 6,
  },
  policyClause: {
    fontSize: 13,
    color: "#334155",
    lineHeight: 19,
    marginBottom: 6,
  },
});
