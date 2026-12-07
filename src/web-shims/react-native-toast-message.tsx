import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native-web";

export interface ToastShowParams {
  type?: "success" | "error" | "info" | string;
  text1?: string;
  text2?: string;
  visibilityTime?: number;
  position?: "top" | "bottom";
  onPress?: () => void;
}

type Listener = (toast: ToastShowParams | null) => void;
const listeners = new Set<Listener>();

function emitToast(params: ToastShowParams | null) {
  listeners.forEach((fn) => fn(params));
}

export const ToastComponent: React.FC = () => {
  const [current, setCurrent] = useState<ToastShowParams | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    const listener: Listener = (toast) => {
      if (timer) clearTimeout(timer);
      setCurrent(toast);
      if (toast) {
        timer = setTimeout(() => {
          setCurrent(null);
        }, toast.visibilityTime ?? 3500);
      }
    };
    listeners.add(listener);
    return () => {
      if (timer) clearTimeout(timer);
      listeners.delete(listener);
    };
  }, []);

  if (!current) return null;

  const accentColor =
    current.type === "error"
      ? "#EF4444"
      : current.type === "info"
        ? "#3B82F6"
        : "#22C55E";

  return (
    <View style={styles.container} pointerEvents="box-none">
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => {
          current.onPress?.();
          setCurrent(null);
        }}
        style={[styles.card, { borderLeftColor: accentColor }]}
      >
        {current.text1 ? <Text style={styles.text1}>{current.text1}</Text> : null}
        {current.text2 ? <Text style={styles.text2}>{current.text2}</Text> : null}
      </TouchableOpacity>
    </View>
  );
};

const Toast = Object.assign(ToastComponent, {
  show(params: ToastShowParams) {
    emitToast(params);
  },
  hide() {
    emitToast(null);
  },
});

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 16,
    left: 16,
    right: 16,
    zIndex: 9999,
    alignItems: "center",
  },
  card: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderLeftWidth: 6,
    paddingVertical: 12,
    paddingHorizontal: 14,
    shadowColor: "#000",
    shadowOpacity: 0.14,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  text1: {
    fontSize: 14,
    fontWeight: "800",
    color: "#0F172A",
  },
  text2: {
    fontSize: 12,
    color: "#475569",
    marginTop: 2,
  },
});

export default Toast;
