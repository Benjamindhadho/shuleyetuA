import React from "react";
import { View, StyleSheet } from "react-native";
import { Text, Surface } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useQuery } from "@apollo/client/react";
import { GET_MY_CLASS_TEACHER } from "@/graphql/class-teacher/queries";
import { LoadingState, ErrorState } from "@/common/comps/PageState"; // adjust path as needed
import { COLORS, FONT, SPACING, RADIUS, SHADOW } from "@/constants/constants";

// ─── Info Row ────────────────────────────────
const InfoRow: React.FC<{
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  label: string;
  value: string;
}> = ({ icon, label, value }) => (
  <View style={styles.infoRow}>
    <View style={styles.infoIconWrap}>
      <MaterialCommunityIcons name={icon} size={16} color={COLORS.primaryLight} />
    </View>
    <Text style={styles.infoLabel}>{label}</Text>
    <Text style={styles.infoValue}>{value}</Text>
  </View>
);

// ─── CTHeader ────────────────────────────────
const CTHeader = () => {
  const { data, loading, error } = useQuery(GET_MY_CLASS_TEACHER);

  if (loading) {
    return <LoadingState text="Loading teacher info..." />;
  }

  if (error || !data?.meClassTeacher) {
    return (
      <ErrorState message={error?.message ?? "Failed to load teacher info"} />
    );
  }

  const { teacher, grade } = data.meClassTeacher;

  return (
    <View style={styles.wrapper}>
      {/* Decorative bar */}
      <View style={styles.accentBar} />

      <Surface style={styles.card} elevation={2}>
        {/* Header row */}
        <View style={styles.headerRow}>
          <View style={styles.avatarWrap}>
            <MaterialCommunityIcons
              name="account-tie"
              size={26}
              color={COLORS.primaryLight}
            />
          </View>
          <View style={styles.headerText}>
            <Text style={styles.name}>{teacher.name}</Text>
            <View style={styles.rolePill}>
              <Text style={styles.roleText}>Class Teacher</Text>
            </View>
          </View>
          <View style={styles.gradeBadge}>
            <Text style={styles.gradeLabel}>Grade</Text>
            <Text style={styles.gradeValue}>{grade.name}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Info rows */}
        <InfoRow icon="card-account-details-outline" label="TSC No" value={teacher.tscNumber} />
        <InfoRow icon="google-classroom"             label="Class"  value={grade.name} />
      </Surface>
    </View>
  );
};

export default CTHeader;

// ─── Styles ──────────────────────────────────
const styles = StyleSheet.create({
  wrapper: {
    position: "relative",
    marginBottom: SPACING.sm,
  },
  accentBar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 4,
    backgroundColor: COLORS.primaryLight,
    borderTopLeftRadius: RADIUS.card,
    borderTopRightRadius: RADIUS.card,
    zIndex: 1,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.card,
    padding: SPACING.md,
    paddingTop: SPACING.md + 4,
    overflow: "hidden",
  },

  // Header row
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  avatarWrap: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.avatar,
    backgroundColor: COLORS.primaryBg,
    alignItems: "center",
    justifyContent: "center",
  },
  headerText: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: FONT.md,
    fontWeight: FONT.bold,
    color: COLORS.textPrimary,
    letterSpacing: FONT.tight_ls,
  },
  rolePill: {
    alignSelf: "flex-start",
    backgroundColor: COLORS.primaryBg,
    borderRadius: RADIUS.chip,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
  },
  roleText: {
    fontSize: FONT.xs,
    fontWeight: FONT.semibold,
    color: COLORS.primary,
    letterSpacing: 0.4,
  },

  // Grade badge
  gradeBadge: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    minWidth: 56,
  },
  gradeLabel: {
    fontSize: FONT.xs,
    color: COLORS.primarySoft,
    fontWeight: FONT.semibold,
    letterSpacing: 0.4,
  },
  gradeValue: {
    fontSize: FONT.lg,
    fontWeight: FONT.extrabold,
    color: COLORS.white,
    lineHeight: FONT.lg * 1.2,
  },

  // Divider
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginBottom: SPACING.sm,
  },

  // Info rows
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    paddingVertical: SPACING.xs + 2,
  },
  infoIconWrap: {
    width: 28,
    height: 28,
    borderRadius: RADIUS.xs,
    backgroundColor: COLORS.primaryBg,
    alignItems: "center",
    justifyContent: "center",
  },
  infoLabel: {
    width: 64,
    fontSize: FONT.sm,
    fontWeight: FONT.semibold,
    color: COLORS.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },
  infoValue: {
    flex: 1,
    fontSize: FONT.base,
    fontWeight: FONT.medium,
    color: COLORS.textPrimary,
  },
});
