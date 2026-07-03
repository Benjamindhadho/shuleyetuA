import { useQuery } from "@apollo/client/react";
import { GET_EXAMS } from "@/graphql/exam/queries";

export function useExams() {
  const { data, loading, error, refetch } = useQuery(GET_EXAMS);

  return {
    exams: data?.examsClassTeacher || [],
    loading,
    error,
    refetch,
  };
}
