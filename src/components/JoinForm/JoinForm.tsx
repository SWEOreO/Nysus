"use client";

import { submitJoinForm } from "@/actions/joinFormActions";
import InputField from "@/components/InputField";
import Layout from "@/components/Layouts/HomeLayout";
import Select from "@/components/Select";
import { FormContainer } from "@/components/Waitlist/Waitlist";
import { Button, colors, Flex, fontSizes, H1, P } from "@/styles";
import { InputHTMLAttributes, useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import { toast } from "react-toastify";
import styled from "styled-components";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: ${colors.black};
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0 auto;
  width: 100%;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 12px 0;
`;

const FormSection = styled.div`
  margin: 24px 0;
  border-top: 1px solid ${colors.transWhite};
  padding-top: 16px;

  &:first-child {
    border-top: none;
  }
`;

const SectionTitle = styled(H1)`
  font-size: 24px;
  margin-bottom: 16px;
  color: ${colors.white};
`;

const SELECT_OPTIONS = {
  companySize: [
    { value: "1-10", label: "1-10 employees" },
    { value: "11-50", label: "11-50 employees" },
    { value: "51-200", label: "51-200 employees" },
    { value: "200+", label: "200+ employees" },
  ],
  eventType: [
    { value: "corporate", label: "Corporate Events" },
    { value: "music", label: "Music Events" },
    { value: "wedding", label: "Weddings" },
    { value: "social", label: "Social Events" },
    { value: "other", label: "Other" },
  ],
  eventsPerYear: [
    { value: "1-5", label: "1-5 events" },
    { value: "6-12", label: "6-12 events" },
    { value: "13-24", label: "13-24 events" },
    { value: "25+", label: "25+ events" },
  ],
  attendees: [
    { value: "0-100", label: "0-100 attendees" },
    { value: "101-500", label: "101-500 attendees" },
    { value: "501-1000", label: "501-1000 attendees" },
    { value: "1000+", label: "1000+ attendees" },
  ],
  revenueRange: [
    { value: "0-50k", label: "0-50k USD" },
    { value: "50k-250k", label: "50k-250k USD" },
    { value: "250k-1m", label: "250k-1M USD" },
    { value: "1m+", label: "1M+ USD" },
  ],
  contactMethod: [
    { value: "email", label: "Email" },
    { value: "phone", label: "Phone" },
    { value: "slack", label: "Slack" },
    { value: "whatsapp", label: "WhatsApp" },
  ],
  referralSource: [
    { value: "search", label: "Search Engine" },
    { value: "social", label: "Social Media" },
    { value: "referral", label: "Referral" },
    { value: "other", label: "Other" },
  ],
};

const StyledCheckbox = styled.div<{ checked: boolean; isFocused?: boolean }>`
  display: inline-block;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid
    ${(props) =>
      props.checked || props.isFocused ? colors.blue : colors.white};
  position: relative;
  cursor: pointer;
  margin-right: 12px;
  transition: all 0.2s ease;

  outline-offset: 2px;

  &:after {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: ${colors.blue};
    opacity: ${(props) => (props.checked ? 1 : 0)};
    transition: all 0.2s ease;
  }
`;

const HiddenCheckbox = styled.input.attrs({ type: "checkbox" })`
  position: absolute;
  opacity: 0;
  cursor: pointer;
`;

const CheckboxContainer = styled.label`
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  color: ${colors.white};
`;

interface CustomCheckboxProps {
  checked: boolean;
  onChange: (_: React.ChangeEvent<HTMLInputElement>) => void;
  children?: React.ReactNode;
}

const CustomCheckbox: React.FC<
  CustomCheckboxProps & InputHTMLAttributes<HTMLInputElement>
> = ({ checked, onChange, children, ...props }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <CheckboxContainer>
      <HiddenCheckbox
        checked={checked}
        onChange={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...props}
      />
      <StyledCheckbox checked={checked} isFocused={isFocused} />
      {children}
    </CheckboxContainer>
  );
};

const StyledRadio = styled.div<{ checked: boolean; isFocused?: boolean }>`
  display: inline-block;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid
    ${(props) =>
      props.checked || props.isFocused ? colors.blue : colors.white};
  position: relative;
  cursor: pointer;
  margin-right: 12px;
  transition: all 0.2s ease;
  outline-offset: 2px;

  &:after {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: ${colors.blue};
    opacity: ${(props) => (props.checked ? 1 : 0)};
    transition: all 0.2s ease;
  }
`;

const HiddenRadio = styled.input.attrs({ type: "radio" })`
  position: absolute;
  opacity: 0;
  cursor: pointer;
`;

const RadioContainer = styled.label`
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  color: ${colors.white};
`;

interface CustomRadioProps {
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  value: string;
  name: string;
  children?: React.ReactNode;
}

const CustomRadio: React.FC<CustomRadioProps> = ({
  checked,
  onChange,
  value,
  name,
  children,
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <RadioContainer>
      <HiddenRadio
        checked={checked}
        onChange={onChange}
        value={value}
        name={name}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
      <StyledRadio checked={checked} isFocused={isFocused} />
      {children}
    </RadioContainer>
  );
};

const SelectField = ({
  label,
  id,
  value,
  onChange,
  options,
  required = false,
  placeholder = "Select an option",
}: any) => {
  return (
    <FormGroup>
      <label
        htmlFor={id}
        style={{
          color: colors.white,
          marginBottom: "8px",
          display: "block",
          fontSize: "16px",
        }}
      >
        {label} {required && "*"}
      </label>
      <Select
        id={id}
        value={value}
        onChange={onChange}
        required={required}
        data-value={value}
        style={{
          color: colors.white,
          fontSize: fontSizes.default,
          padding: "12px 16px",
          minHeight: "48px",
          width: "100%",
          appearance: "none",
        }}
      >
        <option
          value=""
          style={{ color: colors.white, fontSize: fontSizes.default }}
        >
          {placeholder}
        </option>
        {options.map((option: any) => (
          <option
            key={option.value}
            value={option.value}
            style={{ fontSize: fontSizes.default }}
          >
            {option.label}
          </option>
        ))}
      </Select>
    </FormGroup>
  );
};

const BackgroundHeader = styled.div`
  flex: 1;
  background: url("/images/onboarding.png");
  background-size: cover;
  background-position: center;
  min-height: 320px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const LogoContainer = styled(Flex)`
  align-items: center;
  justify-content: center;

  img {
    height: 60px;
    object-fit: contain;
  }
`;

export default function JoinForm() {
  const [formData, setFormData] = useState({
    // Contact Information
    email: "",
    firstName: "",
    lastName: "",
    jobTitle: "",

    // Company Profile
    companyName: "",
    companySize: "",

    // Event Footprint
    eventsPerYear: "",
    eventType: "",
    averageAttendees: "",

    // Payments & Revenue
    sellsTickets: "no",
    revenueRange: "",
    paymentProcessor: "",

    // Additional Info
    painPoint: "",
    interestedInBeta: true,
    preferredContact: "email",
    referralSource: "",

    // Marketing
    marketingConsent: false,
  });

  // Add field-specific errors
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const validateField = (name: string, value: string) => {
    // Check for required fields
    const requiredFields = [
      "email",
      "firstName",
      "lastName",
      "companyName",
      "companySize",
    ];

    if (requiredFields.includes(name) && !value) {
      return "This field is required";
    }

    // Email validation
    if (name === "email") {
      if (!value) {
        return "Email is required";
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        return "Please enter a valid email address";
      }
    }

    return "";
  };

  const handleFieldChange = (name: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (typeof value === "string") {
      const error = validateField(name, value);
      setFieldErrors((prev) => ({
        ...prev,
        [name]: error,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    // Validate all required fields
    const newErrors: Record<string, string> = {};
    const requiredFields = [
      "email",
      "firstName",
      "lastName",
      "companyName",
      "companySize",
    ];

    requiredFields.forEach((field) => {
      const error = validateField(
        field,
        formData[field as keyof typeof formData] as string
      );
      if (error) {
        newErrors[field] = error;
      }
    });

    const hasErrors = Object.keys(newErrors).length > 0;
    setFieldErrors(newErrors);

    if (hasErrors) {
      setError("Please fill in all required fields correctly");
      toast.error("Please fill in all required fields correctly");
      setIsSubmitting(false);
      return;
    }

    try {
      await submitJoinForm(formData);
      setSuccess(true);
    } catch (error: any) {
      console.error("Error submitting join form:", error);
      setError("Failed to submit form. Please try again later.");
      toast.error(error?.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <Layout hideLinks>
        <Container>
          <BackgroundHeader>
            <LogoContainer>
              <img src="/images/logo.png" alt="Nysus Logo" />
            </LogoContainer>
          </BackgroundHeader>
          <FormContainer>
            <H1
              style={{
                color: colors.white,
                marginBottom: 24,
                textAlign: "center",
              }}
            >
              Thank You for Joining!
            </H1>
            <P style={{ color: colors.white, textAlign: "center" }}>
              We&apos;ll be in touch soon with next steps.
            </P>
          </FormContainer>
        </Container>
      </Layout>
    );
  }

  return (
    <Layout hideLinks>
      <Container>
        <BackgroundHeader>
          <LogoContainer>
            <img src="/images/logo.png" alt="Nysus Logo" />
          </LogoContainer>
        </BackgroundHeader>

        <FormContainer>
          {error && (
            <P style={{ color: colors.red, marginBottom: 16 }}>{error}</P>
          )}
          <H1 style={{ color: colors.white, marginBottom: 24 }}>
            Join the Nysus Beta Program
          </H1>
          <P style={{ color: colors.white, marginBottom: 48 }}>
            Help shape the future of event booking. Get early access to our
            platform and provide valuable feedback.
          </P>

          <Form onSubmit={handleSubmit}>
            {/* Contact Information */}
            <FormSection>
              <SectionTitle>Contact Information</SectionTitle>
              <FormGroup>
                <InputField
                  label="Email *"
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleFieldChange("email", e.target.value)}
                  required
                  placeholder="name@email.com"
                  error={fieldErrors.email}
                />
              </FormGroup>

              <Flex style={{ gap: 16 }}>
                <FormGroup style={{ flex: 1 }}>
                  <InputField
                    label="First Name *"
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) =>
                      handleFieldChange("firstName", e.target.value)
                    }
                    required
                    placeholder="First name"
                    error={fieldErrors.firstName}
                  />
                </FormGroup>

                <FormGroup style={{ flex: 1 }}>
                  <InputField
                    label="Last Name *"
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) =>
                      handleFieldChange("lastName", e.target.value)
                    }
                    required
                    placeholder="Last name"
                    error={fieldErrors.lastName}
                  />
                </FormGroup>
              </Flex>

              <FormGroup>
                <InputField
                  label="Job Title / Role"
                  id="jobTitle"
                  value={formData.jobTitle}
                  onChange={(e) =>
                    handleFieldChange("jobTitle", e.target.value)
                  }
                  placeholder="Your role in the company"
                  error={fieldErrors.jobTitle}
                />
              </FormGroup>
            </FormSection>

            {/* Company Profile */}
            <FormSection>
              <SectionTitle>Company Profile</SectionTitle>
              <FormGroup>
                <InputField
                  label="Company Name *"
                  id="companyName"
                  value={formData.companyName}
                  onChange={(e) =>
                    handleFieldChange("companyName", e.target.value)
                  }
                  required
                  placeholder="Your company name"
                  error={fieldErrors.companyName}
                />
              </FormGroup>

              <SelectField
                label="Company Size *"
                id="companySize"
                value={formData.companySize}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  handleFieldChange("companySize", e.target.value)
                }
                options={SELECT_OPTIONS.companySize}
                required={true}
                placeholder="Select company size"
                error={fieldErrors.companySize}
              />
            </FormSection>

            {/* Event Footprint */}
            <FormSection>
              <SectionTitle>Event Footprint</SectionTitle>
              <SelectField
                label="Events Per Year"
                id="eventsPerYear"
                value={formData.eventsPerYear}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  handleFieldChange("eventsPerYear", e.target.value)
                }
                options={SELECT_OPTIONS.eventsPerYear}
                placeholder="Select number of events"
                error={fieldErrors.eventsPerYear}
              />

              <SelectField
                label="Typical Event Type"
                id="eventType"
                value={formData.eventType}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  handleFieldChange("eventType", e.target.value)
                }
                options={SELECT_OPTIONS.eventType}
                placeholder="Select event type"
                error={fieldErrors.eventType}
              />
            </FormSection>

            {/* Payments & Revenue */}
            <FormSection>
              <SectionTitle>Payments & Revenue</SectionTitle>
              <FormGroup>
                <label
                  style={{
                    color: colors.white,
                    marginBottom: "8px",
                    display: "block",
                  }}
                >
                  Do you sell tickets or collect payments? *
                </label>
                <Flex style={{ gap: "16px" }}>
                  <CustomRadio
                    name="sellsTickets"
                    value="yes"
                    checked={formData.sellsTickets === "yes"}
                    onChange={(e) =>
                      handleFieldChange("sellsTickets", e.target.value)
                    }
                  >
                    Yes
                  </CustomRadio>
                  <CustomRadio
                    name="sellsTickets"
                    value="no"
                    checked={formData.sellsTickets === "no"}
                    onChange={(e) =>
                      handleFieldChange("sellsTickets", e.target.value)
                    }
                  >
                    No
                  </CustomRadio>
                </Flex>
              </FormGroup>

              {formData.sellsTickets === "yes" && (
                <>
                  <SelectField
                    label="Annual Ticket Revenue Range"
                    id="revenueRange"
                    value={formData.revenueRange}
                    onChange={(e: { target: { value: any } }) =>
                      handleFieldChange("revenueRange", e.target.value)
                    }
                    options={SELECT_OPTIONS.revenueRange}
                    error={fieldErrors.revenueRange}
                  />

                  <FormGroup>
                    <InputField
                      label="Current Payment Processor"
                      id="paymentProcessor"
                      value={formData.paymentProcessor}
                      onChange={(e) =>
                        handleFieldChange("paymentProcessor", e.target.value)
                      }
                      placeholder="e.g., Stripe, Square, PayPal"
                      error={fieldErrors.paymentProcessor}
                    />
                  </FormGroup>
                </>
              )}
            </FormSection>

            {/* Pain Point */}
            <FormSection>
              <SectionTitle>Biggest Pain Point</SectionTitle>
              <FormGroup>
                <InputField
                  label="What's your biggest challenge in booking artists or getting bookings?"
                  id="painPoint"
                  value={formData.painPoint}
                  onChange={(e) =>
                    handleFieldChange("painPoint", e.target.value)
                  }
                  placeholder="Tell us about your biggest challenge (max 200 characters)"
                  maxLength={200}
                  isTextarea
                  error={fieldErrors.painPoint}
                />
              </FormGroup>
            </FormSection>

            {/* Beta Participation */}
            <FormSection>
              <SectionTitle>Beta Participation</SectionTitle>
              <FormGroup>
                <CustomCheckbox
                  checked={formData.interestedInBeta}
                  onChange={(e) =>
                    handleFieldChange("interestedInBeta", e.target.checked)
                  }
                >
                  I&apos;m interested in early-access beta
                </CustomCheckbox>
              </FormGroup>

              {formData.interestedInBeta && (
                <FormGroup>
                  <SelectField
                    label="Preferred Contact Method"
                    id="preferredContact"
                    value={formData.preferredContact}
                    onChange={(e: { target: { value: any } }) =>
                      handleFieldChange("preferredContact", e.target.value)
                    }
                    options={SELECT_OPTIONS.contactMethod}
                    error={fieldErrors.preferredContact}
                  />
                </FormGroup>
              )}
            </FormSection>

            {/* Marketing Consent */}
            <FormSection>
              <FormGroup>
                <CustomCheckbox
                  checked={formData.marketingConsent}
                  onChange={(e) =>
                    handleFieldChange("marketingConsent", e.target.checked)
                  }
                >
                  I agree to receive product updates and launch news
                </CustomCheckbox>
                <P
                  style={{
                    color: colors.darkGrey700,
                    fontSize: "14px",
                    marginTop: "8px",
                  }}
                >
                  By submitting this form, you agree to our{" "}
                  <a href="/privacy-policy" style={{ color: colors.blue }}>
                    Privacy Policy
                  </a>
                </P>
              </FormGroup>
            </FormSection>

            {/* Additional Info / Referral Source */}
            <FormSection>
              <SectionTitle>How did you hear about us?</SectionTitle>
              <SelectField
                label="Referral Source"
                id="referralSource"
                value={formData.referralSource}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  handleFieldChange("referralSource", e.target.value)
                }
                options={SELECT_OPTIONS.referralSource}
                placeholder="Select referral source"
                error={fieldErrors.referralSource}
              />
            </FormSection>

            <Button
              type="submit"
              disabled={isSubmitting}
              style={{
                marginTop: 32,
                fontSize: fontSizes.medium,
                padding: "16px 32px",
                display: "flex",
                alignItems: "center",
                gap: 8,
                justifyContent: "center",
                opacity: isSubmitting ? 0.7 : 1,
                cursor: isSubmitting ? "not-allowed" : "pointer",
              }}
            >
              {isSubmitting ? (
                "Submitting..."
              ) : (
                <>
                  Join the Waitlist <FaArrowRight />
                </>
              )}
            </Button>
          </Form>
        </FormContainer>
      </Container>
    </Layout>
  );
}
