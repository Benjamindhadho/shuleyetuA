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



export const CREATE_TEACHER = gql`
  mutation CreateTeacher($data: TeacherCreateInput!) {
    createTeacher(data: $data) {
      id
      name
      tscNumber
      user {
        email
      }
    }
  }
`;



export const GET_TEACHER = gql`
  query GetTeacher($teacherId: ID!) {
    getTeacher(teacherId: $teacherId) {
      id
      name
      tscNumber
      school {
        name
      }
    }
  }
`;


export const GET_TEACHER_DASHBOARD = gql`
  query GetTeacherDashboard($teacherId: ID!) {
    getTeacher(teacherId: $teacherId) {
      id
      name
      tscNumber
      assignments {
        id
        subject {
          id
          name
        }
        grade {
          id
        }
      }
    }
  }
`;
