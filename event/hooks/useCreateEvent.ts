import { useMutation } from "@apollo/client/react";
import { CREATE_EVENT } from "@/graphql/event/mutations";

interface CreateEventInput {
  title: string;
  startDatetime: string;
  endDatetime: string;
  description?: string;
}

export function useCreateEvent() {
  const [mutate, { loading, error, data }] = useMutation(CREATE_EVENT);

  const createEvent = async (payload: CreateEventInput) => {
    const res = await mutate({
      variables: {
        data: payload,
      },
    });

    return res.data?.createEvent;
  };

  return {
    createEvent,
    loading,
    error,
    data,
  };
}
