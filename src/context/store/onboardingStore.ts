import { ProfileType } from "@/actions/profileActions";
import { create } from "zustand";

export interface OnboardingForm {
  firstName: string;
  lastName: string;
  email: string;
  companyName: string;
  jobTitle: string;
  location: string;
  phoneNumber: string;
  instagramHandle: string;
  profilePhoto: File | null;
  bio: string;
}

export interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  companyName?: string;
  phoneNumber?: string;
  profilePhoto?: string;
  bio?: string;
}

export interface OnboardingStore {
  form: OnboardingForm;
  errors: FormErrors;
  setField: (field: keyof OnboardingForm, value: string | File | null) => void;
  validateField: (field: keyof OnboardingForm) => void;
  validateForm: () => boolean;
  resetForm: () => void;
  populateFromProfile: (profile: ProfileType | null) => void;
}

const initialState: OnboardingForm = {
  firstName: "",
  lastName: "",
  email: "",
  companyName: "",
  jobTitle: "",
  location: "",
  phoneNumber: "",
  instagramHandle: "",
  profilePhoto: null,
  bio: "",
};

// Create a single store instance outside of any function
export const useOnboardingStore = create<OnboardingStore>((set, get) => ({
  form: initialState,
  errors: {},
  setField: (field, value) =>
    set((state) => ({
      form: {
        ...state.form,
        [field]: value,
      },
      errors: {
        ...state.errors,
        [field]: undefined,
      },
    })),
  validateField: (field) => {
    const { form } = get();
    const errors: FormErrors = {};

    switch (field) {
      case "firstName":
        if (!form.firstName.trim()) {
          errors.firstName = "First name is required";
        }
        break;
      case "lastName":
        if (!form.lastName.trim()) {
          errors.lastName = "Last name is required";
        }
        break;
      case "email":
        if (!form.email.trim()) {
          errors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
          errors.email = "Please enter a valid email address";
        }
        break;
      case "companyName":
        if (!form.companyName.trim()) {
          errors.companyName = "Company name is required";
        }
        break;
      case "phoneNumber":
        if (!form.phoneNumber.trim()) {
          errors.phoneNumber = "Phone number is required";
        } else if (!/^\+?[\d\s-]{10,}$/.test(form.phoneNumber)) {
          errors.phoneNumber = "Please enter a valid phone number";
        }
        break;
      case "bio":
        if (form.bio.length > 240) {
          errors.bio = "Bio must be less than 240 characters";
        }
        break;
    }

    set((state) => ({
      errors: { ...state.errors, ...errors },
    }));
  },
  validateForm: () => {
    const requiredFields: (keyof OnboardingForm)[] = [
      "firstName",
      "lastName",
      "email",
      "companyName",
      "phoneNumber",
    ];

    // Clear all previous errors first
    set({ errors: {} });

    // Validate all required fields
    requiredFields.forEach((field) => get().validateField(field));

    // Also validate bio if it has content
    if (get().form.bio) {
      get().validateField("bio");
    }

    // Check for any validation errors
    return Object.keys(get().errors).length === 0;
  },
  resetForm: () => set({ form: initialState, errors: {} }),

  // Add a method to populate form with profile data
  populateFromProfile: (profile: ProfileType | null) => {
    if (!profile) return;

    set((state) => ({
      form: {
        ...state.form,
        firstName: profile.first_name || state.form.firstName,
        lastName: profile.last_name || state.form.lastName,
        email: profile.email || state.form.email,
        companyName: profile.company_name || state.form.companyName,
        jobTitle: profile.job_title || state.form.jobTitle,
        location: profile.location || state.form.location,
        phoneNumber: profile.phone_number || state.form.phoneNumber,
        instagramHandle: profile.instagram_handle || state.form.instagramHandle,
        bio: profile.bio || state.form.bio,
      },
    }));
  },
}));
