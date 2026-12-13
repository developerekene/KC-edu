import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { UserType } from "../../utils/TypesAndInterface/TypesAndInterface";

export type HomeTabKey = "home" | "learning" | "career" | "profile";

interface BottomTabBarProps {
  activeTab: HomeTabKey;
  onSelectTab: (tab: HomeTabKey) => void;
  user: UserType;
}

export const PRIMARY_COLOR = "#2563EB";

const getUserInitials = (user: UserType): string => {
  if (!user?.isLoggedIn) return "";
  const first = (user.firstName || "").trim();
  const last = (user.lastName || "").trim();
  if (first || last) {
    return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase();
  }
  if (user.initials && user.initials.trim().length > 0) {
    return user.initials.trim().toUpperCase().slice(0, 2);
  }
  if (user.email) {
    return user.email.trim().charAt(0).toUpperCase();
  }
  return "";
};

const BottomTabBar: React.FC<BottomTabBarProps> = ({
  activeTab,
  onSelectTab,
  user,
}) => {
  const insets = useSafeAreaInsets();
  const isLoggedIn = Boolean(user?.isLoggedIn);
  const initials = getUserInitials(user);

  const tabs: {
    key: HomeTabKey;
    label: string;
    icon: keyof typeof Ionicons.glyphMap;
    activeIcon: keyof typeof Ionicons.glyphMap;
  }[] = [
    {
      key: "home",
      label: "Home",
      icon: "home-outline",
      activeIcon: "home",
    },
    {
      key: "learning",
      label: "Learning",
      icon: "book-outline",
      activeIcon: "book",
    },
    {
      key: "career",
      label: "Career",
      icon: "briefcase-outline",
      activeIcon: "briefcase",
    },
    {
      key: "profile",
      label: "Profile",
      icon: "person-outline",
      activeIcon: "person",
    },
  ];

  return (
    <View
      style={[
        styles.outerWrapper,
        {
          paddingBottom: Math.max(insets.bottom, 20),
        },
      ]}
      pointerEvents="box-none"
    >
      <View style={styles.tabBarContainer}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          const isProfileWithInitials =
            tab.key === "profile" && isLoggedIn && initials.length > 0;

          return (
            <TouchableOpacity
              key={tab.key}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={
                isProfileWithInitials ? `Profile (${initials})` : tab.label
              }
              activeOpacity={0.82}
              style={[styles.tabItem, isActive && styles.tabItemActive]}
              onPress={() => onSelectTab(tab.key)}
            >
              {isProfileWithInitials ? (
                <View
                  style={[
                    styles.initialsAvatar,
                    isActive
                      ? styles.initialsAvatarActive
                      : styles.initialsAvatarInactive,
                  ]}
                >
                  <Text
                    style={[
                      styles.initialsText,
                      isActive
                        ? styles.initialsTextActive
                        : styles.initialsTextInactive,
                    ]}
                    numberOfLines={1}
                  >
                    {initials}
                  </Text>
                </View>
              ) : (
                <Ionicons
                  name={isActive ? tab.activeIcon : tab.icon}
                  size={21}
                  color={isActive ? "#FFFFFF" : "rgba(219, 234, 254, 0.82)"}
                />
              )}

              <Text
                style={[
                  styles.tabLabel,
                  isActive ? styles.tabLabelActive : styles.tabLabelInactive,
                ]}
                numberOfLines={1}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default BottomTabBar;

const styles = StyleSheet.create({
  outerWrapper: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingTop: 20,
    zIndex: 40,
  },
  tabBarContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: PRIMARY_COLOR,
    borderRadius: 24,
    paddingVertical: 8,
    paddingHorizontal: 8,
    shadowColor: "#1E3A8A",
    shadowOpacity: 0.28,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 18,
    elevation: 12,
  },
  tabItem: {
    flex: 1,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 17,
    paddingVertical: 6,
    paddingHorizontal: 4,
    gap: 3,
  },
  tabItemActive: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
  },
  tabLabel: {
    fontSize: 11,
    letterSpacing: 0.15,
  },
  tabLabelActive: {
    color: "#FFFFFF",
    fontWeight: "800",
  },
  tabLabelInactive: {
    color: "rgba(219, 234, 254, 0.85)",
    fontWeight: "600",
  },
  initialsAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
  },
  initialsAvatarActive: {
    backgroundColor: "#FFFFFF",
    borderColor: "#FFFFFF",
  },
  initialsAvatarInactive: {
    backgroundColor: "rgba(255, 255, 255, 0.16)",
    borderColor: "rgba(219, 234, 254, 0.85)",
  },
  initialsText: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.3,
  },
  initialsTextActive: {
    color: PRIMARY_COLOR,
  },
  initialsTextInactive: {
    color: "#FFFFFF",
  },
});
