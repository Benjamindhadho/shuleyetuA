import { gql } from "@apollo/client";

export const CREATE_RESULT = gql`
  mutation CreateResult($data: ResultCreateInput!) {
    createResult(data: $data) {
      academicYear
      rubric
      score
      term
    }
  }
`;



