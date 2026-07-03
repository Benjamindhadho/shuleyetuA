// app/fee/add-fee.tsx
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { Button, Text } from "react-native-paper";

import { LayeredHeader } from "@/common/comps/LayeredHeader";
import { LoadingState } from "@/common/comps/LoadingState";
import { SearchBar } from "@/common/comps/SearchBar";
import {
  COLORS,
  FONT,
  RADIUS,
  SHADOW,
  SPACING,
  formatCurrency,
} from "@/constants/constants";
import { useAddFeeForm } from "@/fee/hooks/useAddFeeForm";

// ─── Reusable dropdown ────────────────────────

function Dropdown({
  items,
  onSelect,
  labelKey = "name",
  sublabelKey,
}: {
  items: any[];
  onSelect: (item: any) => void;
  labelKey?: string;
  sublabelKey?: string;
}) {
  if (!items.length) return null;

  return (
    <View style={styles.dropdown}>
      {items.map((item, index) => (
        <TouchableOpacity
          key={item.id}
          style={[
            styles.dropdownItem,
            index < items.length - 1 && styles.dropdownItemBorder,
          ]}
          onPress={() => onSelect(item)}
          activeOpacity={0.7}
        >
          <View style={styles.dropdownItemIcon}>
            <MaterialCommunityIcons
              name="chevron-right"
              size={16}
              color={COLORS.portal.bursar.accent}
            />
          </View>
          <View style={styles.dropdownItemBody}>
            <Text style={styles.dropdownItemLabel}>{item[labelKey]}</Text>
            {sublabelKey && item[sublabelKey] && (
              <Text style={styles.dropdownItemSublabel}>
                {item[sublabelKey]}
              </Text>
            )}
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
}

// ─── Selection badge ──────────────────────────

function SelectionBadge({
  label,
  sublabel,
  onClear,
}: {
  label: string;
  sublabel?: string;
  onClear: () => void;
}) {
  return (
    <View style={styles.selectionBadge}>
      <MaterialCommunityIcons
        name="check-circle"
        size={16}
        color={COLORS.success}
      />
      <View style={styles.selectionBody}>
        <Text style={styles.selectionLabel}>{label}</Text>
        {sublabel && <Text style={styles.selectionSublabel}>{sublabel}</Text>}
      </View>
      <TouchableOpacity
        onPress={onClear}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <MaterialCommunityIcons
          name="close-circle"
          size={16}
          color={COLORS.textMuted}
        />
      </TouchableOpacity>
    </View>
  );
}

// ─── Screen ───────────────────────────────────

export default function AddFee() {
  const {
    selectedGrade,
    gradeQuery,
    grades,
    gradeLoading,
    showGradeDropdown,
    handleGradeSearch,
    selectGrade,
    clearGrade,
    selectedFeeStructure,
    feeQuery,
    feeStructures,
    feeLoading,
    showFeeDropdown,
    handleFeeSearch,
    selectFeeStructure,
    clearFeeStructure,
    submitting,
    handleSubmit,
  } = useAddFeeForm();

  const isFormValid = Boolean(selectedGrade && selectedFeeStructure);

  return (
    <View style={styles.root}>
      <LayeredHeader
        label="Fee Management"
        title="Assign Fees"
        iconName="cash-plus"
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── Grade card ── */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons
              name="google-classroom"
              size={18}
              color={COLORS.primary}
            />
            <Text style={styles.sectionTitle}>Grade</Text>
            <View style={styles.requiredBadge}>
              <Text style={styles.requiredText}>Required</Text>
            </View>
          </View>

          {!selectedGrade ? (
            <>
              <SearchBar
                placeholder="Search grade..."
                onSearch={handleGradeSearch}
                loading={gradeLoading}
              />
              {showGradeDropdown && (
                <Dropdown items={grades} onSelect={selectGrade} />
              )}
              {gradeLoading && (
                <LoadingState variant="inline" text="Loading grades..." />
              )}
            </>
          ) : (
            <SelectionBadge label={selectedGrade.name} onClear={clearGrade} />
          )}
        </View>

        {/* ── Fee structure card ── */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons
              name="receipt-text-outline"
              size={18}
              color={COLORS.primary}
            />
            <Text style={styles.sectionTitle}>Fee Structure</Text>
            <View style={styles.requiredBadge}>
              <Text style={styles.requiredText}>Required</Text>
            </View>
          </View>

          {!selectedFeeStructure ? (
            <>
              <SearchBar
                placeholder="Search fee structure..."
                onSearch={handleFeeSearch}
                loading={feeLoading}
              />
              {showFeeDropdown && (
                <Dropdown
                  items={feeStructures}
                  onSelect={selectFeeStructure}
                  sublabelKey="term"
                />
              )}
              {feeLoading && (
                <LoadingState
                  variant="inline"
                  text="Loading fee structures..."
                />
              )}
            </>
          ) : (
            <SelectionBadge
              label={selectedFeeStructure.name}
              sublabel={
                selectedFeeStructure.term
                  ? `${selectedFeeStructure.term}${
                      selectedFeeStructure.amount
                        ? " · " + formatCurrency(selectedFeeStructure.amount)
                        : ""
                    }`
                  : undefined
              }
              onClear={clearFeeStructure}
            />
          )}
        </View>

        {/* ── Assignment summary ── */}
        {isFormValid && (
          <View style={styles.summaryCard}>
            <View style={styles.summaryHeader}>
              <MaterialCommunityIcons
                name="text-box-check-outline"
                size={16}
                color={COLORS.primaryLight}
              />
              <Text style={styles.summaryTitle}>Assignment Summary</Text>
            </View>

            <View style={styles.summaryDivider} />

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Grade</Text>
              <Text style={styles.summaryValue}>{selectedGrade.name}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Fee Structure</Text>
              <Text style={styles.summaryValue}>
                {selectedFeeStructure.name}
              </Text>
            </View>
            {selectedFeeStructure.term && (
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Term</Text>
                <Text style={styles.summaryValue}>
                  {selectedFeeStructure.term}
                </Text>
              </View>
            )}
            {selectedFeeStructure.amount && (
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Amount per student</Text>
                <Text
                  style={[
                    styles.summaryValue,
                    { color: COLORS.portal.bursar.accent },
                  ]}
                >
                  {formatCurrency(selectedFeeStructure.amount)}
                </Text>
              </View>
            )}
          </View>
        )}

        {/* ── Submit ── */}
        <Button
          mode="contained"
          onPress={handleSubmit}
          loading={submitting}
          disabled={!isFormValid || submitting}
          style={styles.submitBtn}
          contentStyle={styles.submitBtnContent}
          labelStyle={styles.submitBtnLabel}
          buttonColor={
            isFormValid ? COLORS.portal.bursar.accent : COLORS.grey300
          }
          icon="cash-multiple"
        >
          {isFormValid ? "Assign Fees to Grade" : "Select Both Fields"}
        </Button>

        <Text style={styles.infoText}>
          Fees will be assigned to all students currently enrolled in the
          selected grade. Students who already have this fee structure are
          skipped automatically.
        </Text>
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

  // ── Section card ──────────────────────────────
  sectionCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.card,
    padding: SPACING.md,
    gap: SPACING.sm,
    ...SHADOW.sm,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
  },
  sectionTitle: {
    flex: 1,
    fontSize: FONT.base,
    fontWeight: FONT.bold,
    color: COLORS.textPrimary,
    letterSpacing: FONT.tight_ls,
  },
  requiredBadge: {
    backgroundColor: COLORS.errorBg,
    paddingHorizontal: SPACING.xs + 2,
    paddingVertical: 2,
    borderRadius: RADIUS.badge,
  },
  requiredText: {
    fontSize: 10,
    fontWeight: FONT.bold,
    color: COLORS.error,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  // ── Dropdown ──────────────────────────────────
  dropdown: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
    ...SHADOW.md,
  },
  dropdownItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    gap: SPACING.sm,
  },
  dropdownItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  dropdownItemIcon: {
    width: 24,
    height: 24,
    borderRadius: RADIUS.xs,
    backgroundColor: COLORS.portal.bursar.bg,
    alignItems: "center",
    justifyContent: "center",
  },
  dropdownItemBody: {
    flex: 1,
  },
  dropdownItemLabel: {
    fontSize: FONT.base,
    fontWeight: FONT.medium,
    color: COLORS.textPrimary,
  },
  dropdownItemSublabel: {
    fontSize: FONT.xs,
    color: COLORS.textMuted,
    marginTop: 1,
  },

  // ── Selection badge ───────────────────────────
  selectionBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    backgroundColor: COLORS.successBg,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs + 2,
  },
  selectionBody: {
    flex: 1,
  },
  selectionLabel: {
    fontSize: FONT.sm,
    fontWeight: FONT.bold,
    color: COLORS.success,
  },
  selectionSublabel: {
    fontSize: FONT.xs,
    color: COLORS.success,
    opacity: 0.8,
    marginTop: 1,
  },

  // ── Summary card ──────────────────────────────
  summaryCard: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.card,
    padding: SPACING.md,
    gap: SPACING.sm,
    ...SHADOW.sm,
  },
  summaryHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
  },
  summaryTitle: {
    fontSize: FONT.sm,
    fontWeight: FONT.bold,
    color: COLORS.primarySoft,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  summaryDivider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  summaryLabel: {
    fontSize: FONT.sm,
    color: COLORS.primarySoft,
  },
  summaryValue: {
    fontSize: FONT.sm,
    fontWeight: FONT.bold,
    color: COLORS.white,
  },

  // ── Submit ────────────────────────────────────
  submitBtn: {
    borderRadius: RADIUS.button,
    marginTop: SPACING.xs,
  },
  submitBtnContent: {
    height: 52,
  },
  submitBtnLabel: {
    fontSize: FONT.base,
    fontWeight: FONT.bold,
    letterSpacing: FONT.wide,
  },

  // ── Info ──────────────────────────────────────
  infoText: {
    fontSize: FONT.xs,
    color: COLORS.textMuted,
    textAlign: "center",
    lineHeight: FONT.xs * 1.7,
    paddingHorizontal: SPACING.lg,
  },
});
