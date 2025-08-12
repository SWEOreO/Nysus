import OnboardingApproveStep from "./OnboardingApproveStep";
import OnboardingArtistOnlySetupStep from "./OnboardingArtistSetupStep";
import OnboardingBookerOnlySetupStep from "./OnboardingBookerOnlySetupStep";
import OnboardingMixedRoleSetupStep from "./OnboardingMixedRoleSetupStep";
import OnboardingPayoutMethodStep from "./OnboardingPaymentMethodStep";
import OnboardingRoleSelectionStep from "./OnboardingRoleSelectionStep";

interface ProgressStepsProps {
  step: string | number;
  setStep: React.Dispatch<React.SetStateAction<OnboardingStep>>;
  selectedRoles: string[];
  setSelectedRoles: React.Dispatch<React.SetStateAction<string[]>>;
  errorMessage: string | null; 
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  profileImage: string | null;
  setProfileImage: (image: string | null) => void;
  selectedPaymentMethod: string | undefined;
  setSelectedPaymentMethod?: (method: string) => void;
  handleStart?: () => void;
}

export enum OnboardingStep {
   ROLE_SELECTION = 1,
   BOOKER_ONLY_SETUP,
   PAYOUT_METHOD,
   APPROVAL_SCREEN,
   ARTIST_ONLY_SETUP,
   MIXED_ROLE_SETUP,
 }

export default function ProgressSteps({ step, setStep,selectedRoles, setSelectedRoles, handleChange, errorMessage, profileImage, setProfileImage, selectedPaymentMethod, setSelectedPaymentMethod,}: ProgressStepsProps) {


  switch (step) {
    case OnboardingStep.ROLE_SELECTION:
      return (
        <OnboardingRoleSelectionStep
          selectedRoles={selectedRoles}
          setSelectedRoles={setSelectedRoles}
          errorMessage={errorMessage}
        />
      );
    case OnboardingStep.BOOKER_ONLY_SETUP:
      return <OnboardingBookerOnlySetupStep
        selectedRoles={selectedRoles}
        errorMessage={errorMessage}
        formData={FormData}
        handleChange={handleChange}
        profileImage={profileImage}
        setProfileImage={setProfileImage}
    />
    
    case OnboardingStep.ARTIST_ONLY_SETUP:
      return <OnboardingArtistOnlySetupStep
        selectedRoles={selectedRoles}
        errorMessage={errorMessage}
        formData={FormData}
        handleChange={handleChange}
        profileImage={profileImage}
        setProfileImage={setProfileImage}
    />
    case OnboardingStep.MIXED_ROLE_SETUP:
      return <OnboardingMixedRoleSetupStep
        selectedRoles={selectedRoles}
        errorMessage={errorMessage}
        formData={FormData}
        handleChange={handleChange}
        profileImage={profileImage}
        setProfileImage={setProfileImage}
      />;

    case OnboardingStep.PAYOUT_METHOD:
      return <OnboardingPayoutMethodStep
        selectedPaymentMethod={selectedPaymentMethod}
        setSelectedPaymentMethod={setSelectedPaymentMethod ?? (() => { })}
        errorMessage={null}
        handleChange={undefined} 
        setStep={setStep}
      />;

    case OnboardingStep.APPROVAL_SCREEN:
      return <OnboardingApproveStep 
        errorMessage={errorMessage} 
      />;

    default:
      return null;
  }

}