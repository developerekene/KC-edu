import React, { useEffect, useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import Toast from "react-native-toast-message";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import {
  clearAllNotifications,
  deleteNotification,
  markAllNotificationsRead,
  markNotificationRead,
  updatePushPreferences,
} from "../redux/slice/user";
import { authService } from "../redux/configration/auth.service";
import {
  getPushPermissionStatus,
  requestPushNotificationPermission,
  triggerAppAndPushNotification,
} from "../utils/notificationService";
import { NotificationItem } from "../utils/TypesAndInterface/TypesAndInterface";

type FilterTab = "all" | "unread" | "pathway" | "course" | "mentor";

const CATEGORY_META: Record<
  string,
  { icon: string; color: string; bg: string; label: string }
> = {
  pathway: {
    icon: "trending-up-outline",
    color: "#1D4ED8",
    bg: "#DBEAFE",
    label: "Pathway",
  },
  course: {
    icon: "book-outline",
    color: "#047857",
    bg: "#D1FAE5",
    label: "Course",
  },
  mentor: {
    icon: "videocam-outline",
    color: "#6D28D9",
    bg: "#EDE9FE",
    label: "Mentor",
  },
  cohort: {
    icon: "people-outline",
    color: "#C2410C",
    bg: "#FFEDD5",
    label: "Cohort",
  },
  system: {
    icon: "notifications-outline",
    color: "#334155",
    bg: "#E2E8F0",
    label: "Update",
  },
};

const NotificationsScreen: React.FC<any> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user);
  const notifications = user.notifications || [];
  const pushPrefs = user.pushNotificationPreferences || {
    enabled: true,
    permissionStatus: "default",
    pathwayReminders: true,
    mentorAlerts: true,
    courseUpdates: true,
    cohortActivity: true,
  };

  const [filter, setFilter] = useState<FilterTab>("all");
  const [showPushSettings, setShowPushSettings] = useState(true);
  const [livePermission, setLivePermission] = useState(
    getPushPermissionStatus()
  );

  useEffect(() => {
    const perm = getPushPermissionStatus();
    setLivePermission(perm);
    if (perm !== pushPrefs.permissionStatus) {
      dispatch(updatePushPreferences({ permissionStatus: perm }));
    }
  }, []);

  if (!user?.isLoggedIn) {
    return (
      <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={20} color="#0F172A" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Notifications</Text>
          <View style={{ width: 36 }} />
        </View>
        <View style={styles.gateBox}>
          <View style={styles.gateIcon}>
            <Ionicons name="lock-closed-outline" size={28} color="#2563EB" />
          </View>
          <Text style={styles.gateTitle}>Sign In to View Notifications</Text>
          <Text style={styles.gateSub}>
            Access your personalized career reminders, Mentor Office Hours
            alerts, and real-time push notification settings by signing into
            your account.
          </Text>
          <TouchableOpacity
            style={styles.gateBtn}
            onPress={() => navigation.navigate("LoginScreen")}
          >
            <Text style={styles.gateBtnText}>Sign In / Create Account →</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const filteredList = useMemo(() => {
    if (filter === "unread") return notifications.filter((n) => !n.isRead);
    if (filter === "pathway" || filter === "course" || filter === "mentor") {
      return notifications.filter((n) => n.category === filter);
    }
    return notifications;
  }, [notifications, filter]);

  const handleEnablePush = async () => {
    const result = await requestPushNotificationPermission();
    setLivePermission(result);
  };

  const handleToggleChannel = (
    key: "enabled" | "pathwayReminders" | "mentorAlerts" | "courseUpdates" | "cohortActivity"
  ) => {
    const nextVal = !pushPrefs[key];
    dispatch(updatePushPreferences({ [key]: nextVal }));
    authService.syncLearningProgressToFirestore();
  };

  const handleSendTestPush = () => {
    triggerAppAndPushNotification({
      title: "Knowledge City Push Active",
      message:
        "Push alerts are connected! You'll be notified about course milestones, Mentor reviews, and 90-day check-ins.",
      category: "pathway",
      type: "success",
      actionRoute: "PathwayScreen",
    });
  };

  const handleOpenNotification = (item: NotificationItem) => {
    if (!item.isRead) {
      dispatch(markNotificationRead(item.id));
      authService.syncLearningProgressToFirestore();
    }
    if (item.actionRoute) {
      navigation.navigate(item.actionRoute, item.actionParams || {});
    }
  };

  const handleMarkAllRead = () => {
    dispatch(markAllNotificationsRead());
    authService.syncLearningProgressToFirestore();
    Toast.show({
      type: "success",
      text1: "All Caught Up",
      text2: "Every notification has been marked as read.",
    });
  };

  const permBadge =
    livePermission === "granted"
      ? { label: "Device Push Active", color: "#047857", bg: "#D1FAE5" }
      : livePermission === "denied"
      ? { label: "Browser Blocked", color: "#B91C1C", bg: "#FEE2E2" }
      : livePermission === "default"
      ? { label: "Permission Ready", color: "#1D4ED8", bg: "#DBEAFE" }
      : { label: "In-App Push Active", color: "#0369A1", bg: "#E0F2FE" };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={20} color="#0F172A" />
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.headerEyebrow}>INBOX & PUSH ALERTS</Text>
          <Text style={styles.headerTitle}>
            Notifications {unreadCount > 0 ? `(${unreadCount})` : ""}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => setShowPushSettings((s) => !s)}
        >
          <Ionicons
            name={showPushSettings ? "options" : "options-outline"}
            size={20}
            color="#2563EB"
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ padding: 16, paddingBottom: 90 }}
        showsVerticalScrollIndicator={false}
      >
        {/* PUSH NOTIFICATION SETTINGS CARD */}
        {showPushSettings && (
          <View style={styles.pushCard}>
            <View style={styles.pushTopRow}>
              <View style={styles.pushIconWrap}>
                <Ionicons
                  name="notifications-outline"
                  size={20}
                  color="#1D4ED8"
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.pushTitle}>Push Notifications</Text>
                <Text style={styles.pushSub}>
                  Real-time device & in-app alerts for your career journey
                </Text>
              </View>
              <View style={[styles.permPill, { backgroundColor: permBadge.bg }]}>
                <Text style={[styles.permPillText, { color: permBadge.color }]}>
                  {permBadge.label}
                </Text>
              </View>
            </View>

            <View style={styles.pushBtnRow}>
              <TouchableOpacity
                style={styles.enablePushBtn}
                onPress={handleEnablePush}
              >
                <Ionicons name="radio-outline" size={15} color="#FFFFFF" />
                <Text style={styles.enablePushBtnText}>
                  {livePermission === "granted"
                    ? "Push Permission Granted"
                    : "Enable Device Push"}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.testPushBtn}
                onPress={handleSendTestPush}
              >
                <Ionicons name="paper-plane-outline" size={14} color="#0F172A" />
                <Text style={styles.testPushBtnText}>Send Test Push</Text>
              </TouchableOpacity>
            </View>

            {/* Topic Channels */}
            <View style={styles.channelList}>
              {[
                {
                  key: "pathwayReminders" as const,
                  label: "Career Pathway & 90-Day Check-Ins",
                },
                {
                  key: "mentorAlerts" as const,
                  label: "Mentor Office Hours & Reviews",
                },
                {
                  key: "courseUpdates" as const,
                  label: "Course Completions & Certificates",
                },
                {
                  key: "cohortActivity" as const,
                  label: "Cohort Sprints & Guild Updates",
                },
              ].map((ch) => {
                const on = Boolean(pushPrefs[ch.key]);
                return (
                  <TouchableOpacity
                    key={ch.key}
                    style={styles.channelRow}
                    onPress={() => handleToggleChannel(ch.key)}
                  >
                    <Text style={styles.channelLabel}>{ch.label}</Text>
                    <View
                      style={[
                        styles.toggleChip,
                        on ? styles.toggleChipOn : styles.toggleChipOff,
                      ]}
                    >
                      <Text
                        style={[
                          styles.toggleChipText,
                          on
                            ? styles.toggleChipTextOn
                            : styles.toggleChipTextOff,
                        ]}
                      >
                        {on ? "ON" : "OFF"}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}

        {/* FILTER & ACTIONS BAR */}
        <View style={styles.controlsRow}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 7 }}
          >
            {(
              [
                { id: "all", label: `All (${notifications.length})` },
                { id: "unread", label: `Unread (${unreadCount})` },
                { id: "pathway", label: "Pathway" },
                { id: "course", label: "Courses" },
                { id: "mentor", label: "Mentors" },
              ] as { id: FilterTab; label: string }[]
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <TouchableOpacity
                  key={tab.id}
                  style={[styles.filterPill, active && styles.filterPillActive]}
                  onPress={() => setFilter(tab.id)}
                >
                  <Text
                    style={[
                      styles.filterPillText,
                      active && styles.filterPillTextActive,
                    ]}
                  >
                    {tab.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        <View style={styles.inboxToolbar}>
          <Text style={styles.sectionHeading}>In-App Notifications</Text>
          <View style={{ flexDirection: "row", gap: 12 }}>
            {unreadCount > 0 && (
              <TouchableOpacity onPress={handleMarkAllRead}>
                <Text style={styles.toolbarLink}>Mark all read</Text>
              </TouchableOpacity>
            )}
            {notifications.length > 0 && (
              <TouchableOpacity
                onPress={() => {
                  dispatch(clearAllNotifications());
                  authService.syncLearningProgressToFirestore();
                }}
              >
                <Text style={[styles.toolbarLink, { color: "#DC2626" }]}>
                  Clear all
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* NOTIFICATION LIST */}
        {filteredList.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons
              name="notifications-off-outline"
              size={30}
              color="#94A3B8"
            />
            <Text style={styles.emptyTitle}>No Notifications Here</Text>
            <Text style={styles.emptySub}>
              Tap &ldquo;Send Test Push&rdquo; above or complete a course,
              diagnostic, or booking to see live alerts here.
            </Text>
          </View>
        ) : (
          <View style={styles.listWrap}>
            {filteredList.map((item) => {
              const meta =
                CATEGORY_META[item.category || "system"] ||
                CATEGORY_META.system;
              return (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.notifCard,
                    !item.isRead && styles.notifCardUnread,
                  ]}
                  onPress={() => handleOpenNotification(item)}
                >
                  <View
                    style={[styles.catIconBox, { backgroundColor: meta.bg }]}
                  >
                    <Ionicons
                      name={meta.icon as any}
                      size={18}
                      color={meta.color}
                    />
                  </View>

                  <View style={{ flex: 1 }}>
                    <View style={styles.notifTopRow}>
                      <View style={styles.notifTitleWrap}>
                        {!item.isRead && <View style={styles.unreadDot} />}
                        <Text style={styles.notifTitle} numberOfLines={1}>
                          {item.title || "Knowledge City Update"}
                        </Text>
                      </View>
                      <Text style={styles.notifTime}>
                        {item.time || "Recent"}
                      </Text>
                    </View>

                    <Text style={styles.notifBody}>{item.message}</Text>

                    <View style={styles.notifFooter}>
                      <View
                        style={[
                          styles.catChip,
                          { backgroundColor: meta.bg },
                        ]}
                      >
                        <Text
                          style={[styles.catChipText, { color: meta.color }]}
                        >
                          {meta.label}
                        </Text>
                      </View>

                      <View style={styles.notifActions}>
                        {item.actionRoute && (
                          <Text style={styles.openLink}>Open →</Text>
                        )}
                        <TouchableOpacity
                          onPress={() => {
                            dispatch(deleteNotification(item.id));
                            authService.syncLearningProgressToFirestore();
                          }}
                          style={{ paddingLeft: 10 }}
                        >
                          <Ionicons
                            name="trash-outline"
                            size={15}
                            color="#94A3B8"
                          />
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 36,
    paddingBottom: 12,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
  },
  headerEyebrow: {
    fontSize: 10,
    fontWeight: "800",
    color: "#2563EB",
    letterSpacing: 0.7,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0F172A",
  },
  scroll: {
    flex: 1,
  },
  pushCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 15,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 14,
    gap: 12,
  },
  pushTopRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  pushIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: "#EFF6FF",
    alignItems: "center",
    justifyContent: "center",
  },
  pushTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#0F172A",
  },
  pushSub: {
    fontSize: 11.5,
    color: "#64748B",
    marginTop: 1,
  },
  permPill: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  permPillText: {
    fontSize: 10.5,
    fontWeight: "800",
  },
  pushBtnRow: {
    flexDirection: "row",
    gap: 8,
  },
  enablePushBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#2563EB",
    paddingVertical: 10,
    borderRadius: 10,
  },
  enablePushBtnText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  testPushBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#F1F5F9",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
  },
  testPushBtnText: {
    color: "#0F172A",
    fontSize: 12,
    fontWeight: "700",
  },
  channelList: {
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
    paddingTop: 8,
    gap: 8,
  },
  channelRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 3,
  },
  channelLabel: {
    fontSize: 12.5,
    fontWeight: "600",
    color: "#334155",
    flex: 1,
  },
  toggleChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  toggleChipOn: {
    backgroundColor: "#DBEAFE",
  },
  toggleChipOff: {
    backgroundColor: "#E2E8F0",
  },
  toggleChipText: {
    fontSize: 10.5,
    fontWeight: "800",
  },
  toggleChipTextOn: {
    color: "#1D4ED8",
  },
  toggleChipTextOff: {
    color: "#64748B",
  },
  controlsRow: {
    marginBottom: 12,
  },
  filterPill: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  filterPillActive: {
    backgroundColor: "#0F172A",
    borderColor: "#0F172A",
  },
  filterPillText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#334155",
  },
  filterPillTextActive: {
    color: "#FFFFFF",
  },
  inboxToolbar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  sectionHeading: {
    fontSize: 14,
    fontWeight: "800",
    color: "#0F172A",
  },
  toolbarLink: {
    fontSize: 12,
    fontWeight: "700",
    color: "#2563EB",
  },
  listWrap: {
    gap: 10,
  },
  notifCard: {
    flexDirection: "row",
    gap: 11,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 13,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  notifCardUnread: {
    borderColor: "#93C5FD",
    backgroundColor: "#F8FAFF",
  },
  catIconBox: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  notifTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  notifTitleWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    flex: 1,
  },
  unreadDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: "#2563EB",
  },
  notifTitle: {
    fontSize: 13.5,
    fontWeight: "800",
    color: "#0F172A",
    flex: 1,
  },
  notifTime: {
    fontSize: 11,
    color: "#64748B",
  },
  notifBody: {
    fontSize: 12.5,
    color: "#475569",
    lineHeight: 18,
    marginTop: 4,
  },
  notifFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
  },
  catChip: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  catChipText: {
    fontSize: 10.5,
    fontWeight: "700",
  },
  notifActions: {
    flexDirection: "row",
    alignItems: "center",
  },
  openLink: {
    fontSize: 12,
    fontWeight: "700",
    color: "#2563EB",
  },
  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 28,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#0F172A",
    marginTop: 10,
  },
  emptySub: {
    fontSize: 12.5,
    color: "#64748B",
    textAlign: "center",
    marginTop: 5,
    lineHeight: 18,
  },
  gateBox: {
    margin: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  gateIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#EFF6FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  gateTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#0F172A",
  },
  gateSub: {
    fontSize: 13,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 19,
    marginTop: 6,
    marginBottom: 16,
  },
  gateBtn: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  gateBtnText: {
    color: "#FFFFFF",
    fontSize: 13.5,
    fontWeight: "700",
  },
});

export default NotificationsScreen;
