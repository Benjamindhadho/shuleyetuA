// app/class-teacher/create.tsx
import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  ScrollView,
  SafeAreaView,
  Platform,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { useQuery } from "@apollo/client/react";

import { GET_TEACHERS, GET_GRADES } from "@/graphql/teacher/mutations";
import { useCreateClassTeacher } from "@/teacher/hooks/useCreateClassTeacher";

export default function CreateClassTeacher() {
  const [teacherId, setTeacherId] = useState("");
  const [gradeId, setGradeId] = useState("");

  const { data: teacherData, loading: tLoading } = useQuery(GET_TEACHERS);
  const { data: gradeData, loading: gLoading } = useQuery(GET_GRADES);

  const { createClassTeacher, loading } = useCreateClassTeacher({
    onSuccess: () => {
      Alert.alert("✅ Success", "Class teacher assigned successfully");
      setTeacherId("");
      setGradeId("");
    },
  });

  const handleSubmit = () => {
    if (!teacherId || !gradeId) {
      Alert.alert("⚠️ Validation", "Please select both teacher and grade");
      return;
    }

    const selectedTeacher = teacherData?.listTeachers?.find(t => t.id === teacherId);
    const selectedGrade = gradeData?.grades?.find(g => g.id === gradeId);

    Alert.alert(
      "Confirm Assignment",
      `Assign ${selectedTeacher?.name || 'teacher'} as class teacher of ${selectedGrade?.name || 'grade'}?`,
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Confirm", 
          onPress: () => createClassTeacher({ teacherId, gradeId }),
          style: "default"
        }
      ]
    );
  };

  if (tLoading || gLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#8B5CF6" />
        <Text style={styles.loadingText}>Loading teachers and grades...</Text>
      </View>
    );
  }

  const selectedTeacher = teacherData?.listTeachers?.find(t => t.id === teacherId);
  const selectedGrade = gradeData?.grades?.find(g => g.id === gradeId);
  const isFormValid = teacherId && gradeId;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {/* Header Section */}
          <View style={styles.header}>
            <View style={styles.iconContainer}>
              <Text style={styles.iconEmoji}>👨‍🏫</Text>
            </View>
            <Text style={styles.title}>Assign Class Teacher</Text>
            <Text style={styles.subtitle}>
              Select a teacher and assign them to a specific grade
            </Text>
          </View>

          {/* Form Section */}
          <View style={styles.formCard}>
            {/* Teacher Selection */}
            <View style={styles.inputGroup}>
              <View style={styles.labelContainer}>
                <Text style={styles.labelIcon}>👤</Text>
                <Text style={styles.label}>Select Teacher</Text>
                <View style={styles.requiredBadge}>
                  <Text style={styles.requiredText}>Required</Text>
                </View>
              </View>
              
              <View style={styles.pickerWrapper}>
                <Picker
                  selectedValue={teacherId}
                  onValueChange={(value) => setTeacherId(value)}
                  style={styles.picker}
                  dropdownIconColor="#8B5CF6"
                >
                  <Picker.Item 
                    label="Select a teacher..." 
                    value="" 
                    color="#94A3B8"
                  />
                  {teacherData?.listTeachers?.map((t) => (
                    <Picker.Item 
                      key={t.id} 
                      label={t.name} 
                      value={t.id}
                      color="#0F172A"
                    />
                  ))}
                </Picker>
              </View>
              
              {selectedTeacher && (
                <View style={styles.selectedBadge}>
                  <Text style={styles.selectedIcon}>✓</Text>
                  <Text style={styles.selectedText}>
                    {selectedTeacher.name}
                  </Text>
                </View>
              )}
            </View>

            {/* Grade Selection */}
            <View style={styles.inputGroup}>
              <View style={styles.labelContainer}>
                <Text style={styles.labelIcon}>📚</Text>
                <Text style={styles.label}>Select Grade</Text>
                <View style={styles.requiredBadge}>
                  <Text style={styles.requiredText}>Required</Text>
                </View>
              </View>
              
              <View style={styles.pickerWrapper}>
                <Picker
                  selectedValue={gradeId}
                  onValueChange={(value) => setGradeId(value)}
                  style={styles.picker}
                  dropdownIconColor="#8B5CF6"
                >
                  <Picker.Item 
                    label="Select a grade..." 
                    value="" 
                    color="#94A3B8"
                  />
                  {gradeData?.grades?.map((g) => (
                    <Picker.Item 
                      key={g.id} 
                      label={g.name} 
                      value={g.id}
                      color="#0F172A"
                    />
                  ))}
                </Picker>
              </View>
              
              {selectedGrade && (
                <View style={styles.selectedBadge}>
                  <Text style={styles.selectedIcon}>✓</Text>
                  <Text style={styles.selectedText}>
                    {selectedGrade.name}
                  </Text>
                </View>
              )}
            </View>

            {/* Assignment Summary */}
            {isFormValid && (
              <View style={styles.summaryContainer}>
                <Text style={styles.summaryTitle}>Assignment Summary</Text>
                <View style={styles.summaryDivider} />
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Teacher</Text>
                  <Text style={styles.summaryValue}>{selectedTeacher?.name}</Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Grade</Text>
                  <Text style={styles.summaryValue}>{selectedGrade?.name}</Text>
                </View>
              </View>
            )}

            {/* Submit Button */}
            <TouchableOpacity
              style={[
                styles.submitButton,
                !isFormValid && styles.submitButtonDisabled,
                loading && styles.submitButtonLoading
              ]}
              onPress={handleSubmit}
              disabled={!isFormValid || loading}
              activeOpacity={0.8}
            >
              {loading ? (
                <View style={styles.loadingButtonContent}>
                  <ActivityIndicator size="small" color="#FFFFFF" />
                  <Text style={styles.submitButtonText}>Assigning...</Text>
                </View>
              ) : (
                <Text style={styles.submitButtonText}>
                  {isFormValid ? 'Assign Class Teacher' : 'Select Both Fields'}
                </Text>
              )}
            </TouchableOpacity>
          </View>

          {/* Info Text */}
          <Text style={styles.infoText}>
            Class teachers are responsible for managing student attendance and academic progress
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
  },
  loadingText: {
    marginTop: 12,
    fontSize: 15,
    color: "#64748B",
    fontWeight: "500",
  },
  header: {
    marginBottom: 28,
    alignItems: "center",
  },
  iconContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#F3E8FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  iconEmoji: {
    fontSize: 36,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#1E293B",
    marginBottom: 8,
    textAlign: "center",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    color: "#64748B",
    fontWeight: "400",
    textAlign: "center",
    paddingHorizontal: 20,
    lineHeight: 20,
  },
  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  inputGroup: {
    marginBottom: 24,
  },
  labelContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  labelIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#334155",
    flex: 1,
  },
  requiredBadge: {
    backgroundColor: "#FEE2E2",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  requiredText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#DC2626",
    textTransform: "uppercase",
  },
  pickerWrapper: {
    backgroundColor: "#F8FAFC",
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: "#E2E8F0",
    overflow: "hidden",
  },
  picker: {
    height: 52,
  },
  selectedBadge: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    paddingHorizontal: 4,
    backgroundColor: "#F0FDF4",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  selectedIcon: {
    fontSize: 14,
    color: "#10B981",
    marginRight: 6,
    fontWeight: "600",
  },
  selectedText: {
    fontSize: 14,
    color: "#059669",
    fontWeight: "500",
  },
  summaryContainer: {
    backgroundColor: "#F8FAFC",
    borderRadius: 16,
    padding: 16,
    marginTop: 8,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  summaryTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#475569",
    marginBottom: 12,
  },
  summaryDivider: {
    height: 1,
    backgroundColor: "#E2E8F0",
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: "#64748B",
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0F172A",
  },
  submitButton: {
    backgroundColor: "#8B5CF6",
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
    shadowColor: "#8B5CF6",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  submitButtonDisabled: {
    backgroundColor: "#C4B5FD",
    shadowOpacity: 0.05,
  },
  submitButtonLoading: {
    backgroundColor: "#A78BFA",
  },
  loadingButtonContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  infoText: {
    fontSize: 12,
    color: "#94A3B8",
    textAlign: "center",
    marginTop: 24,
    paddingHorizontal: 20,
    lineHeight: 18,
  },
});
