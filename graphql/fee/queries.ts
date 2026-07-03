// graphql/fees/queries.ts
import { gql } from "@apollo/client";

export const GET_FEES_FOR_STUDENT = gql`
  query FeesForStudent($studentId: Int!) {
    feesForStudent(studentId: $studentId) {
      id
      amountTotal
      amountPaid
      balance
      status
      updatedAt
    }
  }
`;


export const GET_SCHOOL = gql`
  query GetSchool {
    mySchool {
      name
      address
      phone
      knecCode
    }
  }
`;

export const GET_STUDENTS = gql`
  query GetStudents {
    allStudents {
      id
      admissionNumber
      firstName
      lastName
      surname
    }
  }
`;

export const GET_FEE_STRUCTURES = gql`
  query GetFeeStructures {
    feeStructures {
      id
      term
      amount
      dueDate
    }
  }
`;
