import React, { useEffect, useMemo, useState } from "react";
import {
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
  addCohortPostState,
  joinStudyCohortState,
  toggleCohortSprintState,
} from "../../redux/slice/user";
import { authService } from "../../redux/configration/auth.service";
import {
  COHORT_CATALOG,
  StudyCohortBlueprint,
} from "../../utils/Constants/careerSuiteData";
import {
  LiveCohortMemberRecord,
  LiveCohortPostRecord,
} from "../../utils/TypesAndInterface/TypesAndInterface";
import {
  fetchLiveCohortActivity,
  publishCohortCheckInPost,
  upsertCohortMemberRecord,
} from "../../services/firebaseRepository";

const POINTS_PER_SPRINT = 100;

export const StudyCohortsPanel: React.FC = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user);
  const memberships = user.cohortMemberships || {};
  const userTrackId = user.careerProfile?.trackId || "frontend-engineering";

  const defaultCohortForTrack = useMemo(
    () =>
      COHORT_CATALOG.find((c) => c.trackId === userTrackId) ||
      COHORT_CATALOG[0],
    [userTrackId]
  );

  const [selectedCohortId, setSelectedCohortId] = useState<string>(
    defaultCohortForTrack.id
  );
  const [postText, setPostText] = useState("");
  const [liveMembers, setLiveMembers] = useState<LiveCohortMemberRecord[]>([]);
  const [livePosts, setLivePosts] = useState<LiveCohortPostRecord[]>([]);
  const [loadingActivity, setLoadingActivity] = useState(false);

  // Automatically focus the user's career-track guild when their track changes
  useEffect(() => {
    setSelectedCohortId(defaultCohortForTrack.id);
  }, [defaultCohortForTrack.id]);

  const activeCohort: StudyCohortBlueprint = useMemo(
    () =>
      COHORT_CATALOG.find((c) => c.id === selectedCohortId) ||
      defaultCohortForTrack,
    [selectedCohortId, defaultCohortForTrack]
  );

  const membership = memberships[activeCohort.id];
  const isJoined = Boolean(membership);

  const loadLiveCohort = async (cohortId: string) => {
    if (!user?.isLoggedIn) {
      setLiveMembers([]);
      setLivePosts([]);
      setLoadingActivity(false);
      return;
    }
    setLoadingActivity(true);
    try {
      const { members, posts } = await fetchLiveCohortActivity(cohortId);
      setLiveMembers(members);
      setLivePosts(posts);
    } finally {
      setLoadingActivity(false);
    }
  };

  useEffect(() => {
    loadLiveCohort(activeCohort.id);
  }, [activeCohort.id, user?.isLoggedIn]);

  const completedSprintCount = membership?.completedSprintIds?.length || 0;
  const userSprintXp = completedSprintCount * POINTS_PER_SPRINT;

  const syncMemberStanding = async (nextCompletedCount: number) => {
    if (!user.uniqueId) return;
    const displayName =
      `${user.firstName || "Member"} ${user.lastName || ""}`.trim() || "Member";
    const role =
      user.careerProfile?.currentRoleTitle || user.role || "Member";

    const memberRecord: LiveCohortMemberRecord = {
      uid: user.uniqueId,
      name: displayName,
      role,
      completedSprints: nextCompletedCount,
      xp: nextCompletedCount * POINTS_PER_SPRINT,
      updatedAt: new Date().toISOString(),
    };

    await upsertCohortMemberRecord(activeCohort.id, memberRecord);
    setLiveMembers((prev) => {
      const others = prev.filter((m) => m.uid !== user.uniqueId);
      return [...others, memberRecord].sort((a, b) => b.xp - a.xp);
    });
  };

  const handleJoin = async () => {
    dispatch(joinStudyCohortState(activeCohort.id));
    await syncMemberStanding(completedSprintCount);
    await authService.syncLearningProgressToFirestore();
    Toast.show({
      type: "success",
      text1: `Joined ${activeCohort.name}`,
      text2: "Complete weekly sprints to earn real guild XP.",
    });
  };

  const handleToggleSprint = async (sprintId: string) => {
    const alreadyDone = Boolean(
      membership?.completedSprintIds.includes(sprintId)
    );
    const nextCount = alreadyDone
      ? Math.max(0, completedSprintCount - 1)
      : completedSprintCount + 1;

    if (!isJoined) {
      dispatch(joinStudyCohortState(activeCohort.id));
    }
    dispatch(
      toggleCohortSprintState({ cohortId: activeCohort.id, sprintId })
    );
    await syncMemberStanding(nextCount);
    await authService.syncLearningProgressToFirestore();
  };

  const handleSubmitPost = async () => {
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
      await syncMemberStanding(completedSprintCount);
    }

    const author =
      `${user.firstName || "Knowledge City"} ${user.lastName || "Member"}`.trim();
    const role = user.careerProfile?.currentRoleTitle || user.role || "Member";
    const nowIso = new Date().toISOString();
    const postId = `post-${Date.now()}`;

    const livePost: LiveCohortPostRecord = {
      id: postId,
      uid: user.uniqueId || "member",
      author,
      role,
      message: clean,
      createdAt: nowIso,
    };

    dispatch(
      addCohortPostState({
        cohortId: activeCohort.id,
        post: {
          id: postId,
          author,
          role,
          message: clean,
          createdAt: nowIso,
        },
      })
    );

    setLivePosts((prev) => [livePost, ...prev]);
    setPostText("");

    await publishCohortCheckInPost(activeCohort.id, livePost);
    await authService.syncLearningProgressToFirestore();

    Toast.show({
      type: "success",
      text1: "Check-In Posted",
      text2: "Your update is synced to your guild feed.",
    });
  };

  const formatPostDate = (raw: string) => {
    const parsed = new Date(raw);
    if (Number.isNaN(parsed.getTime())) return raw;
    return parsed.toLocaleDateString();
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
        Stay consistent on your multi-year pathway by joining peers in your
        career field, completing real sprints, and sharing public check-ins.
      </Text>

      {/* Horizontal Guild Switcher across all 8 career tracks */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginBottom: 14 }}
        contentContainerStyle={{ gap: 8, paddingRight: 8 }}
      >
        {COHORT_CATALOG.map((c) => {
          const active = c.id === activeCohort.id;
          const joined = Boolean(memberships[c.id]);
          const isMyTrack = c.trackId === userTrackId;
          return (
            <TouchableOpacity
              key={c.id}
              style={[styles.cohortPill, active && styles.cohortPillActive]}
              onPress={() => setSelectedCohortId(c.id)}
            >
              <Text
                style={[
                  styles.cohortPillTitle,
                  active && { color: "#FFFFFF" },
                ]}
              >
                {c.name}
              </Text>
              <Text
                style={[
                  styles.cohortPillMeta,
                  active && { color: "#A7F3D0" },
                ]}
              >
                {joined ? "Joined" : isMyTrack ? "Your Track" : `${c.sprints.length} Sprints`}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Active Cohort Details */}
      <View style={styles.cohortBody}>
        <View style={styles.themeBanner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.themeLabel}>
              {activeCohort.cadence.toUpperCase()}
            </Text>
            <Text style={styles.themeValue}>{activeCohort.focus}</Text>
          </View>
          {!isJoined ? (
            <TouchableOpacity style={styles.joinBtn} onPress={handleJoin}>
              <Text style={styles.joinBtnText}>Join Guild</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.xpBadge}>
              <Text style={styles.xpBadgeText}>{userSprintXp} XP</Text>
            </View>
          )}
        </View>

        {/* Weekly Sprints */}
        <Text style={styles.sectionTitle}>Structured Accountability Sprints</Text>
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
                <View style={{ flex: 1 }}>
                  <Text
                    style={[styles.sprintLabel, done && styles.sprintLabelDone]}
                  >
                    {sprint.week}: {sprint.title}
                  </Text>
                  <Text style={styles.sprintDeliverable}>
                    {sprint.deliverable}
                  </Text>
                </View>
                <View style={styles.ptsPill}>
                  <Text style={styles.ptsPillText}>+{POINTS_PER_SPRINT} XP</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Live Guild Leaderboard from Firestore */}
        <Text style={styles.sectionTitle}>
          Live Guild Members ({liveMembers.length})
        </Text>
        <View style={styles.boardBox}>
          {loadingActivity ? (
            <Text style={styles.emptyStateText}>Loading guild standings...</Text>
          ) : liveMembers.length === 0 ? (
            <Text style={styles.emptyStateText}>
              No members have logged sprints in this guild yet. Join and complete
              Sprint 1 to claim #1!
            </Text>
          ) : (
            liveMembers.map((entry, idx) => (
              <View key={entry.uid} style={styles.boardRow}>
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
                <View style={{ flex: 1 }}>
                  <Text style={styles.boardName}>
                    {entry.name}
                    {entry.uid === user.uniqueId ? " (You)" : ""}
                  </Text>
                  <Text style={styles.boardRole}>{entry.role}</Text>
                </View>
                <Text style={styles.boardXp}>{entry.xp} XP</Text>
              </View>
            ))
          )}
        </View>

        {/* Discussion Composer & Live Feed */}
        <Text style={styles.sectionTitle}>Guild Check-In Feed</Text>
        <View style={styles.composerRow}>
          <TextInput
            style={styles.composerInput}
            value={postText}
            onChangeText={(txt: string) => setPostText(txt)}
            placeholder="Share a win, ask for code review, or log today's sprint..."
            placeholderTextColor="#94A3B8"
          />
          <TouchableOpacity style={styles.postBtn} onPress={handleSubmitPost}>
            <Ionicons name="send" size={16} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.feedList}>
          {livePosts.length === 0 ? (
            <View style={styles.emptyFeedBox}>
              <Text style={styles.emptyStateText}>
                No check-ins posted in {activeCohort.name} yet. Be the first to
                share your progress!
              </Text>
            </View>
          ) : (
            livePosts.map((post) => (
              <View key={post.id} style={styles.postCard}>
                <View style={styles.postTop}>
                  <Text style={styles.postAuthor}>{post.author}</Text>
                  <Text style={styles.postTime}>
                    {formatPostDate(post.createdAt)}
                  </Text>
                </View>
                <Text style={styles.postRole}>{post.role}</Text>
                <Text style={styles.postMessage}>{post.message}</Text>
              </View>
            ))
          )}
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
  cohortPill: {
    backgroundColor: "#F8FAFC",
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    minWidth: 168,
  },
  cohortPillActive: {
    backgroundColor: "#064E3B",
    borderColor: "#064E3B",
  },
  cohortPillTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: "#0F172A",
  },
  cohortPillMeta: {
    fontSize: 11,
    fontWeight: "700",
    color: "#059669",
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
    fontSize: 12.5,
    fontWeight: "700",
    color: "#064E3B",
    marginTop: 2,
    lineHeight: 18,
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
    fontSize: 12.5,
    fontWeight: "800",
    color: "#1E293B",
  },
  sprintLabelDone: {
    color: "#065F46",
    textDecorationLine: "line-through",
  },
  sprintDeliverable: {
    fontSize: 11.5,
    color: "#64748B",
    marginTop: 2,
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
    padding: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 8,
  },
  emptyStateText: {
    fontSize: 12.5,
    color: "#64748B",
    lineHeight: 18,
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
    fontSize: 13,
    fontWeight: "700",
    color: "#0F172A",
  },
  boardRole: {
    fontSize: 11,
    color: "#64748B",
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
  emptyFeedBox: {
    backgroundColor: "#F8FAFC",
    borderRadius: 11,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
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
