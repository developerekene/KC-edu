import React, { useEffect, useMemo, useState } from "react";
import {
  Platform,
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
  saveSandboxSolutionState,
} from "../../redux/slice/user";
import { authService } from "../../redux/configration/auth.service";
import {
  CODING_SANDBOX_LABS,
  CodingSandboxLab,
} from "../../utils/Constants/careerSuiteData";
import { getCareerTrack } from "../../utils/Constants/careerPathways";

interface TestRunResult {
  name: string;
  passed: boolean;
  expected: string;
  actual: string;
  error?: string;
}

const makeVerificationCode = (seed: string) => {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 999999;
  }
  const part = String(Math.abs(hash)).padStart(6, "0");
  return `KC-LAB-${part}`;
};

export const InteractiveCodingSandbox: React.FC = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user);
  const savedSolutions = user.sandboxSolutions || {};

  const userTrackId = user.careerProfile?.trackId || "frontend-engineering";
  const orderedLabs = useMemo(() => {
    return [...CODING_SANDBOX_LABS].sort((a, b) => {
      const aMatch = a.trackId === userTrackId ? 0 : 1;
      const bMatch = b.trackId === userTrackId ? 0 : 1;
      return aMatch - bMatch;
    });
  }, [userTrackId]);

  const [selectedLabId, setSelectedLabId] = useState<string>(
    orderedLabs[0].id
  );

  useEffect(() => {
    setSelectedLabId(orderedLabs[0].id);
  }, [userTrackId]);

  const activeLab: CodingSandboxLab = useMemo(
    () =>
      CODING_SANDBOX_LABS.find((l) => l.id === selectedLabId) || orderedLabs[0],
    [selectedLabId, orderedLabs]
  );

  const [code, setCode] = useState<string>(
    savedSolutions[activeLab.id]?.code || activeLab.starterCode
  );
  const [showHint, setShowHint] = useState(false);
  const [results, setResults] = useState<TestRunResult[] | null>(null);
  const [compileError, setCompileError] = useState<string | null>(null);

  useEffect(() => {
    setCode(savedSolutions[activeLab.id]?.code || activeLab.starterCode);
    setShowHint(false);
    setResults(null);
    setCompileError(null);
  }, [activeLab.id]);

  const solvedCount = useMemo(
    () =>
      CODING_SANDBOX_LABS.filter((l) => savedSolutions[l.id]?.completed).length,
    [savedSolutions]
  );

  const runTests = () => {
    setCompileError(null);
    let userFn: any;
    try {
      const factory = new Function(
        `"use strict";\n${code}\nreturn typeof ${activeLab.functionName} === "function" ? ${activeLab.functionName} : null;`
      );
      userFn = factory();
      if (typeof userFn !== "function") {
        setCompileError(
          `Function "${activeLab.functionName}" was not found. Keep the function name exact.`
        );
        setResults(null);
        return;
      }
    } catch (err: any) {
      setCompileError(err?.message || "Syntax error in your JavaScript code.");
      setResults(null);
      return;
    }

    const testOutputs: TestRunResult[] = activeLab.tests.map((t) => {
      try {
        const clonedArgs = JSON.parse(JSON.stringify(t.args));
        const actualVal = userFn(...clonedArgs);
        const passed =
          JSON.stringify(actualVal) === JSON.stringify(t.expected);
        return {
          name: t.name,
          passed,
          expected: JSON.stringify(t.expected),
          actual: JSON.stringify(actualVal),
        };
      } catch (runtimeErr: any) {
        return {
          name: t.name,
          passed: false,
          expected: JSON.stringify(t.expected),
          actual: "Runtime Error",
          error: runtimeErr?.message || "Execution failed",
        };
      }
    });

    setResults(testOutputs);
    const passedCount = testOutputs.filter((r) => r.passed).length;
    const totalCount = testOutputs.length;
    const allPassed = passedCount === totalCount && totalCount > 0;

    dispatch(
      saveSandboxSolutionState({
        labId: activeLab.id,
        code,
        passedCount,
        totalCount,
        completed: allPassed,
        updatedAt: new Date().toISOString(),
      })
    );

    if (allPassed) {
      const recipient =
        `${user.firstName || ""} ${user.lastName || ""}`.trim() ||
        "Knowledge City Member";
      dispatch(
        issueCertificateState({
          id: `cert-lab-${activeLab.id}`,
          verificationCode: makeVerificationCode(
            `${user.uniqueId || "member"}-${activeLab.id}`
          ),
          title: `Coding Lab Mastery: ${activeLab.title}`,
          category: "Coding Lab",
          trackName: getCareerTrack(activeLab.trackId).name,
          recipientName: recipient,
          issuedAt: new Date().toISOString(),
          scoreLabel: `${passedCount}/${totalCount} Tests Passed`,
        })
      );
      Toast.show({
        type: "success",
        text1: "All Tests Passed! 🎉",
        text2: `Verified "${activeLab.title}" badge added to your Credentials Vault.`,
      });
    } else {
      Toast.show({
        type: "info",
        text1: `${passedCount}/${totalCount} Tests Passed`,
        text2: "Inspect the failed test diffs below and iterate.",
      });
    }

    authService.syncLearningProgressToFirestore();
  };

  const monoFont = Platform.select({
    ios: "Menlo",
    android: "monospace",
    default: "monospace",
  });

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.iconBadge}>
          <Ionicons name="terminal-outline" size={20} color="#0284C7" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.eyebrow}>LIVE JAVASCRIPT TEST RUNNER</Text>
          <Text style={styles.title}>Interactive Coding Sandbox</Text>
        </View>
        <View style={styles.counterPill}>
          <Text style={styles.counterText}>
            {solvedCount}/{CODING_SANDBOX_LABS.length} Solved
          </Text>
        </View>
      </View>

      <Text style={styles.subtitle}>
        Write real JavaScript solutions, execute automated test suites in
        real time, and earn verifiable Coding Lab credentials for your public
        portfolio.
      </Text>

      {/* Lab Selector */}
      <View style={styles.labList}>
        {CODING_SANDBOX_LABS.map((lab) => {
          const isSelected = lab.id === activeLab.id;
          const isSolved = Boolean(savedSolutions[lab.id]?.completed);
          return (
            <TouchableOpacity
              key={lab.id}
              style={[
                styles.labChip,
                isSelected && styles.labChipSelected,
              ]}
              onPress={() => setSelectedLabId(lab.id)}
            >
              <Ionicons
                name={isSolved ? "checkmark-circle" : "code-slash-outline"}
                size={14}
                color={
                  isSelected
                    ? "#FFFFFF"
                    : isSolved
                    ? "#059669"
                    : "#475569"
                }
              />
              <Text
                style={[
                  styles.labChipText,
                  isSelected && styles.labChipTextSelected,
                ]}
              >
                {lab.title}
              </Text>
              <Text
                style={[
                  styles.labDiffTag,
                  isSelected && { color: "#BAE6FD" },
                ]}
              >
                {lab.difficulty}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Active Problem Statement */}
      <View style={styles.briefBox}>
        <View style={styles.briefTopRow}>
          <Text style={styles.briefTitle}>{activeLab.title}</Text>
          <View style={styles.diffBadge}>
            <Text style={styles.diffBadgeText}>{activeLab.difficulty}</Text>
          </View>
        </View>
        <Text style={styles.briefDesc}>{activeLab.description}</Text>
        <View style={styles.skillsRow}>
          {activeLab.skills.map((s) => (
            <View key={s} style={styles.skillPill}>
              <Text style={styles.skillPillText}>{s}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Code Editor */}
      <View style={styles.editorShell}>
        <View style={styles.editorHeader}>
          <Text style={styles.editorFilename}>
            {activeLab.functionName}.js
          </Text>
          <View style={styles.editorTools}>
            <TouchableOpacity
              style={styles.toolLink}
              onPress={() => setShowHint((h) => !h)}
            >
              <Ionicons name="bulb-outline" size={13} color="#FDE047" />
              <Text style={styles.toolLinkText}>
                {showHint ? "Hide Hint" : "Hint"}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.toolLink}
              onPress={() => {
                setCode(activeLab.starterCode);
                setResults(null);
                setCompileError(null);
              }}
            >
              <Ionicons name="refresh-outline" size={13} color="#94A3B8" />
              <Text style={styles.toolLinkText}>Reset</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.toolLink}
              onPress={() => setCode(activeLab.solutionCode)}
            >
              <Ionicons name="key-outline" size={13} color="#38BDF8" />
              <Text style={styles.toolLinkText}>Solution</Text>
            </TouchableOpacity>
          </View>
        </View>

        {showHint && (
          <View style={styles.hintBanner}>
            <Text style={styles.hintText}>Hint: {activeLab.hint}</Text>
          </View>
        )}

        <TextInput
          style={[styles.codeInput, { fontFamily: monoFont }]}
          multiline
          autoCapitalize="none"
          autoCorrect={false}
          spellCheck={false}
          value={code}
          onChangeText={(txt: string) => setCode(txt)}
          placeholderTextColor="#64748B"
        />
      </View>

      <TouchableOpacity style={styles.runBtn} onPress={runTests}>
        <Ionicons name="play" size={16} color="#FFFFFF" />
        <Text style={styles.runBtnText}>
          Run {activeLab.tests.length} Automated Tests
        </Text>
      </TouchableOpacity>

      {/* Compile Error */}
      {compileError && (
        <View style={styles.errorBox}>
          <Ionicons name="warning-outline" size={16} color="#B91C1C" />
          <Text style={styles.errorText}>{compileError}</Text>
        </View>
      )}

      {/* Test Results */}
      {results && (
        <View style={styles.resultsBox}>
          <Text style={styles.resultsHeading}>
            Test Output ({results.filter((r) => r.passed).length}/{results.length}{" "}
            Passed)
          </Text>
          {results.map((r, idx) => (
            <View
              key={`${activeLab.id}-res-${idx}`}
              style={[
                styles.testRow,
                r.passed ? styles.testRowPass : styles.testRowFail,
              ]}
            >
              <Ionicons
                name={r.passed ? "checkmark-circle" : "close-circle"}
                size={17}
                color={r.passed ? "#059669" : "#DC2626"}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.testName}>{r.name}</Text>
                {!r.passed && (
                  <Text style={styles.testDiff}>
                    Expected: {r.expected} · Got: {r.actual}
                    {r.error ? ` (${r.error})` : ""}
                  </Text>
                )}
              </View>
              <Text
                style={[
                  styles.passBadge,
                  { color: r.passed ? "#047857" : "#B91C1C" },
                ]}
              >
                {r.passed ? "PASS" : "FAIL"}
              </Text>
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
  counterPill: {
    backgroundColor: "#E0F2FE",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  counterText: {
    fontSize: 11,
    fontWeight: "800",
    color: "#0369A1",
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 19,
    color: "#475569",
    marginBottom: 12,
  },
  labList: {
    gap: 8,
    marginBottom: 12,
  },
  labChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 11,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  labChipSelected: {
    backgroundColor: "#0F172A",
    borderColor: "#0F172A",
  },
  labChipText: {
    flex: 1,
    fontSize: 13,
    fontWeight: "700",
    color: "#1E293B",
  },
  labChipTextSelected: {
    color: "#FFFFFF",
  },
  labDiffTag: {
    fontSize: 11,
    fontWeight: "700",
    color: "#64748B",
  },
  briefBox: {
    backgroundColor: "#F8FAFC",
    borderRadius: 12,
    padding: 13,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 12,
    gap: 7,
  },
  briefTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  briefTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#0F172A",
    flex: 1,
  },
  diffBadge: {
    backgroundColor: "#DBEAFE",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  diffBadgeText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#1D4ED8",
  },
  briefDesc: {
    fontSize: 12.5,
    lineHeight: 19,
    color: "#334155",
  },
  skillsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  skillPill: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  skillPillText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#475569",
  },
  editorShell: {
    backgroundColor: "#0F172A",
    borderRadius: 14,
    overflow: "hidden",
    marginBottom: 12,
  },
  editorHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 9,
    backgroundColor: "#1E293B",
  },
  editorFilename: {
    fontSize: 12,
    fontWeight: "700",
    color: "#E2E8F0",
  },
  editorTools: {
    flexDirection: "row",
    gap: 12,
  },
  toolLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  toolLinkText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#CBD5E1",
  },
  hintBanner: {
    backgroundColor: "#422006",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  hintText: {
    fontSize: 12,
    color: "#FEF08A",
    lineHeight: 17,
  },
  codeInput: {
    color: "#F8FAFC",
    fontSize: 12.5,
    lineHeight: 19,
    padding: 13,
    minHeight: 145,
    textAlignVertical: "top",
  },
  runBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#0284C7",
    paddingVertical: 13,
    borderRadius: 12,
  },
  runBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },
  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#FEF2F2",
    borderWidth: 1,
    borderColor: "#FECACA",
    borderRadius: 10,
    padding: 11,
    marginTop: 10,
  },
  errorText: {
    flex: 1,
    fontSize: 12,
    color: "#991B1B",
    fontWeight: "600",
  },
  resultsBox: {
    marginTop: 12,
    gap: 8,
  },
  resultsHeading: {
    fontSize: 13,
    fontWeight: "800",
    color: "#0F172A",
  },
  testRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    padding: 11,
    borderRadius: 10,
    borderWidth: 1,
  },
  testRowPass: {
    backgroundColor: "#ECFDF5",
    borderColor: "#A7F3D0",
  },
  testRowFail: {
    backgroundColor: "#FEF2F2",
    borderColor: "#FECACA",
  },
  testName: {
    fontSize: 12.5,
    fontWeight: "700",
    color: "#0F172A",
  },
  testDiff: {
    fontSize: 11.5,
    color: "#991B1B",
    marginTop: 2,
  },
  passBadge: {
    fontSize: 11,
    fontWeight: "800",
  },
});
