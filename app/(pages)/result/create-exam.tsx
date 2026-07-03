import React, { useState } from "react";
import { View, ScrollView, TouchableOpacity } from "react-native";
import { Text, TextInput, ActivityIndicator } from "react-native-paper";
import { useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { useCreateExam } from "@/result/hooks/useCreateExam";
import SelectorRow from "@/exam/comps/SelectorRow";
import OptionSheet from "@/exam/comps/OptionSheet";
import { styles } from "@/exam/styles";

export default function CreateExamScreen() {
  const router = useRouter();
  const { createExam, loading: submitting } = useCreateExam();

  const [examType, setExamType] = useState("");
  const [term, setTerm] = useState("");
  const [academicYear, setAcademicYear] = useState(String(new Date().getFullYear()));
  const [title, setTitle] = useState("");

  const [examTypeOpen, setExamTypeOpen] = useState(false);
  const [termOpen, setTermOpen] = useState(false);
  const [yearOpen, setYearOpen] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const isValid = !!examType && !!term && !!academicYear;

  const handleSubmit = async () => {
    try {
      await createExam({
        examType,
        term,
        academicYear,
        title,
      });
      router.back();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <SelectorRow
          label="Exam Type"
          placeholder="Select exam type"
          value={examType}
          onPress={() => setExamTypeOpen(true)}
          required
        />

        <SelectorRow
          label="Term"
          placeholder="Select term"
          value={term}
          onPress={() => setTermOpen(true)}
          required
        />

        <SelectorRow
          label="Academic Year"
          placeholder="Select year"
          value={academicYear}
          onPress={() => setYearOpen(true)}
          required
        />

        <TextInput
          mode="outlined"
          label="Optional title"
          value={title}
          onChangeText={setTitle}
        />

        {error && <Text>{error}</Text>}

        <TouchableOpacity
          disabled={!isValid || submitting}
          style={styles.submitBtn}
          onPress={handleSubmit}
        >
          {submitting ? (
            <ActivityIndicator />
          ) : (
            <>
              <MaterialCommunityIcons name="check-circle-outline" size={18} />
              <Text>Create Exam</Text>
            </>
          )}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
