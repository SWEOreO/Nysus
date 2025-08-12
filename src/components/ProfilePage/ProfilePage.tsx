"use client";
import { changeUsername, ProfileType } from "@/actions/profileActions";

import { useUser } from "@/context/providers/UserProvider";
import {
  Box,
  Button,
  editorPadding,
  FadeOverlay,
  Flex,
  fonts,
  fontSizes,
  fontWeights,
  H1,
  H2,
  NewAppContainer,
  P,
} from "@/styles";
import { colors } from "@/styles/colors";
import { borderRadius, devices, transitionCss } from "@/styles/constants";
import { createClient } from "@/utils/supabase/client";
import { EditFilled } from "@ant-design/icons";
import React, { useState } from "react";
import { FaArrowRight, FaMapMarkerAlt } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { toast } from "react-toastify";
import styled from "styled-components";
import EPKGenerator from "../EPK/EPKGenerator";
import Fade from "../Fade/Fade";
import InputField from "../InputField/InputField";
import EditProfileModal from "./EditProfileModal";

interface ProfilePageProps {
  profileData: ProfileType | null;
}

const maxCardSize = 820;
// New styled components for the profile page
const ProfileCard = styled.div`
  margin: 0 auto;
  //   background: #18191c;
  color: ${colors.white};
  border-radius: ${borderRadius}px;
  // box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  padding: 12px;
  position: relative;

  ${transitionCss}
`;
const Wrapper = styled(Box)`
  margin: 0 auto;
  width: 100%;
  @media ${devices.tablet} {
    max-width: ${maxCardSize}px;
  }
`;

const ProfileCardBackground = styled.div<{ imageUrl?: string }>`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: ${(props) =>
    props.imageUrl ? `url(${props.imageUrl})` : "none"};
  background-size: cover;
  background-position: center;
  filter: blur(10px);
  height: 60%;
  opacity: 0.1;
  z-index: 0;
  @media ${devices.tablet} {
    filter: blur(18px);
    // opacity: 0.1;
    // height: 100%;
  }
`;

const ProfileHeader = styled.div`
  display: flex;
  align-items: center;
  padding: 32px 24px 0px;
  text-align: center;

  flex-direction: column;
  text-align: left;
  gap: 4px;
`;

const ProfileAvatar = styled(Box)`
  width: 250px;
  height: 250px;
  border-radius: 50%;
  border: 1px solid ${colors.fadedGrey};
  overflow: hidden;
  margin-bottom: 16px;
  position: relative;
  cursor: pointer;

  &:hover::after {
    content: "Update";
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(0, 0, 0, 0.6);
    color: white;
    padding: 4px;
    font-size: 12px;
    text-align: center;
  }

  @media ${devices.tablet} {
    margin-bottom: 0;
    // width: 150px;
    // height: 150px;
  }
`;

const ProfileInfo = styled.div`
  flex: 1;
  text-align: center;
`;

const ProfileName = styled(H1)`
  font-size: ${fontSizes.large};
  margin-bottom: 4px;
`;

const ProfileEmail = styled.p`
  color: ${colors.appGreyText};
  margin-bottom: 4px;
`;

const ProfileUsername = styled.p`
  color: ${colors.white};
  margin-bottom: 4px;
  font-weight: ${fontWeights.bold};
`;

const ProfileJobTitle = styled.p`
  color: ${colors.lightGrey800};
  margin-bottom: 4px;
`;

const ProfileDetails = styled(Flex)`
  padding: 8px;
  flex-direction: column;
  gap: 4px;
  text-align: center;
`;

const DetailItem = styled.div`
  margin-bottom: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
`;

const DetailLabel = styled.h3`
  font-size: 14px;
  font-weight: 500;
  color: ${colors.appGreyText};
  margin-bottom: 4px;
`;

const DetailValue = styled.p`
  font-size: 15px;
  color: ${colors.white};
  font-weight: 500;
`;

const ProfileBio = styled.div`
  opacity: 0.6;
`;

const EmptyProfile = styled.div`
  padding: 32px;
  text-align: center;
`;

const ButtonContainer = styled(Flex)`
  margin-top: 12px;
  width: 100%;
  text-align: center;
  justify-content: center;
  gap: 12px;
  flex-direction: column;

  @media ${devices.tablet} {
    flex-direction: row;
  }
`;

const ProfileButton = styled(Button)`
  width: 100%;
  font-size: ${fontSizes.default};
  font-weight: ${fontWeights.bold};
  @media ${devices.tablet} {
    flex: 1 1 auto;
  }
`;

const ProfilePage: React.FC<ProfilePageProps> = ({ profileData }) => {
  console.log({ profileData });
  const [isUploading, setIsUploading] = React.useState(false);
  const { userId } = useUser();
  const [updatedProfile, setUpdatedProfile] =
    React.useState<ProfileType | null>(profileData);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [isEditModalOpen, setIsEditModalOpen] = React.useState(false);
  const [isEPKGeneratorOpen, setIsEPKGeneratorOpen] = React.useState(false);
  const [hasExistingEPK, setHasExistingEPK] = React.useState(false);
  const [epkLoading, setEpkLoading] = React.useState(true);
  const [isUsernameModalOpen, setIsUsernameModalOpen] = useState(false);
  const [newUsername, setNewUsername] = useState("");
  const [isUpdatingUsername, setIsUpdatingUsername] = useState(false);

  // Check if user has an existing EPK
  React.useEffect(() => {
    const checkForExistingEPK = async () => {
      if (!userId) return;

      try {
        setEpkLoading(true);
        const supabase = createClient();

        const { data, error } = await supabase
          .from("epks")
          .select("id")
          .eq("user_id", userId)
          .single();

        if (data && !error) {
          setHasExistingEPK(true);
        }
      } catch (error) {
        console.error("Error checking for existing EPK:", error);
      } finally {
        setEpkLoading(false);
      }
    };

    checkForExistingEPK();
  }, [userId]);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  //todo: start deleting old profile photos
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check file size (5MB limit)
    const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB in bytes
    if (file.size > MAX_FILE_SIZE) {
      toast.error(
        "File size exceeds 5MB limit. Please choose a smaller image.",
      );
      return;
    }

    try {
      setIsUploading(true);

      // Create a Supabase client
      const supabase = createClient();

      // Clean the filename and add date for uniqueness
      const fileExtension = file.name.split(".").pop();
      const cleanFileName = `profile_photo_${file.name}.${fileExtension}`;

      // Upload the file to Supabase storage
      const { data, error } = await supabase.storage
        .from("profile-photos")
        .upload(`${userId}/${cleanFileName}`, file, {
          upsert: true,
        });

      if (error) {
        console.error("Error just uploading profile photo:", error, data);
        toast.error(`Error uploading profile photo: ${error.message}`);
        setIsUploading(false);
        return;
      }

      // Get the public URL for the uploaded file
      const {
        data: { publicUrl },
      } = supabase.storage.from("profile-photos").getPublicUrl(data.path);

      // Update the profile with the full URL
      const { error: updateError } = await supabase
        .from("profiles")
        .update({
          avatar_url: publicUrl,
          updated_at: new Date().toISOString(),
        })
        .eq("id", userId);

      if (updateError) {
        console.error("Error updating profile:", updateError);
        toast.error("Failed to update profile with new photo");
        setIsUploading(false);
        return;
      }

      // Refresh profile data to get the updated avatar URL
      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();

      if (profileError) {
        toast.error("Error fetching updated profile");
        return;
      }

      console.log("profileData", profileData);

      setUpdatedProfile(profileData as ProfileType);
      toast.success("Profile photo updated successfully");
    } catch (error) {
      toast.error("Error uploading profile photo");
    } finally {
      setIsUploading(false);
    }
  };

  const handleProfileUpdated = (updatedProfile: ProfileType) => {
    setUpdatedProfile(updatedProfile);
  };

  // Use the most up-to-date profile data
  const displayProfile = updatedProfile || profileData;

  const handleViewEPK = () => {
    if (displayProfile) {
      // Open the EPK in a new tab with the correct path
      window.open(`/users/epk/@${displayProfile.username}`, "_blank");
    }
  };

  const handleUsernameUpdate = async () => {
    if (!newUsername.trim()) {
      toast.error("Username cannot be empty");
      return;
    }

    try {
      setIsUpdatingUsername(true);

      // Use the server action to change the username
      const { profile, error } = await changeUsername(newUsername);

      if (error) {
        toast.error(error);
        return;
      }

      if (profile) {
        setUpdatedProfile(profile);
        toast.success("Username updated successfully");
        setIsUsernameModalOpen(false);
      } else {
        toast.error("Failed to update username");
      }
    } catch (error) {
      toast.error("Error updating username");
      console.error(error);
    } finally {
      setIsUpdatingUsername(false);
    }
  };

  return (
    <>
      <NewAppContainer
        style={{
          flex: 1,
          padding: `24px ${editorPadding}px`,
          zIndex: 1,
        }}
      >
        <Wrapper>
          {displayProfile ? (
            <ProfileCard>
              {/* {displayProfile.avatar_url && (
                <ProfileCardBackground imageUrl={displayProfile.avatar_url} />
              )} */}
              <div style={{ position: "relative", zIndex: 1 }}>
                <ProfileHeader>
                  <ProfileAvatar onClick={handleAvatarClick}>
                    <input
                      type="file"
                      ref={fileInputRef}
                      style={{ display: "none" }}
                      accept="image/*"
                      onChange={handleFileChange}
                    />
                    {isUploading ? (
                      <div
                        style={{
                          width: "100%",
                          height: "100%",
                          background: colors.fadedGrey,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: colors.appGreyText,
                        }}
                      >
                        Uploading...
                      </div>
                    ) : displayProfile.avatar_url ? (
                      <img
                        src={displayProfile.avatar_url}
                        alt="Profile"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          width: "100%",
                          height: "100%",
                          background: colors.fadedGrey,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: colors.appGreyText,
                          fontSize: "24px",
                        }}
                      >
                        {displayProfile.first_name?.[0]}
                        {displayProfile.last_name?.[0]}
                      </div>
                    )}
                  </ProfileAvatar>

                  <ProfileInfo>
                    <ProfileName>
                      {displayProfile.first_name} {displayProfile.last_name}
                    </ProfileName>
                    <ProfileEmail>{displayProfile.email}</ProfileEmail>
                    <Flex
                      $gap={2}
                      style={{ alignItems: "center", justifyContent: "center" }}
                    >
                      <ProfileUsername>
                        @{displayProfile.username}
                      </ProfileUsername>
                      <button
                        onClick={() => {
                          setNewUsername(displayProfile.username);
                          setIsUsernameModalOpen(true);
                        }}
                        style={{
                          background: "transparent",
                          padding: "4px 8px",
                          fontSize: fontSizes.small,
                          color: colors.appGreyText,
                        }}
                      >
                        <EditFilled size={12} />
                      </button>
                    </Flex>

                    <ProfileJobTitle>
                      {displayProfile.job_title}
                    </ProfileJobTitle>
                  </ProfileInfo>
                </ProfileHeader>

                <ProfileDetails>
                  {/* {displayProfile.company_name && (
                    <DetailItem>
                      <DetailValue>{displayProfile.company_name}</DetailValue>
                    </DetailItem>
                  )} */}

                  {/* {displayProfile.instagram_handle && (
                    <DetailItem>
                      <DetailValue>
                        @{displayProfile.instagram_handle}
                      </DetailValue>
                    </DetailItem>
                  )} */}

                  {displayProfile.bio && (
                    <ProfileBio style={{ margin: 0 }}>
                      <DetailValue>{displayProfile.bio}</DetailValue>
                    </ProfileBio>
                  )}
                </ProfileDetails>

                {displayProfile.location && (
                  <DetailItem
                    style={{
                      marginTop: 0,
                      marginLeft: "auto",
                      justifyContent: "center",
                      opacity: 0.5,
                    }}
                  >
                    <FaMapMarkerAlt color={colors.lightGrey800} size={16} />
                    <DetailValue>{displayProfile.location}</DetailValue>
                  </DetailItem>
                )}
              </div>
            </ProfileCard>
          ) : (
            <ProfileCard>
              <EmptyProfile>Profile information not available.</EmptyProfile>
            </ProfileCard>
          )}
          <ButtonContainer>
            <ProfileButton
              onClick={() => setIsEditModalOpen(true)}
              style={{
                background: colors.darkGrey200,
                color: colors.white,
              }}
            >
              Edit Profile
            </ProfileButton>

            {epkLoading ? (
              <ProfileButton
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  background: colors.darkGrey200,
                  opacity: 0.7,
                }}
                disabled
              >
                Loading...
              </ProfileButton>
            ) : hasExistingEPK ? (
              <>
                <ProfileButton
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    background: colors.blue,
                  }}
                  onClick={handleViewEPK}
                >
                  View EPK <FaArrowRight />
                </ProfileButton>
                <ProfileButton
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    background: colors.electric,
                  }}
                  onClick={() => setIsEPKGeneratorOpen(true)}
                >
                  Edit EPK <FaArrowRight />
                </ProfileButton>
              </>
            ) : (
              <ProfileButton
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  background: colors.electric,
                }}
                onClick={() => setIsEPKGeneratorOpen(true)}
              >
                Make EPK <FaArrowRight />
              </ProfileButton>
            )}
          </ButtonContainer>
        </Wrapper>
      </NewAppContainer>
      <BackgroundSVG>
        <defs>
          <filter id="blur">
            <feGaussianBlur stdDeviation="26" />
          </filter>
          <filter id="blur2">
            <feGaussianBlur stdDeviation="16" />
          </filter>
        </defs>
        <text
          x="15%"
          y="46%"
          fontSize="260px"
          fill="white"
          fontFamily={fonts.default}
          filter="url(#blur)"
          opacity={0.2}
        >
          {profileData?.first_name}
        </text>
        <text
          x="40%"
          y="96%"
          fontSize="260px"
          fill="white"
          fontFamily={fonts.default}
          filter="url(#blur)"
          opacity={0.2}
        >
          {profileData?.last_name}
        </text>
        <text
          x="45%"
          y="66%"
          fontSize="120px"
          fill={colors.electric}
          fontFamily={fonts.default}
          filter="url(#blur2)"
          opacity={0.6}
        >
          {profileData?.job_title}
        </text>
        <text
          x="45%"
          y="66%"
          fontSize="120px"
          fill={colors.green}
          fontFamily={fonts.default}
          filter="url(#blur)"
          opacity={0.6}
        >
          @{profileData?.username}
        </text>
      </BackgroundSVG>
      {displayProfile && (
        <>
          <EditProfileModal
            profileData={displayProfile}
            isOpen={isEditModalOpen}
            onClose={() => setIsEditModalOpen(false)}
            onProfileUpdated={handleProfileUpdated}
          />

          {isEPKGeneratorOpen && (
            <EPKGenerator
              profileData={displayProfile}
              onClose={() => setIsEPKGeneratorOpen(false)}
            />
          )}
        </>
      )}
      <Fade show={isUsernameModalOpen}>
        <FadeOverlay onClick={() => setIsUsernameModalOpen(false)}>
          <Box
            onClick={(e) => e.stopPropagation()}
            style={{
              background: colors.darkGrey100,
              color: colors.white,
              borderRadius: borderRadius,
              boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
              padding: 24,
              width: "90%",
              maxWidth: 500,
              position: "relative",
              margin: "0 auto",
              alignSelf: "center",
            }}
          >
            <Flex
              style={{
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 24,
              }}
            >
              <H2
                style={{
                  fontSize: fontSizes.large,
                  fontWeight: fontWeights.semiBold,
                  margin: 0,
                }}
              >
                Change Username
              </H2>
              <button
                onClick={() => setIsUsernameModalOpen(false)}
                style={{
                  background: "transparent",
                  border: "none",
                  color: colors.lightGrey600,
                  fontSize: 24,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <IoClose />
              </button>
            </Flex>

            <InputField
              label="Username"
              value={newUsername}
              prefix={"@"}
              onChange={(e) => setNewUsername(e.target.value)}
              placeholder="Enter new username"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleUsernameUpdate();
                }
              }}
            />

            <P
              style={{
                marginTop: 8,
                fontSize: fontSizes.small,
                color: colors.appGreyText,
              }}
            >
              Your username is used in your public profile URL and EPK.
            </P>

            <Flex
              style={{ justifyContent: "flex-end", marginTop: 24, gap: 12 }}
            >
              <Button
                onClick={() => setIsUsernameModalOpen(false)}
                style={{
                  background: colors.darkGrey200,
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={handleUsernameUpdate}
                disabled={isUpdatingUsername || !newUsername.trim()}
                style={{
                  background: isUpdatingUsername
                    ? colors.appTransGrey
                    : colors.electric,
                }}
              >
                {isUpdatingUsername ? "Updating..." : "Save Changes"}
              </Button>
            </Flex>
          </Box>
        </FadeOverlay>
      </Fade>
    </>
  );
};

const BackgroundSVG = styled.svg`
  position: fixed;
  width: 100%;
  height: 100vh;
  top: 0;
  left: 0;
  z-index: 0;
  transform-origin: center center;
`;
export default ProfilePage;
