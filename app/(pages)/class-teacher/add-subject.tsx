// app/subject/add-subject.tsx
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Button, Text, TextInput } from "react-native-paper";

import { LayeredHeader } from "@/common/comps/LayeredHeader";
import { COLORS, FONT, RADIUS, SHADOW, SPACING } from "@/constants/constants";
import { useCreateSubject } from "@/subject/hooks/useCreateSubject";

export default function AddSubject() {
  const [name, setName] = useState("");
  const { createSubject, loading, error } = useCreateSubject();

  const handleSubmit = async () => {
    const res = await createSubject(name);
    if (res) setName("");
  };

  const isEmpty = name.trim().length === 0;

  return (
    <View style={styles.root}>
      <LayeredHeader
        label="Curriculum"
        title="Add Subject"
        iconName="book-plus-outline"
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* ── Form card ── */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons
              name="book-outline"
              size={18}
              color={COLORS.primary}
            />
            <Text style={styles.sectionTitle}>Subject Details</Text>
          </View>

          <TextInput
            label="Subject Name"
            mode="outlined"
            value={name}
            onChangeText={setName}
            style={styles.input}
            left={<TextInput.Icon icon="text-box-outline" />}
            autoCapitalize="words"
          />

          {error && (
            <View style={styles.errorBox}>
              <MaterialCommunityIcons
                name="alert-circle-outline"
                size={15}
                color={COLORS.error}
              />
              <Text style={styles.errorText}>{error.message}</Text>
            </View>
          )}
        </View>

        {/* ── Submit ── */}
        <Button
          mode="contained"
          onPress={handleSubmit}
          loading={loading}
          disabled={loading || isEmpty}
          style={styles.submitBtn}
          contentStyle={styles.submitBtnContent}
          labelStyle={styles.submitBtnLabel}
          buttonColor={isEmpty ? COLORS.grey300 : COLORS.primary}
          icon="plus-circle-outline"
        >
          {loading ? "Creating..." : "Create Subject"}
        </Button>

        <Text style={styles.infoText}>
          Subjects will be available to assign to grades and teachers across
          your school.
        </Text>
      </ScrollView>
    </View>
  );
}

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
    marginBottom: SPACING.xs,
  },
  sectionTitle: {
    fontSize: FONT.base,
    fontWeight: FONT.bold,
    color: COLORS.textPrimary,
    letterSpacing: FONT.tight_ls,
  },

  // ── Input ─────────────────────────────────────
  input: {
    backgroundColor: COLORS.bgCard,
  },

  // ── Error ─────────────────────────────────────
  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    backgroundColor: COLORS.errorBg,
    borderRadius: RADIUS.sm,
    padding: SPACING.sm,
  },
  errorText: {
    flex: 1,
    fontSize: FONT.sm,
    color: COLORS.error,
  },

  // ── Submit ────────────────────────────────────
  submitBtn: {
    borderRadius: RADIUS.button,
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
