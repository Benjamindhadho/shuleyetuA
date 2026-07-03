import React, { useState } from "react";
import { View, TextInput, StyleSheet, ActivityIndicator } from "react-native";
import { Text, TouchableRipple } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";

// Import styling constants
import { COLORS, FONT, RADIUS, SPACING, SHADOW, COMMON } from "@/constants/constants"; 
import { useAddGrade } from "@/grades/hooks/useAddGrade";

export default function AddGradeScreen() {
  const [name, setName] = useState("");
  const { addGrade, loading } = useAddGrade();

  const handleSubmit = async () => {
    if (!name.trim()) return;

    await addGrade({ name: name.trim() });
    setName("");
  };

  return (
    <View style={COMMON.screen}>
      <View style={COMMON.screenContent}>
        {/* Instructional Header */}
        <View style={styles.header}>
          <Text style={COMMON.sectionTitle}>Add New Grade</Text>
          <Text style={COMMON.sectionSubtitle}>
            Create a new academic level for your schools curriculum.
          </Text>
        </View>

        {/* Form Container */}
        <View style={styles.formCard}>
          <Text style={COMMON.inputLabel}>Grade Designation</Text>
          <View style={[styles.inputWrapper, name ? styles.inputActive : null]}>
            <MaterialCommunityIcons 
              name="school" 
              size={20} 
              color={name ? COLORS.primary : COLORS.grey400} 
              style={styles.inputIcon}
            />
            <TextInput
              placeholder="e.g. Grade 1 or Form 4"
              placeholderTextColor={COLORS.grey400}
              value={name}
              onChangeText={setName}
              style={styles.inputField}
              editable={!loading}
            />
          </View>

          {/* Action Button */}
          <TouchableRipple
            onPress={handleSubmit}
            disabled={loading || !name.trim()}
            style={[
              COMMON.btnPrimary,
              (loading || !name.trim()) && styles.btnDisabled,
              { marginTop: SPACING.lg }
            ]}
          >
            <View style={COMMON.flexRowCenter}>
              {loading ? (
                <ActivityIndicator color={COLORS.white} size="small" />
              ) : (
                <>
                  <MaterialCommunityIcons name="plus" size={20} color={COLORS.white} />
                  <Text style={[COMMON.btnPrimaryLabel, { marginLeft: 8 }]}>
                    Save Grade
                  </Text>
                </>
              )}
            </View>
          </TouchableRipple>
        </View>

        {/* Tip Box */}
        <View style={styles.tipBox}>
          <MaterialCommunityIcons name="information-outline" size={18} color={COLORS.info} />
          <Text style={styles.tipText}>
            Grades help organize students and subjects for easier reporting.
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: SPACING.lg,
  },
  formCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.card,
    padding: SPACING.lg,
    ...SHADOW.md,
    borderWidth: 1,
    borderColor: COLORS.grey100,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.grey50,
    borderRadius: RADIUS.input,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
  },
  inputActive: {
    borderColor: COLORS.primaryLight,
    backgroundColor: COLORS.white,
  },
  inputIcon: {
    marginRight: SPACING.sm,
  },
  inputField: {
    flex: 1,
    height: 50,
    fontSize: FONT.base,
    color: COLORS.textPrimary,
  },
  btnDisabled: {
    backgroundColor: COLORS.grey300,
    opacity: 0.8,
  },
  tipBox: {
    flexDirection: "row",
    backgroundColor: COLORS.infoBg,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    marginTop: SPACING.xl,
    alignItems: "center",
    gap: 10,
  },
  tipText: {
    flex: 1,
    fontSize: FONT.sm,
    color: COLORS.info,
    lineHeight: FONT.sm * FONT.snug,
  },
});
