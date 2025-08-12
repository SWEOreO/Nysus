import { useCallback } from "react";
import { OnboardingStep } from "../steps/ProgressSteps";

interface UseOnboardingHandlersParams {
  step: OnboardingStep;
  setStep: (step: OnboardingStep) => void;
  selectedRoles: string[];
  formData: any;
  setFormData: (value: any) => void;
  setErrorMessage: (msg: string | null) => void;
  selectedPaymentMethod?: string;
}

export function useOnboardingHandlers({
  step,
  setStep,
  selectedRoles,
  formData,
  setFormData, 
  setErrorMessage,
  selectedPaymentMethod,
}: UseOnboardingHandlersParams) {
  const handleNext = useCallback(() => {
    const isArtist = selectedRoles.includes("artist");
    const isBooker = selectedRoles.includes("booker");

    switch (step) {
      case OnboardingStep.ROLE_SELECTION:
        if (selectedRoles.length === 0) {
          setErrorMessage("Please select at least one role to continue.");
          return;
        }
        setErrorMessage(null);
        if (isBooker && !isArtist) setStep(OnboardingStep.BOOKER_ONLY_SETUP);
        else if (isArtist && !isBooker) setStep(OnboardingStep.ARTIST_ONLY_SETUP);
        else if (isArtist && isBooker) setStep(OnboardingStep.MIXED_ROLE_SETUP);
        break;

      case OnboardingStep.BOOKER_ONLY_SETUP: {
        const { firstName, lastName, username, email, companyName } = formData;
        if (![firstName, lastName, username, email, companyName].every(f => f.trim())) {
          setErrorMessage("Please fill out all required fields.");
          return;
        }
        setErrorMessage(null);
        setStep(OnboardingStep.PAYOUT_METHOD);
        break;
      }

      case OnboardingStep.ARTIST_ONLY_SETUP: {
        const { firstName, lastName, username, email, talent } = formData;
        if (![firstName, lastName, username, email, talent].every(f => f.trim())) {
          setErrorMessage("Please fill out all required fields.");
          return;
        }
        setErrorMessage(null);
        setStep(OnboardingStep.PAYOUT_METHOD);
        break;
      }

      case OnboardingStep.MIXED_ROLE_SETUP: {
        const { firstName, lastName, username, email, companyName, talent } = formData;
        if (![firstName, lastName, username, email, companyName, talent].every(f => f.trim())) {
          setErrorMessage("Please fill out all required fields.");
          return;
        }
        setErrorMessage(null);
        setStep(OnboardingStep.PAYOUT_METHOD);
        break;
      }

      case OnboardingStep.PAYOUT_METHOD:
        if (!selectedPaymentMethod) {
          setErrorMessage("Please select a payout method to continue.");
          return;
        }
        setErrorMessage(null);
        setStep(OnboardingStep.APPROVAL_SCREEN);
        break;
    }
  }, [step, selectedRoles, formData, setStep, selectedPaymentMethod]);

  const handleBack = useCallback(() => {
    setErrorMessage(null);

    switch (step) {
      case OnboardingStep.PAYOUT_METHOD: {
        const isArtist = selectedRoles.includes("artist");
        const isBooker = selectedRoles.includes("booker");

        if (isArtist && isBooker) setStep(OnboardingStep.MIXED_ROLE_SETUP);
        else if (isArtist) setStep(OnboardingStep.ARTIST_ONLY_SETUP);
        else if (isBooker) setStep(OnboardingStep.BOOKER_ONLY_SETUP);
        break;
      }

      case OnboardingStep.BOOKER_ONLY_SETUP:
      case OnboardingStep.ARTIST_ONLY_SETUP:
      case OnboardingStep.MIXED_ROLE_SETUP:
        setStep(OnboardingStep.ROLE_SELECTION);
        break;
    }
  }, [step, selectedRoles, setStep]);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setFormData((prev: any) => ({ ...prev, [name]: value }));
    },
    [setFormData]
  );

  return { handleNext, handleBack, handleChange };
}
