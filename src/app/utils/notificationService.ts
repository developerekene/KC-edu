import Toast from "react-native-toast-message";
import { store } from "../redux/store";
import {
  addInAppNotification,
  updatePushPreferences,
} from "../redux/slice/user";
import { authService } from "../redux/configration/auth.service";
import { NotificationItem } from "./TypesAndInterface/TypesAndInterface";

export type PushPermissionState =
  | "default"
  | "granted"
  | "denied"
  | "unsupported";

export function getPushPermissionStatus(): PushPermissionState {
  try {
    const WebNotification = (globalThis as any)?.Notification;
    if (WebNotification && typeof WebNotification.permission === "string") {
      const perm = WebNotification.permission;
      if (perm === "granted" || perm === "denied" || perm === "default") {
        return perm;
      }
    }
  } catch {
    // Restricted iframe or non-browser native runtime
  }
  return "unsupported";
}

export async function requestPushNotificationPermission(): Promise<PushPermissionState> {
  try {
    const WebNotification = (globalThis as any)?.Notification;
    if (WebNotification && typeof WebNotification.requestPermission === "function") {
      const result = await WebNotification.requestPermission();
      const normalized: PushPermissionState =
        result === "granted" || result === "denied" ? result : "default";
      store.dispatch(
        updatePushPreferences({
          permissionStatus: normalized,
          enabled: normalized === "granted",
        })
      );
      authService.syncLearningProgressToFirestore();

      if (normalized === "granted") {
        Toast.show({
          type: "success",
          text1: "Push Notifications Enabled",
          text2: "You will receive live push alerts for career & course updates.",
        });
      } else if (normalized === "denied") {
        Toast.show({
          type: "info",
          text1: "Browser Push Blocked",
          text2: "In-app notifications remain active inside Knowledge City.",
        });
      }
      return normalized;
    }
  } catch {
    // Fall back gracefully when browser blocks Notification API inside iframe
  }

  store.dispatch(
    updatePushPreferences({
      permissionStatus: "unsupported",
      enabled: true,
    })
  );
  Toast.show({
    type: "info",
    text1: "In-App Push Alerts Active",
    text2: "Device browser push is restricted in preview; in-app alerts are enabled.",
  });
  return "unsupported";
}

export function triggerAppAndPushNotification(input: {
  title: string;
  message: string;
  category?: NotificationItem["category"];
  type?: NotificationItem["type"];
  actionRoute?: string;
  actionParams?: Record<string, any>;
  showToast?: boolean;
}) {
  const now = new Date();
  const timeStr = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const item: NotificationItem = {
    id: `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    title: input.title,
    message: input.message,
    createdAt: now.toISOString(),
    time: timeStr,
    type: input.type || "info",
    category: input.category || "system",
    actionRoute: input.actionRoute,
    actionParams: input.actionParams,
    isRead: false,
  };

  store.dispatch(addInAppNotification(item));
  authService.syncLearningProgressToFirestore();

  const pushPrefs = store.getState().user.pushNotificationPreferences;
  const pushAllowed = pushPrefs?.enabled !== false;

  if (pushAllowed) {
    try {
      const WebNotification = (globalThis as any)?.Notification;
      if (WebNotification && WebNotification.permission === "granted") {
        new WebNotification(input.title, {
          body: input.message,
          tag: item.id,
        });
      }
    } catch {
      // Safe fallback inside restricted iframes or native runtimes
    }
  }

  if (input.showToast !== false) {
    Toast.show({
      type: input.type === "error" ? "error" : "success",
      text1: input.title,
      text2: input.message,
    });
  }

  return item;
}

export function requireAuthAccess(
  navigation: any,
  isLoggedIn: boolean,
  featureLabel?: string
): boolean {
  if (isLoggedIn) return true;
  Toast.show({
    type: "info",
    text1: "Sign In Required",
    text2: featureLabel
      ? `Please sign in to access ${featureLabel}.`
      : "Please sign in to access Knowledge City features and courses.",
  });
  navigation.navigate("LoginScreen");
  return false;
}
