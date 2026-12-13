import React, { useEffect, useMemo, useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Toast from "react-native-toast-message";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { saveDiagnosticResultState } from "../../redux/slice/user";
import { authService } from "../../redux/configration/auth.service";
import {
  CAREER_TRACKS,
  getCareerTrack,
  STAGE_LABELS,
} from "../../utils/Constants/careerPathways";
import { DIAGNOSTIC_BANKS } from "../../utils/Constants/careerSuiteData";
import {
  CareerStageId,
  CareerTrackId,
  DiagnosticResult,
} from "../../utils/TypesAndInterface/TypesAndInterface";

interface DiagnosticPlacementCardProps {
  onOpenPathway?: () => void;
}

const getProficiencyMeta = (pct: number) => {
  if (pct >= 85) return { label: "Advanced", color: "#059669", bg: "#D1FAE5" };
  if (pct >= 65) return { label: "Proficient", color: "#2563EB", bg: "#DBEAFE" };
  if (pct >= 40) return { label: "Developing", color: "#D97706", bg: "#FEF3C7" };
  return { label: "Foundation", color: "#DC2626", bg: "#FEE2E2" };
};

export const DiagnosticPlacementCard: React.FC<DiagnosticPlacementCardProps> = ({
  onOpenPathway,
}) => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user);

  const defaultTrack: CareerTrackId =
    user.careerProfile?.trackId || "frontend-engineering";

  const [selectedTrack, setSelectedTrack] = useState<CareerTrackId>(defaultTrack);
  const [quizActive, setQuizActive] = useState(false);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!quizActive) {
      setSelectedTrack(defaultTrack);
    }
  }, [defaultTrack, quizActive]);

  const questions = useMemo(
    () => DIAGNOSTIC_BANKS[selectedTrack] || DIAGNOSTIC_BANKS["frontend-engineering"],
    [selectedTrack]
  );

  const savedResult: DiagnosticResult | null =
    user.diagnosticResult && user.diagnosticResult.trackId === selectedTrack
      ? user.diagnosticResult
      : user.diagnosticResult || null;

  const trackMeta = useMemo(
    () => getCareerTrack(selectedTrack),
    [selectedTrack]
  );

  const startDiagnostic = () => {
    setAnswers({});
    setQuestionIdx(0);
    setQuizActive(true);
  };

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleCompleteDiagnostic = () => {
    let correctTotal = 0;
    const skillBuckets: Record<string, { correct: number; total: number }> = {};
    let y1Correct = 0;
    let y1Total = 0;
    let y2Correct = 0;
    let y2Total = 0;

    for (const q of questions) {
      const picked = answers[q.id];
      const isCorrect = picked === q.correctIndex;
      if (isCorrect) correctTotal += 1;

      if (!skillBuckets[q.skillArea]) {
        skillBuckets[q.skillArea] = { correct: 0, total: 0 };
      }
      skillBuckets[q.skillArea].total += 1;
      if (isCorrect) skillBuckets[q.skillArea].correct += 1;

      if (q.stageWeight === "year-1") {
        y1Total += 1;
        if (isCorrect) y1Correct += 1;
      } else if (q.stageWeight === "year-2") {
        y2Total += 1;
        if (isCorrect) y2Correct += 1;
      }
    }

    const overallScore =
      questions.length > 0
        ? Math.round((correctTotal / questions.length) * 100)
        : 0;

    const skillScores: Record<string, number> = {};
    Object.keys(skillBuckets).forEach((area) => {
      const b = skillBuckets[area];
      // Add baseline 20% credit for attempt so visual radar stays legible
      skillScores[area] = Math.round((b.correct / Math.max(1, b.total)) * 100);
    });

    const y1Pct = y1Total > 0 ? (y1Correct / y1Total) * 100 : overallScore;
    const y2Pct = y2Total > 0 ? (y2Correct / y2Total) * 100 : overallScore;

    let recommendedStartStage: CareerStageId = "year-1";
    const testedOutMilestones: string[] = [];

    if (overallScore >= 85 && y1Pct >= 75 && y2Pct >= 75) {
      recommendedStartStage = "year-3";
      // Credit Year 1 course/test milestones and first Year 2 milestone
      const y1Stage = trackMeta.stages.find((s) => s.stageId === "year-1");
      y1Stage?.milestones
        .filter((m) => m.kind === "course" || m.kind === "test")
        .forEach((m) => testedOutMilestones.push(m.id));
    } else if (overallScore >= 65 && y1Pct >= 66) {
      recommendedStartStage = "year-2";
      const y1Stage = trackMeta.stages.find((s) => s.stageId === "year-1");
      y1Stage?.milestones
        .filter((m) => m.kind === "course")
        .slice(0, 1)
        .forEach((m) => testedOutMilestones.push(m.id));
    }

    const result: DiagnosticResult = {
      trackId: selectedTrack,
      completedAt: new Date().toISOString(),
      overallScore,
      skillScores,
      recommendedStartStage,
      testedOutMilestones,
    };

    dispatch(saveDiagnosticResultState(result));
    authService.syncLearningProgressToFirestore();
    setQuizActive(false);

    Toast.show({
      type: "success",
      text1: `Diagnostic Complete · ${overallScore}%`,
      text2:
        testedOutMilestones.length > 0
          ? `Placed in ${STAGE_LABELS[recommendedStartStage]} (${testedOutMilestones.length} milestone(s) credited).`
          : `Recommended starting district: ${STAGE_LABELS[recommendedStartStage]}.`,
    });
  };

  const currentQ = questions[questionIdx];
  const answeredCount = Object.keys(answers).length;

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.headerRow}>
        <View style={styles.iconBadge}>
          <Ionicons name="analytics-outline" size={20} color="#2563EB" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.eyebrow}>ADAPTIVE PLACEMENT & SKILL RADAR</Text>
          <Text style={styles.title}>Career Diagnostic Assessment</Text>
        </View>
        {savedResult && !quizActive && (
          <View style={styles.scorePill}>
            <Text style={styles.scorePillText}>{savedResult.overallScore}%</Text>
          </View>
        )}
      </View>

      <Text style={styles.subtitle}>
        Benchmark your current skill mastery across your career track to unlock a
        visual Skill Radar and automatically test out of foundational pathway
        milestones you already know.
      </Text>

      {/* Track selector */}
      {!quizActive && (
        <View style={styles.trackWrap}>
          {CAREER_TRACKS.map((track) => {
            const active = track.id === selectedTrack;
            return (
              <TouchableOpacity
                key={track.id}
                style={[styles.trackChip, active && styles.trackChipActive]}
                onPress={() => setSelectedTrack(track.id)}
              >
                <Ionicons
                  name={track.icon as any}
                  size={14}
                  color={active ? "#FFFFFF" : "#475569"}
                />
                <Text
                  style={[
                    styles.trackChipText,
                    active && styles.trackChipTextActive,
                  ]}
                >
                  {track.shortName}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      {/* Active Quiz Flow */}
      {quizActive && currentQ ? (
        <View style={styles.quizBox}>
          <View style={styles.quizTopRow}>
            <Text style={styles.quizStep}>
              Question {questionIdx + 1} of {questions.length}
            </Text>
            <View style={styles.skillTag}>
              <Text style={styles.skillTagText}>{currentQ.skillArea}</Text>
            </View>
          </View>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${Math.round(
                    ((questionIdx + 1) / questions.length) * 100
                  )}%`,
                },
              ]}
            />
          </View>

          <Text style={styles.questionText}>{currentQ.question}</Text>

          <View style={styles.optionsList}>
            {currentQ.options.map((opt, idx) => {
              const selected = answers[currentQ.id] === idx;
              return (
                <TouchableOpacity
                  key={`${currentQ.id}-${idx}`}
                  style={[styles.optionBtn, selected && styles.optionBtnActive]}
                  onPress={() => handleSelectOption(currentQ.id, idx)}
                >
                  <View
                    style={[
                      styles.optionRadio,
                      selected && styles.optionRadioActive,
                    ]}
                  >
                    {selected && <View style={styles.optionRadioDot} />}
                  </View>
                  <Text
                    style={[
                      styles.optionText,
                      selected && styles.optionTextActive,
                    ]}
                  >
                    {opt}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.quizNavRow}>
            <TouchableOpacity
              style={styles.secondaryBtn}
              onPress={() => {
                if (questionIdx === 0) {
                  setQuizActive(false);
                } else {
                  setQuestionIdx((i) => i - 1);
                }
              }}
            >
              <Text style={styles.secondaryBtnText}>
                {questionIdx === 0 ? "Cancel" : "Previous"}
              </Text>
            </TouchableOpacity>

            {questionIdx < questions.length - 1 ? (
              <TouchableOpacity
                style={[
                  styles.primaryBtn,
                  answers[currentQ.id] === undefined && styles.disabledBtn,
                ]}
                disabled={answers[currentQ.id] === undefined}
                onPress={() => setQuestionIdx((i) => i + 1)}
              >
                <Text style={styles.primaryBtnText}>Next Question</Text>
                <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={[
                  styles.primaryBtn,
                  answeredCount < questions.length && styles.disabledBtn,
                ]}
                disabled={answeredCount < questions.length}
                onPress={handleCompleteDiagnostic}
              >
                <Ionicons name="checkmark-done" size={16} color="#FFFFFF" />
                <Text style={styles.primaryBtnText}>Generate Skill Radar</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      ) : (
        <>
          {/* Results & Skill Radar Matrix */}
          {savedResult ? (
            <View style={styles.resultBox}>
              <View style={styles.placementBanner}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.placementLabel}>RECOMMENDED STARTING DISTRICT</Text>
                  <Text style={styles.placementValue}>
                    {STAGE_LABELS[savedResult.recommendedStartStage]}
                  </Text>
                  <Text style={styles.placementSub}>
                    Track: {getCareerTrack(savedResult.trackId).name} ·{" "}
                    {savedResult.testedOutMilestones.length > 0
                      ? `${savedResult.testedOutMilestones.length} foundation milestone(s) auto-credited`
                      : "Start from Year 1 core foundations"}
                  </Text>
                </View>
                <View style={styles.bigScoreCircle}>
                  <Text style={styles.bigScoreNum}>{savedResult.overallScore}%</Text>
                  <Text style={styles.bigScoreSub}>Score</Text>
                </View>
              </View>

              <Text style={styles.radarHeading}>Skill Radar Breakdown</Text>
              <View style={styles.radarList}>
                {Object.entries(savedResult.skillScores).map(([area, pct]) => {
                  const meta = getProficiencyMeta(pct);
                  return (
                    <View key={area} style={styles.radarRow}>
                      <View style={styles.radarLabelRow}>
                        <Text style={styles.radarSkill}>{area}</Text>
                        <View
                          style={[
                            styles.levelBadge,
                            { backgroundColor: meta.bg },
                          ]}
                        >
                          <Text
                            style={[
                              styles.levelBadgeText,
                              { color: meta.color },
                            ]}
                          >
                            {meta.label} · {pct}%
                          </Text>
                        </View>
                      </View>
                      <View style={styles.radarBarTrack}>
                        <View
                          style={[
                            styles.radarBarFill,
                            {
                              width: `${Math.max(8, pct)}%`,
                              backgroundColor: meta.color,
                            },
                          ]}
                        />
                      </View>
                    </View>
                  );
                })}
              </View>

              <View style={styles.actionRow}>
                <TouchableOpacity
                  style={styles.secondaryBtn}
                  onPress={startDiagnostic}
                >
                  <Ionicons name="refresh" size={15} color="#1E293B" />
                  <Text style={styles.secondaryBtnText}>Retake Diagnostic</Text>
                </TouchableOpacity>
                {onOpenPathway && (
                  <TouchableOpacity
                    style={styles.primaryBtn}
                    onPress={onOpenPathway}
                  >
                    <Text style={styles.primaryBtnText}>View Updated Roadmap</Text>
                    <Ionicons name="compass-outline" size={15} color="#FFFFFF" />
                  </TouchableOpacity>
                )}
              </View>
            </View>
          ) : (
            <View style={styles.emptyPrompt}>
              <View style={styles.emptyMetaRow}>
                <View style={styles.metaStat}>
                  <Ionicons name="help-circle-outline" size={16} color="#2563EB" />
                  <Text style={styles.metaStatText}>
                    {questions.length} adaptive questions
                  </Text>
                </View>
                <View style={styles.metaStat}>
                  <Ionicons name="flash-outline" size={16} color="#059669" />
                  <Text style={styles.metaStatText}>Instant milestone test-out</Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.fullPrimaryBtn}
                onPress={startDiagnostic}
              >
                <Ionicons name="play-circle" size={18} color="#FFFFFF" />
                <Text style={styles.primaryBtnText}>
                  Start {trackMeta.shortName} Diagnostic Test
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </>
      )}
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
    backgroundColor: "#EFF6FF",
    alignItems: "center",
    justifyContent: "center",
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: "700",
    color: "#2563EB",
    letterSpacing: 0.7,
  },
  title: {
    fontSize: 17,
    fontWeight: "800",
    color: "#0F172A",
    marginTop: 2,
  },
  scorePill: {
    backgroundColor: "#DBEAFE",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  scorePillText: {
    fontSize: 13,
    fontWeight: "800",
    color: "#1D4ED8",
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 19,
    color: "#475569",
    marginBottom: 14,
  },
  trackWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 14,
  },
  trackChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 10,
    backgroundColor: "#F1F5F9",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  trackChipActive: {
    backgroundColor: "#0F172A",
    borderColor: "#0F172A",
  },
  trackChipText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#334155",
  },
  trackChipTextActive: {
    color: "#FFFFFF",
  },
  quizBox: {
    backgroundColor: "#F8FAFC",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  quizTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  quizStep: {
    fontSize: 12,
    fontWeight: "700",
    color: "#475569",
  },
  skillTag: {
    backgroundColor: "#EFF6FF",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  skillTagText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#2563EB",
  },
  progressTrack: {
    height: 6,
    backgroundColor: "#E2E8F0",
    borderRadius: 999,
    overflow: "hidden",
    marginBottom: 14,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#2563EB",
    borderRadius: 999,
  },
  questionText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0F172A",
    lineHeight: 22,
    marginBottom: 12,
  },
  optionsList: {
    gap: 8,
    marginBottom: 14,
  },
  optionBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#CBD5E1",
  },
  optionBtnActive: {
    borderColor: "#2563EB",
    backgroundColor: "#EFF6FF",
  },
  optionRadio: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: "#94A3B8",
    alignItems: "center",
    justifyContent: "center",
  },
  optionRadioActive: {
    borderColor: "#2563EB",
  },
  optionRadioDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#2563EB",
  },
  optionText: {
    flex: 1,
    fontSize: 13,
    color: "#1E293B",
    lineHeight: 19,
  },
  optionTextActive: {
    fontWeight: "700",
    color: "#1E3A8A",
  },
  quizNavRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  resultBox: {
    gap: 14,
  },
  placementBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#0F172A",
    borderRadius: 14,
    padding: 14,
  },
  placementLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: "#93C5FD",
    letterSpacing: 0.7,
  },
  placementValue: {
    fontSize: 16,
    fontWeight: "800",
    color: "#FFFFFF",
    marginTop: 3,
  },
  placementSub: {
    fontSize: 12,
    color: "#CBD5E1",
    marginTop: 4,
  },
  bigScoreCircle: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: "#1E293B",
    borderWidth: 2,
    borderColor: "#38BDF8",
    alignItems: "center",
    justifyContent: "center",
  },
  bigScoreNum: {
    fontSize: 17,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  bigScoreSub: {
    fontSize: 10,
    color: "#94A3B8",
  },
  radarHeading: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
  },
  radarList: {
    gap: 10,
  },
  radarRow: {
    gap: 5,
  },
  radarLabelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  radarSkill: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1E293B",
  },
  levelBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  levelBadgeText: {
    fontSize: 11,
    fontWeight: "700",
  },
  radarBarTrack: {
    height: 8,
    borderRadius: 999,
    backgroundColor: "#E2E8F0",
    overflow: "hidden",
  },
  radarBarFill: {
    height: "100%",
    borderRadius: 999,
  },
  actionRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 4,
  },
  emptyPrompt: {
    backgroundColor: "#F8FAFC",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 12,
  },
  emptyMetaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 14,
  },
  metaStat: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  metaStatText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#334155",
  },
  fullPrimaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#2563EB",
    paddingVertical: 13,
    borderRadius: 12,
  },
  primaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#2563EB",
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 11,
    flex: 1,
  },
  primaryBtnText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
  secondaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: "#CBD5E1",
  },
  secondaryBtnText: {
    color: "#1E293B",
    fontSize: 13,
    fontWeight: "700",
  },
  disabledBtn: {
    opacity: 0.45,
  },
});
