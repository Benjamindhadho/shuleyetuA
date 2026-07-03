import { gql } from "@apollo/client";

export const CREATE_PARENT = gql`
  mutation CreateParent($data: ParentCreateInput!) {
    createParent(data: $data) {
      ... on ParentType {
        id
        name
        phone
      }
    }
  }
`;
