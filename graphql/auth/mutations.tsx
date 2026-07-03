import { gql } from "@apollo/client";

export const LOGIN = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      email
      userId
    }
  }
`;

export const REGISTER = gql`
  mutation Register($email: String!, $password: String!) {
    register(email: $email, password: $password) {
      email
      userId
    }
  }
`;


export const LOGOUT_MUTATION = gql`
  mutation Logout($refresh: String!) {
    logout(refresh: $refresh) {
      success
    }
  }
`;
