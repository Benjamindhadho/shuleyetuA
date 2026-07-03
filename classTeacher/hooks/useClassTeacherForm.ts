import { useState } from "react";
import { Alert } from "react-native";
import { useQuery } from "@apollo/client/react";

import { GET_TEACHERS, GET_GRADES } from "@/graphql/teacher/mutations";
import { useCreateClassTeacher } from "@/teacher/hooks/useCreateClassTeacher";

export function useClassTeacherForm() {
  const [teacherId, setTeacherId] = useState("");
  const [gradeId, setGradeId] = useState("");

  const { data: teacherData, loading: teacherLoading } = useQuery(GET_TEACHERS);
  const { data: gradeData, loading: gradeLoading } = useQuery(GET_GRADES);

  const { createClassTeacher, loading: submitting } = useCreateClassTeacher({
    onSuccess: () => {
      Alert.alert("Success", "Class teacher assigned successfully");
      setTeacherId("");
      setGradeId("");
    },
  });

  const teachers = teacherData?.listTeachers ?? [];
  const grades = gradeData?.grades ?? [];

  const selectedTeacher = teachers.find((t: any) => t.id === teacherId) ?? null;
  const selectedGrade = grades.find((g: any) => g.id === gradeId) ?? null;

  const isLoading = teacherLoading || gradeLoading;
  const isFormValid = Boolean(teacherId && gradeId);

  const handleSubmit = () => {
    if (!isFormValid) {
      Alert.alert("Validation", "Please select both a teacher and a grade");
      return;
    }

    Alert.alert(
      "Confirm Assignment",
      `Assign ${selectedTeacher?.name} as class teacher of ${selectedGrade?.name}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Confirm",
          style: "default",
          onPress: () => createClassTeacher({ teacherId, gradeId }),
        },
      ]
    );
  };

  return {
    // State
    teacherId,
    gradeId,
    setTeacherId,
    setGradeId,
    // Data
    teachers,
    grades,
    selectedTeacher,
    selectedGrade,
    // Flags
    isLoading,
    isFormValid,
    submitting,
    // Actions
    handleSubmit,
  };
}
