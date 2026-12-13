import React, { useMemo, useState } from "react";
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Toast from "react-native-toast-message";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { updatePortfolioSettings } from "../../redux/slice/user";
import { authService } from "../../redux/configration/auth.service";
import { computePathwayProgress } from "../../utils/Constants/careerPathways";

interface PublicPortfolioCardProps {
  compact?: boolean;
  onOpenCertificates?: () => void;
}

const sanitizeSlug = (raw: string) =>
  raw
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

export const PublicPortfolioCard: React.FC<PublicPortfolioCardProps> = ({
  compact = false,
  onOpenCertificates,
}) => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user);
  const courses = useAppSelector((state) => state.courses);

  const defaultSlug = useMemo(() => {
    if (user.publicPortfolioSlug?.trim()) return user.publicPortfolioSlug;
    const base = `${user.firstName || "member"}-${user.lastName || "kc"}`;
    return sanitizeSlug(base) || "knowledge-city-member";
  }, [user.publicPortfolioSlug, user.firstName, user.lastName]);

  const [slugInput, setSlugInput] = useState(defaultSlug);
  const [isPublic, setIsPublic] = useState<boolean>(
    user.publicPortfolioEnabled ?? true
  );
  const [previewOpen, setPreviewOpen] = useState(false);

  const pathway = useMemo(
    () => computePathwayProgress(user, courses),
    [user, courses]
  );

  const shareUrl = `https://knowledgecity.app/u/${
    sanitizeSlug(slugInput) || defaultSlug
  }`;

  const solvedLabsCount = useMemo(
    () =>
      Object.values(user.sandboxSolutions || {}).filter((s) => s.completed)
        .length,
    [user.sandboxSolutions]
  );
  const qualifiedTestsCount = useMemo(
    () => (user.passedTests || []).filter((t) => t.percentage >= 70).length,
    [user.passedTests]
  );

  const handleSaveSettings = (nextEnabled?: boolean) => {
    const enabledVal = nextEnabled !== undefined ? nextEnabled : isPublic;
    const cleanSlug = sanitizeSlug(slugInput) || defaultSlug;
    setSlugInput(cleanSlug);
    dispatch(updatePortfolioSettings({ enabled: enabledVal, slug: cleanSlug }));
    authService.syncLearningProgressToFirestore();

    Toast.show({
      type: "success",
      text1: enabledVal ? "Public Portfolio Active" : "Portfolio Set to Private",
      text2: shareUrl,
    });
  };

  const handleCopyLink = async () => {
    try {
      if (
        typeof navigator !== "undefined" &&
        navigator.clipboard &&
        typeof navigator.clipboard.writeText === "function"
      ) {
        await navigator.clipboard.writeText(shareUrl);
      }
      Toast.show({
        type: "success",
        text1: "Portfolio Link Copied",
        text2: shareUrl,
      });
    } catch {
      Toast.show({
        type: "info",
        text1: "Shareable Portfolio URL",
        text2: shareUrl,
      });
    }
  };

  const fullName =
    `${user.firstName || "Knowledge City"} ${user.lastName || "Member"}`.trim();

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.iconBadge}>
          <Ionicons name="globe-outline" size={20} color="#0284C7" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.eyebrow}>VERIFIED PUBLIC PORTFOLIO</Text>
          <Text style={styles.title}>Shareable Recruiter Profile</Text>
        </View>
        <TouchableOpacity
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 5,
            paddingHorizontal: 10,
            paddingVertical: 6,
            borderRadius: 999,
            backgroundColor: isPublic ? "#DBEAFE" : "#F1F5F9",
            borderWidth: 1,
            borderColor: isPublic ? "#93C5FD" : "#CBD5E1",
          }}
          onPress={() => {
            const nextVal = !isPublic;
            setIsPublic(nextVal);
            handleSaveSettings(nextVal);
          }}
        >
          <Ionicons
            name={isPublic ? "eye" : "eye-off"}
            size={13}
            color={isPublic ? "#1D4ED8" : "#64748B"}
          />
          <Text
            style={{
              fontSize: 11,
              fontWeight: "800",
              color: isPublic ? "#1D4ED8" : "#475569",
            }}
          >
            {isPublic ? "Public" : "Private"}
          </Text>
        </TouchableOpacity>
      </View>

      {!compact && (
        <Text style={styles.subtitle}>
          Publish a verified proof-of-work career page combining your pathway
          readiness, graded capstones, coding lab passes, digital certificates,
          and work history—ideal for LinkedIn and job applications.
        </Text>
      )}

      {/* URL & Handle editor */}
      <View style={styles.urlBox}>
        <Text style={styles.urlPrefix}>knowledgecity.app/u/</Text>
        <TextInput
          style={styles.slugInput}
          autoCapitalize="none"
          autoCorrect={false}
          value={slugInput}
          onChangeText={(txt: string) => setSlugInput(txt)}
          onBlur={() => handleSaveSettings()}
          placeholder="your-handle"
          placeholderTextColor="#94A3B8"
        />
        <TouchableOpacity
          style={styles.saveSlugBtn}
          onPress={() => handleSaveSettings()}
        >
          <Text style={styles.saveSlugBtnText}>Save</Text>
        </TouchableOpacity>
      </View>

      {/* Quick Proof Metrics */}
      <View style={styles.metricsRow}>
        <View style={styles.metricPill}>
          <Text style={styles.metricVal}>{pathway.readinessPct}%</Text>
          <Text style={styles.metricLbl}>Readiness</Text>
        </View>
        <View style={styles.metricPill}>
          <Text style={styles.metricVal}>
            {(user.capstoneSubmissions || []).length}
          </Text>
          <Text style={styles.metricLbl}>Capstones</Text>
        </View>
        <View style={styles.metricPill}>
          <Text style={styles.metricVal}>{solvedLabsCount}</Text>
          <Text style={styles.metricLbl}>Labs</Text>
        </View>
        <View style={styles.metricPill}>
          <Text style={styles.metricVal}>
            {(user.issuedCertificates || []).length}
          </Text>
          <Text style={styles.metricLbl}>Badges</Text>
        </View>
      </View>

      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.copyBtn} onPress={handleCopyLink}>
          <Ionicons name="copy-outline" size={15} color="#0F172A" />
          <Text style={styles.copyBtnText}>Copy Link</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.previewBtn}
          onPress={() => setPreviewOpen(true)}
        >
          <Ionicons name="eye-outline" size={15} color="#FFFFFF" />
          <Text style={styles.previewBtnText}>Preview Recruiter View</Text>
        </TouchableOpacity>
      </View>

      {compact && onOpenCertificates && (
        <TouchableOpacity
          style={styles.certShortcut}
          onPress={onOpenCertificates}
        >
          <Ionicons name="ribbon-outline" size={16} color="#B45309" />
          <Text style={styles.certShortcutText}>
            Open Verifiable Digital Certificates Vault →
          </Text>
        </TouchableOpacity>
      )}

      {/* Recruiter Public View Modal */}
      <Modal
        visible={previewOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setPreviewOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <View style={styles.liveDotRow}>
                <View
                  style={[
                    styles.liveDot,
                    { backgroundColor: isPublic ? "#10B981" : "#94A3B8" },
                  ]}
                />
                <Text style={styles.modalUrl} numberOfLines={1}>
                  {shareUrl}
                </Text>
              </View>
              <TouchableOpacity onPress={() => setPreviewOpen(false)}>
                <Ionicons name="close" size={22} color="#475569" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Hero banner */}
              <View style={styles.heroCard}>
                <View style={styles.heroTop}>
                  <View style={styles.avatarLg}>
                    <Text style={styles.avatarLgText}>
                      {user.initials || "KC"}
                    </Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.heroName}>{fullName}</Text>
                    <Text style={styles.heroRole}>
                      {pathway.profile.currentRoleTitle} →{" "}
                      {pathway.profile.targetRoleTitle}
                    </Text>
                    <View
                      style={[
                        styles.rankTag,
                        { backgroundColor: pathway.rank.bg },
                      ]}
                    >
                      <Text
                        style={[
                          styles.rankTagText,
                          { color: pathway.rank.color },
                        ]}
                      >
                        {pathway.rank.title} · {pathway.track.name}
                      </Text>
                    </View>
                  </View>
                </View>

                {pathway.profile.positioningStatement ? (
                  <Text style={styles.positioningQuote}>
                    &ldquo;{pathway.profile.positioningStatement}&rdquo;
                  </Text>
                ) : (
                  <Text style={styles.positioningQuote}>
                    Executing a structured {pathway.profile.targetYears}-year
                    Knowledge City pathway to {pathway.profile.targetRoleTitle}{" "}
                    with verifiable projects and assessments.
                  </Text>
                )}
              </View>

              {/* Verified Credentials Stats */}
              <Text style={styles.sectionHeading}>Verified Proof of Work</Text>
              <View style={styles.proofGrid}>
                <View style={styles.proofBox}>
                  <Text style={styles.proofNum}>
                    {(user.completedCourses || []).length}
                  </Text>
                  <Text style={styles.proofLbl}>Courses Completed</Text>
                </View>
                <View style={styles.proofBox}>
                  <Text style={styles.proofNum}>{qualifiedTestsCount}</Text>
                  <Text style={styles.proofLbl}>Reflections ≥ 70%</Text>
                </View>
                <View style={styles.proofBox}>
                  <Text style={styles.proofNum}>{solvedLabsCount}</Text>
                  <Text style={styles.proofLbl}>Coding Labs Passed</Text>
                </View>
                <View style={styles.proofBox}>
                  <Text style={styles.proofNum}>{pathway.readinessPct}%</Text>
                  <Text style={styles.proofLbl}>Pathway Readiness</Text>
                </View>
              </View>

              {/* Work Experience */}
              <Text style={styles.sectionHeading}>Work Experience</Text>
              {(user.workExperience || []).length > 0 ? (
                (user.workExperience || []).map((exp) => (
                  <View key={exp.id} style={styles.itemCard}>
                    <Text style={styles.itemTitle}>
                      {exp.roleTitle} · {exp.company}
                    </Text>
                    <Text style={styles.itemSub}>
                      {exp.startDate} – {exp.isCurrent ? "Present" : exp.endDate}
                    </Text>
                    {exp.achievements.slice(0, 3).map((ach, i) => (
                      <Text key={`${exp.id}-a-${i}`} style={styles.itemBullet}>
                        • {ach}
                      </Text>
                    ))}
                  </View>
                ))
              ) : (
                <Text style={styles.emptyText}>
                  No work experience entries logged yet. Add roles in Profile.
                </Text>
              )}

              {/* Graded Capstones */}
              <Text style={styles.sectionHeading}>Graded Capstones</Text>
              {(user.capstoneSubmissions || []).length > 0 ? (
                (user.capstoneSubmissions || []).map((cap) => (
                  <View key={cap.id} style={styles.itemCard}>
                    <View style={styles.itemTopRow}>
                      <Text style={styles.itemTitle}>{cap.title}</Text>
                      <Text style={styles.scoreBadge}>{cap.score}/100</Text>
                    </View>
                    <Text style={styles.itemLink}>{cap.repoOrLiveUrl}</Text>
                    <Text style={styles.itemBullet}>{cap.summary}</Text>
                  </View>
                ))
              ) : (
                <Text style={styles.emptyText}>
                  Submit a Year 1–3 Capstone in the Labs tab to showcase live
                  work here.
                </Text>
              )}

              {/* Issued Certificates */}
              <Text style={styles.sectionHeading}>
                Verifiable Digital Certificates
              </Text>
              {(user.issuedCertificates || []).length > 0 ? (
                (user.issuedCertificates || []).map((cert) => (
                  <View key={cert.id} style={styles.itemCard}>
                    <Text style={styles.itemTitle}>{cert.title}</Text>
                    <Text style={styles.itemSub}>
                      ID: {cert.verificationCode} · {cert.category}
                      {cert.scoreLabel ? ` · ${cert.scoreLabel}` : ""}
                    </Text>
                  </View>
                ))
              ) : (
                <Text style={styles.emptyText}>
                  Claim your verified certificates in the Credentials Vault.
                </Text>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 10,
  },
  iconBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#E0F2FE",
    alignItems: "center",
    justifyContent: "center",
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: "700",
    color: "#0284C7",
    letterSpacing: 0.7,
  },
  title: {
    fontSize: 17,
    fontWeight: "800",
    color: "#0F172A",
    marginTop: 2,
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 19,
    color: "#475569",
    marginBottom: 12,
  },
  urlBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 11,
    paddingLeft: 10,
    paddingRight: 5,
    paddingVertical: 5,
    marginBottom: 12,
  },
  urlPrefix: {
    fontSize: 12,
    fontWeight: "700",
    color: "#64748B",
  },
  slugInput: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: "700",
    color: "#0F172A",
    paddingVertical: 5,
    paddingHorizontal: 4,
  },
  saveSlugBtn: {
    backgroundColor: "#0F172A",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  saveSlugBtnText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
  },
  metricsRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  metricPill: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    borderRadius: 10,
    paddingVertical: 9,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  metricVal: {
    fontSize: 15,
    fontWeight: "800",
    color: "#0F172A",
  },
  metricLbl: {
    fontSize: 10.5,
    color: "#64748B",
    fontWeight: "600",
    marginTop: 2,
  },
  actionRow: {
    flexDirection: "row",
    gap: 8,
  },
  copyBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#F1F5F9",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    paddingHorizontal: 13,
    paddingVertical: 11,
    borderRadius: 11,
  },
  copyBtnText: {
    fontSize: 12.5,
    fontWeight: "700",
    color: "#0F172A",
  },
  previewBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#0284C7",
    paddingVertical: 11,
    borderRadius: 11,
  },
  previewBtnText: {
    fontSize: 12.5,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  certShortcut: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#FFFBEB",
    borderWidth: 1,
    borderColor: "#FDE68A",
    borderRadius: 10,
    paddingVertical: 10,
    marginTop: 10,
  },
  certShortcutText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#92400E",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.58)",
    justifyContent: "center",
    padding: 16,
  },
  modalCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    maxHeight: "88%",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 12,
  },
  liveDotRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    flex: 1,
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  modalUrl: {
    fontSize: 11.5,
    fontWeight: "700",
    color: "#334155",
    flex: 1,
  },
  heroCard: {
    backgroundColor: "#0F172A",
    borderRadius: 14,
    padding: 15,
    marginBottom: 14,
  },
  heroTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatarLg: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#2563EB",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarLgText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
  },
  heroName: {
    fontSize: 17,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  heroRole: {
    fontSize: 12,
    color: "#CBD5E1",
    marginTop: 2,
  },
  rankTag: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginTop: 6,
  },
  rankTagText: {
    fontSize: 11,
    fontWeight: "800",
  },
  positioningQuote: {
    fontSize: 12.5,
    color: "#E2E8F0",
    lineHeight: 18,
    marginTop: 12,
    fontStyle: "italic",
  },
  sectionHeading: {
    fontSize: 13,
    fontWeight: "800",
    color: "#0F172A",
    marginTop: 10,
    marginBottom: 8,
  },
  proofGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  proofBox: {
    width: "48%",
    backgroundColor: "#F8FAFC",
    borderRadius: 10,
    padding: 11,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  proofNum: {
    fontSize: 18,
    fontWeight: "800",
    color: "#2563EB",
  },
  proofLbl: {
    fontSize: 11,
    color: "#475569",
    fontWeight: "600",
    marginTop: 2,
  },
  itemCard: {
    backgroundColor: "#F8FAFC",
    borderRadius: 11,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 8,
  },
  itemTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  itemTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: "#0F172A",
    flex: 1,
  },
  scoreBadge: {
    fontSize: 12,
    fontWeight: "800",
    color: "#059669",
  },
  itemSub: {
    fontSize: 11.5,
    color: "#64748B",
    marginTop: 2,
  },
  itemLink: {
    fontSize: 11.5,
    color: "#2563EB",
    marginTop: 3,
    marginBottom: 4,
  },
  itemBullet: {
    fontSize: 12,
    color: "#334155",
    lineHeight: 17,
    marginTop: 2,
  },
  emptyText: {
    fontSize: 12,
    color: "#64748B",
    marginBottom: 6,
  },
});
