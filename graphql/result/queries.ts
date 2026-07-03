import { gql } from "@apollo/client";

export const GET_STUDENT_RESULTS = gql`
  query GetStudentResults($studentId: Int!) {
    getStudentResults(studentId: $studentId) {
      id

      results {
        id
        rubric
        score

        subject {
          id
          name
        }
      }

      exam {
        id
        academicYear
        examType
        term
        title
      }
    }
  }
`;


