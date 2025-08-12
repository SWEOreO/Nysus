"use client";
import { ProfileType, updateUserProfile } from "@/actions/profileActions";
import InputField from "@/components/InputField/InputField";
import { toastSettings } from "@/constants";
import {
  OnboardingForm,
  useOnboardingStore,
} from "@/context/store/onboardingStore";
import { Button, Flex, H2 } from "@/styles";
import { colors } from "@/styles/colors";
import { borderRadius, transitionCss } from "@/styles/constants";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import styled from "styled-components";

interface EditProfileModalProps {
  profileData: ProfileType;
  isOpen: boolean;
  onClose: () => void;
  onProfileUpdated: (updatedProfile: ProfileType) => void;
}

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
`;

const ModalContent = styled.div`
  background: #18191c;
  color: ${colors.white};
  border-radius: ${borderRadius}px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  padding: 24px;
  width: 90%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;

  ${transitionCss}
`;

const CloseButton = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  background: transparent;
  border: none;
  color: ${colors.appGreyText};
  font-size: 24px;
  cursor: pointer;

  &:hover {
    color: ${colors.white};
  }
`;

const EditProfileModal: React.FC<EditProfileModalProps> = ({
  profileData,
  isOpen,
  onClose,
  onProfileUpdated,
}) => {
  const { form, setField, errors, validateForm, populateFromProfile } =
    useOnboardingStore();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && profileData) {
      populateFromProfile(profileData);
    }
  }, [isOpen, profileData, populateFromProfile]);

  const handleSetField = (
    field: keyof OnboardingForm,
    value: string | File | null,
  ) => {
    setField(field, value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const valid = validateForm();

    if (valid) {
      try {
        setLoading(true);

        // Create profile update object
        const profileUpdate: Partial<ProfileType> = {
          first_name: form.firstName,
          last_name: form.lastName,
          company_name: form.companyName,
          job_title: form.jobTitle,
          location: form.location,
          instagram_handle: form.instagramHandle?.replace("@", ""),
          bio: form.bio,
        };

        // Update profile using server action
        const updatedProfile = await updateUserProfile(profileUpdate);

        if (updatedProfile) {
          toast.success("Profile updated successfully");
          onProfileUpdated(updatedProfile);
          onClose();
        } else {
          toast.error("Failed to update profile");
        }
      } catch (error) {
        toast.error("Error updating profile");
        console.error(error);
      } finally {
        setLoading(false);
      }
    } else {
      toast("Please fix the errors in the form", {
        ...toastSettings,
        type: "error",
        autoClose: 2000,
      });
    }
  };

  if (!isOpen) return null;

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={onClose}>×</CloseButton>

        <H2 style={{ marginBottom: 24 }}>Edit Profile</H2>

        <Flex style={{ flexDirection: "column", gap: 16 }}>
          <Flex style={{ gap: 12 }}>
            <InputField
              label="First Name *"
              name="firstName"
              placeholder="Enter your first name"
              value={form.firstName}
              onChange={(e) => handleSetField("firstName", e.target.value)}
              error={errors.firstName}
              required
              style={{ flex: 1 }}
            />
            <InputField
              label="Last Name *"
              name="lastName"
              placeholder="Enter your last name"
              value={form.lastName}
              onChange={(e) => handleSetField("lastName", e.target.value)}
              error={errors.lastName}
              required
              style={{ flex: 1 }}
            />
          </Flex>

          <InputField
            label="Organization Name *"
            name="organization"
            placeholder="Enter your company name"
            value={form.companyName}
            onChange={(e) => handleSetField("companyName", e.target.value)}
            error={errors.companyName}
            required
          />

          <InputField
            label="Job Title"
            name="organization-title"
            placeholder="Enter your job title"
            value={form.jobTitle}
            onChange={(e) => handleSetField("jobTitle", e.target.value)}
          />

          <InputField
            label="Location"
            name="address-level1"
            placeholder="Enter your location"
            value={form.location}
            onChange={(e) => handleSetField("location", e.target.value)}
          />

          <InputField
            label="Instagram Handle"
            placeholder="Enter your Instagram handle"
            value={form.instagramHandle}
            onChange={(e) => handleSetField("instagramHandle", e.target.value)}
          />

          <InputField
            label="Short Bio"
            isTextarea
            placeholder="Tell us a bit about yourself..."
            style={{ minHeight: "100px" }}
            maxLength={120}
            value={form.bio}
            onChange={(e) => handleSetField("bio", e.target.value)}
          />

          <Flex style={{ gap: 12, marginTop: 16, justifyContent: "flex-end" }}>
            <Button
              onClick={onClose}
              style={{ background: colors.darkGrey200 }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              style={{
                background: !loading ? colors.electric : colors.appTransGrey,
              }}
              disabled={loading}
            >
              {loading ? "Updating..." : "Save Changes"}
            </Button>
          </Flex>
        </Flex>
      </ModalContent>
    </ModalOverlay>
  );
};

export default EditProfileModal;
