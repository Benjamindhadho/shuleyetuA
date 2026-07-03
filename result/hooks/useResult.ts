import { gql } from "@apollo/client";

export const GET_RESULTS = gql`
  query GetStudentResults($studentId: Int!) {
    getStudentResults(studentId: $studentId) {
      id
      academicYear
      term
      results {
        id
        rubric
        score
        subject {
          id
          name
        }
      }
    }
  }
`;
