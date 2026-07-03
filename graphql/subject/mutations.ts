import { gql } from "@apollo/client";


const CREATE_SUBJECT = gql`
  mutation CreateSubject($input: SubjectInput!) {
    createSubject(input: $input) {
      id
      name
    }
  }
`;
