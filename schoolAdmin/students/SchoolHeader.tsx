import React from "react";
import { View, StyleSheet } from "react-native";
import { Text, Surface } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS, FONT, SPACING, RADIUS, SHADOW } from "@/constants/constants";

// ─── Types ───────────────────────────────────
interface School {
  name: string;
  knecCode?: string;
  address?: string;
  phone?: string;
  status?: "active" | "inactive" | string;
}

interface SchoolHeaderProps {
  school: School | null | undefined;
}

// ─── Status config ────────────────────────────
const statusConfig = (status?: string) => {
  switch ((status ?? "active").toLowerCase()) {
    case "inactive":
      return { label: "Inactive", color: COLORS.error,   bg: COLORS.errorBg   };
    default:
      return { label: "Active",   color: COLORS.success, bg: COLORS.successBg };
  }
};

// ─── Info Row ────────────────────────────────
const InfoRow: React.FC<{
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  label: string;
  value?: string;
}> = ({ icon, label, value }) => (
  <View style={styles.infoRow}>
    <View style={styles.infoIconWrap}>
      <MaterialCommunityIcons name={icon} size={15} color={COLORS.primaryLight} />
    </View>
    <Text style={styles.infoLabel}>{label}</Text>
    <Text style={styles.infoValue} numberOfLines={1}>
      {value || "—"}
    </Text>
  </View>
);

// ─── SchoolHeader ─────────────────────────────
export function SchoolHeader({ school }: SchoolHeaderProps) {
  if (!school) return null;

  const status = statusConfig(school.status);

  return (
    <View style={styles.wrapper}>
      {/* Accent bar */}
      <View style={styles.accentBar} />

      <Surface style={styles.card} elevation={2}>
        {/* ── Identity block ── */}
        <View style={styles.headerRow}>
          {/* Icon */}
          <View style={styles.iconWrap}>
            <MaterialCommunityIcons
              name="school"
              size={28}
              color={COLORS.primaryLight}
            />
          </View>

          {/* Name + status */}
          <View style={styles.titleBlock}>
            <Text style={styles.schoolName} numberOfLines={2}>
              {school.name}
            </Text>
            <View style={[styles.statusPill, { backgroundColor: status.bg }]}>
              <View style={[styles.statusDot, { backgroundColor: status.color }]} />
              <Text style={[styles.statusText, { color: status.color }]}>
                {status.label}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.divider} />

        {/* ── Details ── */}
        <View style={styles.detailsBlock}>
          <InfoRow icon="pound"            label="KNEC Code" value={school.knecCode} />
          <InfoRow icon="map-marker-outline" label="Address"   value={school.address}  />
          <InfoRow icon="phone-outline"    label="Phone"     value={school.phone}     />
        </View>
      </Surface>
    </View>
  );
}

// ─── Styles ──────────────────────────────────
const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.sm,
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

  // Header
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  iconWrap: {
    width: 52,
    height: 52,
    borderRadius: RADIUS.avatar,
    backgroundColor: COLORS.primaryBg,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  titleBlock: {
    flex: 1,
    gap: SPACING.xs,
  },
  schoolName: {
    fontSize: FONT.md,
    fontWeight: FONT.extrabold,
    color: COLORS.textPrimary,
    letterSpacing: FONT.tighter,
  },
  statusPill: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.chip,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: FONT.xs,
    fontWeight: FONT.bold,
    letterSpacing: 0.3,
  },

  // Divider
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginBottom: SPACING.sm,
  },

  // Info rows
  detailsBlock: {
    gap: 2,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    paddingVertical: SPACING.xs + 1,
  },
  infoIconWrap: {
    width: 26,
    height: 26,
    borderRadius: RADIUS.xs,
    backgroundColor: COLORS.primaryBg,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  infoLabel: {
    width: 80,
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
    textAlign: "right",
  },
});
