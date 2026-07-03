import { useQuery } from "@apollo/client/react";
import {
  GET_SCHOOL,
  GET_STUDENTS,
  GET_FEE_STRUCTURES,
} from "@/graphql/fee/queries";

export const useSchool = () => {
  return useQuery(GET_SCHOOL, {
    fetchPolicy: "cache-first",
  });
};

export const useStudents = () => {
  return useQuery(GET_STUDENTS, {
    fetchPolicy: "cache-first",
  });
};

export const useFeeStructures = () => {
  return useQuery(GET_FEE_STRUCTURES, {
    fetchPolicy: "cache-first",
  });
};



