import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import BackButton from "../components/common/BackButton";

type CityStats = {
  budget: number;
  publicTrust: number;
  sustainability: number;
  waterReserve: number;
  populationSatisfaction: number;
};

const STAT_LABELS: Record<string, string> = {
  budget: "City Budget",
  publicTrust: "Public Trust",
  sustainability: "Sustainability",
  waterReserve: "Water Reserve",
  populationSatisfaction: "Citizen Satisfaction",
};

const ChallengeGameMode: React.FC<any> = ({ route, navigation }) => {
  const { challenge } = route.params;
  const [currentDecisionIndex, setCurrentDecisionIndex] = useState<number | null>(
    null
  );
  const [feedback, setFeedback] = useState<string | null>(null);
  const [gameEnded, setGameEnded] = useState(false);
  const [outcomeStatus, setOutcomeStatus] = useState<"WIN" | "FAIL" | null>(
    null
  );
  const [state, setState] = useState<CityStats>(challenge.gameplay.initialState);

  const computeNextState = (prev: any, impact: any): CityStats => ({
    ...prev,
    ...Object.keys(impact).reduce(
      (acc, key) => ({ ...acc, [key]: (prev[key] ?? 0) + impact[key] }),
      {}
    ),
  });

  const checkGameStatus = (current: CityStats): "WIN" | "FAIL" | "CONTINUE" => {
    const { winConditions, failConditions } = challenge.gameplay;
    const failEntries = Object.entries(failConditions) as [
      keyof CityStats,
      number
    ][];
    const winEntries = Object.entries(winConditions) as [
      keyof CityStats,
      number
    ][];

    if (failEntries.some(([key, value]) => current[key] <= value)) {
      return "FAIL";
    }
    if (winEntries.every(([key, value]) => current[key] >= value)) {
      return "WIN";
    }
    return "CONTINUE";
  };

  const nextDecision = () => {
    setFeedback(null);
    if (currentDecisionIndex === null) {
      setCurrentDecisionIndex(0);
    } else if (currentDecisionIndex < challenge.gameplay.decisions.length - 1) {
      setCurrentDecisionIndex(currentDecisionIndex + 1);
    } else {
      setGameEnded(true);
    }
  };

  const handleOptionSelect = (option: any) => {
    const nextState = computeNextState(state, option.impact);
    setState(nextState);
    setFeedback(option.feedback);

    setTimeout(async () => {
      const status = checkGameStatus(nextState);
      if (status === "WIN") {
        const { store } = await import("../redux/store");
        const { markChallengeCompleted } = await import("../redux/slice/user");
        const { authService } = await import(
          "../redux/configration/auth.service"
        );
        if (store.getState().user?.isLoggedIn) {
          store.dispatch(markChallengeCompleted(challenge.id));
          await authService.syncLearningProgressToFirestore();
        }
        setOutcomeStatus("WIN");
        setGameEnded(true);
        Toast.show({
          type: "success",
          text1: "Crisis Resolved!",
          text2: "You successfully stabilized the city.",
        });
      } else if (status === "FAIL") {
        setOutcomeStatus("FAIL");
        setGameEnded(true);
        Toast.show({
          type: "error",
          text1: "City Resources Depleted",
          text2: "Review the metrics and try another strategy.",
        });
      } else {
        nextDecision();
      }
    }, 450);
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <View style={styles.topBar}>
        <BackButton onPress={() => navigation.goBack()} />
        <Text style={styles.topBarTitle}>Game Mode</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroCard}>
          <Text style={styles.heroEyebrow}>Interactive Decision Simulation</Text>
          <Text style={styles.title}>{challenge.title}</Text>
        </View>

        {/* CITY STATS */}
        <View style={styles.statsCard}>
          <Text style={styles.statsTitle}>Live City Metrics</Text>
          {Object.entries(state).map(([key, value]) => {
            const numValue = value as number;
            return (
              <View key={key} style={styles.statRow}>
                <View style={styles.statLabelRow}>
                  <Text style={styles.statKey}>
                    {STAT_LABELS[key] || key}
                  </Text>
                  <Text style={styles.statValue}>{numValue}%</Text>
                </View>
                <View style={styles.progressBar}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        width: `${Math.max(0, Math.min(numValue, 100))}%` as any,
                        backgroundColor: getStatColor(key, numValue),
                      },
                    ]}
                  />
                </View>
              </View>
            );
          })}
        </View>

        {feedback && (
          <View style={styles.hintCard}>
            <Text style={styles.hintTitle}>Impact Feedback</Text>
            <Text style={styles.hintText}>{feedback}</Text>
          </View>
        )}

        {currentDecisionIndex !== null && !gameEnded && (
          <View style={styles.decisionCard}>
            <Text style={styles.decisionEyebrow}>
              Decision {currentDecisionIndex + 1} of{" "}
              {challenge.gameplay.decisions.length}
            </Text>
            <Text style={styles.decisionPrompt}>
              {challenge.gameplay.decisions[currentDecisionIndex].prompt}
            </Text>
            {challenge.gameplay.decisions[currentDecisionIndex].options.map(
              (option: any) => (
                <TouchableOpacity
                  key={option.id}
                  activeOpacity={0.85}
                  style={styles.optionBtn}
                  onPress={() => handleOptionSelect(option)}
                >
                  <Text style={styles.optionText}>{option.label}</Text>
                  <Ionicons name="chevron-forward" size={16} color="#2563EB" />
                </TouchableOpacity>
              )
            )}
          </View>
        )}

        {currentDecisionIndex === null && !gameEnded && (
          <TouchableOpacity
            activeOpacity={0.88}
            style={styles.primaryBtn}
            onPress={nextDecision}
          >
            <Text style={styles.primaryText}>Start Simulation</Text>
            <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
          </TouchableOpacity>
        )}

        {gameEnded && (
          <View style={styles.endCard}>
            <Text style={styles.endTitle}>
              {outcomeStatus === "WIN"
                ? "Challenge Completed"
                : "Simulation Ended"}
            </Text>
            <Text style={styles.endText}>
              {outcomeStatus === "WIN"
                ? "Your strategy balanced city reserves, sustainability, and public trust."
                : "Review the city metrics above and test a stronger policy trade-off."}
            </Text>
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={() => {
                setState(challenge.gameplay.initialState);
                setCurrentDecisionIndex(null);
                setFeedback(null);
                setOutcomeStatus(null);
                setGameEnded(false);
              }}
            >
              <Text style={styles.primaryText}>Restart Simulation</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const getStatColor = (key: string, value: number) => {
  switch (key) {
    case "budget":
      return value > 50 ? "#16A34A" : value > 20 ? "#D97706" : "#DC2626";
    case "publicTrust":
    case "sustainability":
    case "populationSatisfaction":
      return value > 60 ? "#16A34A" : value > 30 ? "#D97706" : "#DC2626";
    case "waterReserve":
      return value > 40 ? "#16A34A" : value > 20 ? "#D97706" : "#DC2626";
    default:
      return "#2563EB";
  }
};

export default ChallengeGameMode;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC", paddingTop: 36 },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  topBarTitle: { fontSize: 17, fontWeight: "900", color: "#0F172A" },
  scrollContent: { paddingHorizontal: 16, paddingBottom: 80 },
  heroCard: {
    backgroundColor: "#0F172A",
    borderRadius: 22,
    padding: 20,
    marginBottom: 14,
  },
  heroEyebrow: { fontSize: 12, fontWeight: "700", color: "#93C5FD" },
  title: { fontSize: 22, fontWeight: "900", color: "#FFFFFF", marginTop: 4 },
  statsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  statsTitle: {
    fontSize: 16.5,
    fontWeight: "900",
    marginBottom: 14,
    color: "#0F172A",
  },
  statRow: { marginBottom: 12 },
  statLabelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  statKey: { fontSize: 13.5, fontWeight: "700", color: "#334155" },
  statValue: { fontSize: 13, fontWeight: "800", color: "#0F172A" },
  progressBar: {
    height: 8,
    backgroundColor: "#E2E8F0",
    borderRadius: 999,
    overflow: "hidden",
  },
  progressFill: { height: "100%", borderRadius: 999 },
  hintCard: {
    backgroundColor: "#EFF6FF",
    padding: 16,
    borderRadius: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#BFDBFE",
  },
  hintTitle: {
    fontSize: 14,
    fontWeight: "900",
    marginBottom: 4,
    color: "#1E3A8A",
  },
  hintText: { fontSize: 13.5, color: "#334155", lineHeight: 19 },
  decisionCard: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  decisionEyebrow: {
    fontSize: 12,
    fontWeight: "800",
    color: "#2563EB",
    marginBottom: 6,
  },
  decisionPrompt: {
    fontSize: 15.5,
    fontWeight: "800",
    color: "#0F172A",
    lineHeight: 22,
    marginBottom: 14,
  },
  optionBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F8FAFC",
    padding: 14,
    borderRadius: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  optionText: {
    flex: 1,
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
    marginRight: 8,
  },
  endCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginTop: 8,
  },
  endTitle: {
    fontSize: 19,
    fontWeight: "900",
    color: "#0F172A",
    marginBottom: 6,
  },
  endText: {
    fontSize: 13.5,
    color: "#475569",
    lineHeight: 20,
    marginBottom: 16,
  },
  primaryBtn: {
    backgroundColor: "#2563EB",
    paddingVertical: 15,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  primaryText: { color: "#FFFFFF", fontSize: 15.5, fontWeight: "800" },
});