import { gql } from "@apollo/client";

export const SEARCH_SCHOOLS = gql`
  query SearchSchools($search: String!) {
    schools(search: $search) {
      id
      name
    }
  }
`;

export const SEARCH_STUDENTS = gql`
  query SearchStudents($query: String!, $school: String) {
    searchStudents(query: $query, school: $school) {
      id
      name
    }
  }
`;
