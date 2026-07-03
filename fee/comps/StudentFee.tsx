import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import {
  Card,
  Text,
  Chip,
  Divider,
  ProgressBar,
  Surface,
  useTheme,
} from "react-native-paper";

// --- Types ---
interface FeeRecord {
  id: string;
  amountTotal: string;
  amountPaid: string;
  balance: string;
  status: "partial" | "paid" | "unpaid" | "overdue";
  updatedAt: string;
}

interface StudentFeesData {
  data: {
    feesForStudent: FeeRecord[];
  };
}

// --- Sample Data ---
const sampleData: StudentFeesData = {
  data: {
    feesForStudent: [
      {
        id: "1",
        amountTotal: "10000.00",
        amountPaid: "500.00",
        balance: "9500.00",
        status: "partial",
        updatedAt: "2026-04-18T16:54:30.502507+00:00",
      },
    ],
  },
};

// --- Helpers ---
export const formatCurrency = (value: string): string => {
  const num = parseFloat(value);
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    minimumFractionDigits: 2,
  }).format(num);
};

export const formatDate = (iso: string): string => {
  const date = new Date(iso);
  return date.toLocaleDateString("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const getStatusConfig = (
  status: FeeRecord["status"]
): { label: string; color: string; icon: string } => {
  switch (status) {
    case "paid":
      return { label: "Paid", color: "#22c55e", icon: "check-circle" };
    case "partial":
      return { label: "Partial", color: "#f59e0b", icon: "clock-outline" };
    case "unpaid":
      return { label: "Unpaid", color: "#ef4444", icon: "close-circle" };
    case "overdue":
      return { label: "Overdue", color: "#dc2626", icon: "alert-circle" };
    default:
      return { label: status, color: "#6b7280", icon: "information" };
  }
};

// --- Fee Row Component ---
export const AmountRow: React.FC<{
  label: string;
  value: string;
  highlight?: boolean;
  valueColor?: string;
}> = ({ label, value, highlight = false, valueColor }) => (
  <View style={styles.amountRow}>
    <Text
      variant={highlight ? "labelLarge" : "bodyMedium"}
      style={[styles.amountLabel, highlight && styles.highlightLabel]}
    >
      {label}
    </Text>
    <Text
      variant={highlight ? "titleMedium" : "bodyMedium"}
      style={[
        styles.amountValue,
        highlight && styles.highlightValue,
        valueColor ? { color: valueColor } : undefined,
      ]}
    >
      {value}
    </Text>
  </View>
);

// --- Main Fee Card ---
export const FeeCard: React.FC<{ fee: FeeRecord }> = ({ fee }) => {
  const total = parseFloat(fee.amountTotal);
  const paid = parseFloat(fee.amountPaid);
  const progress = total > 0 ? paid / total : 0;
  const statusConfig = getStatusConfig(fee.status);

  return (
    <Card style={styles.card} elevation={2} mode="elevated">
      {/* Header */}
      <Card.Title
        title="Fee Statement"
        subtitle={`Record #${fee.id}`}
        titleVariant="titleLarge"
        subtitleVariant="bodySmall"
        titleStyle={styles.cardTitle}
        right={() => (
          <View style={styles.chipWrapper}>
            <Chip
              icon={statusConfig.icon}
              style={[styles.statusChip, { backgroundColor: statusConfig.color + "22" }]}
              textStyle={[styles.statusChipText, { color: statusConfig.color }]}
              compact
            >
              {statusConfig.label}
            </Chip>
          </View>
        )}
      />

      <Card.Content>
        {/* Progress Section */}
        <Surface style={styles.progressSurface} elevation={0}>
          <View style={styles.progressHeader}>
            <Text variant="labelMedium" style={styles.progressLabel}>
              Payment Progress
            </Text>
            <Text variant="labelMedium" style={{ color: statusConfig.color }}>
              {(progress * 100).toFixed(1)}%
            </Text>
          </View>
          <ProgressBar
            progress={progress}
            color={statusConfig.color}
            style={styles.progressBar}
          />
          <View style={styles.progressFooter}>
            <Text variant="bodySmall" style={styles.mutedText}>
              Paid: {formatCurrency(fee.amountPaid)}
            </Text>
            <Text variant="bodySmall" style={styles.mutedText}>
              Total: {formatCurrency(fee.amountTotal)}
            </Text>
          </View>
        </Surface>

        <Divider style={styles.divider} />

        {/* Amount Breakdown */}
        <AmountRow label="Total Fees" value={formatCurrency(fee.amountTotal)} />
        <AmountRow
          label="Amount Paid"
          value={formatCurrency(fee.amountPaid)}
          valueColor="#22c55e"
        />

        <Divider style={styles.thinDivider} />

        <AmountRow
          label="Outstanding Balance"
          value={formatCurrency(fee.balance)}
          highlight
          valueColor="#ef4444"
        />

        <Divider style={styles.divider} />

        {/* Last Updated */}
        <View style={styles.updatedRow}>
          <Text variant="bodySmall" style={styles.mutedText}>
            Last updated
          </Text>
          <Text variant="bodySmall" style={styles.updatedDate}>
            {formatDate(fee.updatedAt)}
          </Text>
        </View>
      </Card.Content>
    </Card>
  );
};

// --- Main Screen Component ---
const StudentFeesScreen: React.FC<{ data?: StudentFeesData }> = ({
  data = sampleData,
}) => {
  const fees = data.data.feesForStudent;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <Text variant="headlineSmall" style={styles.screenTitle}>
        My Fees
      </Text>
      <Text variant="bodyMedium" style={styles.screenSubtitle}>
        {fees.length} record{fees.length !== 1 ? "s" : ""} found
      </Text>

      {fees.map((fee) => (
        <FeeCard key={fee.id} fee={fee} />
      ))}
    </ScrollView>
  );
};

// --- Styles ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  screenTitle: {
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 2,
  },
  screenSubtitle: {
    color: "#64748b",
    marginBottom: 16,
  },

  // Card
  card: {
    marginBottom: 16,
    borderRadius: 16,
    backgroundColor: "#ffffff",
    overflow: "hidden",
  },
  cardTitle: {
    fontWeight: "700",
    color: "#0f172a",
  },
  chipWrapper: {
    paddingRight: 12,
  },
  statusChip: {
    borderRadius: 20,
  },
  statusChipText: {
    fontWeight: "600",
    fontSize: 12,
  },

  // Progress
  progressSurface: {
    backgroundColor: "#f8fafc",
    borderRadius: 12,
    padding: 12,
    marginBottom: 4,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  progressLabel: {
    color: "#475569",
    fontWeight: "600",
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    backgroundColor: "#e2e8f0",
  },
  progressFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
  },

  // Amount rows
  amountRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
  },
  amountLabel: {
    color: "#475569",
  },
  amountValue: {
    color: "#0f172a",
  },
  highlightLabel: {
    color: "#0f172a",
    fontWeight: "700",
  },
  highlightValue: {
    fontWeight: "700",
  },

  // Dividers
  divider: {
    marginVertical: 8,
    backgroundColor: "#e2e8f0",
  },
  thinDivider: {
    marginVertical: 4,
    backgroundColor: "#f1f5f9",
  },

  // Footer
  updatedRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 4,
  },
  updatedDate: {
    color: "#475569",
  },
  mutedText: {
    color: "#94a3b8",
  },
});


