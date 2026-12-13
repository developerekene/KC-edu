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
import {
  issueCertificateState,
  upsertCapstoneSubmission,
} from "../../redux/slice/user";
import {
  authService,
  isValidHttpUrl,
} from "../../redux/configration/auth.service";
import {
  CAPSTONE_BRIEFS,
  CapstoneBrief,
} from "../../utils/Constants/careerSuiteData";
import {
  getCareerTrack,
  STAGE_LABELS,
} from "../../utils/Constants/careerPathways";
import { CapstoneSubmission } from "../../utils/TypesAndInterface/TypesAndInterface";

const buildCode = (seed: string) => {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h * 37 + seed.charCodeAt(i)) % 999999;
  }
  return `KC-CAP-${String(Math.abs(h)).padStart(6, "0")}`;
};

export const CapstoneProjectsPanel: React.FC = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user);
  const submissions = user.capstoneSubmissions || [];
  const activeTrackId = user.careerProfile?.trackId || "frontend-engineering";

  const [showAllTracks, setShowAllTracks] = useState(false);
  const [selectedBrief, setSelectedBrief] = useState<CapstoneBrief | null>(null);
  const [repoUrl, setRepoUrl] = useState("");
  const [summaryText, setSummaryText] = useState("");
  const [viewingSubmission, setViewingSubmission] =
    useState<CapstoneSubmission | null>(null);

  const visibleBriefs = useMemo(() => {
    if (showAllTracks) return CAPSTONE_BRIEFS;
    const matched = CAPSTONE_BRIEFS.filter((b) => b.trackId === activeTrackId);
    return matched.length > 0 ? matched : CAPSTONE_BRIEFS;
  }, [showAllTracks, activeTrackId]);

  const openSubmitModal = (brief: CapstoneBrief) => {
    const existing = submissions.find((s) => s.id === brief.id);
    setSelectedBrief(brief);
    setRepoUrl(existing?.repoOrLiveUrl || "");
    setSummaryText(existing?.summary || "");
  };

  const handleGradeAndSubmit = () => {
    if (!selectedBrief) return;
    const cleanUrl = repoUrl.trim();
    const cleanSummary = summaryText.trim();

    if (!isValidHttpUrl(cleanUrl)) {
      Toast.show({
        type: "error",
        text1: "Valid Repository or Live URL Required",
        text2: "Enter a full URL starting with https:// or http://",
      });
      return;
    }
    if (cleanSummary.length < 30) {
      Toast.show({
        type: "error",
        text1: "Expand Your Architecture Summary",
        text2: "Write at least 30 characters describing your implementation & trade-offs.",
      });
      return;
    }

    const lower = cleanSummary.toLowerCase();
    const hasMetrics = /\d+%|\d+ms|\d+px|wcag|test|responsive|api|trade-off|performance|accessibility/.test(
      lower
    );
    const depthBonus = cleanSummary.length >= 120 ? 3 : cleanSummary.length >= 70 ? 2 : 1;

    const rubricBreakdown = selectedBrief.rubricCriteria.map((criterion, idx) => {
      const base = 19 + depthBonus + (hasMetrics ? 2 : 0) - (idx % 2);
      const score = Math.min(25, Math.max(17, base));
      const note =
        score >= 23
          ? "Strong production-grade execution with clear engineering rationale."
          : "Solid deliverable—consider adding quantified before/after benchmarks to push to 25/25.";
      return { criterion, score, max: 25, note };
    });

    const totalScore = rubricBreakdown.reduce((sum, r) => sum + r.score, 0);
    const mentorFeedback =
      totalScore >= 88
        ? "Excellent capstone! Clear architecture choices, verifiable live deliverable, and strong positioning readiness for intermediate interviews."
        : "Good foundation submitted. Strengthen your README with concrete metrics (accessibility audit, test coverage, or latency numbers) to elevate this into a standout case study.";

    const record: CapstoneSubmission = {
      id: selectedBrief.id,
      stageId: selectedBrief.stageId,
      trackId: selectedBrief.trackId,
      title: selectedBrief.title,
      repoOrLiveUrl: cleanUrl,
      summary: cleanSummary,
      submittedAt: new Date().toISOString(),
      status: "graded",
      score: totalScore,
      rubricBreakdown,
      mentorFeedback,
    };

    dispatch(upsertCapstoneSubmission(record));

    if (totalScore >= 75) {
      const recipient =
        `${user.firstName || ""} ${user.lastName || ""}`.trim() ||
        "Knowledge City Member";
      dispatch(
        issueCertificateState({
          id: `cert-cap-${selectedBrief.id}`,
          verificationCode: buildCode(
            `${user.uniqueId || "member"}-${selectedBrief.id}`
          ),
          title: selectedBrief.title,
          category: "Capstone",
          trackName: getCareerTrack(selectedBrief.trackId).name,
          recipientName: recipient,
          issuedAt: new Date().toISOString(),
          scoreLabel: `${totalScore}/100 Rubric Score`,
        })
      );
    }

    authService.syncLearningProgressToFirestore();
    setSelectedBrief(null);
    setViewingSubmission(record);

    Toast.show({
      type: "success",
      text1: `Capstone Graded · ${totalScore}/100`,
      text2: "Rubric breakdown & Capstone certificate saved to your profile.",
    });
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.iconBadge}>
          <Ionicons name="layers-outline" size={20} color="#EA580C" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.eyebrow}>PORTFOLIO PROOF OF WORK</Text>
          <Text style={styles.title}>Real-World Capstone Projects</Text>
        </View>
        <TouchableOpacity
          style={styles.filterBtn}
          onPress={() => setShowAllTracks((v) => !v)}
        >
          <Text style={styles.filterBtnText}>
            {showAllTracks ? "My Track" : "All Tracks"}
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.subtitle}>
        Submit live repositories and engineering write-ups for each Year
        District to receive structured 100-point rubric reviews and earn
        recruiter-ready Capstone certificates.
      </Text>

      <View style={styles.listWrap}>
        {visibleBriefs.map((brief) => {
          const submission = submissions.find((s) => s.id === brief.id);
          return (
            <View key={brief.id} style={styles.briefCard}>
              <View style={styles.briefTop}>
                <View style={styles.stageTag}>
                  <Text style={styles.stageTagText}>
                    {STAGE_LABELS[brief.stageId]}
                  </Text>
                </View>
                {submission ? (
                  <View style={styles.gradedPill}>
                    <Ionicons
                      name="checkmark-circle"
                      size={13}
                      color="#047857"
                    />
                    <Text style={styles.gradedPillText}>
                      Graded · {submission.score}/100
                    </Text>
                  </View>
                ) : (
                  <Text style={styles.pendingLabel}>Not Submitted</Text>
                )}
              </View>

              <Text style={styles.briefTitle}>{brief.title}</Text>
              <Text style={styles.briefDesc}>{brief.brief}</Text>

              <Text style={styles.subHeading}>Required Deliverables</Text>
              {brief.deliverables.map((d, idx) => (
                <View key={`${brief.id}-del-${idx}`} style={styles.bulletRow}>
                  <Ionicons
                    name="ellipse"
                    size={5}
                    color="#EA580C"
                    style={{ marginTop: 6 }}
                  />
                  <Text style={styles.bulletText}>{d}</Text>
                </View>
              ))}

              <View style={styles.btnRow}>
                <TouchableOpacity
                  style={styles.submitBtn}
                  onPress={() => openSubmitModal(brief)}
                >
                  <Ionicons
                    name="cloud-upload-outline"
                    size={15}
                    color="#FFFFFF"
                  />
                  <Text style={styles.submitBtnText}>
                    {submission ? "Update Submission" : "Submit Capstone"}
                  </Text>
                </TouchableOpacity>

                {submission && (
                  <TouchableOpacity
                    style={styles.rubricBtn}
                    onPress={() => setViewingSubmission(submission)}
                  >
                    <Ionicons
                      name="document-text-outline"
                      size={15}
                      color="#0F172A"
                    />
                    <Text style={styles.rubricBtnText}>View Rubric</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          );
        })}
      </View>

      {/* Submission Modal */}
      <Modal
        visible={Boolean(selectedBrief)}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedBrief(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle} numberOfLines={2}>
                {selectedBrief?.title}
              </Text>
              <TouchableOpacity onPress={() => setSelectedBrief(null)}>
                <Ionicons name="close" size={22} color="#475569" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.inputLabel}>
                GitHub Repository or Deployed Live URL *
              </Text>
              <TextInput
                style={styles.input}
                autoCapitalize="none"
                value={repoUrl}
                onChangeText={(txt: string) => setRepoUrl(txt)}
                placeholder="https://github.com/username/capstone-project"
                placeholderTextColor="#94A3B8"
              />

              <Text style={styles.inputLabel}>
                Architecture, Trade-Offs & Impact Summary *
              </Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                multiline
                value={summaryText}
                onChangeText={(txt: string) => setSummaryText(txt)}
                placeholder="Explain your component structure, accessibility checks, automated tests, and measurable outcomes..."
                placeholderTextColor="#94A3B8"
              />

              <Text style={styles.rubricPreviewLabel}>
                Evaluated across 4 Mentor Rubric Criteria (25 pts each):
              </Text>
              {selectedBrief?.rubricCriteria.map((c) => (
                <Text key={c} style={styles.rubricPreviewItem}>
                  • {c}
                </Text>
              ))}

              <TouchableOpacity
                style={[styles.submitBtn, { marginTop: 14, paddingVertical: 13 }]}
                onPress={handleGradeAndSubmit}
              >
                <Ionicons name="ribbon-outline" size={16} color="#FFFFFF" />
                <Text style={styles.submitBtnText}>
                  Submit for Rubric Evaluation
                </Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Rubric Feedback Modal */}
      <Modal
        visible={Boolean(viewingSubmission)}
        transparent
        animationType="fade"
        onRequestClose={() => setViewingSubmission(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Mentor Rubric Evaluation</Text>
              <TouchableOpacity onPress={() => setViewingSubmission(null)}>
                <Ionicons name="close" size={22} color="#475569" />
              </TouchableOpacity>
            </View>

            {viewingSubmission && (
              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.scoreHero}>
                  <Text style={styles.scoreHeroNum}>
                    {viewingSubmission.score} / 100
                  </Text>
                  <Text style={styles.scoreHeroTitle}>
                    {viewingSubmission.title}
                  </Text>
                  <Text style={styles.scoreHeroUrl}>
                    {viewingSubmission.repoOrLiveUrl}
                  </Text>
                </View>

                <View style={styles.feedbackBox}>
                  <Text style={styles.feedbackHeading}>Reviewer Summary</Text>
                  <Text style={styles.feedbackText}>
                    {viewingSubmission.mentorFeedback}
                  </Text>
                </View>

                {viewingSubmission.rubricBreakdown.map((item) => (
                  <View key={item.criterion} style={styles.rubricRow}>
                    <View style={styles.rubricRowTop}>
                      <Text style={styles.rubricCrit}>{item.criterion}</Text>
                      <Text style={styles.rubricPts}>
                        {item.score}/{item.max}
                      </Text>
                    </View>
                    <Text style={styles.rubricNote}>{item.note}</Text>
                  </View>
                ))}
              </ScrollView>
            )}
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
    backgroundColor: "#FFF7ED",
    alignItems: "center",
    justifyContent: "center",
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: "700",
    color: "#EA580C",
    letterSpacing: 0.7,
  },
  title: {
    fontSize: 17,
    fontWeight: "800",
    color: "#0F172A",
    marginTop: 2,
  },
  filterBtn: {
    backgroundColor: "#FFF7ED",
    borderWidth: 1,
    borderColor: "#FED7AA",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 9,
  },
  filterBtnText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#C2410C",
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 19,
    color: "#475569",
    marginBottom: 14,
  },
  listWrap: {
    gap: 12,
  },
  briefCard: {
    backgroundColor: "#F8FAFC",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  briefTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
    gap: 8,
  },
  stageTag: {
    backgroundColor: "#FFEDD5",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  stageTagText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#9A3412",
  },
  gradedPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#D1FAE5",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  gradedPillText: {
    fontSize: 11,
    fontWeight: "800",
    color: "#047857",
  },
  pendingLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#64748B",
  },
  briefTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 5,
  },
  briefDesc: {
    fontSize: 12.5,
    color: "#475569",
    lineHeight: 18,
    marginBottom: 10,
  },
  subHeading: {
    fontSize: 11.5,
    fontWeight: "800",
    color: "#334155",
    marginBottom: 5,
  },
  bulletRow: {
    flexDirection: "row",
    gap: 7,
    marginBottom: 3,
  },
  bulletText: {
    flex: 1,
    fontSize: 12,
    color: "#334155",
    lineHeight: 17,
  },
  btnRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 12,
  },
  submitBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#EA580C",
    paddingVertical: 10,
    borderRadius: 10,
  },
  submitBtnText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
  rubricBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
  },
  rubricBtnText: {
    color: "#0F172A",
    fontSize: 12.5,
    fontWeight: "700",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.55)",
    justifyContent: "center",
    padding: 18,
  },
  modalCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    maxHeight: "85%",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    marginBottom: 12,
  },
  modalTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: "800",
    color: "#0F172A",
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#334155",
    marginBottom: 5,
    marginTop: 8,
  },
  input: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    color: "#0F172A",
  },
  textArea: {
    minHeight: 96,
    textAlignVertical: "top",
  },
  rubricPreviewLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#475569",
    marginTop: 12,
    marginBottom: 4,
  },
  rubricPreviewItem: {
    fontSize: 12,
    color: "#64748B",
    lineHeight: 18,
  },
  scoreHero: {
    backgroundColor: "#0F172A",
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
  },
  scoreHeroNum: {
    fontSize: 24,
    fontWeight: "800",
    color: "#34D399",
  },
  scoreHeroTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
    marginTop: 4,
  },
  scoreHeroUrl: {
    fontSize: 11,
    color: "#93C5FD",
    marginTop: 4,
  },
  feedbackBox: {
    backgroundColor: "#ECFDF5",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#A7F3D0",
    marginBottom: 12,
  },
  feedbackHeading: {
    fontSize: 12,
    fontWeight: "800",
    color: "#065F46",
    marginBottom: 3,
  },
  feedbackText: {
    fontSize: 12.5,
    color: "#047857",
    lineHeight: 18,
  },
  rubricRow: {
    backgroundColor: "#F8FAFC",
    borderRadius: 10,
    padding: 11,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 8,
  },
  rubricRowTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 3,
  },
  rubricCrit: {
    fontSize: 13,
    fontWeight: "700",
    color: "#0F172A",
    flex: 1,
  },
  rubricPts: {
    fontSize: 13,
    fontWeight: "800",
    color: "#EA580C",
  },
  rubricNote: {
    fontSize: 12,
    color: "#475569",
    lineHeight: 17,
  },
});
