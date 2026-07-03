import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

const CREATE_EXAM = gql`
  mutation CreateExam($data: ExamCreateInput!) {
    createExam(data: $data) {
      id
      examType
      term
      academicYear
      title
    }
  }
`;

type CreateExamInput = {
  examType: string;
  term: string;
  academicYear: string;
  gradeId: number;
  title?: string;
};

type CreatedExam = {
  id: number;
  examType: string;
  term: string;
  academicYear: string;
  title: string;
};

export const useCreateExam = () => {
  const [mutate, { loading, error }] = useMutation(CREATE_EXAM);

  const createExam = async (input: CreateExamInput): Promise<CreatedExam | null> => {
    const { data } = await mutate({ variables: { data: input } });
    return data?.createExam ?? null;
  };

  return { createExam, loading, error };
};
