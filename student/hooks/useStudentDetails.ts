import { Alert } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useQuery } from "@apollo/client/react";
import { useDeleteStudent } from "@/student/hooks/useDeleteStudent";
import { GET_STUDENT } from "@/graphql/student/queries";

export function useStudentDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const { data, loading, error } = useQuery(GET_STUDENT, { variables: { id } });

  const { deleteStudent, loading: deleting } = useDeleteStudent({
    onSuccess: () => router.back(),
  });

  const handleDelete = () => {
    Alert.alert(
      "Delete Student",
      "Are you sure you want to delete this student?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: () => deleteStudent(id) },
      ]
    );
  };

  const handleEdit = () => {
    router.push({ pathname: "/student/edit/[id]", params: { id } });
  };

  return {
    student: data?.student,
    loading,
    error,
    deleting,
    handleEdit,
    handleDelete,
  };
}
