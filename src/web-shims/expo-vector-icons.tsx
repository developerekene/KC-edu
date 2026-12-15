import React from "react";
import {
  AlertCircle,
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  ArrowUp,
  Award,
  Banknote,
  BarChart3,
  Bell,
  BellOff,
  BookOpen,
  Briefcase,
  Calendar,
  Check,
  CheckCheck,
  CheckCircle,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Circle,
  CircleDot,
  Clock,
  Cloud,
  CloudUpload,
  Code2,
  Compass,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Flag,
  Flame,
  Gamepad2,
  Globe,
  GraduationCap,
  HelpCircle,
  Home,
  Info,
  KeyRound,
  Layers,
  Lightbulb,
  LineChart,
  Link2,
  Linkedin,
  Lock,
  LogIn,
  LogOut,
  Mail,
  Map,
  Menu,
  MessageSquare,
  Mic,
  MicOff,
  Monitor,
  NotebookPen,
  Palette,
  Paperclip,
  PenLine,
  Phone,
  Play,
  PlayCircle,
  Plus,
  PlusCircle,
  Radio,
  Rocket,
  RotateCw,
  ScanLine,
  Search,
  Send,
  Server,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  Square,
  Terminal,
  Trash2,
  TrendingUp,
  Trophy,
  User,
  UserPlus,
  Users,
  Video,
  VideoOff,
  Wallet,
  Wrench,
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
  // Navigation & directional
  "arrow-back": ArrowLeft,
  "arrow-down": ArrowDown,
  "arrow-forward": ArrowRight,
  "arrow-up": ArrowUp,
  "chevron-back": ChevronLeft,
  "chevron-down": ChevronDown,
  "chevron-forward": ChevronRight,
  "chevron-up": ChevronUp,
  close: X,
  menu: Menu,
  "swap-horizontal": ArrowLeftRight,

  // Bottom tabs & core navigation
  home: Home,
  "home-outline": Home,
  book: BookOpen,
  "book-outline": BookOpen,
  briefcase: Briefcase,
  "briefcase-outline": Briefcase,
  person: User,
  "person-outline": User,
  "person-add-outline": UserPlus,
  "people-outline": Users,

  // Actions & forms
  add: Plus,
  "add-circle-outline": PlusCircle,
  "copy-outline": Copy,
  "create-outline": PenLine,
  "link-outline": Link2,
  "open-outline": ExternalLink,
  options: SlidersHorizontal,
  "options-outline": SlidersHorizontal,
  "paper-plane-outline": Send,
  refresh: RotateCw,
  "refresh-outline": RotateCw,
  "scan-outline": ScanLine,
  search: Search,
  "search-outline": Search,
  send: Send,
  "share-social-outline": Share2,
  "trash-outline": Trash2,

  // Status, checks & alerts
  "alert-circle": AlertCircle,
  "alert-circle-outline": AlertCircle,
  checkbox: CheckSquare,
  checkmark: Check,
  "checkmark-circle": CheckCircle2,
  "checkmark-circle-outline": CheckCircle,
  "checkmark-done": CheckCheck,
  "checkmark-done-outline": CheckCheck,
  "checkmark-outline": Check,
  "close-circle": XCircle,
  "close-circle-outline": XCircle,
  ellipse: Circle,
  "ellipse-outline": Circle,
  "help-circle-outline": HelpCircle,
  "help-outline": HelpCircle,
  "information-circle-outline": Info,
  "radio-button-off": Circle,
  "radio-button-on": CircleDot,
  "square-outline": Square,
  "warning-outline": AlertTriangle,

  // Learning, career & tech tracks
  "analytics-outline": LineChart,
  "bar-chart-outline": BarChart3,
  "bulb-outline": Lightbulb,
  "calendar-outline": Calendar,
  "cash-outline": Banknote,
  "cloud-outline": Cloud,
  "cloud-upload-outline": CloudUpload,
  "code-slash-outline": Code2,
  "color-palette-outline": Palette,
  "compass-outline": Compass,
  "construct-outline": Wrench,
  "document-attach-outline": Paperclip,
  "document-text-outline": FileText,
  "flag-outline": Flag,
  "flame-outline": Flame,
  "flash-outline": Zap,
  "game-controller-outline": Gamepad2,
  "globe-outline": Globe,
  "journal-outline": NotebookPen,
  "layers-outline": Layers,
  "map-outline": Map,
  ribbon: Award,
  "ribbon-outline": Award,
  "rocket-outline": Rocket,
  "school-outline": GraduationCap,
  "server-outline": Server,
  "shield-checkmark": ShieldCheck,
  "shield-checkmark-outline": ShieldCheck,
  "terminal-outline": Terminal,
  "time-outline": Clock,
  "trending-up-outline": TrendingUp,
  "trophy-outline": Trophy,
  "wallet-outline": Wallet,

  // Live, video, audio & communication
  "call-outline": Phone,
  "chatbubbles-outline": MessageSquare,
  "desktop-outline": Monitor,
  mic: Mic,
  "mic-off-outline": MicOff,
  "mic-outline": Mic,
  play: Play,
  "play-circle": PlayCircle,
  "play-circle-outline": PlayCircle,
  "radio-outline": Radio,
  stop: Square,
  videocam: Video,
  "videocam-off-outline": VideoOff,
  "videocam-outline": Video,

  // Auth, privacy & notifications
  eye: Eye,
  "eye-off": EyeOff,
  "eye-off-outline": EyeOff,
  "eye-outline": Eye,
  "key-outline": KeyRound,
  "lock-closed-outline": Lock,
  "log-in-outline": LogIn,
  "log-out-outline": LogOut,
  "mail-outline": Mail,
  "notifications-off-outline": BellOff,
  "notifications-outline": Bell,

  // Brands
  "logo-linkedin": Linkedin,
};

const resolveIconComponent = (name: string): React.ComponentType<any> => {
  if (!name) return HelpCircle;
  if (ICON_MAP[name]) return ICON_MAP[name];
  const base = name.replace(/-(outline|sharp)$/, "");
  if (ICON_MAP[base]) return ICON_MAP[base];
  if (ICON_MAP[`${base}-outline`]) return ICON_MAP[`${base}-outline`];
  return HelpCircle;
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

    const IconComponent = resolveIconComponent(name);
    const isSolidVariant =
      !name.endsWith("-outline") &&
      (name === "home" ||
        name === "briefcase" ||
        name === "book" ||
        name === "person" ||
        name === "ribbon" ||
        name === "shield-checkmark" ||
        name === "checkmark-circle" ||
        name === "play-circle" ||
        name === "radio-button-on");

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
        <IconComponent
          size={size}
          color={color}
          strokeWidth={isSolidVariant ? 2.3 : 2}
        />
      </span>
    );
  },
  {
    glyphMap: ICON_MAP as Record<string, any>,
  }
);
