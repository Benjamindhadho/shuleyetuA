import { gql } from "@apollo/client";

export const GET_CLASS_TEACHER = gql`
  query GetClassTeacher {
    classTeacher {
      teacher {
        id
        name
        tscNumber
      }
      grade {
        name
      }
    }
  }
`;



export const GET_MY_STUDENTS = gql`
  query MyStudents {
    myStudents {
      id
      admissionNumber
      firstName
      lastName
      surname
    }
  }
`;


export const GET_MY_CLASS_TEACHER = gql`
  query MyQuery {
    meClassTeacher {
      grade {
        id
        name
      }
      teacher {
        id
        name
        tscNumber
      }
    }
  }
`;
