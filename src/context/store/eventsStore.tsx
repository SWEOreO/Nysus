"use client";
import { EventLink, EventPreview, expenseFormState, Note } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type EventState = EventPreview;

export interface EventStore {
  events: EventState[];
  addEvent: (newEvent: EventState) => void;
  removeEvent: (eventId: string) => void;
  editEvent: (event: EventState) => void;
  addLinkToEvent: (eventId: string, newLink: string, linkId: string) => void;
  addExpenseToEvent: (eventId: string, newExpense: expenseFormState) => void;
  deleteExpenseFromEvent: (eventId: string, expenseId: string) => void;
  updateEventLink: (
    eventId: string,
    linkId: string,
    newEvent: EventLink,
  ) => void;
  deleteEventLink: (eventId: string, linkId: string) => void;
  addDocumentToEvent: (
    eventId: string,
    newDocument: string,
    docId: string,
  ) => void;
  updateEventDocument: (
    eventId: string,
    linkId: string,
    newDoc: EventLink,
  ) => void;

  deleteEventDocument: (eventId: string, linkId: string) => void;

  addNoteToEvent: (eventId: string, newNote: Note) => void;
  updateEventNote: (eventId: string, noteId: string, updatedNote: Note) => void;
  deleteEventNote: (eventId: string, noteId: string) => void;
  setAllEvents: (events: EventState[]) => void;
  setEventLinks: (eventId: string, links: EventLink[]) => void;
  setEventDocuments: (eventId: string, documents: EventLink[]) => void;
  setEventExpenses: (eventId: string, expenses: expenseFormState[]) => void;
  updateExpense: (id: string, expense: Omit<expenseFormState, "id">) => void;
}

export const createEventsStore = (init = { events: [] }) => {
  return create(
    persist<EventStore>(
      (set, get) => ({
        ...init,
        addEvent: (newEvent) =>
          set({
            events: [
              {
                id: newEvent.id,
                title: newEvent.title,
                description: newEvent.description,
                date: newEvent.date,
                budget: newEvent.budget,
                documents: newEvent.documents || [],
                notes: newEvent.notes || [],
                files: newEvent.files || [],
                links: newEvent.links || [],
                expenses: newEvent.expenses || [],
              },
              ...get().events,
            ],
          }),
        removeEvent: (eventId) =>
          set({
            events: get().events.filter((event) => event.id !== eventId),
          }),
        editEvent: (updatedEvent: EventState) =>
          set({
            events: get().events.map((event) =>
              event.id === updatedEvent.id
                ? { ...event, ...updatedEvent }
                : event,
            ),
          }),
        addLinkToEvent: (eventId, newLink, linkId) =>
          set({
            events: get().events.map((event) =>
              event.id === eventId
                ? {
                    ...event,
                    links: [
                      {
                        url: newLink,
                        id: linkId,
                      },
                      ...(event?.links ?? []),
                    ],
                  }
                : event,
            ),
          }),
        updateEventLink: (
          eventId: string,
          linkId: string,
          updatedLink: EventLink,
        ) =>
          set({
            events: get().events.map((event) =>
              event.id === eventId
                ? {
                    ...event,
                    links: event.links?.map((link) =>
                      link.id === linkId ? { ...link, ...updatedLink } : link,
                    ),
                  }
                : event,
            ),
          }),
        deleteEventLink: (eventId: string, linkId: string) => {
          const events = get().events;
          const newEvents = events.map((event) =>
            event.id === eventId
              ? {
                  ...event,
                  links: event.links?.filter((link) => link.id !== linkId),
                }
              : event,
          );

          set({
            events: newEvents,
          });
        },
        addDocumentToEvent: (
          eventId: string,
          newDocument: string,
          docId: string,
        ) =>
          set({
            events: get().events.map((event) =>
              event.id === eventId
                ? {
                    ...event,
                    documents: [
                      {
                        url: newDocument,
                        id: docId,
                      },
                      ...(event.documents ?? []),
                    ],
                  }
                : event,
            ),
          }),
        updateEventDocument: (
          eventId: string,
          docId: string,
          newDocument: EventLink,
        ) =>
          set({
            events: get().events.map((event) =>
              event.id === eventId
                ? {
                    ...event,
                    documents: event.documents?.map((doc) =>
                      doc.id === docId ? newDocument : doc,
                    ),
                  }
                : event,
            ),
          }),
        deleteEventDocument: (eventId: string, docId: string) => {
          const events = get().events;
          set({
            events: events.map((event) =>
              event.id === eventId
                ? {
                    ...event,
                    documents: event.documents?.filter(
                      (doc) => doc.id !== docId,
                    ),
                  }
                : event,
            ),
          });
        },

        addExpenseToEvent: (eventId: string, newExpense: expenseFormState) => {
          const events = get().events;
          set({
            events: events.map((event) =>
              event.id === eventId
                ? {
                    ...event,
                    expenses: [...(event.expenses || []), newExpense],
                  }
                : event,
            ),
          });
        },
        deleteExpenseFromEvent: (eventId: string, expenseId: string) => {
          const events = get().events;
          set({
            events: events.map((event) =>
              event.id === eventId
                ? {
                    ...event,
                    expenses: event.expenses?.filter(
                      (expense) => expense.id !== expenseId,
                    ),
                  }
                : event,
            ),
          });
        },

        // Note management functions
        addNoteToEvent: (eventId: string, newNote: Note) =>
          set({
            events: get().events.map((event) =>
              event.id === eventId
                ? {
                    ...event,
                    notes: [newNote, ...(event.notes ?? [])],
                  }
                : event,
            ),
          }),
        updateEventNote: (eventId: string, noteId: string, updatedNote: Note) =>
          set({
            events: get().events.map((event) =>
              event.id === eventId
                ? {
                    ...event,
                    notes: event.notes?.map((note) =>
                      note.id === noteId ? updatedNote : note,
                    ),
                  }
                : event,
            ),
          }),
        deleteEventNote: (eventId: string, noteId: string) => {
          const events = get().events;
          const updatedEvents = events.map((event) =>
            event.id === eventId
              ? {
                  ...event,
                  notes: event.notes?.filter((note) => note.id !== noteId),
                }
              : event,
          );

          // If there are no notes left after deletion, add a default note
          // const eventsWithDefaultNote = updatedEvents.map((event) =>
          //   event.notes?.length === 0
          //     ? { ...event, notes: [{ id: Date.now(), content: "New Note" }] }
          //     : event
          // );

          set({
            events: updatedEvents,
          });
        },

        setAllEvents: (events: EventState[]) => set({ events }),
        reset: () => set({ events: [] }),
        setEventLinks: (eventId: string, links: EventLink[]) =>
          set({
            events: get().events.map((event) =>
              event.id === eventId ? { ...event, links } : event,
            ),
          }),
        setEventDocuments: (eventId: string, documents: EventLink[]) =>
          set({
            events: get().events.map((event) =>
              event.id === eventId ? { ...event, documents } : event,
            ),
          }),
        setEventExpenses: (eventId: string, expenses: expenseFormState[]) =>
          set({
            events: get().events.map((event) =>
              event.id === eventId ? { ...event, expenses } : event,
            ),
          }),
        updateExpense: (id: string, expense: Omit<expenseFormState, "id">) => {
          const events = get().events;
          set({
            events: events.map((event) => {
              // Find the expense in this event
              const hasExpense = event.expenses?.some((exp) => exp.id === id);
              if (!hasExpense) return event;

              return {
                ...event,
                expenses: event.expenses?.map((exp) =>
                  exp.id === id
                    ? { ...expense, id } // Fix: spread the new expense data and keep the id
                    : exp,
                ),
              };
            }),
          });
        },
      }),

      {
        name: "events-storage", // unique name for localStorage key
      },
    ),
  );
};
