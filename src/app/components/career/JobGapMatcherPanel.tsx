import React, { useEffect, useMemo, useState } from "react";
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
import { addJobGapAnalysisState } from "../../redux/slice/user";
import { authService } from "../../redux/configration/auth.service";
import { SKILL_TAXONOMY } from "../../utils/Constants/careerSuiteData";
import { getCareerTrack } from "../../utils/Constants/careerPathways";
import {
  Course,
  JobGapAnalysisRecord,
} from "../../utils/TypesAndInterface/TypesAndInterface";

interface JobGapMatcherPanelProps {
  onOpenCourse?: (course: Course) => void;
}

export const JobGapMatcherPanel: React.FC<JobGapMatcherPanelProps> = ({
  onOpenCourse,
}) => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user);
  const courses = useAppSelector((state) => state.courses);
  const userTrack = getCareerTrack(user.careerProfile?.trackId);

  const [targetTitle, setTargetTitle] = useState(
    user.careerProfile?.targetRoleTitle || userTrack.defaultTargetRole
  );
  const [companyName, setCompanyName] = useState("");
  const [jdText, setJdText] = useState("");
  const [latestResult, setLatestResult] = useState<JobGapAnalysisRecord | null>(
    (user.jobGapAnalyses && user.jobGapAnalyses[0]) || null
  );

  useEffect(() => {
    setTargetTitle(
      user.careerProfile?.targetRoleTitle || userTrack.defaultTargetRole
    );
  }, [user.careerProfile?.targetRoleTitle, userTrack.defaultTargetRole]);

  // Build holistic evidence corpus strictly from the member's real profile & completed coursework
  const memberEvidenceCorpus = useMemo(() => {
    const parts: string[] = [];
    (user.skills || []).forEach((s) => parts.push(s));
    (user.certifications || []).forEach((c) => parts.push(c));
    (user.workExperience || []).forEach((w) => {
      parts.push(w.roleTitle, w.summary || "");
      (w.skillsUsed || []).forEach((s) => parts.push(s));
      (w.achievements || []).forEach((a) => parts.push(a));
    });
    (user.completedCourses || []).forEach((cid) => {
      parts.push(cid);
      const found = courses.find((c) => c.id === cid);
      if (found) {
        parts.push(found.title, ...(found.skillsTaught || []));
      }
    });
    (user.passedTests || [])
      .filter((t) => t.percentage >= 70)
      .forEach((t) => parts.push(t.testId));
    Object.values(user.sandboxSolutions || {})
      .filter((s) => s.completed)
      .forEach((s) => parts.push(s.labId, "javascript", "testing"));

    return parts.join(" ").toLowerCase();
  }, [user, courses]);

  const loadMyCareerTrackBenchmark = () => {
    const allStageSkills = userTrack.stages.flatMap((s) => s.targetSkills);
    const benchmarkText = `Target Role: ${
      user.careerProfile?.targetRoleTitle || userTrack.defaultTargetRole
    } (${userTrack.name}). Required competencies across Year 1-3: ${allStageSkills.join(
      ", "
    )}.`;
    setTargetTitle(
      user.careerProfile?.targetRoleTitle || userTrack.defaultTargetRole
    );
    setCompanyName("");
    setJdText(benchmarkText);
  };

  const runGapAnalysis = () => {
    const raw = jdText.trim();
    if (raw.length < 20) {
      Toast.show({
        type: "error",
        text1: "Paste a Job Description",
        text2:
          "Paste a real job posting or tap Benchmark My Track to analyze your target skills.",
      });
      return;
    }

    const lowerJd = raw.toLowerCase();
    const required = SKILL_TAXONOMY.filter((tax) =>
      tax.keywords.some((kw) => lowerJd.includes(kw))
    );

    const effectiveRequired =
      required.length > 0 ? required : SKILL_TAXONOMY.slice(0, 6);

    const matchedSkills: string[] = [];
    const missingSkills: string[] = [];
    const recommendedIds = new Set<string>();

    effectiveRequired.forEach((item) => {
      const hasSkill = item.keywords.some((kw) =>
        memberEvidenceCorpus.includes(kw)
      );
      if (hasSkill) {
        matchedSkills.push(item.skill);
      } else {
        missingSkills.push(item.skill);
        if (item.courseId) recommendedIds.add(item.courseId);
      }
    });

    const matchPct = Math.round(
      (matchedSkills.length / Math.max(1, effectiveRequired.length)) * 100
    );

    const roleName = targetTitle.trim() || "Target Role";
    const workCount = user.workExperience?.length || 0;
    const positioningTips: string[] = [
      matchedSkills.length > 0
        ? `Lead your resume & recruiter pitch with verified proof in ${matchedSkills
            .slice(0, 3)
            .join(", ")}.`
        : `Start by completing foundational ${userTrack.shortName} courses and logging your hands-on skills to anchor your ${roleName} pitch.`,
      missingSkills.length > 0
        ? `Close your highest-leverage gap (${missingSkills
            .slice(0, 2)
            .join(" & ")}) by shipping a documented Capstone project.`
        : `You cover every detected skill in this description—focus on quantified metrics and architectural trade-offs in interviews.`,
      workCount === 0
        ? `Add your internship, freelance, or project roles in Profile → Work Experience so recruiters see real execution history.`
        : `Frame your ${workCount} work experience role(s) using measurable outcomes aligned to ${roleName}.`,
    ];

    const record: JobGapAnalysisRecord = {
      id: `jga-${Date.now()}`,
      targetTitle: roleName,
      companyName: companyName.trim() || undefined,
      matchPct,
      matchedSkills,
      missingSkills,
      recommendedCourseIds: Array.from(recommendedIds),
      positioningTips,
      analyzedAt: new Date().toISOString(),
    };

    dispatch(addJobGapAnalysisState(record));
    authService.syncLearningProgressToFirestore();
    setLatestResult(record);

    Toast.show({
      type: "success",
      text1: `${matchPct}% Role Match Computed`,
      text2: `${matchedSkills.length} matched · ${missingSkills.length} skill gap(s) identified.`,
    });
  };

  const recommendedCourses = useMemo(() => {
    if (!latestResult) return [];
    return latestResult.recommendedCourseIds
      .map((id) => courses.find((c) => c.id === id))
      .filter((c): c is Course => Boolean(c));
  }, [latestResult, courses]);

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.iconBadge}>
          <Ionicons name="briefcase-outline" size={20} color="#0F766E" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.eyebrow}>STRATEGIC POSITIONING COACH</Text>
          <Text style={styles.title}>Job-Role Gap Matcher</Text>
        </View>
      </View>

      <Text style={styles.subtitle}>
        Paste any real job description or benchmark directly against your chosen{" "}
        {userTrack.name} career track to uncover exact skill gaps.
      </Text>

      <TouchableOpacity
        style={styles.benchmarkBtn}
        onPress={loadMyCareerTrackBenchmark}
      >
        <Ionicons name="compass-outline" size={15} color="#0F766E" />
        <Text style={styles.benchmarkBtnText}>
          Benchmark Against My Track ({userTrack.shortName})
        </Text>
      </TouchableOpacity>

      <View style={styles.twoCol}>
        <View style={{ flex: 1 }}>
          <Text style={styles.inputLabel}>Target Role Title</Text>
          <TextInput
            style={styles.input}
            value={targetTitle}
            onChangeText={(txt: string) => setTargetTitle(txt)}
            placeholder="e.g., Intermediate Engineer"
            placeholderTextColor="#94A3B8"
          />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.inputLabel}>Company (Optional)</Text>
          <TextInput
            style={styles.input}
            value={companyName}
            onChangeText={(txt: string) => setCompanyName(txt)}
            placeholder="e.g., Target Company"
            placeholderTextColor="#94A3B8"
          />
        </View>
      </View>

      <Text style={styles.inputLabel}>Paste Real Job Description</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        multiline
        value={jdText}
        onChangeText={(txt: string) => setJdText(txt)}
        placeholder="Paste requirements, tech stack, and responsibilities from a real job posting..."
        placeholderTextColor="#94A3B8"
      />

      <TouchableOpacity style={styles.analyzeBtn} onPress={runGapAnalysis}>
        <Ionicons name="scan-outline" size={17} color="#FFFFFF" />
        <Text style={styles.analyzeBtnText}>
          Analyze Skill Match & Positioning
        </Text>
      </TouchableOpacity>

      {/* Latest Analysis Output */}
      {latestResult && (
        <View style={styles.resultPanel}>
          <View style={styles.matchHeader}>
            <View style={{ flex: 1 }}>
              <Text style={styles.matchRole}>
                {latestResult.targetTitle}
                {latestResult.companyName
                  ? ` · ${latestResult.companyName}`
                  : ""}
              </Text>
              <Text style={styles.matchDate}>
                Analyzed{" "}
                {new Date(latestResult.analyzedAt).toLocaleDateString()}
              </Text>
            </View>
            <View
              style={[
                styles.matchScoreBadge,
                {
                  backgroundColor:
                    latestResult.matchPct >= 75
                      ? "#D1FAE5"
                      : latestResult.matchPct >= 45
                      ? "#FEF3C7"
                      : "#FEE2E2",
                },
              ]}
            >
              <Text
                style={[
                  styles.matchScoreNum,
                  {
                    color:
                      latestResult.matchPct >= 75
                        ? "#047857"
                        : latestResult.matchPct >= 45
                        ? "#B45309"
                        : "#B91C1C",
                  },
                ]}
              >
                {latestResult.matchPct}% Match
              </Text>
            </View>
          </View>

          {/* Matched */}
          <Text style={styles.groupTitle}>
            Verified Strengths ({latestResult.matchedSkills.length})
          </Text>
          <View style={styles.chipWrap}>
            {latestResult.matchedSkills.length > 0 ? (
              latestResult.matchedSkills.map((sk) => (
                <View key={sk} style={styles.matchedChip}>
                  <Ionicons
                    name="checkmark-circle"
                    size={13}
                    color="#047857"
                  />
                  <Text style={styles.matchedChipText}>{sk}</Text>
                </View>
              ))
            ) : (
              <Text style={styles.mutedText}>
                Complete courses or add skills in Profile to light up matches.
              </Text>
            )}
          </View>

          {/* Gaps */}
          <Text style={styles.groupTitle}>
            Priority Skill Gaps ({latestResult.missingSkills.length})
          </Text>
          <View style={styles.chipWrap}>
            {latestResult.missingSkills.length > 0 ? (
              latestResult.missingSkills.map((sk) => (
                <View key={sk} style={styles.gapChip}>
                  <Ionicons name="alert-circle" size={13} color="#B45309" />
                  <Text style={styles.gapChipText}>{sk}</Text>
                </View>
              ))
            ) : (
              <Text style={styles.mutedText}>
                Zero skill gaps detected for this posting!
              </Text>
            )}
          </View>

          {/* Recommended Courses */}
          {recommendedCourses.length > 0 && (
            <View style={{ marginTop: 6, gap: 8 }}>
              <Text style={styles.groupTitle}>
                Recommended Courses to Close Gaps
              </Text>
              {recommendedCourses.map((course) => (
                <TouchableOpacity
                  key={course.id}
                  style={styles.courseRecRow}
                  onPress={() => onOpenCourse && onOpenCourse(course)}
                >
                  <View
                    style={[
                      styles.courseDot,
                      { backgroundColor: course.color || "#2563EB" },
                    ]}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.courseRecTitle}>{course.title}</Text>
                    <Text style={styles.courseRecSub}>
                      {course.level} · {course.estimatedTime}
                    </Text>
                  </View>
                  <Ionicons
                    name="chevron-forward"
                    size={16}
                    color="#64748B"
                  />
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Positioning Tips */}
          <View style={styles.tipsBox}>
            <Text style={styles.tipsHeading}>
              Strategic Positioning Talking Points
            </Text>
            {latestResult.positioningTips.map((tip, idx) => (
              <Text key={`tip-${idx}`} style={styles.tipItem}>
                {idx + 1}. {tip}
              </Text>
            ))}
          </View>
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
    backgroundColor: "#F0FDFA",
    alignItems: "center",
    justifyContent: "center",
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: "700",
    color: "#0F766E",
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
  benchmarkBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    backgroundColor: "#F0FDFA",
    borderWidth: 1,
    borderColor: "#99F6E4",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    marginBottom: 12,
  },
  benchmarkBtnText: {
    fontSize: 12.5,
    fontWeight: "800",
    color: "#0F766E",
  },
  twoCol: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 10,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#334155",
    marginBottom: 4,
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
    minHeight: 88,
    textAlignVertical: "top",
    marginBottom: 12,
  },
  analyzeBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#0F766E",
    paddingVertical: 13,
    borderRadius: 12,
  },
  analyzeBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  resultPanel: {
    marginTop: 16,
    backgroundColor: "#F8FAFC",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 10,
  },
  matchHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  matchRole: {
    fontSize: 15,
    fontWeight: "800",
    color: "#0F172A",
  },
  matchDate: {
    fontSize: 11,
    color: "#64748B",
    marginTop: 2,
  },
  matchScoreBadge: {
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 10,
  },
  matchScoreNum: {
    fontSize: 13,
    fontWeight: "800",
  },
  groupTitle: {
    fontSize: 12,
    fontWeight: "800",
    color: "#334155",
    marginTop: 2,
  },
  chipWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  matchedChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#ECFDF5",
    borderWidth: 1,
    borderColor: "#A7F3D0",
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 8,
  },
  matchedChipText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#065F46",
  },
  gapChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#FFFBEB",
    borderWidth: 1,
    borderColor: "#FDE68A",
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 8,
  },
  gapChipText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#92400E",
  },
  mutedText: {
    fontSize: 12,
    color: "#64748B",
  },
  courseRecRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#FFFFFF",
    padding: 11,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  courseDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  courseRecTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#0F172A",
  },
  courseRecSub: {
    fontSize: 11,
    color: "#64748B",
  },
  tipsBox: {
    backgroundColor: "#EFF6FF",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#BFDBFE",
    gap: 6,
    marginTop: 4,
  },
  tipsHeading: {
    fontSize: 12,
    fontWeight: "800",
    color: "#1E3A8A",
  },
  tipItem: {
    fontSize: 12,
    color: "#1E40AF",
    lineHeight: 18,
  },
});
