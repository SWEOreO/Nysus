
import { Textarea } from "@/booking/components/ui/textarea";
import InputField from "../../InputField";
import { ErrorMessage, Form, FormHeader, OverlayText, PlusIcon, ProfileImageCircle, ProfileImageWrapper } from "../common";

interface OnboardingMixedRoleSetupStepProps {
  selectedRoles: string[];
  errorMessage: string | null;
  formData: any;
  handleChange: any;
  profileImage: any;
  setProfileImage: any;
}

export default function OnboardingMixedRoleSetupStep({
  selectedRoles,
  errorMessage,
  formData,
  handleChange,
  profileImage,
  setProfileImage,
}: OnboardingMixedRoleSetupStepProps) {

  return (
    <>
    <FormHeader>
              Hello{" "}
              {selectedRoles.includes("artist") &&
              selectedRoles.includes("booker")
                ? "Beautiful Soul"
                : null}{" "}
              🍷
            </FormHeader>
            <ProfileImageWrapper>
              <ProfileImageCircle
                style={{
                  backgroundImage: `url("${profileImage || "/images/nysus icon dark.png"}")`,
                }}
                onClick={() =>
                  document.getElementById("profile-upload")?.click()
                }
              >
                {!profileImage && (
                  <OverlayText>Upload an image (Optional)</OverlayText>
                )}
              </ProfileImageCircle>
              <PlusIcon>+</PlusIcon>
              <input
                id="profile-upload"
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      setProfileImage(reader.result as string);
                    };
                    reader.readAsDataURL(file);
                  }
                }}
              />
            </ProfileImageWrapper>
            {errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}
            <Form>
              <InputField
                name="firstName"
                placeholder="First name"
                value={formData.firstName}
                onChange={handleChange}
              />
              <InputField
                name="lastName"
                placeholder="Last name"
                value={formData.lastName}
                onChange={handleChange}
              />
              <InputField
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleChange}
              />
              <InputField
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
              />
              <InputField
                name="companyName"
                placeholder="Company Name"
                value={formData.companyName}
                onChange={handleChange}
              />
              <InputField
                name="talent"
                placeholder="Talent"
                value={formData.talent}
                onChange={handleChange}
              />
              <Textarea
                name="talentDescription"
                placeholder="Describe your talent or yourself (Optional)"
                value={formData.description}
                onChange={handleChange}
              />
            </Form>
          </>
        );
  
}
