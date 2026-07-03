import { gql } from "@apollo/client";

export const CREATE_STUDENT_FEES_BULK = gql`
  mutation CreateStudentFeesBulk($data: BulkStudentFeeCreateInput!) {
    createStudentFeesBulk(data: $data) {
      amountTotal
      balance
    }
  }
`;


export const UPDATE_STUDENT_FEE = gql`
  mutation UpdateStudentFee($data: StudentFeeUpdateInput!) {
    updateStudentFee(data: $data) {
      id
      amountTotal
      amountPaid
      balance
      status
      updatedAt
    }
  }
`;
