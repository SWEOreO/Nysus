"use client";
import {
  BottomRightButtonWrapper,
  ButtonRow,
  NavButton,
  NextButton,
} from "../common";
import { OnboardingStep } from "../steps/ProgressSteps";

interface OnboardingNavigationButtonsProps {
  step: OnboardingStep;
  selectedRoles: string[];
  selectedPaymentMethod?: string;
  onNext: () => void;
  onBack: () => void;
}

export default function OnboardingNavigationButtons({
  step,
  selectedRoles,
  selectedPaymentMethod,
  onNext,
  onBack,
}: OnboardingNavigationButtonsProps) {
  if (step === OnboardingStep.APPROVAL_SCREEN) return null;

  if (step === OnboardingStep.ROLE_SELECTION) {
    return (
      <BottomRightButtonWrapper>
        <NextButton
          disabled={selectedRoles.length === 0}
          onClick={onNext}
        >
          NEXT →
        </NextButton>
      </BottomRightButtonWrapper>
    );
  }

  return (
    <ButtonRow>
      {step > OnboardingStep.ROLE_SELECTION && (
        <NavButton onClick={onBack}>←</NavButton>
      )}
      <NextButton
        onClick={onNext}
        disabled={
          step === OnboardingStep.PAYOUT_METHOD &&
          !selectedPaymentMethod
        }
      >
        NEXT →
      </NextButton>
    </ButtonRow>
  );
}
