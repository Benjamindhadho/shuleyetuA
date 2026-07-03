import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

const EXAMS_BY_GRADE = gql`
  query ExamsByGrade($gradeId: Int!) {
    examsByGrade(gradeId: $gradeId) {
      id
      examType
      term
      title
      academicYear
      createdAt
    }
  }
`;

export type Exam = {
  id: number;
  examType: string;
  term: string;
  title: string;
  academicYear: string;
  createdAt: string;
};

export const useExamsByGrade = (gradeId: number) => {
  const { data, loading, error, refetch } = useQuery(EXAMS_BY_GRADE, {
    variables: { gradeId },
    skip: !gradeId,
  });

  return {
    exams: (data?.examsByGrade ?? []) as Exam[],
    loading,
    error,
    refetch,
  };
};
