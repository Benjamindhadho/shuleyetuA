import { useQuery } from "@apollo/client/react";
import { GET_EVENTS } from "@/graphql/event/queries";

export function useEvents() {
  const { data, loading, error, refetch } = useQuery(GET_EVENTS);

  return {
    events: data?.event || [],
    loading,
    error,
    refetch,
  };
}
