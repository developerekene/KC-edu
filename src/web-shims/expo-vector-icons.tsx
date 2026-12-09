import React from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bell,
  BookOpen,
  Check,
  CheckCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  Flame,
  HelpCircle,
  Info,
  KeyRound,
  Lightbulb,
  Lock,
  LogOut,
  Mail,
  Map,
  Menu,
  NotebookPen,
  Palette,
  PenLine,
  RotateCw,
  Timer,
  Trophy,
  User,
  UserPlus,
  X,
  XCircle,
  Zap,
} from "lucide-react";

type IoniconsProps = {
  name: string;
  size?: number;
  color?: string;
  style?: React.CSSProperties;
};

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  "alert-circle-outline": AlertCircle,
  "arrow-back": ArrowLeft,
  "arrow-forward": ArrowRight,
  "book-outline": BookOpen,
  "bulb-outline": Lightbulb,
  checkmark: Check,
  "checkmark-circle": CheckCircle2,
  "checkmark-circle-outline": CheckCircle,
  "checkmark-outline": Check,
  "chevron-down": ChevronDown,
  "chevron-up": ChevronUp,
  close: X,
  "close-circle": XCircle,
  "code-slash-outline": Code2,
  "color-palette-outline": Palette,
  "create-outline": PenLine,
  "flame-outline": Flame,
  "flash-outline": Zap,
  "help-circle-outline": HelpCircle,
  "help-outline": HelpCircle,
  "information-circle-outline": Info,
  "journal-outline": NotebookPen,
  "key-outline": KeyRound,
  "lock-closed-outline": Lock,
  "log-out-outline": LogOut,
  "mail-outline": Mail,
  "map-outline": Map,
  menu: Menu,
  "notifications-outline": Bell,
  "person-add-outline": UserPlus,
  "person-outline": User,
  "refresh-outline": RotateCw,
  "time-outline": Timer,
  "trophy-outline": Trophy,
};

export const Ionicons = Object.assign(
  ({
    name,
    size = 24,
    color = "#0F172A",
    style,
  }: IoniconsProps) => {
    if (name === "logo-javascript") {
      return (
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: size,
            height: size,
            borderRadius: 4,
            border: `1.8px solid ${color}`,
            color,
            fontSize: Math.max(9, Math.round(size * 0.48)),
            fontWeight: 900,
            lineHeight: 1,
            fontFamily: "system-ui, sans-serif",
            flexShrink: 0,
            ...style,
          }}
        >
          JS
        </span>
      );
    }

    const IconComponent = ICON_MAP[name] || HelpCircle;
    return (
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          ...style,
        }}
      >
        <IconComponent size={size} color={color} strokeWidth={2} />
      </span>
    );
  },
  {
    glyphMap: ICON_MAP as Record<string, any>,
  }
);
