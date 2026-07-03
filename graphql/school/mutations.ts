import { gql } from "@apollo/client";

export const CREATE_SCHOOL = gql`
  mutation CreateSchool($data: SchoolInput!) {
    createSchool(data: $data) {
      ... on SchoolType {
        id
        name
        address
        knecCode
        phone
      }
    }
  }
`;
