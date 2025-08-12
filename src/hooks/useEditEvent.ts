import { useEventsStore } from "@/context/providers/EventsProvider";
import { ChangeEvent, useState } from "react";

const initial = {
  title: "",
  description: "",
  date: null,
  budget: "",
};

interface UseEditEventProps {
  close?: () => void;
  initialState?: any;
  teamId: string | null;
}

export default function useEditEvent({
  close,
  initialState,
  teamId
}: UseEditEventProps) {
  const events = useEventsStore((state) => state);

  // Define a single state object for form fields
  const [formState, setFormState] = useState({ ...initial, ...initialState });

  // Function to handle form changes
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormState((prev: any) => ({ ...prev, [name]: value }));
  };

  // Function to handle date change separately
  const handleDateChange = (date: any) => {
    setFormState((prev: any) => ({ ...prev, date }));
  };

  // Submit function that clears all inputs
  const handleSubmit = async (newState?: any) => {
    if (!teamId) {
      console.error("No team selected");
      return;
    }

    try {
      const eventData = {
        ...formState,
        id: crypto.randomUUID(),
        team_id: teamId
      };

      events.addEvent(eventData);

      const response = await fetch("/api/event-plans", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(eventData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error);
      }

      const data = await response.json();
      setFormState(newState || initial);
      close?.();
    } catch (error) {
      console.error("Error inserting event:", error);
      // Handle the error appropriately (e.g., show an error message to the user)
    }
  };

  const clear = () => {
    setFormState(initial);
  };

  return {
    events,
    formState,
    setFormState,
    handleInputChange,
    handleDateChange,
    handleSubmit,
    clear,
  };
}
