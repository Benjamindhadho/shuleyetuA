import { gql } from "@apollo/client";

export const GRADES_QUERY = gql`
  query GradesQuery {
    grades {
      id
      name
    }
  }
`;
