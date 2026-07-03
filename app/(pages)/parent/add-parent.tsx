// app/teacher/add-teacher.tsx
import { MaterialCommunityIcons } from "@expo/vector-icons";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { Button, HelperText, Text, TextInput } from "react-native-paper";

import { COLORS, FONT, RADIUS, SHADOW, SPACING } from "@/constants/constants";
import { useAddTeacherForm } from "@/teacher/hooks/useAddTeacherForm";

export default function AddTeacher() {
  const {
    form,
    showPassword,
    isPasswordWeak,
    loading,
    handleChange,
    handleSubmit,
    togglePassword,
  } = useAddTeacherForm();

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {/* ── Hero header (matches SchoolAdmin pattern) ── */}
      <View style={styles.hero}>
        <View style={styles.heroCircle1} />
        <View style={styles.heroCircle2} />

        <View style={styles.heroContent}>
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.heroLabel}>Staff Management</Text>
              <Text style={styles.heroTitle}>Add Teacher</Text>
            </View>
            <View style={styles.heroBadge}>
              <MaterialCommunityIcons
                name="account-tie-outline"
                size={20}
                color={COLORS.portal.teacher.accent}
              />
            </View>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── Form card ── */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons
              name="form-select"
              size={18}
              color={COLORS.primary}
            />
            <Text style={styles.sectionTitle}>Teacher Details</Text>
          </View>

          {/* Full Name */}
          <TextInput
            label="Full Name"
            mode="outlined"
            value={form.name}
            onChangeText={(t) => handleChange("name", t)}
            style={styles.input}
            left={<TextInput.Icon icon="account-outline" />}
          />

          {/* Email */}
          <TextInput
            label="Email Address *"
            mode="outlined"
            value={form.email}
            onChangeText={(t) => handleChange("email", t)}
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            left={<TextInput.Icon icon="email-outline" />}
          />

          {/* Password */}
          <TextInput
            label="Password *"
            mode="outlined"
            value={form.password}
            onChangeText={(t) => handleChange("password", t)}
            style={styles.input}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            left={<TextInput.Icon icon="lock-outline" />}
            right={
              <TextInput.Icon
                icon={showPassword ? "eye-off-outline" : "eye-outline"}
                onPress={togglePassword}
              />
            }
          />
          {isPasswordWeak && (
            <HelperText type="error" visible>
              Password must be at least 6 characters
            </HelperText>
          )}

          {/* TSC Number */}
          <TextInput
            label="TSC Number *"
            mode="outlined"
            value={form.tscNumber}
            onChangeText={(t) => handleChange("tscNumber", t)}
            style={styles.input}
            autoCapitalize="characters"
            left={<TextInput.Icon icon="card-account-details-outline" />}
          />
        </View>

        {/* ── Required fields note ── */}
        <View style={styles.noteRow}>
          <MaterialCommunityIcons
            name="information-outline"
            size={14}
            color={COLORS.textMuted}
          />
          <Text style={styles.noteText}>Fields marked * are required</Text>
        </View>

        {/* ── Submit ── */}
        <Button
          mode="contained"
          onPress={handleSubmit}
          loading={loading}
          disabled={loading}
          style={styles.submitBtn}
          contentStyle={styles.submitBtnContent}
          labelStyle={styles.submitBtnLabel}
          buttonColor={COLORS.portal.teacher.accent}
          icon="account-plus-outline"
        >
          Create Teacher Account
        </Button>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.bgScreen,
  },

  // ── Hero ──────────────────────────────────────
  hero: {
    backgroundColor: COLORS.primary,
    paddingTop: 52,
    paddingBottom: 28,
    paddingHorizontal: SPACING.pageGutter,
    overflow: "hidden",
    position: "relative",
  },
  heroCircle1: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: COLORS.primaryLight,
    opacity: 0.1,
    top: -60,
    right: -50,
  },
  heroCircle2: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.primaryLighter,
    opacity: 0.08,
    bottom: -30,
    left: -30,
  },
  heroContent: {
    zIndex: 2,
  },
  heroTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  heroLabel: {
    fontSize: FONT.sm,
    fontWeight: FONT.semibold,
    color: COLORS.primarySoft,
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  heroTitle: {
    fontSize: FONT["2xl"],
    fontWeight: FONT.extrabold,
    color: COLORS.white,
    letterSpacing: FONT.tighter,
  },
  heroBadge: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },

  // ── Scroll body ───────────────────────────────
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: SPACING.md,
    gap: SPACING.sm,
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

  // ── Inputs ────────────────────────────────────
  input: {
    backgroundColor: COLORS.bgCard,
  },

  // ── Note row ──────────────────────────────────
  noteRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    paddingHorizontal: SPACING.xs,
  },
  noteText: {
    fontSize: FONT.xs,
    color: COLORS.textMuted,
  },

  // ── Submit button ─────────────────────────────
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
});
