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
import {
  addCohortPostState,
  joinStudyCohortState,
  toggleCohortSprintState,
} from "../../redux/slice/user";
import { authService } from "../../redux/configration/auth.service";
import {
  STUDY_COHORTS,
  StudyCohortDefinition,
} from "../../utils/Constants/careerSuiteData";

export const StudyCohortsPanel: React.FC = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user);
  const memberships = user.cohortMemberships || {};

  const [selectedCohortId, setSelectedCohortId] = useState<string>(
    STUDY_COHORTS[0].id
  );
  const [postText, setPostText] = useState("");

  const activeCohort: StudyCohortDefinition = useMemo(
    () =>
      STUDY_COHORTS.find((c) => c.id === selectedCohortId) || STUDY_COHORTS[0],
    [selectedCohortId]
  );

  const membership = memberships[activeCohort.id];
  const isJoined = Boolean(membership);

  const userSprintXp = useMemo(() => {
    if (!membership) return 0;
    return activeCohort.sprints
      .filter((s) => membership.completedSprintIds.includes(s.id))
      .reduce((sum, s) => sum + s.points, 0);
  }, [membership, activeCohort]);

  const combinedLeaderboard = useMemo(() => {
    const entries = [...activeCohort.leaderboard];
    if (isJoined) {
      const displayName =
        `${user.firstName || "You"} ${
          user.lastName ? `${user.lastName[0]}.` : ""
        }`.trim() + " (You)";
      entries.push({
        name: displayName,
        streakDays: Math.max(1, (membership?.completedSprintIds.length || 0) * 3),
        xp: 650 + userSprintXp,
      });
    }
    return entries.sort((a, b) => b.xp - a.xp);
  }, [activeCohort, isJoined, user, membership, userSprintXp]);

  const combinedPosts = useMemo(() => {
    const userPosts = membership?.posts || [];
    return [...userPosts, ...activeCohort.seedPosts];
  }, [membership, activeCohort]);

  const handleJoin = () => {
    dispatch(joinStudyCohortState(activeCohort.id));
    authService.syncLearningProgressToFirestore();
    Toast.show({
      type: "success",
      text1: `Joined ${activeCohort.name}`,
      text2: "Complete weekly sprints to climb the guild streak board.",
    });
  };

  const handleToggleSprint = (sprintId: string) => {
    if (!isJoined) {
      dispatch(joinStudyCohortState(activeCohort.id));
    }
    dispatch(
      toggleCohortSprintState({ cohortId: activeCohort.id, sprintId })
    );
    authService.syncLearningProgressToFirestore();
  };

  const handleSubmitPost = () => {
    const clean = postText.trim();
    if (clean.length < 6) {
      Toast.show({
        type: "error",
        text1: "Write a brief update",
        text2: "Share a milestone, win, or question with your cohort peers.",
      });
      return;
    }
    if (!isJoined) {
      dispatch(joinStudyCohortState(activeCohort.id));
    }
    const author =
      `${user.firstName || "Knowledge City"} ${user.lastName || "Member"}`.trim();
    const role = user.careerProfile?.currentRoleTitle || user.role || "Member";

    dispatch(
      addCohortPostState({
        cohortId: activeCohort.id,
        post: {
          id: `post-${Date.now()}`,
          author,
          role,
          message: clean,
          createdAt: "Just now",
        },
      })
    );
    authService.syncLearningProgressToFirestore();
    setPostText("");

    Toast.show({
      type: "success",
      text1: "Check-In Posted",
      text2: "Your update is live in the cohort feed.",
    });
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.iconBadge}>
          <Ionicons name="people-outline" size={20} color="#059669" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.eyebrow}>PEER ACCOUNTABILITY & SPRINTS</Text>
          <Text style={styles.title}>Accountability Cohorts & Guilds</Text>
        </View>
      </View>

      <Text style={styles.subtitle}>
        Stay consistent on your multi-year pathway by joining peers at your
        exact stage, completing weekly sprints, and sharing public check-ins.
      </Text>

      {/* Cohort Switcher */}
      <View style={styles.cohortTabs}>
        {STUDY_COHORTS.map((c) => {
          const active = c.id === activeCohort.id;
          const joined = Boolean(memberships[c.id]);
          return (
            <TouchableOpacity
              key={c.id}
              style={[styles.cohortTab, active && styles.cohortTabActive]}
              onPress={() => setSelectedCohortId(c.id)}
            >
              <View style={styles.cohortTabTop}>
                <Text
                  style={[
                    styles.cohortStage,
                    active && { color: "#A7F3D0" },
                  ]}
                >
                  {c.stageLabel}
                </Text>
                {joined && (
                  <View style={styles.joinedDot}>
                    <Text style={styles.joinedDotText}>Joined</Text>
                  </View>
                )}
              </View>
              <Text
                style={[
                  styles.cohortName,
                  active && { color: "#FFFFFF" },
                ]}
              >
                {c.name}
              </Text>
              <Text
                style={[
                  styles.cohortMembers,
                  active && { color: "#CBD5E1" },
                ]}
              >
                {c.memberCount + (joined ? 1 : 0)} active members
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Active Cohort Details */}
      <View style={styles.cohortBody}>
        <View style={styles.themeBanner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.themeLabel}>THIS WEEK&apos;S FOCUS</Text>
            <Text style={styles.themeValue}>{activeCohort.weeklyTheme}</Text>
          </View>
          {!isJoined ? (
            <TouchableOpacity style={styles.joinBtn} onPress={handleJoin}>
              <Text style={styles.joinBtnText}>Join Guild</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.xpBadge}>
              <Text style={styles.xpBadgeText}>+{userSprintXp} XP</Text>
            </View>
          )}
        </View>

        {/* Weekly Sprints */}
        <Text style={styles.sectionTitle}>Weekly Accountability Sprints</Text>
        <View style={styles.sprintList}>
          {activeCohort.sprints.map((sprint) => {
            const done = Boolean(
              membership?.completedSprintIds.includes(sprint.id)
            );
            return (
              <TouchableOpacity
                key={sprint.id}
                style={[styles.sprintRow, done && styles.sprintRowDone]}
                onPress={() => handleToggleSprint(sprint.id)}
              >
                <Ionicons
                  name={done ? "checkbox" : "square-outline"}
                  size={20}
                  color={done ? "#059669" : "#64748B"}
                />
                <Text
                  style={[styles.sprintLabel, done && styles.sprintLabelDone]}
                >
                  {sprint.label}
                </Text>
                <View style={styles.ptsPill}>
                  <Text style={styles.ptsPillText}>+{sprint.points} XP</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Leaderboard */}
        <Text style={styles.sectionTitle}>Guild Streak Leaderboard</Text>
        <View style={styles.boardBox}>
          {combinedLeaderboard.map((entry, idx) => (
            <View key={`${entry.name}-${idx}`} style={styles.boardRow}>
              <View
                style={[
                  styles.rankCircle,
                  idx === 0 && { backgroundColor: "#FEF3C7" },
                ]}
              >
                <Text
                  style={[
                    styles.rankNum,
                    idx === 0 && { color: "#B45309" },
                  ]}
                >
                  #{idx + 1}
                </Text>
              </View>
              <Text style={styles.boardName}>{entry.name}</Text>
              <Text style={styles.boardStreak}>🔥 {entry.streakDays}d</Text>
              <Text style={styles.boardXp}>{entry.xp} XP</Text>
            </View>
          ))}
        </View>

        {/* Discussion Composer & Feed */}
        <Text style={styles.sectionTitle}>Cohort Check-In Feed</Text>
        <View style={styles.composerRow}>
          <TextInput
            style={styles.composerInput}
            value={postText}
            onChangeText={(txt: string) => setPostText(txt)}
            placeholder="Share a win, ask for PR feedback, or log today's study session..."
            placeholderTextColor="#94A3B8"
          />
          <TouchableOpacity
            style={styles.postBtn}
            onPress={handleSubmitPost}
          >
            <Ionicons name="send" size={16} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.feedList}>
          {combinedPosts.map((post) => (
            <View key={post.id} style={styles.postCard}>
              <View style={styles.postTop}>
                <Text style={styles.postAuthor}>{post.author}</Text>
                <Text style={styles.postTime}>{post.createdAt}</Text>
              </View>
              <Text style={styles.postRole}>{post.role}</Text>
              <Text style={styles.postMessage}>{post.message}</Text>
            </View>
          ))}
        </View>
      </View>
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
    backgroundColor: "#ECFDF5",
    alignItems: "center",
    justifyContent: "center",
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: "700",
    color: "#059669",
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
  cohortTabs: {
    gap: 8,
    marginBottom: 14,
  },
  cohortTab: {
    backgroundColor: "#F8FAFC",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  cohortTabActive: {
    backgroundColor: "#064E3B",
    borderColor: "#064E3B",
  },
  cohortTabTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 3,
  },
  cohortStage: {
    fontSize: 11,
    fontWeight: "700",
    color: "#059669",
  },
  joinedDot: {
    backgroundColor: "#10B981",
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 999,
  },
  joinedDotText: {
    fontSize: 10,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  cohortName: {
    fontSize: 14.5,
    fontWeight: "800",
    color: "#0F172A",
  },
  cohortMembers: {
    fontSize: 11.5,
    color: "#64748B",
    marginTop: 2,
  },
  cohortBody: {
    gap: 10,
  },
  themeBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#ECFDF5",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#A7F3D0",
  },
  themeLabel: {
    fontSize: 10,
    fontWeight: "800",
    color: "#047857",
    letterSpacing: 0.6,
  },
  themeValue: {
    fontSize: 13,
    fontWeight: "700",
    color: "#064E3B",
    marginTop: 2,
  },
  joinBtn: {
    backgroundColor: "#059669",
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 9,
  },
  joinBtnText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
  },
  xpBadge: {
    backgroundColor: "#065F46",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 9,
  },
  xpBadgeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: "#0F172A",
    marginTop: 4,
  },
  sprintList: {
    gap: 8,
  },
  sprintRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#F8FAFC",
    padding: 11,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  sprintRowDone: {
    backgroundColor: "#ECFDF5",
    borderColor: "#A7F3D0",
  },
  sprintLabel: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: "600",
    color: "#1E293B",
  },
  sprintLabelDone: {
    color: "#065F46",
    textDecorationLine: "line-through",
  },
  ptsPill: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 7,
  },
  ptsPillText: {
    fontSize: 10.5,
    fontWeight: "800",
    color: "#047857",
  },
  boardBox: {
    backgroundColor: "#F8FAFC",
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 8,
  },
  boardRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  rankCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#E2E8F0",
    alignItems: "center",
    justifyContent: "center",
  },
  rankNum: {
    fontSize: 11,
    fontWeight: "800",
    color: "#334155",
  },
  boardName: {
    flex: 1,
    fontSize: 13,
    fontWeight: "700",
    color: "#0F172A",
  },
  boardStreak: {
    fontSize: 12,
    fontWeight: "700",
    color: "#EA580C",
  },
  boardXp: {
    fontSize: 12,
    fontWeight: "800",
    color: "#059669",
    minWidth: 56,
    textAlign: "right",
  },
  composerRow: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
  composerInput: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 12.5,
    color: "#0F172A",
  },
  postBtn: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: "#059669",
    alignItems: "center",
    justifyContent: "center",
  },
  feedList: {
    gap: 8,
  },
  postCard: {
    backgroundColor: "#F8FAFC",
    borderRadius: 11,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  postTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  postAuthor: {
    fontSize: 13,
    fontWeight: "800",
    color: "#0F172A",
  },
  postTime: {
    fontSize: 11,
    color: "#64748B",
  },
  postRole: {
    fontSize: 11,
    color: "#059669",
    fontWeight: "600",
    marginTop: 1,
    marginBottom: 5,
  },
  postMessage: {
    fontSize: 12.5,
    color: "#334155",
    lineHeight: 18,
  },
});
