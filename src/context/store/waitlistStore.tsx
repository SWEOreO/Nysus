import { create } from "zustand";

interface WaitlistState {
  // Form fields
  email: string;
  name: string;
  companyName: string;
  companySize: string;
  location: string;
  jobTitle: string;

  // UI states
  isLoading: boolean;
  isSuccess: boolean;
  error: string | null;
  validationErrors: {
    [key: string]: string;
  };

  // Actions
  setField: (field: string, value: string) => void;
  resetForm: () => void;
  validateForm: () => boolean;
  submitWaitlist: () => Promise<void>;

  // Add these new fields
  howDidYouHearAboutUs: string;
  interestedFeatures: string;
  additionalComments: string;

  // Add optional newsletter subscription
  subscribeToNewsletter: boolean;
}

export const useWaitlistStore = create<WaitlistState>((set, get) => ({
  // Initial state
  email: "",
  name: "",
  companyName: "",
  companySize: "",
  location: "",
  jobTitle: "",
  isLoading: false,
  isSuccess: false,
  error: null,
  validationErrors: {},
  howDidYouHearAboutUs: "",
  interestedFeatures: "",
  additionalComments: "",
  subscribeToNewsletter: true,

  // Actions
  setField: (field, value) => {
    set({
      [field]: value,
      validationErrors: {
        ...get().validationErrors,
        [field]: "", // Clear validation error when field is updated
      },
    });
  },

  resetForm: () =>
    set({
      email: "",
      name: "",
      companyName: "",
      companySize: "",
      location: "",
      jobTitle: "",
      isLoading: false,
      isSuccess: false,
      error: null,
      validationErrors: {},
      howDidYouHearAboutUs: "",
      interestedFeatures: "",
      additionalComments: "",
      subscribeToNewsletter: true,
    }),

  validateForm: () => {
    const state = get();
    const errors: { [key: string]: string } = {};

    // Email validation
    if (!state.email) {
      errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email)) {
      errors.email = "Invalid email format";
    }

    // Name validation
    if (!state.name.trim()) {
      errors.name = "Name is required";
    }

    // Company name validation
    if (!state.companyName.trim()) {
      errors.companyName = "Company name is required";
    }

    // Company size validation
    if (!state.companySize) {
      errors.companySize = "Company size is required";
    }

    set({ validationErrors: errors });
    return Object.keys(errors).length === 0;
  },

  submitWaitlist: async () => {
    const state = get();

    // Validate before submission
    if (!state.validateForm()) {
      return;
    }

    try {
      set({ isLoading: true, error: null });

      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: state.email,
          name: state.name,
          companyName: state.companyName,
          companySize: state.companySize,
          location: state.location,
          jobTitle: state.jobTitle,
          howDidYouHearAboutUs: state.howDidYouHearAboutUs,
          interestedFeatures: state.interestedFeatures,
          additionalComments: state.additionalComments,
          subscribeToNewsletter: state.subscribeToNewsletter,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to join waitlist");
      }

      set({ isSuccess: true, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Something went wrong",
        isLoading: false,
        isSuccess: false,
      });
    }
  },
}));

// Add these constants
export const REFERRAL_SOURCES = [
  "Google",
  "Social Media",
  "Friend/Colleague",
  "Blog/Article",
  "Other",
] as const;

export const FEATURE_OPTIONS = [
  "Feature A",
  "Feature B",
  "Feature C",
  "Feature D",
] as const;
