// fee/comps/FeeHeader.tsx
import { COLORS, FONT, RADIUS, SHADOW, SPACING } from "@/constants/constants";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";

interface FeeHeaderProps {
  school: {
    name: string;
    address?: string;
    phone?: string;
    // Accept both GraphQL snake_case and JS camelCase
    knecCode?: string;
    knec_code?: string;
  } | null;
}

// ─── Detail item ──────────────────────────────

function DetailItem({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.detailItem}>
      <MaterialCommunityIcons
        name={icon as any}
        size={14}
        color={COLORS.textMuted}
      />
      <View style={styles.detailBody}>
        <Text style={styles.detailLabel}>{label}</Text>
        <Text style={styles.detailValue}>{value}</Text>
      </View>
    </View>
  );
}

// ─── FeeHeader ────────────────────────────────

export function FeeHeader({ school }: FeeHeaderProps) {
  if (!school) return null;

  // Normalise — GraphQL may return knec_code (snake) or knecCode (camel)
  const knecCode = school.knecCode ?? school.knec_code;

  const hasDetails = school.address || school.phone || knecCode;

  return (
    <View style={styles.card}>
      {/* School name + icon */}
      <View style={styles.nameRow}>
        <View style={styles.iconWrap}>
          <MaterialCommunityIcons
            name="school-outline"
            size={22}
            color={COLORS.portal.bursar.accent}
          />
        </View>
        <Text style={styles.schoolName} numberOfLines={2}>
          {school.name}
        </Text>
      </View>

      {/* Only render divider + grid when there is something to show */}
      {hasDetails && (
        <>
          <View style={styles.divider} />

          <View style={styles.detailGrid}>
            {school.address && (
              <DetailItem
                icon="map-marker-outline"
                label="Address"
                value={school.address}
              />
            )}
            {school.phone && (
              <DetailItem
                icon="phone-outline"
                label="Phone"
                value={school.phone}
              />
            )}
            {knecCode && (
              <DetailItem
                icon="identifier"
                label="KNEC Code"
                value={knecCode}
              />
            )}
          </View>
        </>
      )}
    </View>
  );
}

// ─── Styles ───────────────────────────────────

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.card,
    padding: SPACING.md,
    ...SHADOW.sm,
    gap: SPACING.sm,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.portal.bursar.bg,
    alignItems: "center",
    justifyContent: "center",
  },
  schoolName: {
    flex: 1,
    fontSize: FONT.lg,
    fontWeight: FONT.extrabold,
    color: COLORS.textPrimary,
    letterSpacing: FONT.tight_ls,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
  },
  detailGrid: {
    gap: SPACING.xs + 2,
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: SPACING.xs,
  },
  detailBody: {
    flex: 1,
  },
  detailLabel: {
    fontSize: FONT.xs,
    fontWeight: FONT.semibold,
    color: COLORS.textMuted,
    textTransform: "uppercase",
    letterSpacing: FONT.wide,
    marginBottom: 1,
  },
  detailValue: {
    fontSize: FONT.sm,
    fontWeight: FONT.medium,
    color: COLORS.textPrimary,
  },
});
