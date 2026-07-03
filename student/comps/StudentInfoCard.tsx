import React from "react";
import { View, StyleSheet } from "react-native";
import { Text, Surface } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS, FONT, SPACING, RADIUS } from "@/constants/constants";

// ─────────────────────────────────────────────
//  DetailRow
// ─────────────────────────────────────────────

type DetailRowProps = {
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  label: string;
  value?: string;
  valueColor?: string;     // optional override for the value colour
  highlight?: boolean;     // bolds + navy value — for key fields
};

export function DetailRow({
  icon,
  label,
  value,
  valueColor,
  highlight = false,
}: DetailRowProps) {
  return (
    <View style={rowStyles.row}>
      {/* Icon box */}
      <View style={rowStyles.iconWrap}>
        <MaterialCommunityIcons name={icon} size={15} color={COLORS.primaryLight} />
      </View>

      {/* Label */}
      <Text style={rowStyles.label}>{label}</Text>

      {/* Value */}
      <Text
        style={[
          rowStyles.value,
          highlight && rowStyles.highlightValue,
          valueColor ? { color: valueColor } : undefined,
        ]}
        numberOfLines={1}
      >
        {value || "—"}
      </Text>
    </View>
  );
}

const rowStyles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    paddingVertical: SPACING.xs + 2,
  },
  iconWrap: {
    width: 28,
    height: 28,
    borderRadius: RADIUS.xs,
    backgroundColor: COLORS.primaryBg,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  label: {
    width: 80,
    fontSize: FONT.sm,
    fontWeight: FONT.semibold,
    color: COLORS.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },
  value: {
    flex: 1,
    fontSize: FONT.base,
    fontWeight: FONT.medium,
    color: COLORS.textPrimary,
    textAlign: "right",
  },
  highlightValue: {
    fontWeight: FONT.bold,
    color: COLORS.primary,
  },
});

// ─────────────────────────────────────────────
//  StudentInfoCard
// ─────────────────────────────────────────────

type StudentInfoCardProps = {
  admissionNumber?: string;
  gradeName?: string;
  schoolName?: string;
  schoolPhone?: string;
};

export function StudentInfoCard({
  admissionNumber,
  gradeName,
  schoolName,
  schoolPhone,
}: StudentInfoCardProps) {
  return (
    <View style={cardStyles.wrapper}>
      {/* Accent bar */}
      <View style={cardStyles.accentBar} />

      <Surface style={cardStyles.card} elevation={2}>
        {/* Section label */}
        <View style={cardStyles.sectionHeader}>
          <MaterialCommunityIcons
            name="card-account-details-outline"
            size={15}
            color={COLORS.primaryLight}
          />
          <Text style={cardStyles.sectionTitle}>Student Details</Text>
        </View>

        <View style={cardStyles.divider} />

        <DetailRow icon="identifier"           label="Adm No"  value={admissionNumber} highlight />
        <DetailRow icon="google-classroom"     label="Grade"   value={gradeName}       />
        <DetailRow icon="school-outline"       label="School"  value={schoolName}      />
        <DetailRow icon="phone-outline"        label="Phone"   value={schoolPhone}     />
      </Surface>
    </View>
  );
}

const cardStyles = StyleSheet.create({
  wrapper: {
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.lg,
    position: "relative",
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
    paddingTop: SPACING.md + 6,
    overflow: "hidden",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    marginBottom: SPACING.sm,
  },
  sectionTitle: {
    fontSize: FONT.sm,
    fontWeight: FONT.bold,
    color: COLORS.primaryLight,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginBottom: SPACING.sm,
  },
});
