import { gql } from "@apollo/client";

export const GET_MY_SCHOOL_ADMIN = gql`
  query MySchoolAdmin {
    mySchoolAdmin {
      id
      name
      knecCode
      address
      phone
    }
  }
`;

export const GET_TEACHERS = gql`
  query ListTeachers {
    listTeachers {
      name
      tscNumber
    }
  }
`;

export const GET_STUDENTS = gql`
  query AllStudents {
    allStudents {
      id
      firstName
      lastName
      surname
      admissionNumber
      grade {
        name
      }
    }
  }
`;
