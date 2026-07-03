import { useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { Text, TextInput, Surface } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import { useQuery } from "@apollo/client/react";
import { useAddStudent } from "@/student/hooks/useAddStudent";
import { GET_GRADES } from "@/graphql/teacher/queries";
import { LoadingState } from "@/common/comps/LoadingState";
import CustomButton from "@/common/comps/CustomButton";
import { COLORS, FONT, SPACING, RADIUS, SHADOW } from "@/constants/constants";

// ─── Types ───────────────────────────────────
interface FormState {
  firstName: string;
  lastName: string;
  surname: string;
  admissionNumber: string;
  gradeId: string;
}

const EMPTY_FORM: FormState = {
  firstName: "",
  lastName: "",
  surname: "",
  admissionNumber: "",
  gradeId: "",
};

// ─── Field wrapper ────────────────────────────
const FieldGroup: React.FC<{
  label: string;
  required?: boolean;
  children: React.ReactNode;
}> = ({ label, required, children }) => (
  <View style={fieldStyles.group}>
    <View style={fieldStyles.labelRow}>
      <Text style={fieldStyles.label}>{label}</Text>
      {required && <Text style={fieldStyles.required}>Required</Text>}
    </View>
    {children}
  </View>
);

const fieldStyles = StyleSheet.create({
  group: { gap: SPACING.xs },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  label: {
    fontSize: FONT.sm,
    fontWeight: FONT.semibold,
    color: COLORS.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },
  required: {
    fontSize: FONT.xs,
    color: COLORS.primaryLight,
    fontWeight: FONT.semibold,
  },
});

// ─── AddStudent ───────────────────────────────
export default function AddStudent() {
  const { data: gradeData, loading: gradeLoading } = useQuery(GET_GRADES);

  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const { addStudent, loading } = useAddStudent({
    onSuccess: () => {
      Alert.alert("✅ Success", "Student created successfully");
      setForm(EMPTY_FORM);
    },
  });

  const handleChange = (key: keyof FormState, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = () => {
    if (!form.firstName.trim() || !form.admissionNumber.trim() || !form.gradeId) {
      Alert.alert(
        "Missing Fields",
        "First Name, Admission Number and Grade are required."
      );
      return;
    }
    addStudent({
      firstName: form.firstName,
      lastName: form.lastName,
      surname: form.surname,
      admissionNumber: form.admissionNumber,
      grade: form.gradeId,
    });
  };

  const inputStyle = (field: string) => [
    styles.input,
    focusedField === field && styles.inputFocused,
  ];

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {/* ── Hero header ── */}
      <View style={styles.hero}>
        <View style={styles.heroCircle1} />
        <View style={styles.heroCircle2} />
        <View style={styles.heroIconWrap}>
          <MaterialCommunityIcons name="account-plus-outline" size={28} color={COLORS.primaryLight} />
        </View>
        <Text style={styles.heroTitle}>Add New Student</Text>
        <Text style={styles.heroSubtitle}>Fill in the details below to enrol a student</Text>
      </View>

      {/* ── Form card ── */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Surface style={styles.card} elevation={2}>

          {/* Section: Personal Info */}
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="account-outline" size={15} color={COLORS.primaryLight} />
            <Text style={styles.sectionTitle}>Personal Information</Text>
          </View>
          <View style={styles.divider} />

          <View style={styles.formBody}>
            <FieldGroup label="First Name" required>
              <TextInput
                value={form.firstName}
                onChangeText={(v) => handleChange("firstName", v)}
                onFocus={() => setFocusedField("firstName")}
                onBlur={() => setFocusedField(null)}
                placeholder="e.g. Jane"
                placeholderTextColor={COLORS.grey400}
                style={inputStyle("firstName")}
                underlineColor="transparent"
                activeUnderlineColor="transparent"
                contentStyle={styles.inputContent}
                theme={{ colors: { background: "transparent" } }}
                left={
                  <TextInput.Icon icon="account-outline" color={
                    focusedField === "firstName" ? COLORS.primaryLight : COLORS.grey400
                  } />
                }
              />
            </FieldGroup>

            <FieldGroup label="Last Name">
              <TextInput
                value={form.lastName}
                onChangeText={(v) => handleChange("lastName", v)}
                onFocus={() => setFocusedField("lastName")}
                onBlur={() => setFocusedField(null)}
                placeholder="e.g. Doe"
                placeholderTextColor={COLORS.grey400}
                style={inputStyle("lastName")}
                underlineColor="transparent"
                activeUnderlineColor="transparent"
                contentStyle={styles.inputContent}
                theme={{ colors: { background: "transparent" } }}
                left={
                  <TextInput.Icon icon="account-outline" color={
                    focusedField === "lastName" ? COLORS.primaryLight : COLORS.grey400
                  } />
                }
              />
            </FieldGroup>

            <FieldGroup label="Surname">
              <TextInput
                value={form.surname}
                onChangeText={(v) => handleChange("surname", v)}
                onFocus={() => setFocusedField("surname")}
                onBlur={() => setFocusedField(null)}
                placeholder="e.g. Wanjiku"
                placeholderTextColor={COLORS.grey400}
                style={inputStyle("surname")}
                underlineColor="transparent"
                activeUnderlineColor="transparent"
                contentStyle={styles.inputContent}
                theme={{ colors: { background: "transparent" } }}
                left={
                  <TextInput.Icon icon="account-outline" color={
                    focusedField === "surname" ? COLORS.primaryLight : COLORS.grey400
                  } />
                }
              />
            </FieldGroup>
          </View>

          <View style={styles.sectionGap} />

          {/* Section: Academic Info */}
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="school-outline" size={15} color={COLORS.primaryLight} />
            <Text style={styles.sectionTitle}>Academic Information</Text>
          </View>
          <View style={styles.divider} />

          <View style={styles.formBody}>
            <FieldGroup label="Admission Number" required>
              <TextInput
                value={form.admissionNumber}
                onChangeText={(v) => handleChange("admissionNumber", v)}
                onFocus={() => setFocusedField("admissionNumber")}
                onBlur={() => setFocusedField(null)}
                placeholder="e.g. ADM/2026/001"
                placeholderTextColor={COLORS.grey400}
                autoCapitalize="characters"
                style={inputStyle("admissionNumber")}
                underlineColor="transparent"
                activeUnderlineColor="transparent"
                contentStyle={styles.inputContent}
                theme={{ colors: { background: "transparent" } }}
                left={
                  <TextInput.Icon icon="identifier" color={
                    focusedField === "admissionNumber" ? COLORS.primaryLight : COLORS.grey400
                  } />
                }
              />
            </FieldGroup>

            <FieldGroup label="Grade" required>
              <View style={[
                styles.pickerWrap,
                focusedField === "grade" && styles.pickerWrapFocused,
              ]}>
                {gradeLoading ? (
                  <LoadingState variant="inline" text="Loading grades..." />
                ) : (
                  <Picker
                    selectedValue={form.gradeId}
                    onValueChange={(v) => handleChange("gradeId", v)}
                    onFocus={() => setFocusedField("grade")}
                    onBlur={() => setFocusedField(null)}
                    style={styles.picker}
                    dropdownIconColor={COLORS.primaryLight}
                  >
                    <Picker.Item
                      label="Select a grade..."
                      value=""
                      color={COLORS.grey400}
                    />
                    {gradeData?.grades?.map((g: { id: string; name: string }) => (
                      <Picker.Item
                        key={g.id}
                        label={g.name}
                        value={g.id}
                        color={COLORS.textPrimary}
                      />
                    ))}
                  </Picker>
                )}
              </View>
            </FieldGroup>
          </View>
        </Surface>

        {/* Submit */}
        <CustomButton
          label="Create Student"
          variant="primary"
          size="lg"
          fullWidth
          loading={loading}
          onPress={handleSubmit}
          style={styles.submitBtn}
          icon={
            !loading ? (
              <MaterialCommunityIcons name="account-plus" size={20} color={COLORS.white} />
            ) : undefined
          }
        />

        {/* Required note */}
        <Text style={styles.requiredNote}>
          Fields marked as <Text style={{ color: COLORS.primaryLight }}>Required</Text> must be filled in.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// ─── Styles ──────────────────────────────────
const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.bgScreen,
  },

  // Hero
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
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: COLORS.primaryLight,
    opacity: 0.1,
    top: -50,
    right: -50,
  },
  heroCircle2: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.primaryLighter,
    opacity: 0.08,
    bottom: -20,
    left: -20,
  },
  heroIconWrap: {
    width: 52,
    height: 52,
    borderRadius: RADIUS.md,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
    marginBottom: SPACING.sm,
  },
  heroTitle: {
    fontSize: FONT["2xl"],
    fontWeight: FONT.extrabold,
    color: COLORS.white,
    letterSpacing: FONT.tighter,
    marginBottom: SPACING.xs,
  },
  heroSubtitle: {
    fontSize: FONT.base,
    color: COLORS.primarySoft,
    fontWeight: FONT.medium,
  },

  // Body
  scroll: { flex: 1 },
  scrollContent: {
    padding: SPACING.md,
    paddingBottom: SPACING["10"],
  },

  // Card
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    overflow: "hidden",
    marginBottom: SPACING.md,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  sectionTitle: {
    fontSize: FONT.sm,
    fontWeight: FONT.bold,
    color: COLORS.primaryLight,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
  },
  sectionGap: {
    height: SPACING.md,
    backgroundColor: COLORS.bgSurface,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.sm,
  },
  formBody: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.md,
    gap: SPACING.md,
  },

  // Inputs
  input: {
    backgroundColor: COLORS.bgSurface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.input,
    fontSize: FONT.base,
    color: COLORS.textPrimary,
    height: 52,
  },
  inputFocused: {
    borderColor: COLORS.primaryLight,
    backgroundColor: COLORS.white,
    ...SHADOW.sm,
  },
  inputContent: {
    paddingLeft: SPACING.xs,
  },

  // Picker
  pickerWrap: {
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.input,
    backgroundColor: COLORS.bgSurface,
    overflow: "hidden",
  },
  pickerWrapFocused: {
    borderColor: COLORS.primaryLight,
    backgroundColor: COLORS.white,
  },
  picker: {
    height: 52,
    color: COLORS.textPrimary,
  },

  // Submit
  submitBtn: {
    marginBottom: SPACING.sm,
  },
  requiredNote: {
    textAlign: "center",
    fontSize: FONT.xs,
    color: COLORS.textMuted,
  },
});
