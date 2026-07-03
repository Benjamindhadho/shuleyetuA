import { gql } from "@apollo/client";
import {  useQuery } from "@apollo/client/react";

const GET_STUDENTS = gql`
  query StudentsByGrade($gradeId: Int!) {
    studentsByGrade(gradeId: $gradeId) {
      id
      name
    }
  }
`;

export const useStudentsByGrade = (gradeId: number) => {
  const { data, loading, error } = useQuery(GET_STUDENTS, {
    variables: { gradeId },
    skip: !gradeId,
  });

  return {
    students: data?.studentsByGrade || [],
    loading,
    error,
  };
};
