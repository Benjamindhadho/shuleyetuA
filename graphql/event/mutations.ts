import { gql } from "@apollo/client";

export const CREATE_EVENT = gql`
  mutation CreateEvent($data: EventCreateInput!) {
    createEvent(data: $data) {
      ... on EventType {
        id
        title
        description
        startDatetime
        endDatetime
        createdAt
        updatedAt
      }
    }
  }
`;
