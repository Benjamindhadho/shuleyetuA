import { gql } from "@apollo/client";

export const GET_EVENTS = gql`
  query GetEvents {
    event {
      id
      title
      description
      startDatetime
      endDatetime
      createdAt
      updatedAt
      school {
        id
        name
      }
    }
  }
`;
