import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS, SPACING } from "@/constants/constants";
import CustomButton from "@/common/comps/CustomButton";
import { ConfirmSheet } from "@/common/comps/ConfirmSheet";

// ─── Types ───────────────────────────────────
type Props = {
  onEdit: () => void;
  onDelete: () => void;
  deleting: boolean;
  studentName?: string; // for a personalised confirm message
};

// ─── StudentActions ───────────────────────────
export function StudentActions({ onEdit, onDelete, deleting, studentName }: Props) {
  const [confirmVisible, setConfirmVisible] = useState(false);

  const handleDeletePress = () => setConfirmVisible(true);
  const handleCancel      = () => setConfirmVisible(false);
  const handleConfirm     = () => {
    setConfirmVisible(false);
    onDelete();
  };

  return (
    <>
      <View style={styles.actions}>
        {/* Edit */}
        <CustomButton
          label="Edit"
          variant="primary"
          size="md"
          onPress={onEdit}
          style={styles.btn}
          icon={
            <MaterialCommunityIcons name="pencil-outline" size={17} color={COLORS.white} />
          }
        />

        {/* Delete */}
        <CustomButton
          label={deleting ? "Deleting..." : "Delete"}
          variant="danger"
          size="md"
          onPress={handleDeletePress}
          loading={deleting}
          disabled={deleting}
          style={styles.btn}
          icon={
            !deleting ? (
              <MaterialCommunityIcons name="trash-can-outline" size={17} color={COLORS.white} />
            ) : undefined
          }
        />
      </View>

      {/* Confirm Sheet */}
      <ConfirmSheet
        visible={confirmVisible}
        variant="destructive"
        title="Delete Student"
        message={
          studentName
            ? `Are you sure you want to delete ${studentName}? This action cannot be undone.`
            : "Are you sure you want to delete this student? This action cannot be undone."
        }
        confirmLabel="Yes, Delete"
        cancelLabel="Cancel"
        loading={deleting}
        onCancel={handleCancel}
        onConfirm={handleConfirm}
      />
    </>
  );
}

// ─── Styles ──────────────────────────────────
const styles = StyleSheet.create({
  actions: {
    flexDirection: "row",
    gap: SPACING.sm,
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.lg,
  },
  btn: {
    flex: 1,
  },
});
