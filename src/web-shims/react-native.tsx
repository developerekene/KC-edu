import React from "react";
import { createPortal } from "react-dom";
import * as RNWeb from "react-native-web";
import Toast from "./react-native-toast-message";

export * from "react-native-web";

const getFrameDimensions = () => {
  if (typeof window === "undefined") {
    return { width: 390, height: 844, scale: 1, fontScale: 1 };
  }
  const frameEl = document.getElementById("kc-mobile-frame");
  const width = frameEl ? frameEl.clientWidth : Math.min(window.innerWidth, 430);
  const height = frameEl ? frameEl.clientHeight : Math.min(window.innerHeight, 844);
  return {
    width: width || 390,
    height: height || 844,
    scale: window.devicePixelRatio || 1,
    fontScale: 1,
  };
};

export const Dimensions = {
  ...RNWeb.Dimensions,
  get(dim: "window" | "screen") {
    if (dim === "window" || dim === "screen") {
      return getFrameDimensions();
    }
    return RNWeb.Dimensions.get(dim);
  },
};

export const Linking = {
  ...((RNWeb as any).Linking || {}),
  async canOpenURL(url: string): Promise<boolean> {
    return typeof url === "string" && /^https?:\/\//i.test(url.trim());
  },
  async openURL(url: string): Promise<void> {
    const trimmed = typeof url === "string" ? url.trim() : "";
    if (!/^https?:\/\//i.test(trimmed)) return;
    if (typeof document !== "undefined") {
      const anchor = document.createElement("a");
      anchor.href = trimmed;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    }
  },
};

export const Alert = {
  alert(title: string, message?: string) {
    Toast.show({
      type: "error",
      text1: title,
      text2: message,
      visibilityTime: 4000,
    });
  },
};

export const Modal: React.FC<{
  visible?: boolean;
  transparent?: boolean;
  animationType?: "none" | "slide" | "fade";
  onRequestClose?: () => void;
  children?: React.ReactNode;
}> = ({ visible, onRequestClose, children }) => {
  if (!visible) return null;

  const modalNode = (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 8000,
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") onRequestClose?.();
      }}
    >
      {children}
    </div>
  );

  const portalRoot =
    typeof document !== "undefined"
      ? document.getElementById("kc-modal-root") || document.getElementById("kc-mobile-frame")
      : null;

  if (portalRoot) {
    return createPortal(modalNode, portalRoot);
  }
  return modalNode;
};
