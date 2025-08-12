"use client";
import { Progress, ProgressBar } from "../common";
import { OnboardingStep } from "../steps/ProgressSteps";

interface OnboardingProgressBarProps {
  step: OnboardingStep;
}

const primaryColor = "#0070f3";
const approvedGreen = "#4CAF50";

const getProgressPercentage = (step: number): string => {
  switch (step) {
    case OnboardingStep.ROLE_SELECTION:
      return "25%";
    case OnboardingStep.BOOKER_ONLY_SETUP:
    case OnboardingStep.ARTIST_ONLY_SETUP:
    case OnboardingStep.MIXED_ROLE_SETUP:
      return "50%";
    case OnboardingStep.PAYOUT_METHOD:
      return "75%";
    default:
      return "100%";
  }
};

export default function OnboardingProgressBar({ step }: OnboardingProgressBarProps) {
  return (
    <ProgressBar>
      <Progress
        style={{
          width: getProgressPercentage(step),
          background:
            step === OnboardingStep.APPROVAL_SCREEN
              ? approvedGreen
              : primaryColor,
        }}
      />
    </ProgressBar>
  );
}
