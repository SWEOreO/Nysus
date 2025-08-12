import { useEventsStore } from "@/context/providers/EventsProvider";
import { EventPreview } from "@/types";
import { useParams } from "next/navigation";

const useCurrentEvent = (): EventPreview => {
  const store = useEventsStore((state) => state);
  const params = useParams();
  const slug = params?.slug;

  const filteredEvent = store.events.filter(({ id }) => id + "" === slug)[0];

  const budget = filteredEvent?.budget;
  const completed = filteredEvent?.completed;
  const date = filteredEvent?.date;
  const description = filteredEvent?.description;
  const title = filteredEvent?.title;
  const id = filteredEvent?.id;
  const links = filteredEvent?.links;
  const documents = filteredEvent?.documents;
  const expenses = filteredEvent?.expenses;

  // lol i dont need to do this i can just return the event
  return {
    budget,
    completed,
    date,
    description,
    title,
    id,
    links,
    documents,
    expenses,
  };
};

export default useCurrentEvent;
