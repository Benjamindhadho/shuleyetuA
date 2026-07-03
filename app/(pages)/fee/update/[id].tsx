import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Button, HelperText, Text, TextInput } from "react-native-paper";

import { ErrorState } from "@/common/comps/ErrorState";
import { LayeredHeader } from "@/common/comps/LayeredHeader";
import { LoadingState } from "@/common/comps/LoadingState";
import {
  COLORS,
  FONT,
  RADIUS,
  SHADOW,
  SPACING,
  feeStatusConfig,
  formatCurrency,
} from "@/constants/constants";
import { useStudentFees } from "@/fee/hooks/useStudentFees";
import { useUpdateStudentFee } from "@/fee/hooks/useUpdateStudentFee";

// ─── Types ────────────────────────────────────

interface PaymentChange {
  paymentAmount?: string;
  amountTotal?: string;
}

// ─── Fee card ─────────────────────────────────

function FeeCard({
  item,
  onChange,
}: {
  item: any;
  onChange: (feeId: number, change: PaymentChange) => void;
}) {
  const [paymentAmount, setPaymentAmount] = useState("");
  const [totalOverride, setTotalOverride] = useState("");
  const [showTotalOverride, setShowTotalOverride] = useState(false);

  const status = feeStatusConfig(item.status ?? "unpaid");
  const balance = parseFloat(item.balance ?? "0");
  const enteredPayment = parseFloat(paymentAmount || "0");
  const paymentExceedsBalance = enteredPayment > balance;
  const paymentIsNegative = enteredPayment < 0;
  const paymentInvalid = paymentExceedsBalance || paymentIsNegative;

  const handlePaymentChange = (val: string) => {
    setPaymentAmount(val);
    onChange(item.id, {
      paymentAmount: val || undefined,
      amountTotal: totalOverride || undefined,
    });
  };

  const handleTotalChange = (val: string) => {
    setTotalOverride(val);
    onChange(item.id, {
      paymentAmount: paymentAmount || undefined,
      amountTotal: val || undefined,
    });
  };

  return (
    <View style={styles.feeCard}>
      {/* Header */}
      <View style={styles.feeCardHeader}>
        <View style={styles.feeIdBadge}>
          <MaterialCommunityIcons
            name="receipt"
            size={14}
            color={COLORS.primaryLight}
          />
          <Text style={styles.feeIdText}>Fee #{item.id}</Text>
        </View>
        <View style={[styles.statusChip, { backgroundColor: status.bg }]}>
          <MaterialCommunityIcons
            name={status.icon as any}
            size={12}
            color={status.color}
          />
          <Text style={[styles.statusText, { color: status.color }]}>
            {status.label}
          </Text>
        </View>
      </View>

      <View style={styles.feeCardDivider} />

      {/* Read-only summary */}
      <View style={styles.balanceRow}>
        <View style={styles.balanceItem}>
          <Text style={styles.balanceLabel}>Total Due</Text>
          <Text style={styles.balanceValue}>
            {formatCurrency(item.amountTotal ?? 0)}
          </Text>
        </View>
        <View style={styles.balanceSep} />
        <View style={styles.balanceItem}>
          <Text style={styles.balanceLabel}>Paid to Date</Text>
          <Text style={[styles.balanceValue, { color: COLORS.success }]}>
            {formatCurrency(item.amountPaid ?? 0)}
          </Text>
        </View>
        <View style={styles.balanceSep} />
        <View style={styles.balanceItem}>
          <Text style={styles.balanceLabel}>Balance</Text>
          <Text style={[styles.balanceValue, { color: COLORS.error }]}>
            {formatCurrency(item.balance ?? 0)}
          </Text>
        </View>
      </View>

      <View style={styles.feeCardDivider} />

      {/* Payment input hint */}
      <Text style={styles.inputHint}>
        Enter the amount being paid{" "}
        <Text style={styles.inputHintBold}>now</Text>. Previous payments are
        preserved automatically.
      </Text>

      {/* Incremental payment field */}
      <TextInput
        label="Payment Amount (this session)"
        mode="outlined"
        keyboardType="numeric"
        value={paymentAmount}
        onChangeText={handlePaymentChange}
        style={styles.input}
        left={<TextInput.Icon icon="cash-plus" />}
        error={paymentInvalid && paymentAmount.length > 0}
        placeholder={`Max: ${formatCurrency(balance)}`}
      />
      {paymentExceedsBalance && paymentAmount.length > 0 && (
        <HelperText type="error" visible>
          Payment cannot exceed the outstanding balance of{" "}
          {formatCurrency(balance)}.
        </HelperText>
      )}

      {/* Total override  */}
      <Button
        mode="text"
        compact
        onPress={() => setShowTotalOverride((v) => !v)}
        labelStyle={styles.overrideBtnLabel}
        icon={showTotalOverride ? "chevron-up" : "chevron-down"}
      >
        {showTotalOverride
          ? "Hide total override"
          : "Override total fee amount"}
      </Button>

      {showTotalOverride && (
        <>
          <TextInput
            label="New Total Amount"
            mode="outlined"
            keyboardType="numeric"
            value={totalOverride}
            onChangeText={handleTotalChange}
            style={styles.input}
            left={<TextInput.Icon icon="cash-multiple" />}
          />
          <HelperText type="info" visible>
            Only use this if the fee structure itself has changed.
          </HelperText>
        </>
      )}
    </View>
  );
}

// ─── Screen ───────────────────────────────────

export default function UpdateStudentFeesScreen() {
  const { id } = useLocalSearchParams();
  const studentId = Number(id);

  const { fees, loading, error } = useStudentFees(studentId);
  const { updateFees, loading: updating } = useUpdateStudentFee(studentId);

  const [changes, setChanges] = useState<Record<number, PaymentChange>>({});

  const hasChanges = Object.values(changes).some(
    (c) => c.paymentAmount || c.amountTotal,
  );

  const handleChange = (feeId: number, change: PaymentChange) => {
    setChanges((prev) => {
      const next = { ...prev };
      if (!change.paymentAmount && !change.amountTotal) {
        delete next[feeId];
      } else {
        next[feeId] = change;
      }
      return next;
    });
  };

  const handleSubmit = async () => {
    const updates = Object.entries(changes)
      .filter(([, data]) => data.paymentAmount || data.amountTotal)
      .map(([feeId, data]) => ({
        id: Number(feeId),
        paymentAmount: data.paymentAmount || undefined,
        amountTotal: data.amountTotal || undefined,
      }));

    for (const update of updates) {
      await updateFees({ studentId, ...update });
    }

    setChanges({});
  };

  if (loading)
    return <LoadingState variant="fullscreen" text="Loading fees..." />;
  if (error)
    return (
      <ErrorState
        variant="fullscreen"
        severity="error"
        message={error.message}
      />
    );

  return (
    <View style={styles.root}>
      <LayeredHeader
        label="Fee Management"
        title="Record Payment"
        iconName="cash-edit"
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Summary strip */}
        <View style={styles.summaryStrip}>
          <MaterialCommunityIcons
            name="information-outline"
            size={15}
            color={COLORS.primaryLight}
          />
          <Text style={styles.summaryText}>
            {fees.length} {fees.length === 1 ? "fee record" : "fee records"}
          </Text>
          {hasChanges && (
            <View style={styles.unsavedBadge}>
              <Text style={styles.unsavedText}>
                {Object.keys(changes).length} pending
              </Text>
            </View>
          )}
        </View>

        {/* Fee cards */}
        {fees.length === 0 ? (
          <View style={styles.empty}>
            <MaterialCommunityIcons
              name="cash-remove"
              size={48}
              color={COLORS.textMuted}
            />
            <Text style={styles.emptyTitle}>No Fee Records</Text>
            <Text style={styles.emptyText}>
              No fees are linked to this student yet.
            </Text>
          </View>
        ) : (
          fees.map((item: any) => (
            <FeeCard key={item.id} item={item} onChange={handleChange} />
          ))
        )}

        {/* Save */}
        {fees.length > 0 && (
          <Button
            mode="contained"
            onPress={handleSubmit}
            loading={updating}
            disabled={updating || !hasChanges}
            style={styles.saveBtn}
            contentStyle={styles.saveBtnContent}
            labelStyle={styles.saveBtnLabel}
            buttonColor={
              hasChanges ? COLORS.portal.bursar.accent : COLORS.grey300
            }
            icon="content-save-outline"
          >
            {hasChanges ? "Record Payment" : "Enter a payment above"}
          </Button>
        )}

        <Text style={styles.infoText}>
          Each payment is added to the running total. Entering "500" twice
          records KES 1,000 paid — previous payments are never overwritten.
        </Text>
      </ScrollView>
    </View>
  );
}

// ─── Styles ───────────────────────────────────

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bgScreen },
  scroll: { flex: 1 },
  scrollContent: {
    padding: SPACING.md,
    gap: SPACING.md,
    paddingBottom: SPACING["10"],
  },

  summaryStrip: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs + 2,
    ...SHADOW.xs,
  },
  summaryText: {
    flex: 1,
    fontSize: FONT.sm,
    fontWeight: FONT.medium,
    color: COLORS.textSecondary,
  },
  unsavedBadge: {
    backgroundColor: COLORS.warningBg,
    borderRadius: RADIUS.badge,
    paddingHorizontal: SPACING.xs + 2,
    paddingVertical: 2,
  },
  unsavedText: {
    fontSize: 10,
    fontWeight: FONT.bold,
    color: COLORS.warning,
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },

  feeCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.card,
    padding: SPACING.md,
    gap: SPACING.sm,
    ...SHADOW.sm,
  },
  feeCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  feeIdBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
  },
  feeIdText: {
    fontSize: FONT.sm,
    fontWeight: FONT.bold,
    color: COLORS.textSecondary,
    letterSpacing: FONT.wide,
  },
  statusChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderRadius: RADIUS.chip,
    paddingHorizontal: SPACING.xs + 2,
    paddingVertical: 3,
  },
  statusText: {
    fontSize: 11,
    fontWeight: FONT.bold,
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },
  feeCardDivider: {
    height: 1,
    backgroundColor: COLORS.border,
  },

  balanceRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  balanceItem: {
    flex: 1,
    alignItems: "center",
    gap: 2,
  },
  balanceSep: {
    width: 1,
    height: 32,
    backgroundColor: COLORS.border,
  },
  balanceLabel: {
    fontSize: FONT.xs,
    fontWeight: FONT.semibold,
    color: COLORS.textMuted,
    textTransform: "uppercase",
    letterSpacing: FONT.wide,
  },
  balanceValue: {
    fontSize: FONT.sm,
    fontWeight: FONT.extrabold,
    color: COLORS.textPrimary,
  },

  inputHint: {
    fontSize: FONT.xs,
    color: COLORS.textMuted,
    lineHeight: FONT.xs * 1.6,
  },
  inputHintBold: {
    fontWeight: FONT.bold,
    color: COLORS.textSecondary,
  },
  input: {
    backgroundColor: COLORS.bgCard,
  },
  overrideBtnLabel: {
    fontSize: FONT.xs,
    color: COLORS.textMuted,
  },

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
    maxWidth: 220,
  },

  saveBtn: { borderRadius: RADIUS.button, marginTop: SPACING.xs },
  saveBtnContent: { height: 52 },
  saveBtnLabel: {
    fontSize: FONT.base,
    fontWeight: FONT.bold,
    letterSpacing: FONT.wide,
  },

  infoText: {
    fontSize: FONT.xs,
    color: COLORS.textMuted,
    textAlign: "center",
    lineHeight: FONT.xs * 1.7,
    paddingHorizontal: SPACING.lg,
  },
});
