import React from "react";
import { createRoot } from "react-dom/client";
import App from "../App";
import Toast from "./web-shims/react-native-toast-message";
import "./index.css";

if (typeof window !== "undefined") {
  if (typeof (window as any).global === "undefined") {
    (window as any).global = window;
  }
  window.alert = (msg?: any) => {
    Toast.show({
      type: "info",
      text1: "Knowledge City",
      text2: String(msg ?? ""),
      visibilityTime: 4000,
    });
  };
}

createRoot(document.getElementById("root")!).render(
  <div className="min-h-screen w-full bg-[#E2E8F0] flex items-center justify-center sm:p-4">
    <div
      id="kc-mobile-frame"
      className="relative w-full h-screen sm:h-[844px] sm:max-h-[94vh] sm:w-[412px] sm:rounded-[36px] sm:border-[8px] sm:border-[#0F172A] sm:shadow-2xl bg-white overflow-hidden flex flex-col"
    >
      <div className="flex-1 w-full h-full flex flex-col overflow-hidden relative">
        <App />
      </div>
      <div id="kc-modal-root" className="pointer-events-none absolute inset-0 z-50 [&>*]:pointer-events-auto" />
    </div>
  </div>
);
