import React, { useMemo, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Toast from "react-native-toast-message";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { addQuarterlyCheckIn } from "../../redux/slice/user";
import { authService } from "../../redux/configration/auth.service";
import { PROMOTION_RUBRIC_DIMENSIONS } from "../../utils/Constants/careerSuiteData";
import { QuarterlyCheckIn } from "../../utils/TypesAndInterface/TypesAndInterface";

const getCurrentQuarterLabel = () => {
  const now = new Date();
  const q = Math.floor(now.getMonth() / 3) + 1;
  return `Q${q} ${now.getFullYear()}`;
};

export const QuarterlyCheckInPanel: React.FC = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user);
  const checkIns = user.quarterlyCheckIns || [];

  const [quarterLabel, setQuarterLabel] = useState(getCurrentQuarterLabel());
  const [scores, setScores] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    PROMOTION_RUBRIC_DIMENSIONS.forEach((d) => {
      initial[d.id] = 3;
    });
    return initial;
  });
  const [winsInput, setWinsInput] = useState("");
  const [nextFocus, setNextFocus] = useState("");
  const [showForm, setShowForm] = useState(checkIns.length === 0);

  const avgScore = useMemo(() => {
    const vals = Object.values(scores);
    if (!vals.length) return 0;
    const sum = vals.reduce((a, b) => a + b, 0);
    return Math.round((sum / vals.length) * 10) / 10;
  }, [scores]);

  const liveTopGaps = useMemo(() => {
    return [...PROMOTION_RUBRIC_DIMENSIONS]
      .sort((a, b) => (scores[a.id] || 0) - (scores[b.id] || 0))
      .slice(0, 3);
  }, [scores]);

  const readinessTier = useMemo(() => {
    if (avgScore >= 4.2)
      return { label: "Promotion Ready", color: "#047857", bg: "#D1FAE5" };
    if (avgScore >= 3.3)
      return { label: "On Track", color: "#1D4ED8", bg: "#DBEAFE" };
    return { label: "Building Momentum", color: "#B45309", bg: "#FEF3C7" };
  }, [avgScore]);

  const handleSaveCheckIn = () => {
    const cleanQuarter = quarterLabel.trim() || getCurrentQuarterLabel();
    const parsedWins = winsInput
      .split(/\n|;/)
      .map((w) => w.trim())
      .filter(Boolean);

    if (parsedWins.length === 0) {
      Toast.show({
        type: "error",
        text1: "Add at least 1 workplace or learning win",
        text2: "Document one concrete outcome from the last 90 days.",
      });
      return;
    }

    const record: QuarterlyCheckIn = {
      id: `qci-${Date.now()}`,
      quarterLabel: cleanQuarter,
      createdAt: new Date().toISOString(),
      wins: parsedWins,
      rubricScores: { ...scores },
      averageScore: avgScore,
      topGaps: liveTopGaps.map((g) => `${g.label}: ${g.gapAction}`),
      next90DayFocus:
        nextFocus.trim() || liveTopGaps[0]?.gapAction || "Execute next pathway milestone.",
    };

    dispatch(addQuarterlyCheckIn(record));
    authService.syncLearningProgressToFirestore();

    setWinsInput("");
    setNextFocus("");
    setShowForm(false);

    Toast.show({
      type: "success",
      text1: `${cleanQuarter} Check-In Logged`,
      text2: `Promotion Readiness Score: ${avgScore}/5.0 (${readinessTier.label})`,
    });
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.iconBadge}>
          <Ionicons name="calendar-outline" size={20} color="#7C3AED" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.eyebrow}>90-DAY CAREER REVIEW</Text>
          <Text style={styles.title}>Quarterly Check-In & Promotion Rubric</Text>
        </View>
        <TouchableOpacity
          style={styles.toggleBtn}
          onPress={() => setShowForm((v) => !v)}
        >
          <Ionicons
            name={showForm ? "chevron-up" : "add"}
            size={16}
            color="#7C3AED"
          />
          <Text style={styles.toggleBtnText}>
            {showForm ? "Hide" : "New Review"}
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.subtitle}>
        Score yourself every 90 days across 5 promotion dimensions to pinpoint
        your Top 3 Promotion Gaps and keep your{" "}
        {user.careerProfile?.targetYears || 3}-year trajectory accountable.
      </Text>

      {showForm && (
        <View style={styles.formBox}>
          <View style={styles.quarterRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.inputLabel}>Review Period</Text>
              <TextInput
                style={styles.input}
                value={quarterLabel}
                onChangeText={(txt: string) => setQuarterLabel(txt)}
                placeholder="e.g., Q4 2026"
                placeholderTextColor="#94A3B8"
              />
            </View>
            <View
              style={[
                styles.liveScoreCard,
                { backgroundColor: readinessTier.bg },
              ]}
            >
              <Text style={[styles.liveScoreNum, { color: readinessTier.color }]}>
                {avgScore.toFixed(1)}/5
              </Text>
              <Text
                style={[styles.liveScoreLabel, { color: readinessTier.color }]}
              >
                {readinessTier.label}
              </Text>
            </View>
          </View>

          <Text style={styles.sectionHeading}>Rate Each Rubric Dimension (1–5)</Text>
          {PROMOTION_RUBRIC_DIMENSIONS.map((dim) => {
            const val = scores[dim.id] || 3;
            return (
              <View key={dim.id} style={styles.dimCard}>
                <View style={styles.dimHeader}>
                  <Text style={styles.dimLabel}>{dim.label}</Text>
                  <Text style={styles.dimValue}>{val} / 5</Text>
                </View>
                <Text style={styles.dimDesc}>{dim.description}</Text>
                <View style={styles.ratingRow}>
                  {[1, 2, 3, 4, 5].map((n) => {
                    const selected = val === n;
                    return (
                      <TouchableOpacity
                        key={`${dim.id}-${n}`}
                        style={[
                          styles.ratingPill,
                          selected && styles.ratingPillActive,
                        ]}
                        onPress={() =>
                          setScores((prev) => ({ ...prev, [dim.id]: n }))
                        }
                      >
                        <Text
                          style={[
                            styles.ratingPillText,
                            selected && styles.ratingPillTextActive,
                          ]}
                        >
                          {n}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            );
          })}

          {/* Auto-diagnosed Top 3 Gaps */}
          <View style={styles.gapBox}>
            <View style={styles.gapHeaderRow}>
              <Ionicons name="bulb-outline" size={16} color="#B45309" />
              <Text style={styles.gapTitle}>Auto-Diagnosed Top 3 Promotion Gaps</Text>
            </View>
            {liveTopGaps.map((g, idx) => (
              <View key={g.id} style={styles.gapItem}>
                <Text style={styles.gapIndex}>{idx + 1}.</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.gapName}>
                    {g.label} ({scores[g.id]}/5)
                  </Text>
                  <Text style={styles.gapAction}>{g.gapAction}</Text>
                </View>
              </View>
            ))}
          </View>

          <Text style={styles.inputLabel}>
            Key Wins This Quarter (one per line or separated by ;)
          </Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            multiline
            value={winsInput}
            onChangeText={(txt: string) => setWinsInput(txt)}
            placeholder="e.g., Shipped responsive dashboard cards; Reduced mobile CSS bugs by 30%"
            placeholderTextColor="#94A3B8"
          />

          <Text style={styles.inputLabel}>Next 90-Day Strategic Focus</Text>
          <TextInput
            style={styles.input}
            value={nextFocus}
            onChangeText={(txt: string) => setNextFocus(txt)}
            placeholder="e.g., Complete Year 2 Capstone and lead a PR review session"
            placeholderTextColor="#94A3B8"
          />

          <TouchableOpacity
            style={styles.saveBtn}
            onPress={handleSaveCheckIn}
          >
            <Ionicons name="checkmark-circle" size={17} color="#FFFFFF" />
            <Text style={styles.saveBtnText}>Save Quarterly Check-In</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* History Timeline */}
      {checkIns.length > 0 && (
        <View style={styles.historyWrap}>
          <Text style={styles.sectionHeading}>
            Saved Check-In History ({checkIns.length})
          </Text>
          {checkIns.map((item) => (
            <View key={item.id} style={styles.historyCard}>
              <View style={styles.historyTop}>
                <View>
                  <Text style={styles.historyQuarter}>{item.quarterLabel}</Text>
                  <Text style={styles.historyDate}>
                    Logged {new Date(item.createdAt).toLocaleDateString()}
                  </Text>
                </View>
                <View style={styles.historyScoreBadge}>
                  <Text style={styles.historyScoreText}>
                    {item.averageScore.toFixed(1)} / 5.0
                  </Text>
                </View>
              </View>

              <Text style={styles.historySubTitle}>Wins Logged:</Text>
              {item.wins.map((w, idx) => (
                <Text key={`${item.id}-w-${idx}`} style={styles.historyBullet}>
                  • {w}
                </Text>
              ))}

              <Text style={[styles.historySubTitle, { marginTop: 8 }]}>
                Next 90-Day Focus:
              </Text>
              <Text style={styles.historyFocus}>{item.next90DayFocus}</Text>
            </View>
          ))}
        </View>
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
    backgroundColor: "#F5F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: "700",
    color: "#7C3AED",
    letterSpacing: 0.7,
  },
  title: {
    fontSize: 17,
    fontWeight: "800",
    color: "#0F172A",
    marginTop: 2,
  },
  toggleBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#F5F3FF",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 9,
  },
  toggleBtnText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#7C3AED",
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 19,
    color: "#475569",
    marginBottom: 14,
  },
  formBox: {
    gap: 12,
    backgroundColor: "#F8FAFC",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  quarterRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 10,
  },
  liveScoreCard: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: "center",
    minWidth: 108,
  },
  liveScoreNum: {
    fontSize: 16,
    fontWeight: "800",
  },
  liveScoreLabel: {
    fontSize: 10,
    fontWeight: "700",
    marginTop: 1,
  },
  sectionHeading: {
    fontSize: 13,
    fontWeight: "800",
    color: "#0F172A",
    marginTop: 4,
  },
  dimCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 6,
  },
  dimHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dimLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#0F172A",
    flex: 1,
  },
  dimValue: {
    fontSize: 12,
    fontWeight: "800",
    color: "#7C3AED",
  },
  dimDesc: {
    fontSize: 12,
    color: "#64748B",
    lineHeight: 17,
  },
  ratingRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 4,
  },
  ratingPill: {
    flex: 1,
    paddingVertical: 7,
    borderRadius: 8,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#CBD5E1",
  },
  ratingPillActive: {
    backgroundColor: "#7C3AED",
    borderColor: "#7C3AED",
  },
  ratingPillText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#334155",
  },
  ratingPillTextActive: {
    color: "#FFFFFF",
  },
  gapBox: {
    backgroundColor: "#FFFBEB",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#FDE68A",
    gap: 8,
  },
  gapHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  gapTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: "#92400E",
  },
  gapItem: {
    flexDirection: "row",
    gap: 8,
  },
  gapIndex: {
    fontSize: 12,
    fontWeight: "800",
    color: "#B45309",
  },
  gapName: {
    fontSize: 12,
    fontWeight: "700",
    color: "#78350F",
  },
  gapAction: {
    fontSize: 12,
    color: "#92400E",
    lineHeight: 17,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#334155",
    marginBottom: 4,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    color: "#0F172A",
  },
  textArea: {
    minHeight: 74,
    textAlignVertical: "top",
  },
  saveBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#7C3AED",
    paddingVertical: 13,
    borderRadius: 12,
    marginTop: 4,
  },
  saveBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  historyWrap: {
    marginTop: 14,
    gap: 10,
  },
  historyCard: {
    backgroundColor: "#F8FAFC",
    borderRadius: 12,
    padding: 13,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  historyTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  historyQuarter: {
    fontSize: 14,
    fontWeight: "800",
    color: "#0F172A",
  },
  historyDate: {
    fontSize: 11,
    color: "#64748B",
  },
  historyScoreBadge: {
    backgroundColor: "#EDE9FE",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  historyScoreText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#6D28D9",
  },
  historySubTitle: {
    fontSize: 11,
    fontWeight: "700",
    color: "#475569",
    marginBottom: 3,
  },
  historyBullet: {
    fontSize: 12,
    color: "#1E293B",
    lineHeight: 18,
  },
  historyFocus: {
    fontSize: 12,
    color: "#5B21B6",
    fontWeight: "600",
    lineHeight: 18,
  },
});
