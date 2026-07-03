import { useLazyQuery } from "@apollo/client/react";
import { SEARCH_STUDENTS } from "@/graphql/search/queries";

export const useStudentSearch = () => {
  const [searchStudents, { data, loading, error }] = useLazyQuery(
    SEARCH_STUDENTS,
    {
      fetchPolicy: "network-only",
    }
  );

  const handleSearch = (query: string, school?: string) => {
    if (!query.trim()) return;

    searchStudents({
      variables: {
        query,
        school,
      },
    });
  };

  return {
    students: data?.searchStudents || [],
    loading,
    error,
    handleSearch,
  };
};
