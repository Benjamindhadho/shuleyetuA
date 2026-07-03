import { gql } from "@apollo/client";

export const GET_EXAMS = gql`
  query GetExams {
    examsClassTeacher {
      id
      academicYear
      term
      title
      examType
      createdAt
    }
  }
`;
