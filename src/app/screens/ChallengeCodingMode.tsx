import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import Toast from "react-native-toast-message";
import { RootState } from "../redux/store";
import { markChallengeCompleted } from "../redux/slice/user";
import { authService } from "../redux/configration/auth.service";
import BackButton from "../components/common/BackButton";

const ChallengeCodingMode: React.FC<any> = ({ navigation, route }) => {
  const { challenge } = route.params;
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.user);

  const tasks = challenge?.codingMode?.tasks || [];
  const [taskIndex, setTaskIndex] = useState(0);
  const currentTask = tasks[taskIndex];

  const [code, setCode] = useState<string>(
    currentTask?.starterCode?.trim() ||
      challenge?.codingMode?.initialCodeState?.trim() ||
      ""
  );
  const [output, setOutput] = useState<string | null>(null);
  const [passedTasks, setPassedTasks] = useState<string[]>([]);

  const selectTask = (idx: number) => {
    setTaskIndex(idx);
    setCode(tasks[idx]?.starterCode?.trim() || "");
    setOutput(null);
  };

  const markTaskSuccess = async (taskId: string) => {
    if (!passedTasks.includes(taskId)) {
      setPassedTasks((prev) => [...prev, taskId]);
    }
    if (user?.isLoggedIn) {
      dispatch(markChallengeCompleted(challenge.id));
      await authService.syncLearningProgressToFirestore();
      Toast.show({
        type: "success",
        text1: "Challenge Solved!",
        text2: "Progress saved toward your Mentor criteria.",
      });
    } else {
      Toast.show({
        type: "success",
        text1: "Task Passed!",
        text2: "Sign in to save your challenge completion.",
      });
    }
  };

  const runCode = async () => {
    try {
      const city = {
        budget: 100,
        publicTrust: 70,
        sustainability: 50,
        waterReserve: 40,
      };

      if (currentTask?.id === "code-task-1") {
        const fn = new Function(
          "city",
          `${code}\n if (typeof applyRationing === 'function') { applyRationing(city); } return city;`
        );
        const result = fn({ ...city });
        const passed =
          result.sustainability > city.sustainability &&
          result.waterReserve > city.waterReserve &&
          result.publicTrust < city.publicTrust;

        setOutput(
          `Updated city state:\n${JSON.stringify(result, null, 2)}\n\nStatus: ${
            passed
              ? "Passed — Rationing logic updated city reserves & trust."
              : "Adjust city.sustainability (+), city.waterReserve (+), and city.publicTrust (-)."
          }`
        );

        if (passed) {
          await markTaskSuccess(currentTask.id);
        }
      } else if (currentTask?.id === "code-task-2") {
        const fn = new Function(
          `${code}\n return typeof checkCityStatus === 'function' ? checkCityStatus : null;`
        );
        const checker = fn();
        if (!checker) {
          setOutput("Define function checkCityStatus(city) to test your logic.");
          return;
        }
        const failRes = checker({
          waterReserve: 5,
          publicTrust: 15,
          sustainability: 50,
        });
        const winRes = checker({
          waterReserve: 60,
          publicTrust: 70,
          sustainability: 80,
        });
        const contRes = checker({
          waterReserve: 40,
          publicTrust: 55,
          sustainability: 50,
        });
        const passed =
          failRes === "FAIL" && winRes === "WIN" && contRes === "CONTINUE";

        setOutput(
          `Test cases:\n• Low reserves -> ${failRes}\n• High sustainability -> ${winRes}\n• Mid-crisis -> ${contRes}\n\nStatus: ${
            passed
              ? "All simulation checks passed!"
              : "Expected FAIL, WIN, and CONTINUE for the three city states."
          }`
        );

        if (passed) {
          await markTaskSuccess(currentTask.id);
        }
      } else {
        const fn = new Function("city", `${code}\n return city;`);
        const result = fn({ ...city });
        setOutput(`Executed successfully:\n${JSON.stringify(result, null, 2)}`);
        await markTaskSuccess(currentTask?.id || "default");
      }
    } catch (err: any) {
      setOutput(`Syntax / Runtime Error:\n${err.message}`);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <View style={styles.topBar}>
        <BackButton variant="dark" onPress={() => navigation.goBack()} />
        <Text style={styles.topBarTitle}>Coding Mode</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.subtitle}>{challenge.title} · JavaScript</Text>

        {tasks.length > 0 && (
          <View style={styles.tabRow}>
            {tasks.map((t: any, i: number) => (
              <TouchableOpacity
                key={t.id}
                style={[styles.tab, i === taskIndex && styles.tabActive]}
                onPress={() => selectTask(i)}
              >
                <Text
                  style={[
                    styles.tabText,
                    i === taskIndex && styles.tabTextActive,
                  ]}
                >
                  Task {i + 1} {passedTasks.includes(t.id) ? "✓" : ""}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {currentTask && (
          <View style={styles.taskCard}>
            <Text style={styles.taskTitle}>{currentTask.title}</Text>
            <Text style={styles.taskInstruction}>
              {currentTask.instruction}
            </Text>
            <Text style={styles.taskLogic}>{currentTask.expectedLogic}</Text>
          </View>
        )}

        <View style={styles.card}>
          <Text style={styles.label}>JavaScript Editor</Text>
          <TextInput
            style={styles.codeEditor}
            multiline
            value={code}
            onChangeText={setCode}
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.runBtn} onPress={runCode}>
            <Ionicons name="play" size={15} color="#FFFFFF" />
            <Text style={styles.runBtnText}>Run Code</Text>
          </TouchableOpacity>

          {currentTask?.sampleSolution && (
            <TouchableOpacity
              style={styles.hintBtn}
              onPress={() => setCode(currentTask.sampleSolution.trim())}
            >
              <Text style={styles.hintBtnText}>Load Sample</Text>
            </TouchableOpacity>
          )}
        </View>

        {output && (
          <View style={styles.outputCard}>
            <Text style={styles.outputLabel}>Console Output</Text>
            <Text style={styles.outputText}>{output}</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default ChallengeCodingMode;

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 36, backgroundColor: "#0F172A" },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  topBarTitle: { fontSize: 17, fontWeight: "900", color: "#FFFFFF" },
  scrollContent: { paddingHorizontal: 16, paddingBottom: 60 },
  subtitle: {
    fontSize: 13.5,
    fontWeight: "700",
    color: "#93C5FD",
    marginBottom: 14,
  },
  tabRow: { flexDirection: "row", gap: 8, marginBottom: 14 },
  tab: {
    backgroundColor: "#1E293B",
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 12,
  },
  tabActive: { backgroundColor: "#2563EB" },
  tabText: { color: "#CBD5E1", fontWeight: "700", fontSize: 13 },
  tabTextActive: { color: "#FFFFFF" },
  taskCard: {
    backgroundColor: "#1E293B",
    padding: 16,
    borderRadius: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#334155",
  },
  taskTitle: { fontSize: 16, fontWeight: "800", color: "#F8FAFC" },
  taskInstruction: { fontSize: 13.5, color: "#CBD5E1", marginTop: 4, lineHeight: 19 },
  taskLogic: { fontSize: 12.5, color: "#93C5FD", marginTop: 8 },
  card: {
    backgroundColor: "#020617",
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#334155",
  },
  label: {
    fontSize: 12,
    fontWeight: "800",
    color: "#93C5FD",
    marginBottom: 8,
  },
  codeEditor: {
    fontFamily: "monospace",
    fontSize: 13,
    color: "#E5E7EB",
    minHeight: 150,
    textAlignVertical: "top",
  },
  actionRow: { flexDirection: "row", gap: 10, marginTop: 14 },
  runBtn: {
    flex: 1,
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  runBtnText: { color: "#FFFFFF", fontWeight: "800", fontSize: 14.5 },
  hintBtn: {
    backgroundColor: "#1E293B",
    paddingHorizontal: 16,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#334155",
  },
  hintBtnText: { color: "#E2E8F0", fontWeight: "700", fontSize: 13 },
  outputCard: {
    marginTop: 16,
    backgroundColor: "#020617",
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#334155",
  },
  outputLabel: {
    fontSize: 12,
    fontWeight: "800",
    color: "#34D399",
    marginBottom: 6,
  },
  outputText: { fontFamily: "monospace", fontSize: 12.5, color: "#E2E8F0" },
});
