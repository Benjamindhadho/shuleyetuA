import { gql } from "@apollo/client";

export const CREATE_STUDENT = gql`
  mutation CreateStudent($data: StudentInput!) {
    createStudent(data: $data) {
      ... on StudentType {
        id
        admissionNumber
        firstName
        lastName
        surname
      }
    }
  }
`;
