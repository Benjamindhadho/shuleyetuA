// fee/comps/FeeStructureTab.tsx
import {
  COLORS,
  FONT,
  RADIUS,
  SHADOW,
  SPACING,
  formatCurrency,
  formatDate,
  formatTerm,
} from "@/constants/constants";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";

// ─── Single fee structure card ────────────────

function FeeStructureCard({ item }: { item: any }) {
  const isOverdue = item.dueDate && new Date(item.dueDate) < new Date();

  return (
    <View style={styles.card}>
      {/* Header row */}
      <View style={styles.cardHeader}>
        <View style={styles.iconWrap}>
          <MaterialCommunityIcons
            name="receipt-text-outline"
            size={18}
            color={COLORS.portal.bursar.accent}
          />
        </View>
        <View style={styles.cardTitleBlock}>
          <Text style={styles.cardName} numberOfLines={1}>
            {item.name}
          </Text>
          <View style={styles.termChip}>
            <Text style={styles.termChipText}>{formatTerm(item.term)}</Text>
          </View>
        </View>
        <Text style={styles.amount}>{formatCurrency(item.amount)}</Text>
      </View>

      <View style={styles.divider} />

      {/* Due date row */}
      <View style={styles.dueDateRow}>
        <MaterialCommunityIcons
          name="calendar-clock-outline"
          size={14}
          color={isOverdue ? COLORS.error : COLORS.textMuted}
        />
        <Text style={[styles.dueDateText, isOverdue && styles.dueDateOverdue]}>
          {item.dueDate ? `Due ${formatDate(item.dueDate)}` : "No due date set"}
        </Text>
        {isOverdue && (
          <View style={styles.overdueBadge}>
            <Text style={styles.overdueBadgeText}>Overdue</Text>
          </View>
        )}
      </View>
    </View>
  );
}

// ─── Tab ─────────────────────────────────────

interface FeeStructureTabProps {
  data?: any[];
}

export function FeeStructureTab({ data = [] }: FeeStructureTabProps) {
  if (!data.length) {
    return (
      <View style={styles.empty}>
        <MaterialCommunityIcons
          name="receipt-text-remove-outline"
          size={48}
          color={COLORS.textMuted}
        />
        <Text style={styles.emptyTitle}>No Fee Structures</Text>
        <Text style={styles.emptyText}>
          No fee structures have been created for this school yet.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Count strip */}
      <View style={styles.strip}>
        <MaterialCommunityIcons
          name="format-list-bulleted"
          size={14}
          color={COLORS.primaryLight}
        />
        <Text style={styles.stripText}>
          {data.length} {data.length === 1 ? "structure" : "structures"}
        </Text>
      </View>

      {/* Cards */}
      {data.map((item) => (
        <FeeStructureCard key={item.id} item={item} />
      ))}
    </View>
  );
}

// ─── Styles ───────────────────────────────────

const styles = StyleSheet.create({
  container: {
    gap: SPACING.sm,
  },

  // ── Count strip ───────────────────────────────
  strip: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    paddingHorizontal: SPACING.xs,
    marginBottom: SPACING.xs,
  },
  stripText: {
    fontSize: FONT.xs,
    fontWeight: FONT.semibold,
    color: COLORS.textMuted,
    textTransform: "uppercase",
    letterSpacing: FONT.wide,
  },

  // ── Card ──────────────────────────────────────
  card: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.card,
    padding: SPACING.md,
    gap: SPACING.sm,
    ...SHADOW.sm,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.portal.bursar.bg,
    alignItems: "center",
    justifyContent: "center",
  },
  cardTitleBlock: {
    flex: 1,
    gap: 3,
  },
  cardName: {
    fontSize: FONT.base,
    fontWeight: FONT.bold,
    color: COLORS.textPrimary,
    letterSpacing: FONT.tight_ls,
  },
  termChip: {
    alignSelf: "flex-start",
    backgroundColor: COLORS.primaryBg,
    borderRadius: RADIUS.badge,
    paddingHorizontal: SPACING.xs + 1,
    paddingVertical: 1,
  },
  termChipText: {
    fontSize: 10,
    fontWeight: FONT.bold,
    color: COLORS.primary,
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },
  amount: {
    fontSize: FONT.lg,
    fontWeight: FONT.extrabold,
    color: COLORS.portal.bursar.accent,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
  },

  // ── Due date row ──────────────────────────────
  dueDateRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
  },
  dueDateText: {
    flex: 1,
    fontSize: FONT.sm,
    color: COLORS.textMuted,
  },
  dueDateOverdue: {
    color: COLORS.error,
    fontWeight: FONT.semibold,
  },
  overdueBadge: {
    backgroundColor: COLORS.errorBg,
    borderRadius: RADIUS.badge,
    paddingHorizontal: SPACING.xs + 1,
    paddingVertical: 2,
  },
  overdueBadgeText: {
    fontSize: 10,
    fontWeight: FONT.bold,
    color: COLORS.error,
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },

  // ── Empty state ───────────────────────────────
  empty: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: SPACING["2xl"],
    gap: SPACING.sm,
  },
  emptyTitle: {
    fontSize: FONT.lg,
    fontWeight: FONT.bold,
    color: COLORS.textPrimary,
  },
  emptyText: {
    fontSize: FONT.sm,
    color: COLORS.textMuted,
    textAlign: "center",
    maxWidth: 240,
    lineHeight: FONT.sm * 1.6,
  },
});
