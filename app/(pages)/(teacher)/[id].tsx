// app/teacher/[teacherId].tsx
import { useQuery } from "@apollo/client/react";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";

import { ErrorState } from "@/common/comps/ErrorState";
import { LayeredHeader } from "@/common/comps/LayeredHeader";
import { LoadingState } from "@/common/comps/LoadingState";
import { COLORS, FONT, RADIUS, SHADOW, SPACING } from "@/constants/constants";
import { GET_TEACHER } from "@/graphql/teacher/queries";

// ─── Detail row ───────────────────────────────
function DetailRow({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value?: string;
}) {
  return (
    <View style={styles.row}>
      <View style={styles.rowIcon}>
        <MaterialCommunityIcons
          name={icon as any}
          size={18}
          color={COLORS.portal.teacher.accent}
        />
      </View>
      <View style={styles.rowBody}>
        <Text style={styles.rowLabel}>{label}</Text>
        <Text style={styles.rowValue}>{value ?? "—"}</Text>
      </View>
    </View>
  );
}

// ─── Screen ───────────────────────────────────
export default function TeacherDetails() {
  const { teacherId } = useLocalSearchParams();

  const { data, loading, error } = useQuery(GET_TEACHER, {
    variables: { teacherId },
  });

  if (loading)
    return (
      <LoadingState variant="fullscreen" text="Loading teacher details..." />
    );
  if (error)
    return (
      <ErrorState
        variant="fullscreen"
        severity="error"
        message={error.message}
      />
    );

  const teacher = data?.getTeacher;
  if (!teacher)
    return (
      <ErrorState
        variant="fullscreen"
        severity="info"
        message="Teacher not found"
      />
    );

  return (
    <View style={styles.root}>
      {/* ── Header (reused from ClassTeacher) ── */}
      <LayeredHeader
        label="Staff Management"
        title={teacher.name}
        iconName="account-tie-outline"
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Avatar card ── */}
        <View style={styles.avatarCard}>
          <View style={styles.avatarCircle}>
            <MaterialCommunityIcons
              name="account-tie"
              size={40}
              color={COLORS.portal.teacher.accent}
            />
          </View>
          <Text style={styles.avatarName}>{teacher.name}</Text>
          <View style={styles.avatarBadge}>
            <MaterialCommunityIcons
              name="check-decagram"
              size={14}
              color={COLORS.portal.teacher.accent}
            />
            <Text style={styles.avatarBadgeText}>Verified Teacher</Text>
          </View>
          {teacher.school?.name && (
            <Text style={styles.avatarSchool}>{teacher.school.name}</Text>
          )}
        </View>

        {/* ── Details card ── */}
        <View style={styles.detailsCard}>
          <View style={styles.cardHeader}>
            <MaterialCommunityIcons
              name="card-account-details-outline"
              size={16}
              color={COLORS.primary}
            />
            <Text style={styles.cardTitle}>Teacher Information</Text>
          </View>

          <View style={styles.divider} />

          <DetailRow icon="identifier" label="Teacher ID" value={teacher.id} />
          <View style={styles.rowDivider} />
          <DetailRow
            icon="card-account-details-outline"
            label="TSC Number"
            value={teacher.tscNumber}
          />
          <View style={styles.rowDivider} />
          <DetailRow
            icon="school-outline"
            label="School"
            value={teacher.school?.name}
          />
          <View style={styles.rowDivider} />
          <DetailRow
            icon="google-classroom"
            label="Grade"
            value={teacher.grade?.name}
          />
        </View>
      </ScrollView>
    </View>
  );
}

// ─── Styles ───────────────────────────────────
const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.bgScreen,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: SPACING.md,
    gap: SPACING.md,
    paddingBottom: SPACING["10"],
  },

  // ── Avatar card ───────────────────────────────
  avatarCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.card,
    padding: SPACING.lg,
    alignItems: "center",
    gap: SPACING.xs,
    ...SHADOW.sm,
  },
  avatarCircle: {
    width: 80,
    height: 80,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.portal.teacher.bg,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.xs,
  },
  avatarName: {
    fontSize: FONT.xl,
    fontWeight: FONT.extrabold,
    color: COLORS.textPrimary,
    letterSpacing: FONT.tight_ls,
    textAlign: "center",
  },
  avatarBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    backgroundColor: COLORS.portal.teacher.bg,
    borderRadius: RADIUS.chip,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  avatarBadgeText: {
    fontSize: FONT.xs,
    fontWeight: FONT.bold,
    color: COLORS.portal.teacher.accent,
    letterSpacing: FONT.wide,
    textTransform: "uppercase",
  },
  avatarSchool: {
    fontSize: FONT.sm,
    color: COLORS.textMuted,
    marginTop: SPACING.xs,
  },

  // ── Details card ──────────────────────────────
  detailsCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.card,
    padding: SPACING.md,
    ...SHADOW.sm,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    marginBottom: SPACING.sm,
  },
  cardTitle: {
    fontSize: FONT.base,
    fontWeight: FONT.bold,
    color: COLORS.textPrimary,
    letterSpacing: FONT.tight_ls,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginBottom: SPACING.sm,
  },

  // ── Detail rows ───────────────────────────────
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    paddingVertical: SPACING.sm,
  },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.portal.teacher.bg,
    alignItems: "center",
    justifyContent: "center",
  },
  rowBody: {
    flex: 1,
  },
  rowLabel: {
    fontSize: FONT.xs,
    fontWeight: FONT.semibold,
    color: COLORS.textMuted,
    textTransform: "uppercase",
    letterSpacing: FONT.wide,
    marginBottom: 2,
  },
  rowValue: {
    fontSize: FONT.base,
    fontWeight: FONT.semibold,
    color: COLORS.textPrimary,
  },
  rowDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginLeft: 36 + SPACING.sm,
  },
});
