
import { ConnectAccountsHeader, ConnectAccountsSubtitle, ErrorMessage, PaymentDetailItem, PaymentOptionCard, PaymentOptionDetails, PaymentOptionsGrid, PaymentOptionTitle, SkipButton } from "../common";
import { OnboardingStep } from "./ProgressSteps";

interface OnboardingPaymentMethodStepProps {
  setStep: React.Dispatch<React.SetStateAction<OnboardingStep>>;
  errorMessage: string | null;
  handleChange: any;
  selectedPaymentMethod: string | undefined;
  setSelectedPaymentMethod: (method: string) => void;
}


export default function OnboardingPaymentMethodStep({
  errorMessage,
  selectedPaymentMethod,
  setSelectedPaymentMethod,
  setStep,
}: OnboardingPaymentMethodStepProps) {

  const handleSelectPaymentMethod = (method: string) => {
    setSelectedPaymentMethod(method);
    errorMessage;
  };

  const handleSkip = (event: React.MouseEvent<HTMLButtonElement>) => {
    setStep(OnboardingStep.APPROVAL_SCREEN);
  };

  return (
    <>
        <SkipButton onClick={handleSkip}>SKIP</SkipButton>
    
    <ConnectAccountsHeader>
                  How would you like to get paid?
                </ConnectAccountsHeader>
                <ConnectAccountsSubtitle>
                  Nysus needs your account info for compliance as well as ensuring
                  your payments
                </ConnectAccountsSubtitle>
                {errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}
    
                <PaymentOptionsGrid>
                  <PaymentOptionCard
                    selected={selectedPaymentMethod === "direct"}
                    onClick={() => handleSelectPaymentMethod("direct")}
                  >
                    <PaymentOptionTitle>Direct</PaymentOptionTitle>
                    <PaymentOptionDetails>
                      <PaymentDetailItem>
                        Visa or Mastercard debit required
                      </PaymentDetailItem>
                      <PaymentDetailItem>30 minutes or less</PaymentDetailItem>
                      <PaymentDetailItem>
                        1.5% fee (maximum $15 USD)
                      </PaymentDetailItem>
                    </PaymentOptionDetails>
                  </PaymentOptionCard>
    
                  <PaymentOptionCard
                    selected={selectedPaymentMethod === "bank_account"}
                    onClick={() => handleSelectPaymentMethod("bank_account")}
                  >
                    <PaymentOptionTitle>Bank Account</PaymentOptionTitle>
                    <PaymentOptionDetails>
                      <PaymentDetailItem>3-5 business days</PaymentDetailItem>
                      <PaymentDetailItem>No fees</PaymentDetailItem>
                    </PaymentOptionDetails>
                  </PaymentOptionCard>
    
                  <PaymentOptionCard
                    selected={selectedPaymentMethod === "stripe_connect"}
                    onClick={() => handleSelectPaymentMethod("stripe_connect")}
                  >
                    <PaymentOptionTitle>Stripe Connect</PaymentOptionTitle>
                    <PaymentOptionDetails>
                      <PaymentDetailItem>1-2 Business Days</PaymentDetailItem>
                      <PaymentDetailItem>No fees</PaymentDetailItem>
                    </PaymentOptionDetails>
                  </PaymentOptionCard>
                </PaymentOptionsGrid>
              </>
        );
  
}


