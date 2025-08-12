import { defaultTab, TabOption, tabs } from "@/components/EventPage/constants";
import { toastSettings } from "@/constants";
import { useEventsStore } from "@/context/providers/EventsProvider";
import { expenseFormState } from "@/types/types";
import { debounce } from "lodash";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function useEventPage({
  slug,
  setDatePickerOpen,
  setFadeOpened,
}: {
  slug: string;
  setDatePickerOpen?: (b: boolean) => void;
  setFadeOpened?: (b: boolean) => void;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const store = useEventsStore((state) => state);

  //very useful here
  //initial tab might not even be needed.
  const tabParam = searchParams.get("tab") as TabOption | null;
  const [selectedTab, setSelectedTab] = useState<TabOption>(defaultTab);
  const [linkText, setLinkText] = useState("");
  const [docText, setDocText] = useState("");
  const filteredEvent = store.events.filter(({ id }) => id + "" === slug)[0];
  const budget = filteredEvent?.budget;
  const completed = filteredEvent?.completed;
  const date = filteredEvent?.date;
  const description = filteredEvent?.description;
  const title = filteredEvent?.title;
  const eventId = filteredEvent?.id;
  const links = filteredEvent?.links;
  const documents = filteredEvent?.documents;
  const expenses = filteredEvent?.expenses;
  const cover_photo_url = filteredEvent?.cover_photo_url;

  const [expenseToEdit, setExpenseToEdit] = useState<
    expenseFormState | undefined
  >();

  useEffect(() => {
    if (tabParam && tabs.includes(tabParam)) {
      setSelectedTab(tabParam);
    }
  }, [tabParam]);

  const handleTabChange = (value: any) => {
    setSelectedTab(value);
    // Update the URL with the new tab
    const newSearchParams = new URLSearchParams();
    newSearchParams.set("tab", value);
    router.replace(`${pathname}?${newSearchParams.toString()}`);
  };

  const updateEventField = useCallback(
    debounce(async (id: string, field: string, value: string) => {
      try {
        const response = await fetch("/api/event-plans", {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ id, [field]: value }),
        });

        if (!response.ok) {
          throw new Error(`Failed to update event ${field}`);
        }

        toast.success(`Event ${field} updated successfully`, toastSettings);
      } catch (error) {
        console.error(`Error updating event ${field}:`, error);
        toast.error(
          `Failed to update event ${field}. Please try again.`,
          toastSettings,
        );
      }
    }, 1000),
    [],
  );

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      store.editEvent({ ...filteredEvent, [name]: value || "" });

      updateEventField(eventId, name, value);
    },
    [filteredEvent, store, eventId, updateEventField],
  );

  // Update date change handler
  const handleDateChange = (date: Date) => {
    store.editEvent({ ...filteredEvent, date });
    setDatePickerOpen?.(false);
    // todo: find a better way to do this
    updateEventField(eventId, "date", date.toISOString());
  };

  const handleAddLink = async () => {
    if (linkText.trim() !== "") {
      const newLink = linkText.trim();
      const linkId = crypto.randomUUID();

      // Optimistically update local state
      store.addLinkToEvent(eventId, newLink, linkId);
      setLinkText(""); // Reset input field
      const toastId = toast("Link added", {
        ...toastSettings,
        autoClose: 2000,
      });

      try {
        const response = await fetch("/api/event-plans/links", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            eventId: eventId,
            url: newLink,
            linkId: linkId,
          }),
        });

        if (!response.ok) {
          throw new Error("Failed to add link");
        }

        // If successful, update toast
        toast.update(toastId, {
          render: "Link saved successfully!",
          type: "success",
        });
      } catch (error: any) {
        console.error("Error adding link:", error);
        // Revert local state
        store.deleteEventLink(eventId, linkId);

        toast.update(toastId, {
          render: `Failed to add link. ${error?.error} Please try again.`,
          type: "error",
          autoClose: 5000,
        });
      }
    }
  };

  const handleAddDoc = async () => {
    const trimmed = docText.trim();
    const docId = crypto.randomUUID();
    if (trimmed) {
      // Optimistically update local state
      store.addDocumentToEvent(eventId, trimmed, docId);
      setDocText(""); // Reset input field

      const toastId = toast("Doc added successfully!", {
        ...toastSettings,
        autoClose: 2000,
      });

      try {
        const response = await fetch("/api/event-plans/documents", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            eventId: eventId,
            url: trimmed,
            docId: docId,
          }),
        });

        if (!response.ok) {
          throw new Error("Failed to add document");
        }

        toast.update(toastId, {
          render: "Document saved successfully!",
          type: "success",
        });
      } catch (error) {
        console.error("Error adding document:", error);
        store.deleteEventDocument(eventId, docId);
        toast.update(toastId, {
          render: "Failed to add document. Please try again.",
          type: "error",

          autoClose: 5000,
        });
      }
    }
  };

  const handleAddExpense = async (expense: Omit<expenseFormState, "id">) => {
    const expenseId = crypto.randomUUID();
    const newExpense: expenseFormState = {
      ...expense,
      id: expenseId,
    };

    // Optimistically update local state
    store.addExpenseToEvent(eventId, newExpense);
    setFadeOpened?.(false);

    const toastId = toast("Expense added", {
      ...toastSettings,
      autoClose: 2000,
    });

    try {
      const response = await fetch("/api/event-plans/expenses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          eventId: eventId,
          expense: newExpense,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to add expense");
      }

      toast.update(toastId, {
        render: "Expense saved successfully!",
        type: "success",
      });
    } catch (error) {
      console.error("Error adding expense:", error);
      // Revert local state
      store.deleteExpenseFromEvent(eventId, expenseId);
      toast.update(toastId, {
        render: "Failed to add expense. Please try again.",
        type: "error",
        autoClose: 5000,
      });
    }
  };

  const handleDeleteExpense = async (expenseId: string) => {
    try {
      // Optimistically update local state
      store.deleteExpenseFromEvent(eventId, expenseId);

      const response = await fetch(`/api/event-plans/expenses`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: expenseId }),
      });

      if (!response.ok) {
        throw new Error("Failed to delete expense");
      }
      toast.success("Expense deleted successfully", toastSettings);
    } catch (error) {
      console.error("Error deleting expense:", error);
      toast.error("Failed to delete expense. Please try again.", toastSettings);
    }
  };

  const handleEditExpense = (expense: expenseFormState) => {
    setExpenseToEdit(expense);
    setFadeOpened?.(true);
  };

  const handleUpdateExpense = async (
    id: string,
    expense: Omit<expenseFormState, "id">,
  ) => {
    const toastId = toast("Updating expense...", {
      ...toastSettings,
      autoClose: 2000,
    });

    try {
      const response = await fetch("/api/event-plans/expenses", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, expense }),
      });

      if (!response.ok) throw new Error("Failed to update expense");

      store.updateExpense(id, expense);
      setFadeOpened?.(false);
      setExpenseToEdit(undefined);

      toast.update(toastId, {
        render: "Expense updated successfully!",
        type: "success",
      });
    } catch (error) {
      console.error("Error updating expense:", error);
      toast.update(toastId, {
        render: "Failed to update expense. Please try again.",
        type: "error",
        autoClose: 5000,
      });
    }
  };

  return {
    store,
    selectedTab,
    setSelectedTab,
    handleTabChange,
    handleAddDoc,
    handleAddExpense,
    handleDeleteExpense,
    handleAddLink,
    handleDateChange,
    handleInputChange,
    linkText,
    setLinkText,
    docText,
    setDocText,
    filteredEvent: {
      budget,
      completed,
      date,
      description,
      title,
      eventId,
      links,
      documents,
      expenses,
      cover_photo_url,
    },
    handleEditExpense,
    handleUpdateExpense,
    expenseToEdit,
    setExpenseToEdit,
  };
}
