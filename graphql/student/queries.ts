import { gql } from "@apollo/client";

export const GET_STUDENTS_BY_CLASS = gql`
  query GetStudents($schoolId: ID!, $gradeId: ID!) {
    students(
      filters: {
        school: { pk: $schoolId }
        grade: { pk: $gradeId }
      }
    ) {
      admissionNumber
      firstName
      lastName
      surname
    }
  }
`;




export const GET_STUDENTS = gql`
  query GetStudents {
    students {
      id
      admissionNumber
      firstName
      lastName
      surname
      grade {
        name
      }
    }
  }
`;




export const GET_MY_CHILD = gql`
  query MyChild {
    myChild {
	  id
      firstName
      lastName
      surname
      admissionNumber
      grade {
        name
      }
      school {
        name
        address
        phone
      }
    }
  }
`;


export const GET_STUDENT = gql`
  query GetStudent($id: ID!) {
    student(id: $id) {
      id
      firstName
      lastName
      surname
      admissionNumber
      grade {
        name
      }
      school {
        name
        phone
      }
    }
  }
`;

export const DELETE_STUDENT = gql`
  mutation DeleteStudent($id: ID!) {
    deleteStudent(data: { id: $id }) {
      __typename
      ... on StudentType {
        id
      }
      ... on OperationInfo {
        messages {
          message
        }
      }
    }
  }
`;



export const SEARCH_STUDENTS = gql`
  query SearchStudents($query: String!, $grade: String) {
    searchStudents(query: $query, grade: $grade) {
      id
      firstName
      lastName
      surname
      admissionNumber
      grade {
		id
		name
	  }
    }
  }
`;
