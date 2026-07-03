import { gql } from "@apollo/client";



export const CREATE_TEACHER = gql`
  mutation CreateTeacher($data: TeacherCreateInput!) {
    createTeacher(data: $data) {
      ... on TeacherType {
        id
        name
        tscNumber
      }
    }
  }
`;

export const CREATE_CLASS_TEACHER = gql`
  mutation CreateClassTeacher($data: ClassTeacherCreateInput!) {
    createClassTeacher(data: $data) {
      id
      teacher {
        id
        name
      }
      grade {
        id
        name
      }
    }
  }
`;


export const GET_TEACHERS = gql`
  query GetTeachers {
    listTeachers {
      id
      name
    }
  }
`;

export const GET_GRADES = gql`
  query GetGrades {
    grades {
      id
      name
    }
  }
`;
