import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Modal,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  authService,
  getMentorEligibility,
} from "../redux/configration/auth.service";
import {
  addSkill,
  addCertification,
} from "../redux/slice/user";
import appLogo from "../utils/Constants/appLogo";
import {
  CAREER_LEVELS,
  CAREER_TRACKS,
  computePathwayProgress,
  getCareerTrack,
} from "../utils/Constants/careerPathways";
import {
  CareerLevel,
  CareerTrackId,
  WorkExperienceEntry,
} from "../utils/TypesAndInterface/TypesAndInterface";
import { PublicPortfolioCard } from "../components/career";
import BackButton from "../components/common/BackButton";

const ProfileScreen: React.FC<any> = ({ navigation }) => {
  const dispatch = useDispatch();
  const user = useSelector((state: any) => state.user);
  const allCourses = useSelector((state: any) => state.courses || []);

  const fullName =
    `${user.firstName} ${user.middleName || ""} ${user.lastName}`.trim();

  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState({
    gender: user.gender || "",
    dateOfBirth: user.dateOfBirth || "",
    country: user.country || "",
    secondaryEmail: user.secondaryEmail || "",
    phone: user.phone || "",
    city: user.city || "",
    state: user.state || "",
  });

  // Inline Skills & Certifications input
  const [newSkillText, setNewSkillText] = useState("");
  const [newCertText, setNewCertText] = useState("");

  // Career Goal Modal State
  const pathway = computePathwayProgress(user, allCourses);
  const [goalModalVisible, setGoalModalVisible] = useState(false);
  const [goalTrackId, setGoalTrackId] = useState<CareerTrackId>(
    pathway.profile.trackId
  );
  const [goalCurrentRole, setGoalCurrentRole] = useState(
    pathway.profile.currentRoleTitle
  );
  const [goalCurrentLevel, setGoalCurrentLevel] = useState<CareerLevel>(
    pathway.profile.currentLevel
  );
  const [goalTargetRole, setGoalTargetRole] = useState(
    pathway.profile.targetRoleTitle
  );
  const [goalTargetLevel, setGoalTargetLevel] = useState<CareerLevel>(
    pathway.profile.targetLevel
  );
  const [goalYears, setGoalYears] = useState<1 | 2 | 3>(
    pathway.profile.targetYears
  );
  const [goalWeeklyHours, setGoalWeeklyHours] = useState<number>(
    pathway.profile.weeklyStudyGoalHours || 6
  );
  const [goalStatement, setGoalStatement] = useState(
    pathway.profile.positioningStatement || ""
  );
  const [switchingTrack, setSwitchingTrack] = useState<CareerTrackId | null>(
    null
  );

  // Work Experience Modal State
  const [expModalVisible, setExpModalVisible] = useState(false);
  const [editingExpId, setEditingExpId] = useState<string | null>(null);
  const [expCompany, setExpCompany] = useState("");
  const [expRoleTitle, setExpRoleTitle] = useState("");
  const [expLevel, setExpLevel] = useState<CareerLevel>("Intern");
  const [expStartDate, setExpStartDate] = useState("");
  const [expEndDate, setExpEndDate] = useState("");
  const [expIsCurrent, setExpIsCurrent] = useState(true);
  const [expSummary, setExpSummary] = useState("");
  const [expAchievementsText, setExpAchievementsText] = useState("");
  const [expSkillsText, setExpSkillsText] = useState("");

  useEffect(() => {
    setDraft({
      gender: user.gender || "",
      dateOfBirth: user.dateOfBirth || "",
      country: user.country || "",
      secondaryEmail: user.secondaryEmail || "",
      phone: user.phone || "",
      city: user.city || "",
      state: user.state || "",
    });
  }, [user]);

  const toggleEdit = async () => {
    if (!user?.isLoggedIn) return;
    if (isEditing) {
      await authService.updatePrimaryInformation(draft);
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  };

  const openGoalModal = () => {
    setGoalTrackId(pathway.profile.trackId);
    setGoalCurrentRole(pathway.profile.currentRoleTitle);
    setGoalCurrentLevel(pathway.profile.currentLevel);
    setGoalTargetRole(pathway.profile.targetRoleTitle);
    setGoalTargetLevel(pathway.profile.targetLevel);
    setGoalYears(pathway.profile.targetYears);
    setGoalWeeklyHours(pathway.profile.weeklyStudyGoalHours || 6);
    setGoalStatement(pathway.profile.positioningStatement || "");
    setGoalModalVisible(true);
  };

  const handleQuickSwitchTrack = async (trackId: CareerTrackId) => {
    if (trackId === pathway.profile.trackId || switchingTrack) return;
    setSwitchingTrack(trackId);
    const t = getCareerTrack(trackId);
    await authService.saveCareerProfile({
      trackId,
      currentRoleTitle: t.defaultCurrentRole,
      currentLevel: t.defaultCurrentLevel,
      targetRoleTitle: t.defaultTargetRole,
      targetLevel: t.defaultTargetLevel,
      targetYears: pathway.profile.targetYears || 3,
      weeklyStudyGoalHours: pathway.profile.weeklyStudyGoalHours || 6,
      positioningStatement:
        pathway.profile.positioningStatement || t.tagline,
      completedPathwayMilestones:
        pathway.profile.completedPathwayMilestones || [],
      careerGoalConfigured: true,
    });
    setSwitchingTrack(null);
  };

  const handleSelectTrackInModal = (trackId: CareerTrackId) => {
    setGoalTrackId(trackId);
    const t = getCareerTrack(trackId);
    setGoalCurrentRole(t.defaultCurrentRole);
    setGoalCurrentLevel(t.defaultCurrentLevel);
    setGoalTargetRole(t.defaultTargetRole);
    setGoalTargetLevel(t.defaultTargetLevel);
  };

  const handleSaveGoal = async () => {
    const res = await authService.saveCareerProfile({
      trackId: goalTrackId,
      currentRoleTitle:
        goalCurrentRole.trim() || getCareerTrack(goalTrackId).defaultCurrentRole,
      currentLevel: goalCurrentLevel,
      targetRoleTitle:
        goalTargetRole.trim() || getCareerTrack(goalTrackId).defaultTargetRole,
      targetLevel: goalTargetLevel,
      targetYears: goalYears,
      weeklyStudyGoalHours: goalWeeklyHours,
      positioningStatement: goalStatement.trim(),
      completedPathwayMilestones:
        pathway.profile.completedPathwayMilestones || [],
      careerGoalConfigured: true,
    });
    if (res.success) {
      setGoalModalVisible(false);
    }
  };

  const openAddExperience = () => {
    setEditingExpId(null);
    setExpCompany("");
    setExpRoleTitle(pathway.profile.currentRoleTitle || "");
    setExpLevel(pathway.profile.currentLevel || "Intern");
    setExpStartDate("");
    setExpEndDate("");
    setExpIsCurrent(true);
    setExpSummary("");
    setExpAchievementsText("");
    setExpSkillsText("");
    setExpModalVisible(true);
  };

  const openEditExperience = (entry: WorkExperienceEntry) => {
    setEditingExpId(entry.id);
    setExpCompany(entry.company);
    setExpRoleTitle(entry.roleTitle);
    setExpLevel(entry.level || "Intern");
    setExpStartDate(entry.startDate);
    setExpEndDate(entry.endDate === "Present" ? "" : entry.endDate || "");
    setExpIsCurrent(Boolean(entry.isCurrent || entry.endDate === "Present"));
    setExpSummary(entry.summary || "");
    setExpAchievementsText((entry.achievements || []).join("\n"));
    setExpSkillsText((entry.skillsUsed || []).join(", "));
    setExpModalVisible(true);
  };

  const handleSaveExperience = async () => {
    const achievements = expAchievementsText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    const skillsUsed = expSkillsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const res = await authService.saveWorkExperienceEntry({
      id: editingExpId || `exp-${Date.now()}`,
      company: expCompany,
      roleTitle: expRoleTitle,
      level: expLevel,
      startDate: expStartDate,
      endDate: expIsCurrent ? "Present" : expEndDate,
      isCurrent: expIsCurrent,
      summary: expSummary,
      achievements,
      skillsUsed,
    });
    if (res.success) {
      setExpModalVisible(false);
    }
  };

  const handleAddSkill = () => {
    const cleaned = newSkillText.trim();
    if (!cleaned) return;
    dispatch(addSkill(cleaned));
    setNewSkillText("");
    authService.syncLearningProgressToFirestore();
  };

  const handleAddCert = () => {
    const cleaned = newCertText.trim();
    if (!cleaned) return;
    dispatch(addCertification(cleaned));
    setNewCertText("");
    authService.syncLearningProgressToFirestore();
  };

  const isMentor = user?.isLoggedIn && user?.userType === "mentor";
  const { metCount, totalCount } = getMentorEligibility(user);
  const mentorCourses = allCourses.filter(
    (c: any) => c.instructorId && c.instructorId === user.uniqueId
  );
  const workExperience: WorkExperienceEntry[] = user.workExperience || [];

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      {/* HEADER */}
      <View style={styles.header}>
        <BackButton onPress={() => navigation.goBack()} />

        <Text style={styles.headerTitle}>Profile</Text>

        {user?.isLoggedIn ? (
          <TouchableOpacity
            onPress={toggleEdit}
            style={[
              styles.editBtn,
              isEditing && {
                backgroundColor: "#2563EB",
                borderColor: "#2563EB",
              },
            ]}
          >
            <Ionicons
              name={isEditing ? "checkmark-outline" : "create-outline"}
              size={18}
              color={isEditing ? "#FFFFFF" : "#2563EB"}
            />
            <Text
              style={[
                styles.editBtnText,
                isEditing && { color: "#FFFFFF" },
              ]}
            >
              {isEditing ? "Save" : "Edit"}
            </Text>
          </TouchableOpacity>
        ) : (
          <View style={{ width: 40 }} />
        )}
      </View>

      {/* SCROLLABLE INFORMATION */}
      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {/* PROFILE CARD */}
        <View style={styles.profileCard}>
          {user?.isLoggedIn ? (
            <>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{user.initials || "U"}</Text>
              </View>

              <Text style={styles.name}>{fullName || "Unnamed User"}</Text>

              <Text style={styles.heroMetaLine}>
                {isMentor ? "Verified Mentor" : "Knowledge City Member"} ·{" "}
                {pathway.rank.title}
              </Text>

              <Text style={styles.email}>{user.email}</Text>
            </>
          ) : (
            <>
              <View style={[styles.avatar, styles.guestAvatar]}>
                <Image
                  source={appLogo}
                  style={styles.guestLogo}
                  resizeMode="contain"
                />
              </View>

              <Text style={styles.name}>Welcome!</Text>
              <Text style={styles.role}>
                Sign in as a Member to track your 3-year pathway & work history
              </Text>

              <View style={styles.authActions}>
                <TouchableOpacity
                  style={styles.loginBtn}
                  onPress={() => navigation.navigate("LoginScreen")}
                >
                  <Text style={styles.loginText}>Login</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.signupBtn}
                  onPress={() => navigation.navigate("SignupScreen")}
                >
                  <Text style={styles.signupText}>Sign Up</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={styles.guestContinueBtn}
                onPress={() =>
                  navigation.reset({
                    index: 0,
                    routes: [{ name: "Home" }],
                  })
                }
              >
                <Text style={styles.guestContinueText}>Continue as Guest</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        {user?.isLoggedIn && (
          <>
            {/* CAREER POSITIONING & 3-YEAR PATHWAY CARD */}
            <View style={styles.careerCard}>
              <View style={styles.sectionHeaderRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.careerEyebrow}>
                    CAREER CHOICE & POSITIONING
                  </Text>
                  <Text style={styles.careerTrackTitle}>
                    {pathway.track.name} · {pathway.profile.targetYears}-Year
                    Plan
                  </Text>
                  <Text style={styles.careerPaceSub}>
                    Study Pace: {pathway.profile.weeklyStudyGoalHours || 6}{" "}
                    hrs/week · Synced to your account
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.smallOutlineBtn}
                  onPress={openGoalModal}
                >
                  <Text style={styles.smallOutlineBtnText}>Customize</Text>
                </TouchableOpacity>
              </View>

              {/* QUICK CAREER FIELD SWITCHER */}
              <Text style={styles.quickSwitchLabel}>
                Choose your primary tech career field (updates Learning & Roadmap):
              </Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 8, paddingVertical: 4 }}
              >
                {CAREER_TRACKS.map((t) => {
                  const isActive = pathway.profile.trackId === t.id;
                  const isBusy = switchingTrack === t.id;
                  return (
                    <TouchableOpacity
                      key={t.id}
                      style={[
                        styles.quickTrackBtn,
                        isActive && styles.quickTrackBtnActive,
                      ]}
                      disabled={Boolean(switchingTrack)}
                      onPress={() => handleQuickSwitchTrack(t.id)}
                    >
                      <Text
                        style={[
                          styles.quickTrackText,
                          isActive && styles.quickTrackTextActive,
                        ]}
                      >
                        {isBusy ? "Saving..." : t.shortName}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>

              <View style={styles.trajectoryBox}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.trajectoryLabel}>CURRENT</Text>
                  <Text style={styles.trajectoryValue}>
                    {pathway.profile.currentRoleTitle}
                  </Text>
                </View>
                <Ionicons name="arrow-forward" size={18} color="#2563EB" />
                <View style={{ flex: 1, alignItems: "flex-end" }}>
                  <Text style={styles.trajectoryLabel}>
                    TARGET ({pathway.profile.targetYears}Y)
                  </Text>
                  <Text
                    style={[styles.trajectoryValue, { textAlign: "right" }]}
                  >
                    {pathway.profile.targetRoleTitle}
                  </Text>
                </View>
              </View>

              {pathway.profile.positioningStatement ? (
                <Text style={styles.positioningQuote}>
                  “{pathway.profile.positioningStatement}”
                </Text>
              ) : null}

              <View style={styles.readinessRow}>
                <Text style={styles.readinessLabel}>
                  Target Role Readiness: {pathway.readinessPct}% (
                  {pathway.completedMilestones}/{pathway.totalMilestones}{" "}
                  milestones)
                </Text>
                <View style={styles.progressBarBg}>
                  <View
                    style={[
                      styles.progressBarFill,
                      { width: `${pathway.readinessPct}%` as any },
                    ]}
                  />
                </View>
              </View>

              <View style={styles.careerBtnRow}>
                <TouchableOpacity
                  style={[styles.roleActionBtn, { flex: 1, marginTop: 0 }]}
                  onPress={() => navigation.navigate("PathwayScreen")}
                >
                  <Text style={styles.roleActionBtnText}>
                    Open {pathway.profile.targetYears}-Year Pathway →
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.mapQuickBtn}
                  onPress={() => navigation.navigate("CityMapPage")}
                >
                  <Ionicons name="map-outline" size={18} color="#1D4ED8" />
                </TouchableOpacity>
              </View>
            </View>

            {/* VERIFIED PUBLIC PORTFOLIO & CERTIFICATES */}
            <View style={{ marginBottom: 18 }}>
              <PublicPortfolioCard
                compact
                onOpenCertificates={() =>
                  navigation.navigate("CareerHubScreen", {
                    initialTab: "credentials",
                  })
                }
              />
            </View>

            {/* WORK EXPERIENCE TIMELINE */}
            <View style={styles.section}>
              <View style={styles.sectionHeaderRow}>
                <View>
                  <Text style={styles.sectionTitle}>Work Experience</Text>
                  <Text style={styles.sectionSub}>
                    {workExperience.length > 0
                      ? `${pathway.workYears} yr(s) logged · Counts toward Mentor expertise`
                      : "Log roles & measurable impact to accelerate your pathway"}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.addSmallBtn}
                  onPress={openAddExperience}
                >
                  <Ionicons name="add" size={16} color="#FFFFFF" />
                  <Text style={styles.addSmallBtnText}>Add Role</Text>
                </TouchableOpacity>
              </View>

              {workExperience.length === 0 ? (
                <View style={styles.emptyCard}>
                  <Text style={styles.emptyText}>
                    No work experience added yet. Add your internship, job, or
                    freelance projects to track measurable career growth.
                  </Text>
                </View>
              ) : (
                workExperience.map((entry) => (
                  <View key={entry.id} style={styles.expCard}>
                    <View style={styles.expHeader}>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.expRole}>{entry.roleTitle}</Text>
                        <Text style={styles.expCompany}>
                          {entry.company}
                          {entry.level ? ` · ${entry.level}` : ""}
                        </Text>
                        <Text style={styles.expDates}>
                          {entry.startDate} —{" "}
                          {entry.isCurrent ? "Present" : entry.endDate}
                        </Text>
                      </View>
                      <View style={styles.expActions}>
                        <TouchableOpacity
                          onPress={() => openEditExperience(entry)}
                          style={styles.iconActionBtn}
                        >
                          <Ionicons
                            name="create-outline"
                            size={16}
                            color="#2563EB"
                          />
                        </TouchableOpacity>
                        <TouchableOpacity
                          onPress={() =>
                            authService.deleteWorkExperienceEntry(entry.id)
                          }
                          style={styles.iconActionBtn}
                        >
                          <Ionicons
                            name="trash-outline"
                            size={16}
                            color="#EF4444"
                          />
                        </TouchableOpacity>
                      </View>
                    </View>

                    {entry.summary ? (
                      <Text style={styles.expSummary}>{entry.summary}</Text>
                    ) : null}

                    {entry.achievements?.length > 0 && (
                      <View style={{ marginTop: 6 }}>
                        {entry.achievements.map((ach, idx) => (
                          <Text key={idx} style={styles.expAchievement}>
                            • {ach}
                          </Text>
                        ))}
                      </View>
                    )}

                    {entry.skillsUsed?.length > 0 && (
                      <View style={[styles.chips, { marginTop: 8 }]}>
                        {entry.skillsUsed.map((sk, idx) => (
                          <View key={idx} style={styles.expSkillChip}>
                            <Text style={styles.expSkillText}>{sk}</Text>
                          </View>
                        ))}
                      </View>
                    )}
                  </View>
                ))
              )}
            </View>

            {/* PROOF-OF-WORK & MENTOR STATUS */}
            <View style={styles.roleCard}>
              <Text style={styles.sectionTitle}>
                {isMentor ? "Mentor Studio" : "Proof of Work & Mentor Path"}
              </Text>

              <View style={styles.progressGrid}>
                <View style={styles.progressMiniBox}>
                  <Text style={styles.progressMiniVal}>
                    {user.completedCourses?.length || 0}
                  </Text>
                  <Text style={styles.progressMiniLabel}>Courses Done</Text>
                </View>
                <View style={styles.progressMiniBox}>
                  <Text style={styles.progressMiniVal}>
                    {user.passedTests?.length || 0}
                  </Text>
                  <Text style={styles.progressMiniLabel}>Tests Passed</Text>
                </View>
                <View style={styles.progressMiniBox}>
                  <Text style={styles.progressMiniVal}>
                    {user.completedChallenges?.length || 0}
                  </Text>
                  <Text style={styles.progressMiniLabel}>Challenges</Text>
                </View>
              </View>

              {isMentor ? (
                <View style={{ marginTop: 12 }}>
                  <Text style={styles.mentorInfoText}>
                    Published Courses: {mentorCourses.length}
                  </Text>
                  <TouchableOpacity
                    style={styles.roleActionBtn}
                    onPress={() => navigation.navigate("CreateCoursePage")}
                  >
                    <Text style={styles.roleActionBtnText}>
                      + Create & Sell Course
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.secondaryRoleBtn}
                    onPress={() => navigation.navigate("BecomeMentorScreen")}
                  >
                    <Text style={styles.secondaryRoleBtnText}>
                      Open Mentor Dashboard →
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View style={{ marginTop: 12 }}>
                  <Text style={styles.mentorInfoText}>
                    Email: {user.verifiedEmail ? "Verified ✓" : "Unverified"} ·{" "}
                    KYC:{" "}
                    {user.kycVerified ||
                    user.kycVerification?.status === "verified"
                      ? "Verified ✓"
                      : "Pending"}
                  </Text>
                  <Text style={[styles.mentorInfoText, { marginTop: 4 }]}>
                    Fulfill {totalCount} Mentor criteria ({metCount}/{totalCount}{" "}
                    complete) to unlock course creation & selling.
                  </Text>
                  {!user.verifiedEmail && (
                    <TouchableOpacity
                      style={styles.secondaryRoleBtn}
                      onPress={() =>
                        authService.resendAndRefreshEmailVerification()
                      }
                    >
                      <Text style={styles.secondaryRoleBtnText}>
                        Send / Check Email Verification
                      </Text>
                    </TouchableOpacity>
                  )}
                  <TouchableOpacity
                    style={styles.roleActionBtn}
                    onPress={() => navigation.navigate("BecomeMentorScreen")}
                  >
                    <Text style={styles.roleActionBtnText}>
                      Become a Mentor ({metCount}/{totalCount}) →
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>

            {/* SKILLS */}
            <Section title="Skills & Competencies">
              <View style={styles.inlineAddRow}>
                <TextInput
                  style={styles.inlineInput}
                  placeholder="Add a skill (e.g., React, TypeScript)"
                  value={newSkillText}
                  onChangeText={setNewSkillText}
                />
                <TouchableOpacity
                  style={styles.inlineAddBtn}
                  onPress={handleAddSkill}
                >
                  <Text style={styles.inlineAddBtnText}>Add</Text>
                </TouchableOpacity>
              </View>
              {user.skills.length === 0 ? (
                <Text style={styles.emptyText}>No skills added yet</Text>
              ) : (
                <View style={styles.chips}>
                  {user.skills.map((skill: string, index: number) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.chip}
                      onPress={() => authService.removeSkillAndSync(skill)}
                    >
                      <Text style={styles.chipText}>{skill} ×</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </Section>

            {/* CERTIFICATIONS */}
            <Section title="Certifications">
              <View style={styles.inlineAddRow}>
                <TextInput
                  style={styles.inlineInput}
                  placeholder="Add certification (e.g., AWS Cloud Practitioner)"
                  value={newCertText}
                  onChangeText={setNewCertText}
                />
                <TouchableOpacity
                  style={styles.inlineAddBtn}
                  onPress={handleAddCert}
                >
                  <Text style={styles.inlineAddBtnText}>Add</Text>
                </TouchableOpacity>
              </View>
              {user.certifications.length === 0 ? (
                <Text style={styles.emptyText}>No certifications added</Text>
              ) : (
                user.certifications.map((cert: string, index: number) => (
                  <View key={index} style={styles.certRow}>
                    <Text style={styles.listItem}>• {cert}</Text>
                    <TouchableOpacity
                      onPress={() => authService.removeCertificationAndSync(cert)}
                    >
                      <Ionicons
                        name="close-circle-outline"
                        size={18}
                        color="#94A3B8"
                      />
                    </TouchableOpacity>
                  </View>
                ))
              )}
            </Section>

            {/* PERSONAL INFO */}
            <Section title="Personal Information">
              <InfoRow
                label="Gender"
                value={draft.gender}
                editable={isEditing}
                onChangeText={(v: string) =>
                  setDraft((p) => ({ ...p, gender: v }))
                }
              />
              <InfoRow
                label="Date of Birth"
                value={draft.dateOfBirth}
                editable={isEditing}
                onChangeText={(v: string) =>
                  setDraft((p) => ({ ...p, dateOfBirth: v }))
                }
              />
              <InfoRow
                label="Country"
                value={draft.country}
                editable={isEditing}
                onChangeText={(v: string) =>
                  setDraft((p) => ({ ...p, country: v }))
                }
              />
            </Section>

            {/* CONTACT INFO */}
            <Section title="Contact Information">
              <InfoRow
                label="Primary Email"
                value={user.email}
                editable={false}
              />
              <InfoRow
                label="Secondary Email"
                value={draft.secondaryEmail}
                editable={isEditing}
                onChangeText={(v: string) =>
                  setDraft((p) => ({ ...p, secondaryEmail: v }))
                }
              />
              <InfoRow
                label="Phone"
                value={draft.phone}
                editable={isEditing}
                onChangeText={(v: string) =>
                  setDraft((p) => ({ ...p, phone: v }))
                }
              />
              <InfoRow
                label="City"
                value={draft.city}
                editable={isEditing}
                onChangeText={(v: string) =>
                  setDraft((p) => ({ ...p, city: v }))
                }
              />
              <InfoRow
                label="State"
                value={draft.state}
                editable={isEditing}
                onChangeText={(v: string) =>
                  setDraft((p) => ({ ...p, state: v }))
                }
              />
            </Section>

            {/* LOGOUT */}
            <TouchableOpacity
              style={styles.logoutBtn}
              onPress={async () => {
                await authService.handleUserSignout();
                navigation.reset({
                  index: 0,
                  routes: [{ name: "Home" }],
                });
              }}
            >
              <Ionicons name="log-out-outline" size={20} color="#EF4444" />
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>

      {/* EDIT CAREER POSITIONING GOAL MODAL */}
      <Modal
        visible={goalModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setGoalModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Career Positioning Goal</Text>
              <TouchableOpacity onPress={() => setGoalModalVisible(false)}>
                <Ionicons name="close" size={22} color="#334155" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.inputLabel}>Career Field / Track</Text>
              <View style={styles.choiceRow}>
                {CAREER_TRACKS.map((t) => (
                  <TouchableOpacity
                    key={t.id}
                    style={[
                      styles.choiceChip,
                      goalTrackId === t.id && styles.choiceChipActive,
                    ]}
                    onPress={() => handleSelectTrackInModal(t.id)}
                  >
                    <Text
                      style={[
                        styles.choiceChipText,
                        goalTrackId === t.id && styles.choiceChipTextActive,
                      ]}
                    >
                      {t.shortName}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.inputLabel}>Current Role Title</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="e.g., Intern Frontend Engineer"
                value={goalCurrentRole}
                onChangeText={setGoalCurrentRole}
              />

              <Text style={styles.inputLabel}>Current Level</Text>
              <View style={styles.choiceRow}>
                {CAREER_LEVELS.map((lvl) => (
                  <TouchableOpacity
                    key={lvl}
                    style={[
                      styles.choiceChip,
                      goalCurrentLevel === lvl && styles.choiceChipActive,
                    ]}
                    onPress={() => setGoalCurrentLevel(lvl)}
                  >
                    <Text
                      style={[
                        styles.choiceChipText,
                        goalCurrentLevel === lvl && styles.choiceChipTextActive,
                      ]}
                    >
                      {lvl}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.inputLabel}>Target Role Title</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="e.g., Intermediate Frontend Engineer"
                value={goalTargetRole}
                onChangeText={setGoalTargetRole}
              />

              <Text style={styles.inputLabel}>Target Level</Text>
              <View style={styles.choiceRow}>
                {CAREER_LEVELS.map((lvl) => (
                  <TouchableOpacity
                    key={lvl}
                    style={[
                      styles.choiceChip,
                      goalTargetLevel === lvl && styles.choiceChipActive,
                    ]}
                    onPress={() => setGoalTargetLevel(lvl)}
                  >
                    <Text
                      style={[
                        styles.choiceChipText,
                        goalTargetLevel === lvl && styles.choiceChipTextActive,
                      ]}
                    >
                      {lvl}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.inputLabel}>Target Timeline</Text>
              <View style={styles.choiceRow}>
                {([1, 2, 3] as Array<1 | 2 | 3>).map((yr) => (
                  <TouchableOpacity
                    key={yr}
                    style={[
                      styles.choiceChip,
                      goalYears === yr && styles.choiceChipActive,
                    ]}
                    onPress={() => setGoalYears(yr)}
                  >
                    <Text
                      style={[
                        styles.choiceChipText,
                        goalYears === yr && styles.choiceChipTextActive,
                      ]}
                    >
                      {yr} {yr === 1 ? "Year" : "Years"}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.inputLabel}>Weekly Study Commitment</Text>
              <View style={styles.choiceRow}>
                {[4, 6, 10, 15].map((hrs) => (
                  <TouchableOpacity
                    key={hrs}
                    style={[
                      styles.choiceChip,
                      goalWeeklyHours === hrs && styles.choiceChipActive,
                    ]}
                    onPress={() => setGoalWeeklyHours(hrs)}
                  >
                    <Text
                      style={[
                        styles.choiceChipText,
                        goalWeeklyHours === hrs && styles.choiceChipTextActive,
                      ]}
                    >
                      {hrs} hrs/wk
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.inputLabel}>
                Strategic Positioning Statement
              </Text>
              <TextInput
                style={[styles.modalInput, { height: 76 }]}
                multiline
                placeholder="How you want to position yourself in your field..."
                value={goalStatement}
                onChangeText={setGoalStatement}
              />

              <TouchableOpacity
                style={styles.roleActionBtn}
                onPress={handleSaveGoal}
              >
                <Text style={styles.roleActionBtnText}>
                  Save Career Positioning Goal
                </Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* ADD / EDIT WORK EXPERIENCE MODAL */}
      <Modal
        visible={expModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setExpModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {editingExpId ? "Edit Work Experience" : "Add Work Experience"}
              </Text>
              <TouchableOpacity onPress={() => setExpModalVisible(false)}>
                <Ionicons name="close" size={22} color="#334155" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.inputLabel}>Role Title *</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="e.g., Intern Frontend Engineer"
                value={expRoleTitle}
                onChangeText={setExpRoleTitle}
              />

              <Text style={styles.inputLabel}>Company / Organization *</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="e.g., Acme Labs"
                value={expCompany}
                onChangeText={setExpCompany}
              />

              <Text style={styles.inputLabel}>Seniority Level</Text>
              <View style={styles.choiceRow}>
                {CAREER_LEVELS.map((lvl) => (
                  <TouchableOpacity
                    key={lvl}
                    style={[
                      styles.choiceChip,
                      expLevel === lvl && styles.choiceChipActive,
                    ]}
                    onPress={() => setExpLevel(lvl)}
                  >
                    <Text
                      style={[
                        styles.choiceChipText,
                        expLevel === lvl && styles.choiceChipTextActive,
                      ]}
                    >
                      {lvl}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.inputLabel}>Start Date (YYYY-MM) *</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="e.g., 2025-06"
                value={expStartDate}
                onChangeText={setExpStartDate}
              />

              <TouchableOpacity
                style={styles.currentRoleToggle}
                onPress={() => setExpIsCurrent((prev) => !prev)}
              >
                <Ionicons
                  name={expIsCurrent ? "checkbox" : "square-outline"}
                  size={20}
                  color={expIsCurrent ? "#2563EB" : "#64748B"}
                />
                <Text style={styles.currentRoleToggleText}>
                  I currently work in this role
                </Text>
              </TouchableOpacity>

              {!expIsCurrent && (
                <>
                  <Text style={styles.inputLabel}>End Date (YYYY-MM)</Text>
                  <TextInput
                    style={styles.modalInput}
                    placeholder="e.g., 2026-08"
                    value={expEndDate}
                    onChangeText={setExpEndDate}
                  />
                </>
              )}

              <Text style={styles.inputLabel}>Role Summary</Text>
              <TextInput
                style={[styles.modalInput, { height: 68 }]}
                multiline
                placeholder="Core responsibilities and product scope..."
                value={expSummary}
                onChangeText={setExpSummary}
              />

              <Text style={styles.inputLabel}>
                Key Impact & Achievements (one per line)
              </Text>
              <TextInput
                style={[styles.modalInput, { height: 84 }]}
                multiline
                placeholder={
                  "Shipped responsive checkout UI\nReduced page load time by 28%"
                }
                value={expAchievementsText}
                onChangeText={setExpAchievementsText}
              />

              <Text style={styles.inputLabel}>
                Skills / Technologies Used (comma-separated)
              </Text>
              <TextInput
                style={styles.modalInput}
                placeholder="HTML, CSS, JavaScript, React, Git"
                value={expSkillsText}
                onChangeText={setExpSkillsText}
              />

              <TouchableOpacity
                style={styles.roleActionBtn}
                onPress={handleSaveExperience}
              >
                <Text style={styles.roleActionBtnText}>
                  {editingExpId ? "Update Experience" : "Save Work Experience"}
                </Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const InfoRow = ({ label, value, editable, onChangeText }: any) => {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      {editable ? (
        <TextInput
          style={[
            styles.value,
            {
              borderBottomWidth: 1,
              borderColor: "#CBD5E1",
              minWidth: 140,
              textAlign: "right",
            },
          ]}
          value={value}
          onChangeText={onChangeText}
        />
      ) : (
        <Text style={styles.value}>{value || "-"}</Text>
      )}
    </View>
  );
};

const Section = ({ title, children }: any) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {children}
  </View>
);

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 16,
    paddingTop: 36,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#0F172A",
  },
  editBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#EFF6FF",
    borderWidth: 1,
    borderColor: "#BFDBFE",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  editBtnText: { fontSize: 12.5, fontWeight: "800", color: "#2563EB" },
  profileCard: {
    backgroundColor: "#0F172A",
    padding: 22,
    borderRadius: 24,
    alignItems: "center",
    marginBottom: 18,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 24,
    backgroundColor: "#2563EB",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  guestLogo: { width: 54, height: 54 },
  avatarText: { color: "#FFFFFF", fontSize: 26, fontWeight: "900" },
  name: { fontSize: 21, fontWeight: "900", color: "#FFFFFF" },
  heroMetaLine: {
    fontSize: 12.5,
    fontWeight: "700",
    color: "#93C5FD",
    marginTop: 5,
  },
  role: {
    fontSize: 13,
    fontWeight: "500",
    color: "#CBD5E1",
    marginTop: 6,
    textAlign: "center",
    lineHeight: 19,
  },
  email: { fontSize: 13, color: "#94A3B8", marginTop: 4 },
  careerCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 18,
  },
  careerEyebrow: {
    fontSize: 10.5,
    fontWeight: "800",
    color: "#2563EB",
    letterSpacing: 0.7,
  },
  careerTrackTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: "#0F172A",
    marginTop: 2,
  },
  careerPaceSub: {
    fontSize: 11.5,
    color: "#64748B",
    fontWeight: "600",
    marginTop: 2,
  },
  quickSwitchLabel: {
    fontSize: 11.5,
    fontWeight: "700",
    color: "#475569",
    marginTop: 6,
    marginBottom: 4,
  },
  quickTrackBtn: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
    backgroundColor: "#F1F5F9",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  quickTrackBtnActive: {
    backgroundColor: "#2563EB",
    borderColor: "#2563EB",
  },
  quickTrackText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#334155",
  },
  quickTrackTextActive: {
    color: "#FFFFFF",
  },
  smallOutlineBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
  },
  smallOutlineBtnText: { fontSize: 12, fontWeight: "800", color: "#1D4ED8" },
  trajectoryBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  trajectoryLabel: { fontSize: 10, fontWeight: "800", color: "#64748B" },
  trajectoryValue: {
    fontSize: 13,
    fontWeight: "800",
    color: "#0F172A",
    marginTop: 2,
  },
  positioningQuote: {
    fontSize: 12,
    color: "#475569",
    fontStyle: "italic",
    marginTop: 10,
    lineHeight: 17,
  },
  readinessRow: { marginTop: 12 },
  readinessLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#1E293B",
    marginBottom: 6,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: "#E2E8F0",
    borderRadius: 999,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#2563EB",
    borderRadius: 999,
  },
  careerBtnRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 12,
  },
  mapQuickBtn: {
    backgroundColor: "#DBEAFE",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  sectionHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  sectionSub: { fontSize: 12, color: "#64748B", marginTop: 2 },
  addSmallBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#2563EB",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
  },
  addSmallBtnText: { color: "#FFFFFF", fontSize: 12, fontWeight: "800" },
  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  expCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  expHeader: { flexDirection: "row", alignItems: "flex-start" },
  expRole: { fontSize: 15, fontWeight: "900", color: "#0F172A" },
  expCompany: {
    fontSize: 13,
    fontWeight: "700",
    color: "#2563EB",
    marginTop: 2,
  },
  expDates: { fontSize: 12, color: "#64748B", marginTop: 2 },
  expActions: { flexDirection: "row", gap: 6 },
  iconActionBtn: {
    padding: 7,
    backgroundColor: "#F8FAFC",
    borderRadius: 9,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  expSummary: { fontSize: 13, color: "#334155", marginTop: 8, lineHeight: 18 },
  expAchievement: {
    fontSize: 12,
    color: "#0F172A",
    lineHeight: 18,
    marginBottom: 2,
  },
  expSkillChip: {
    backgroundColor: "#EFF6FF",
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
  },
  expSkillText: { fontSize: 11, fontWeight: "700", color: "#1D4ED8" },
  roleCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 18,
  },
  progressGrid: { flexDirection: "row", gap: 8 },
  progressMiniBox: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  progressMiniVal: { fontSize: 18, fontWeight: "900", color: "#0F172A" },
  progressMiniLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#64748B",
    marginTop: 2,
  },
  mentorInfoText: { fontSize: 13, color: "#475569", lineHeight: 19 },
  roleActionBtn: {
    marginTop: 12,
    backgroundColor: "#2563EB",
    padding: 13,
    borderRadius: 12,
    alignItems: "center",
  },
  roleActionBtnText: { color: "#FFFFFF", fontWeight: "800", fontSize: 14 },
  secondaryRoleBtn: { marginTop: 8, padding: 10, alignItems: "center" },
  secondaryRoleBtnText: { color: "#2563EB", fontWeight: "800", fontSize: 13 },
  section: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: "#0F172A",
    marginBottom: 10,
  },
  inlineAddRow: { flexDirection: "row", gap: 8, marginBottom: 10 },
  inlineInput: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 13,
    color: "#0F172A",
  },
  inlineAddBtn: {
    backgroundColor: "#1E293B",
    paddingHorizontal: 14,
    borderRadius: 10,
    justifyContent: "center",
  },
  inlineAddBtnText: { color: "#FFFFFF", fontSize: 12, fontWeight: "800" },
  certRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  label: { fontSize: 13, fontWeight: "700", color: "#475569" },
  value: { fontSize: 13, color: "#0F172A", fontWeight: "700" },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    backgroundColor: "#EEF2FF",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
  },
  chipText: { fontSize: 12, fontWeight: "700", color: "#0F172A" },
  listItem: { fontSize: 14, color: "#0F172A", marginBottom: 4, flex: 1 },
  emptyText: { fontSize: 13, color: "#64748B", fontStyle: "italic" },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 20,
    padding: 14,
    borderRadius: 12,
    backgroundColor: "#FEE2E2",
  },
  logoutText: { color: "#EF4444", fontWeight: "900", fontSize: 14 },
  guestAvatar: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    overflow: "hidden",
  },
  authActions: { flexDirection: "row", gap: 12, marginTop: 18 },
  loginBtn: {
    paddingVertical: 11,
    paddingHorizontal: 22,
    borderRadius: 12,
    backgroundColor: "#2563EB",
  },
  loginText: { color: "#FFFFFF", fontWeight: "800", fontSize: 14 },
  signupBtn: {
    paddingVertical: 11,
    paddingHorizontal: 22,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.14)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  signupText: { color: "#FFFFFF", fontWeight: "800", fontSize: 14 },
  guestContinueBtn: {
    marginTop: 12,
    paddingVertical: 9,
    paddingHorizontal: 18,
  },
  guestContinueText: { color: "#93C5FD", fontWeight: "700", fontSize: 13.5 },
  scrollContainer: { flex: 1, backgroundColor: "#F8FAFC" },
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
    maxHeight: "88%",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  modalTitle: { fontSize: 18, fontWeight: "900", color: "#0F172A" },
  inputLabel: {
    fontSize: 12,
    fontWeight: "800",
    color: "#334155",
    marginTop: 10,
    marginBottom: 6,
  },
  modalInput: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    padding: 11,
    fontSize: 14,
    color: "#0F172A",
  },
  choiceRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  choiceChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
    backgroundColor: "#F1F5F9",
    borderWidth: 1,
    borderColor: "#CBD5E1",
  },
  choiceChipActive: { backgroundColor: "#DBEAFE", borderColor: "#2563EB" },
  choiceChipText: { fontSize: 12, fontWeight: "700", color: "#334155" },
  choiceChipTextActive: { color: "#1D4ED8" },
  currentRoleToggle: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 12,
    marginBottom: 4,
  },
  currentRoleToggleText: { fontSize: 13, fontWeight: "700", color: "#334155" },
});
