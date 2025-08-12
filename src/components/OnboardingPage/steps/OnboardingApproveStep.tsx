"use client";
import { useRouter } from "next/navigation";
import { ApprovedCheckmark, ApprovedContainer, ApprovedTitle, StartButton } from "../common";

interface OnboardingApproveStepProps {
  errorMessage: string | null;
}


export default function OnboardingApproveStep({
  errorMessage,
}: OnboardingApproveStepProps) {
  const router = useRouter();

  const handleStart = () => {
    router.push("/dio");
  };

  return (
    <>
    <ApprovedContainer>
                <ApprovedTitle>Approved!</ApprovedTitle>
                <ApprovedCheckmark>
                  <img src="/images/done-outline.png" alt="Approved" />
                </ApprovedCheckmark>
                <StartButton onClick={handleStart}>START</StartButton>
              </ApprovedContainer>
    </>
  );
  
}
