"use client";
import { useState } from "react";
import {
  Container,
  Content,
  Logo,
  TopBar
} from "./common";
import { useOnboardingHandlers } from "./components/OnboardingHandlers";
import OnboardingNavigationButtons from "./components/OnboardingNavigationButtons";
import OnboardingProgressBar from "./components/OnboardingProgressBar";
import ProgressSteps, { OnboardingStep } from "./steps/ProgressSteps";

const logoUrl = "/images/Emblem-N.png";

export default function OnboardingPage() {
  const [step, setStep] = useState(OnboardingStep.ROLE_SELECTION);
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<
    string | undefined
  >(undefined);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    companyName: "",
    talent: "",
    description: "",
  });

  const { handleNext, handleBack, handleChange } = useOnboardingHandlers({
    step,
    setStep,
    selectedRoles,
    formData,
    setFormData,
    setErrorMessage,
    selectedPaymentMethod,
  });


  return (
    <Container>
      <TopBar>
        <Logo src={logoUrl} alt="Logo" />
      </TopBar>
      <Content>
      <ProgressSteps
          step={step}
          setStep={setStep}
          selectedRoles={selectedRoles}
          setSelectedRoles={setSelectedRoles}
          errorMessage={errorMessage}
          handleChange={handleChange}
          profileImage={profileImage}
          setProfileImage={setProfileImage}
          selectedPaymentMethod={selectedPaymentMethod}
          setSelectedPaymentMethod={setSelectedPaymentMethod}
        />

        <OnboardingNavigationButtons
          step={step}
          selectedRoles={selectedRoles}
          selectedPaymentMethod={selectedPaymentMethod}
          onNext={handleNext}
          onBack={handleBack}
        />
      </Content>
      
      <OnboardingProgressBar step={step} />
    </Container>
  );
}
