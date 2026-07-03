// ─────────────────────────────────────────────
//  EduConnect — Design Tokens & Style Constants
//  Import from any screen for consistent styling
// ─────────────────────────────────────────────

import { Dimensions, Platform, StyleSheet } from "react-native";

const { width, height } = Dimensions.get("window");

// ─── SCREEN DIMENSIONS ───────────────────────
export const SCREEN = {
  width,
  height,
  isSmall: width < 375,
  isMedium: width >= 375 && width < 414,
  isLarge: width >= 414,
};

// ─── COLOR PALETTE ───────────────────────────
export const COLORS = {
  // Brand — deep navy blue (primary)
  primary: "#0c4a6e",
  primaryLight: "#0ea5e9",
  primaryLighter: "#38bdf8",
  primarySoft: "#bae6fd",
  primaryBg: "#e0f2fe",

  // Accent — warm amber
  accent: "#f59e0b",
  accentLight: "#fcd34d",
  accentBg: "#fef3c7",

  // Semantic
  success: "#16a34a",
  successLight: "#4ade80",
  successBg: "#dcfce7",

  warning: "#d97706",
  warningLight: "#fbbf24",
  warningBg: "#fef3c7",

  error: "#ef4444",
  errorLight: "#f87171",
  errorBg: "#fee2e2",

  info: "#2563eb",
  infoLight: "#60a5fa",
  infoBg: "#dbeafe",

  // Rubric grades
  rubricEE: "#16a34a",   // Exceeds Expectation
  rubricEEBg: "#dcfce7",
  rubricME: "#2563eb",   // Meets Expectation
  rubricMEBg: "#dbeafe",
  rubricAE: "#d97706",   // Approaches Expectation
  rubricAEBg: "#fef3c7",
  rubricBE: "#dc2626",   // Below Expectation
  rubricBEBg: "#fee2e2",

  // Neutrals
  white: "#ffffff",
  black: "#000000",

  grey50: "#f8fafc",
  grey100: "#f1f5f9",
  grey200: "#e2e8f0",
  grey300: "#cbd5e1",
  grey400: "#94a3b8",
  grey500: "#64748b",
  grey600: "#475569",
  grey700: "#334155",
  grey800: "#1e293b",
  grey900: "#0f172a",

  // Backgrounds
  bgScreen: "#f8fafc",
  bgCard: "#ffffff",
  bgSurface: "#f1f5f9",
  bgHero: "#0c4a6e",

  // Text
  textPrimary: "#0f172a",
  textSecondary: "#475569",
  textMuted: "#94a3b8",
  textOnDark: "#ffffff",
  textOnDarkMuted: "#bae6fd",

  // Borders
  border: "#e2e8f0",
  borderFocus: "#0ea5e9",

  // Overlays
  overlay: "rgba(12, 74, 110, 0.6)",
  overlayLight: "rgba(255,255,255,0.12)",
  overlayDark: "rgba(0,0,0,0.4)",

  // Portal role colours
  portal: {
    parent: { accent: "#0ea5e9", bg: "#e0f2fe" },
    teacher: { accent: "#8b5cf6", bg: "#ede9fe" },
    classTeacher: { accent: "#10b981", bg: "#d1fae5" },
    admin: { accent: "#f59e0b", bg: "#fef3c7" },
    bursar: { accent: "#ef4444", bg: "#fee2e2" },
  },

  // Subject avatar colours (cycle by id)
  subjects: ["#6366f1", "#0891b2", "#059669", "#dc2626", "#d97706", "#7c3aed"],
};

// ─── TYPOGRAPHY ──────────────────────────────
export const FONT = {
  // Sizes
  xs: 11,
  sm: 13,
  base: 15,
  md: 17,
  lg: 20,
  xl: 24,
  "2xl": 30,
  "3xl": 38,

  // Weights (as string literals for RN)
  thin: "200" as const,
  light: "300" as const,
  regular: "400" as const,
  medium: "500" as const,
  semibold: "600" as const,
  bold: "700" as const,
  extrabold: "800" as const,
  black: "900" as const,

  // Line heights
  tight: 1.2,
  snug: 1.35,
  normal: 1.5,
  relaxed: 1.65,

  // Letter spacings
  tighter: -0.5,
  tight_ls: -0.3,
  normal_ls: 0,
  wide: 0.3,
  wider: 0.6,
  widest: 1.2,
};

// ─── SPACING ────────────────────────────────
export const SPACING = {
  "0": 0,
  "1": 4,
  "2": 8,
  "3": 12,
  "4": 16,
  "5": 20,
  "6": 24,
  "7": 28,
  "8": 32,
  "10": 40,
  "12": 48,
  "16": 64,

  // Semantic aliases
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  "2xl": 48,

  // Page padding
  pagePadding: 16,
  pageGutter: 24,
  sectionGap: 28,
  cardPadding: 16,
};

// ─── BORDER RADIUS ───────────────────────────
export const RADIUS = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 28,
  full: 9999,

  // Semantic aliases
  chip: 20,
  card: 16,
  button: 12,
  badge: 6,
  avatar: 10,
  input: 12,
  modal: 20,
};

// ─── SHADOWS / ELEVATION ─────────────────────
export const SHADOW = {
  none: {
    shadowColor: "transparent",
    elevation: 0,
  },
  xs: {
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  sm: {
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
  colored: (color: string) => ({
    shadowColor: color,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  }),
};

// ─── ANIMATION DURATIONS ─────────────────────
export const ANIM = {
  fast: 150,
  normal: 300,
  slow: 500,
  verySlow: 700,

  // Stagger delays for lists
  stagger: (index: number, base = 80) => index * base,
};

// ─── PAPER THEME ─────────────────────────────
// Pass this to <PaperProvider theme={PAPER_THEME}>
export const PAPER_THEME = {
  colors: {
    primary: COLORS.primary,
    secondary: COLORS.accent,
    background: COLORS.bgScreen,
    surface: COLORS.bgCard,
    error: COLORS.error,
    onPrimary: COLORS.white,
    onSecondary: COLORS.white,
    onBackground: COLORS.textPrimary,
    onSurface: COLORS.textPrimary,
    onError: COLORS.white,
    outline: COLORS.border,
    surfaceVariant: COLORS.bgSurface,
    onSurfaceVariant: COLORS.textSecondary,
  },
};

// ─── COMMON REUSABLE STYLES ──────────────────
export const COMMON = StyleSheet.create({
  // Layout
  flex1: { flex: 1 },
  flexRow: { flexDirection: "row" },
  flexRowCenter: { flexDirection: "row", alignItems: "center" },
  flexRowBetween: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  center: { alignItems: "center", justifyContent: "center" },
  alignCenter: { alignItems: "center" },
  justifyCenter: { justifyContent: "center" },

  // Screen
  screen: {
    flex: 1,
    backgroundColor: COLORS.bgScreen,
  },
  screenContent: {
    padding: SPACING.pagePadding,
    paddingBottom: SPACING["10"],
  },
  screenContentGutter: {
    padding: SPACING.pageGutter,
    paddingBottom: SPACING["10"],
  },

  // Cards
  card: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.card,
    padding: SPACING.cardPadding,
    ...SHADOW.sm,
  },
  cardElevated: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.card,
    padding: SPACING.cardPadding,
    ...SHADOW.md,
  },

  // Hero / dark sections
  heroBg: {
    backgroundColor: COLORS.bgHero,
    paddingTop: 60,
    paddingBottom: SPACING["12"],
    paddingHorizontal: SPACING.pageGutter,
    overflow: "hidden",
  },
  heroTitle: {
    fontSize: FONT["3xl"],
    fontWeight: FONT.extrabold,
    color: COLORS.textOnDark,
    lineHeight: FONT["3xl"] * FONT.tight,
    letterSpacing: FONT.tighter,
    marginBottom: SPACING.md,
  },
  heroBody: {
    fontSize: FONT.base,
    color: COLORS.textOnDarkMuted,
    lineHeight: FONT.base * FONT.relaxed,
    marginBottom: SPACING["7"],
  },

  // Section headers
  sectionTitle: {
    fontSize: FONT.xl,
    fontWeight: FONT.extrabold,
    color: COLORS.textPrimary,
    letterSpacing: FONT.tight_ls,
    marginBottom: SPACING.sm,
  },
  sectionSubtitle: {
    fontSize: FONT.base,
    color: COLORS.textSecondary,
    lineHeight: FONT.base * FONT.normal,
    marginBottom: SPACING.md,
  },

  // Inputs
  input: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.input,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    fontSize: FONT.base,
    color: COLORS.textPrimary,
  },
  inputFocused: {
    borderColor: COLORS.borderFocus,
  },
  inputLabel: {
    fontSize: FONT.sm,
    fontWeight: FONT.semibold,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
    letterSpacing: FONT.wide,
    textTransform: "uppercase" as const,
  },

  // Buttons
  btnPrimary: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.button,
    paddingVertical: SPACING.sm + 2,
    paddingHorizontal: SPACING.xl,
    alignItems: "center" as const,
    justifyContent: "center" as const,
  },
  btnPrimaryLabel: {
    color: COLORS.white,
    fontSize: FONT.base,
    fontWeight: FONT.bold,
    letterSpacing: FONT.wide,
  },
  btnOutline: {
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: RADIUS.button,
    paddingVertical: SPACING.sm + 2,
    paddingHorizontal: SPACING.xl,
    alignItems: "center" as const,
    justifyContent: "center" as const,
  },
  btnOutlineLabel: {
    color: COLORS.primary,
    fontSize: FONT.base,
    fontWeight: FONT.bold,
    letterSpacing: FONT.wide,
  },
  btnContent: { height: 48 },

  // Chips / badges
  chip: {
    borderRadius: RADIUS.chip,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: SPACING.xs,
  },
  chipText: {
    fontSize: FONT.xs,
    fontWeight: FONT.bold,
    letterSpacing: FONT.wide,
  },

  // Dividers
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.sm,
  },
  dividerLight: {
    height: 1,
    backgroundColor: COLORS.bgSurface,
    marginVertical: SPACING.xs,
  },

  // Text helpers
  textPrimary: { color: COLORS.textPrimary },
  textSecondary: { color: COLORS.textSecondary },
  textMuted: { color: COLORS.textMuted },
  textOnDark: { color: COLORS.textOnDark },
  textOnDarkMuted: { color: COLORS.textOnDarkMuted },
  textBold: { fontWeight: FONT.bold },
  textCenter: { textAlign: "center" as const },

  // Spacing helpers
  mt4: { marginTop: SPACING.xs },
  mt8: { marginTop: SPACING.sm },
  mt16: { marginTop: SPACING.md },
  mt24: { marginTop: SPACING.lg },
  mb4: { marginBottom: SPACING.xs },
  mb8: { marginBottom: SPACING.sm },
  mb16: { marginBottom: SPACING.md },
  mb24: { marginBottom: SPACING.lg },
  p16: { padding: SPACING.md },
  px16: { paddingHorizontal: SPACING.md },
  py8: { paddingVertical: SPACING.sm },

  // Avatar
  avatarBox: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.avatar,
    alignItems: "center" as const,
    justifyContent: "center" as const,
  },

  // Progress bar track
  progressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.grey200,
  },
});

// ─── HELPERS ─────────────────────────────────

/** Returns a subject avatar color cycling through the palette */
export const subjectColor = (id: string | number): string =>
  COLORS.subjects[parseInt(String(id)) % COLORS.subjects.length];

/** Returns score color based on value */
export const scoreColor = (score: number): string => {
  if (score >= 80) return COLORS.success;
  if (score >= 65) return COLORS.info;
  if (score >= 50) return COLORS.warning;
  return COLORS.error;
};

/** Returns rubric config for EE / ME / AE / BE */
export const rubricConfig = (
  rubric: string
): { label: string; color: string; bg: string; description: string } => {
  switch (rubric.toUpperCase()) {
    case "EE":
      return { label: "EE", color: COLORS.rubricEE, bg: COLORS.rubricEEBg, description: "Exceeds Expectation" };
    case "ME":
      return { label: "ME", color: COLORS.rubricME, bg: COLORS.rubricMEBg, description: "Meets Expectation" };
    case "AE":
      return { label: "AE", color: COLORS.rubricAE, bg: COLORS.rubricAEBg, description: "Approaches Expectation" };
    case "BE":
      return { label: "BE", color: COLORS.rubricBE, bg: COLORS.rubricBEBg, description: "Below Expectation" };
    default:
      return { label: rubric, color: COLORS.grey500, bg: COLORS.grey100, description: rubric };
  }
};

/** Returns fee status config */
export const feeStatusConfig = (
  status: string
): { label: string; color: string; bg: string; icon: string } => {
  switch (status.toLowerCase()) {
    case "paid":
      return { label: "Paid", color: COLORS.success, bg: COLORS.successBg, icon: "check-circle" };
    case "partial":
      return { label: "Partial", color: COLORS.warning, bg: COLORS.warningBg, icon: "clock-outline" };
    case "unpaid":
      return { label: "Unpaid", color: COLORS.error, bg: COLORS.errorBg, icon: "close-circle" };
    case "overdue":
      return { label: "Overdue", color: COLORS.error, bg: COLORS.errorBg, icon: "alert-circle" };
    default:
      return { label: status, color: COLORS.grey500, bg: COLORS.grey100, icon: "information" };
  }
};

/** Returns portal role config */
export const portalConfig = (
  role: "parent" | "teacher" | "classTeacher" | "admin" | "bursar"
) => COLORS.portal[role];

/** Stagger delay for list animations */
export const staggerDelay = (index: number, base = 80) => index * base;

/** Format term string: "TERM1" | "term_1" → "Term 1" */
export const formatTerm = (term: string): string => {
  const normalized = term.toUpperCase().replace("_", "");
  const match = normalized.match(/TERM(\d)/);
  return match ? `Term ${match[1]}` : term;
};

/** Format currency in KES */
export const formatCurrency = (value: string | number): string =>
  new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    minimumFractionDigits: 2,
  }).format(parseFloat(String(value)));

/** Format ISO date string to readable form */
export const formatDate = (iso: string): string =>
  new Date(iso).toLocaleDateString("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

/** Format ISO date string with time */
export const formatDateTime = (iso: string): string =>
  new Date(iso).toLocaleDateString("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
