import { gql } from "@apollo/client";

export const GET_RESULT = gql`
  query GetResult($id: Int!) {
    result(id: $id) {
      academicYear
      rubric
      score
      term
    }
  }
`;

export const GET_STUDENT_FEE = gql`
  query GetStudentFee($id: Int!) {
    studentFee(id: $id) {
      amountTotal
      amountPaid
      balance
      status
    }
  }
`;



export const GET_PARENTS = gql`
  query GetParents($schoolId: Int!) {
    getParents(schoolId: $schoolId) {
      id
      name
      phone
    }
  }
`;
