import { toast } from "react-toastify";
import { create } from "zustand";

interface EventForm {
  id?: string;
  title: string;
  venue: string;
  venue_location: string | null;
  date: string;
  time: string;
  end_date?: string;
  description: string;
  ticket_price: string;
  quantity_available: number;
  image_url: string;
  url_slug: string;
  is_visible: boolean;
  organizer_id?: string;
  stripe_payment_link?: string;
  stripe_link?: string;
  sales_ended: boolean;
  ticket_sale_notes?: string;
  currency: string;

  // Artist Information
  artist_name: string;
  artist_instagram?: string;
  artist_spotify?: string;
  artist_soundcloud?: string;
  artist_youtube?: string;

  // Additional Event Details
  age_warning?: string;
  line_up?: Array<{
    title: string;
    instagram?: string;
    link?: string;
    image?: string;
  }>;
  sounds?: Array<{
    title: string;
    instagram?: string;
    link?: string;
    image?: string;
  }>;
  team_id: string;
}

const initialFormState: EventForm = {
  id: undefined,
  title: "",
  venue: "",
  venue_location: "",
  date: "",
  time: "",
  end_date: "",
  description: "",
  ticket_price: "0",
  quantity_available: 0,
  image_url: "",
  url_slug: "",
  is_visible: false,
  sales_ended: false,
  artist_name: "",
  line_up: [],
  sounds: [],
  currency: "USD",
  team_id: "",
};

interface EventStore {
  formData: EventForm;
  isSubmitting: boolean;
  errors: Partial<Record<keyof EventForm, string>>;
  events: EventForm[];
  selectedEvent: EventForm | null;

  // Actions
  setField: (field: keyof EventForm, value: any) => void;
  setImage: (file: File) => void;
  addLineUpMember: (member: NonNullable<EventForm["line_up"]>[number]) => void;
  removeLineUpMember: (index: number) => void;
  addSound: (sound: NonNullable<EventForm["sounds"]>[number]) => void;
  removeSound: (index: number) => void;
  resetForm: () => void;
  submitEvent: (teamId: string) => Promise<void>;
  fetchEvents: (teamId: string) => Promise<void>;
  selectEvent: (event: EventForm | null) => void;
  updateEvent: (id: string) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
}

export const useEventStore = create<EventStore>((set, get) => ({
  formData: initialFormState,
  isSubmitting: false,
  errors: {},
  events: [],
  selectedEvent: null,

  setField: (field, value) => {
    set((state) => ({
      formData: {
        ...state.formData,
        [field]: value,
      },
    }));
  },

  setImage: async (file: File) => {
    try {
      // TODO: Implement image upload to storage
      set((state) => ({
        formData: {
          ...state.formData,
          image_url: "temporaryUrl",
        },
      }));
    } catch (error: any) {
      set((state) => ({
        errors: {
          ...state.errors,
          image_url: "Failed to upload image",
        },
      }));
    }
  },

  addLineUpMember: (member) => {
    set((state) => ({
      formData: {
        ...state.formData,
        line_up: [...(state.formData.line_up || []), member],
      },
    }));
  },

  removeLineUpMember: (index) => {
    set((state) => ({
      formData: {
        ...state.formData,
        line_up: state.formData.line_up?.filter((_, i) => i !== index),
      },
    }));
  },

  addSound: (sound) => {
    set((state) => ({
      formData: {
        ...state.formData,
        sounds: [...(state.formData.sounds || []), sound],
      },
    }));
  },

  removeSound: (index) => {
    set((state) => ({
      formData: {
        ...state.formData,
        sounds: state.formData.sounds?.filter((_, i) => i !== index),
      },
    }));
  },

  resetForm: () => {
    set({
      formData: initialFormState,
      errors: {},
    });
  },

  submitEvent: async (teamId: string) => {
    set({ isSubmitting: true });
    try {
      const response = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...get().formData, team_id: teamId }),
      });

      if (!response.ok) throw new Error("Failed to create event");
      const { data: newEvent } = await response.json();

      // Create Stripe payment link
      const stripeResponse = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event: newEvent }),
      });

      if (!stripeResponse.ok) {
        toast.warning("Event created but failed to create Stripe payment link");
      }

      set({ isSubmitting: false });
      return newEvent;
    } catch (error) {
      console.error("Error creating event:", error);
      set({ isSubmitting: false });
      throw error;
    }
  },

  fetchEvents: async (teamId: string) => {
    if (!teamId) return;

    try {
      const response = await fetch(`/api/events?team_id=${teamId}`);
      if (!response.ok) throw new Error("Failed to fetch events");
      const { data } = await response.json();
      set({ events: data });
    } catch (error) {
      toast.error("Failed to fetch events");
      console.error("Error fetching events:", error);
    }
  },

  selectEvent: (event) => {
    if (event) {
      set({
        selectedEvent: event,
        formData: {
          ...event,
          venue: event.venue,
        },
      });
    } else {
      set({
        selectedEvent: null,
        formData: initialFormState,
      });
    }
  },

  updateEvent: async (id: string) => {
    if (!id) {
      throw new Error("Event ID is required for updates");
    }

    set({ isSubmitting: true });
    try {
      const response = await fetch("/api/events", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id,
          ...get().formData,
          venue: get().formData.venue,
        }),
      });

      if (!response.ok) throw new Error("Failed to update event");
      const { data: updatedEvent } = await response.json();

      // Update Stripe payment link if needed
      if (
        updatedEvent.ticket_price !== get().formData.ticket_price ||
        updatedEvent.currency !== get().formData.currency
      ) {
        const stripeResponse = await fetch("/api/create-checkout-session", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ event: updatedEvent }),
        });

        if (!stripeResponse.ok) {
          toast.warning(
            "Event updated but failed to update Stripe payment link",
          );
        }
      }

      set({ isSubmitting: false });
      return updatedEvent;
    } catch (error) {
      console.error("Error updating event:", error);
      set({ isSubmitting: false });
      throw error;
    }
  },

  deleteEvent: async (id: string) => {
    if (!id) {
      throw new Error("Event ID is required for deletion");
    }

    try {
      const response = await fetch("/api/events", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      if (!response.ok) throw new Error("Failed to delete event");

      // Remove the event from the local state
      set((state) => ({
        events: state.events.filter((event) => event.id !== id),
        selectedEvent: null,
        formData: initialFormState,
      }));
    } catch (error) {
      console.error("Error deleting event:", error);
      throw error;
    }
  },
}));
