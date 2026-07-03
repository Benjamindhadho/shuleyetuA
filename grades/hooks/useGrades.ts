import { gql} from "@apollo/client";
import { useQuery } from "@apollo/client/react";

const GRADES_QUERY = gql`
  query MyQuery {
    grades {
      id
      name
    }
  }
`;

export function useGrades() {
  const { data, loading, error } = useQuery(GRADES_QUERY);

  return {
    grades: data?.grades || [],
    loading,
    error,
  };
}
