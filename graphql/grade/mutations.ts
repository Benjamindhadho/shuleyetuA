import { gql } from "@apollo/client";

export const CREATE_GRADE = gql`
  mutation CreateGrade($data: GradeInput!) {
    createGrade(data: $data) {
      ... on GradeType {
        id
        name
      }
    }
  }
`;
