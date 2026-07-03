import { COLORS, SPACING, RADIUS, FONT, SHADOW } from "@/constants/constants";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bgScreen },

  // Hero
  hero: {
    backgroundColor: COLORS.primary,
    paddingTop: 52,
    paddingBottom: 28,
    paddingHorizontal: SPACING.pageGutter,
    overflow: "hidden",
    position: "relative",
  },
  heroCircle1: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: COLORS.primaryLight,
    opacity: 0.1,
    top: -60,
    right: -50,
  },
  heroCircle2: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.primaryLighter,
    opacity: 0.08,
    bottom: -30,
    left: -30,
  },
  heroContent: { zIndex: 2 },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.md,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
    marginBottom: SPACING.md,
  },
  heroMain: { gap: SPACING.xs },
  heroBadgeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    alignSelf: "flex-start",
  },
  heroBadgeText: {
    fontSize: FONT.xs,
    fontWeight: FONT.semibold,
    color: COLORS.primarySoft,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  heroTitle: {
    fontSize: FONT["2xl"],
    fontWeight: FONT.extrabold,
    color: COLORS.white,
    letterSpacing: FONT.tighter,
  },
  heroSub: {
    fontSize: FONT.sm,
    color: COLORS.primarySoft,
    marginTop: 2,
  },

  // Scroll
  scroll: { flex: 1 },
  scrollContent: {
    padding: SPACING.md,
    paddingBottom: SPACING["10"],
    gap: SPACING.md,
  },

  // Field
  fieldGroup: { gap: SPACING.xs },
  fieldLabel: {
    fontSize: FONT.xs,
    fontWeight: FONT.semibold,
    color: COLORS.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  fieldLabelRequired: { color: COLORS.error },

  // Selector
  selector: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW.xs,
  },
  selectorFilled: {
    borderColor: COLORS.primaryLight,
    borderWidth: 1.5,
  },
  selectorLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    flex: 1,
  },
  selectorIcon: {
    width: 32,
    height: 32,
    borderRadius: RADIUS.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  selectorValue: {
    fontSize: FONT.base,
    fontWeight: FONT.medium,
    color: COLORS.textPrimary,
    flex: 1,
  },
  selectorPlaceholder: {
    fontSize: FONT.base,
    color: COLORS.textMuted,
    flex: 1,
  },

  // Text input
  textInput: {
    backgroundColor: COLORS.white,
  },
  textInputOutline: {
    borderRadius: RADIUS.md,
    borderColor: COLORS.border,
  },

  // Banners
  errorBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    backgroundColor: COLORS.errorBg,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.errorLight,
  },
  errorText: { fontSize: FONT.sm, color: COLORS.error, flex: 1 },
  successBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    backgroundColor: COLORS.successBg,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.successLight,
  },
  successText: { fontSize: FONT.sm, color: COLORS.success, flex: 1 },

  // Submit
  submitBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.xs,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.button,
    paddingVertical: SPACING.md,
    marginTop: SPACING.sm,
    ...SHADOW.colored("#0c4a6e"),
  },
  submitBtnDisabled: { opacity: 0.5 },
  submitBtnLabel: {
    color: COLORS.white,
    fontSize: FONT.base,
    fontWeight: FONT.bold,
    letterSpacing: 0.3,
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.overlayDark,
    justifyContent: "flex-end",
  },
  modalSheet: {
    backgroundColor: COLORS.bgCard,
    borderTopLeftRadius: RADIUS.modal,
    borderTopRightRadius: RADIUS.modal,
    paddingBottom: 32,
    maxHeight: "70%",
  },
  modalHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.grey300,
    alignSelf: "center",
    marginTop: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  modalTitle: { fontSize: FONT.lg, fontWeight: FONT.bold, color: COLORS.textPrimary },
  modalCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.bgSurface,
    alignItems: "center",
    justifyContent: "center",
  },
  modalScroll: { flex: 1 },
  modalScrollContent: { padding: SPACING.md, gap: SPACING.sm },

  // Option rows
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    backgroundColor: COLORS.bgScreen,
    borderRadius: RADIUS.card,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  optionRowSelected: {
    borderColor: COLORS.primary,
    borderWidth: 1.5,
    backgroundColor: COLORS.primaryBg,
  },
  optionIcon: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    alignItems: "center",
    justifyContent: "center",
  },
  optionInfo: { flex: 1 },
  optionLabel: { fontSize: FONT.base, fontWeight: FONT.semibold, color: COLORS.textPrimary },
  optionSub: { fontSize: FONT.xs, color: COLORS.textMuted, marginTop: 2 },
});
