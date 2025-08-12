"use client";
import { ProfileType } from "@/actions/profileActions";
import InputField from "@/components/InputField/InputField";
import { useUser } from "@/context/providers/UserProvider";
import { Box, Button, Flex, fontWeights, H2, H3, P } from "@/styles";
import { colors } from "@/styles/colors";
import { borderRadius, transitionCss } from "@/styles/constants";
import { EPKType } from "@/types";
import { createClient } from "@/utils/supabase/client";
import React, { useEffect, useRef, useState } from "react";
import {
  FaApple,
  FaFacebook,
  FaGlobe,
  FaInstagram,
  FaSoundcloud,
  FaSpotify,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { toast } from "react-toastify";
import styled from "styled-components";
import { InputLabel } from "../Input";
import EPKPreview from "./EPKPreview";

const buttonPadding = "12px 16px";
interface EPKGeneratorProps {
  profileData: ProfileType;
  onClose: () => void;
}

const EPKContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;

  background: #fffffff7;
  color: ${colors.appBlackText};

  z-index: 1000;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  backdrop-filter: blur(50px);
  -webkit-backdrop-filter: blur(50px);
`;

const EPKHeader = styled.div`
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #eaeaea;
  position: sticky;
  top: 0;
  z-index: 10001;
  background: #ffffffd6;
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
`;

const CloseButton = styled.button`
  background: transparent;
  border: none;
  font-size: 24px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #333;

  &:hover {
    color: #000;
  }
`;

const EPKContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  flex: 1;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const EPKForm = styled.div`
  padding: 30px;
  overflow-y: auto;

  @media (max-width: 1024px) {
    max-width: 100%;
  }
`;

const EPKPreviewContainer = styled.div`
  border-left: 1px solid #eaeaea;
  overflow-y: auto;

  @media (max-width: 1024px) {
    border-left: none;
    border-top: 1px solid #eaeaea;
  }
`;

const ColorPickerContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const ColorPreview = styled.div<{ color: string }>`
  width: 44px;
  height: 44px;
  border-radius: ${borderRadius}px;
  background-color: ${(props) => props.color};
  border: 1px solid #ddd;
`;

const ImagePreviewGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-top: 12px;
`;

const ImagePreviewItem = styled.div`
  position: relative;
  aspect-ratio: 1;
  background: #f0f0f0;
  border-radius: ${borderRadius}px;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .remove-button {
    position: absolute;
    top: 5px;
    right: 5px;
    background: rgba(0, 0, 0, 0.6);
    color: white;
    border: none;
    border-radius: 50%;
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;

    &:hover {
      background: rgba(0, 0, 0, 0.8);
    }
  }
`;

const AddImageButton = styled.label`
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 1;
  background: ${colors.fadedGrey};
  border-radius: ${borderRadius}px;
  cursor: pointer;
  ${transitionCss}
  &:hover {
    background: ${colors.lightGrey100};
  }
`;

const StreamingStatsContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-top: 12px;
  background: #f9f9f9;
  border-radius: ${borderRadius}px;
`;

const StreamingStatItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  svg {
    font-size: 24px;
  }
`;

const StyledSelect = styled.select`
  width: 100%;
  padding: 12px 16px;
  border-radius: ${borderRadius}px;
  border: 1px solid ${colors.lightGrey100};
  background-color: white;
  color: ${colors.appBlackText};
  font-size: 16px;
  appearance: none; /* Removes default browser styling */
  cursor: pointer;
  transition: all 0.2s ease;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23333' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 12px center;
  background-size: 16px;

  &:hover {
    border-color: ${colors.darkGrey200};
  }

  &:focus {
    outline: none;
    border-color: ${colors.electric};
    box-shadow: 0 0 0 2px ${colors.electric}20;
  }

  option {
    padding: 12px;
  }
`;

const SelectWrapper = styled.div`
  position: relative;
  width: 100%;
`;

interface UploadQueueItem {
  id: string;
  file: File;
  progress: number;
  status: "pending" | "uploading" | "success" | "error";
  errorMessage?: string;
}

const EPKGenerator: React.FC<EPKGeneratorProps> = ({
  profileData,
  onClose,
}) => {
  const { userId } = useUser();
  const [loading, setLoading] = useState(false);
  const [epkData, setEpkData] = useState<EPKType>({
    type: "artist",
    name: `${profileData.first_name} ${profileData.last_name}`,
    description: profileData.bio || "",
    profileImage: profileData.avatar_url || null,
    bannerImage: null,
    colorHex: colors.electric,
    socialLinks: {
      instagram: profileData.instagram_handle
        ? `https://instagram.com/${profileData.instagram_handle}`
        : "",
      twitter: "",
      facebook: "",
      website: "",
      spotify: "",
      soundcloud: "",
      youtube: "",
      appleMusic: "",
    },
    streamingStats: {
      youtube: 0,
      spotify: 0,
      appleMusic: 0,
      soundcloud: 0,
    },
    mediaImages: [],
    testimonials: [],
    contactInfo: {
      email: profileData.email || "",
      phone: "",
    },
  });

  const [uploadQueue, setUploadQueue] = useState<UploadQueueItem[]>([]);
  const [isActiveDrop, setIsActiveDrop] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const bannerInputRef = useRef<HTMLInputElement | null>(null);
  const profileInputRef = useRef<HTMLInputElement | null>(null);

  // Load existing EPK data when component mounts
  useEffect(() => {
    const fetchExistingEPK = async () => {
      try {
        setLoading(true);
        const supabase = createClient();

        const { data: existingEPK, error } = await supabase
          .from("epks")
          .select("*")
          .eq("user_id", userId)
          .single();

        if (error) {
          if (error.code !== "PGRST116") {
            // PGRST116 is "no rows returned" error
            console.error("Error fetching EPK:", error);
          }
          return; // No existing EPK or error, use default values
        }

        if (existingEPK) {
          setEpkData({
            type: existingEPK.type || "artist",
            name: existingEPK.name || epkData.name,
            description: existingEPK.description || epkData.description,
            profileImage: existingEPK.profile_image || epkData.profileImage,
            bannerImage: existingEPK.banner_image || epkData.bannerImage,
            colorHex: existingEPK.color_hex || epkData.colorHex,
            socialLinks: {
              ...epkData.socialLinks,
              ...existingEPK.social_links,
            },
            streamingStats:
              existingEPK.streaming_stats || epkData.streamingStats,
            mediaImages: existingEPK.media_images || epkData.mediaImages,
            pastEvents: existingEPK.past_events || epkData.pastEvents,
            services: existingEPK.services || epkData.services,
            products: existingEPK.products || epkData.products,
            testimonials: existingEPK.testimonials || epkData.testimonials,
            contactInfo: existingEPK.contact_info || epkData.contactInfo,
          });
        }
      } catch (error) {
        console.error("Error loading existing EPK:", error);
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchExistingEPK();
    }
  }, [userId]);

  const handleInputChange = (field: string, value: string | number) => {
    setEpkData((prev) => {
      if (field.includes(".")) {
        const [category, subField] = field.split(".");
        const categoryKey = category as keyof typeof prev;

        // Make sure we're dealing with an object before spreading
        if (
          typeof prev[categoryKey] === "object" &&
          prev[categoryKey] !== null
        ) {
          return {
            ...prev,
            [category]: {
              ...(prev[categoryKey] as object),
              [subField]: value,
            },
          };
        }
        return prev; // Return unchanged if not an object
      }
      return { ...prev, [field]: value };
    });
  };

  const handleFileUpload = async (
    file: File,
    type: "profileImage" | "bannerImage" | "mediaImages"
  ) => {
    if (!file) return null;

    // Check file size (5MB limit)
    const MAX_FILE_SIZE = 20 * 1024 * 1024;
    if (file.size > MAX_FILE_SIZE) {
      toast.error(
        "File size exceeds 20MB limit. Please choose a smaller image."
      );
      return null;
    }

    try {
      setLoading(true);
      const supabase = createClient();

      // Create a unique filename
      const fileExt = file.name.split(".").pop();
      const fileName = `${userId}/${Date.now()}.${fileExt}`;

      // Upload the file
      const { data, error } = await supabase.storage
        .from("epk-images")
        .upload(fileName, file, {
          upsert: true,
        });

      if (error) {
        toast.error("Error uploading image");
        return null;
      }

      // Get the public URL
      const {
        data: { publicUrl },
      } = supabase.storage.from("epk-images").getPublicUrl(data.path);

      return publicUrl;
    } catch (error) {
      toast.error("Error uploading image");
      console.error(error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const handleProfileImageChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const publicUrl = await handleFileUpload(file, "profileImage");
    if (publicUrl) {
      handleInputChange("profileImage", publicUrl);
    }
  };

  const handleBannerImageChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const publicUrl = await handleFileUpload(file, "bannerImage");
    if (publicUrl) {
      handleInputChange("bannerImage", publicUrl);
    }
  };

  const handleMediaImagesChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!e.target.files || e.target.files.length === 0) return;

    const newFiles = Array.from(e.target.files);
    const remainingSlots = 6 - epkData.mediaImages.length;

    if (newFiles.length > remainingSlots) {
      toast.warning(
        `Only ${remainingSlots} more image${
          remainingSlots === 1 ? "" : "s"
        } can be added. Selecting the first ${remainingSlots}.`
      );
    }

    const filesToUpload = newFiles.slice(0, remainingSlots);

    const queueItems: UploadQueueItem[] = filesToUpload.map((file) => ({
      id: file.name + Date.now(),
      file,
      progress: 0,
      status: "pending",
    }));

    setUploadQueue((prev) => [...prev, ...queueItems]);

    // Upload files one by one
    for (const item of queueItems) {
      await uploadMediaImage(item);
    }
  };

  const uploadMediaImage = async (item: UploadQueueItem) => {
    try {
      // Update status to uploading
      setUploadQueue((prev) =>
        prev.map((i) => (i.id === item.id ? { ...i, status: "uploading" } : i))
      );

      // Check file size
      const MAX_FILE_SIZE = 5 * 1024 * 1024;
      if (item.file.size > MAX_FILE_SIZE) {
        setUploadQueue((prev) =>
          prev.map((i) =>
            i.id === item.id
              ? {
                  ...i,
                  status: "error",
                  errorMessage: "File exceeds 5MB limit",
                  progress: 0,
                }
              : i
          )
        );
        return;
      }

      const supabase = createClient();

      // Create a unique filename
      const fileExt = item.file.name.split(".").pop();
      const fileName = `${userId}/${Date.now()}.${fileExt}`;

      // Create an XMLHttpRequest to track upload progress
      const xhr = new XMLHttpRequest();
      const formData = new FormData();
      formData.append("file", item.file);

      xhr.upload.addEventListener("progress", (event) => {
        if (event.lengthComputable) {
          const progress = Math.round((event.loaded / event.total) * 100);
          setUploadQueue((prev) =>
            prev.map((i) => (i.id === item.id ? { ...i, progress } : i))
          );
        }
      });

      // Upload the file
      const { data, error } = await supabase.storage
        .from("epk-images")
        .upload(fileName, item.file, {
          upsert: true,
        });

      if (error) {
        setUploadQueue((prev) =>
          prev.map((i) =>
            i.id === item.id
              ? {
                  ...i,
                  status: "error",
                  errorMessage: error.message,
                  progress: 0,
                }
              : i
          )
        );
        return null;
      }

      // Get the public URL
      const {
        data: { publicUrl },
      } = supabase.storage.from("epk-images").getPublicUrl(data.path);

      // Update the EPK data with the new image
      setEpkData((prev) => ({
        ...prev,
        mediaImages: [...prev.mediaImages, publicUrl],
      }));

      // Update queue status to success
      setUploadQueue((prev) =>
        prev.map((i) =>
          i.id === item.id ? { ...i, status: "success", progress: 100 } : i
        )
      );

      // Remove from queue after a delay
      setTimeout(() => {
        setUploadQueue((prev) => prev.filter((i) => i.id !== item.id));
      }, 2000);

      return publicUrl;
    } catch (error) {
      console.error("Upload error:", error);
      setUploadQueue((prev) =>
        prev.map((i) =>
          i.id === item.id
            ? {
                ...i,
                status: "error",
                errorMessage: "Upload failed",
                progress: 0,
              }
            : i
        )
      );
      return null;
    }
  };

  const handleRetryUpload = (id: string) => {
    const item = uploadQueue.find((item) => item.id === id);
    if (item) {
      uploadMediaImage(item);
    }
  };

  const handleRemoveFromQueue = (id: string) => {
    setUploadQueue((prev) => prev.filter((item) => item.id !== id));
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsActiveDrop(false);

    if (e.dataTransfer.files) {
      const newFiles = Array.from(e.dataTransfer.files).filter((file) =>
        file.type.startsWith("image/")
      );

      if (newFiles.length === 0) {
        toast.error("Please drop image files only");
        return;
      }

      const remainingSlots = 6 - epkData.mediaImages.length;

      if (newFiles.length > remainingSlots) {
        toast.warning(
          `Only ${remainingSlots} more image${
            remainingSlots === 1 ? "" : "s"
          } can be added. Selecting the first ${remainingSlots}.`
        );
      }

      const filesToUpload = newFiles.slice(0, remainingSlots);

      const queueItems: UploadQueueItem[] = filesToUpload.map((file) => ({
        id: file.name + Date.now(),
        file,
        progress: 0,
        status: "pending",
      }));

      setUploadQueue((prev) => [...prev, ...queueItems]);

      // Upload files one by one
      for (const item of queueItems) {
        uploadMediaImage(item);
      }
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsActiveDrop(true);
  };

  const handleDragLeave = () => {
    setIsActiveDrop(false);
  };

  const removeMediaImage = (index: number) => {
    setEpkData((prev) => ({
      ...prev,
      mediaImages: prev.mediaImages.filter((_, i) => i !== index),
    }));
  };

  const saveEPK = async () => {
    try {
      setLoading(true);
      const supabase = createClient();

      // Check if EPK already exists
      const { data: existingEPK } = await supabase
        .from("epks")
        .select("*")
        .eq("user_id", userId)
        .single();

      // Insert or update EPK data
      const epkOperation = existingEPK
        ? supabase
            .from("epks")
            .update({
              type: epkData.type,
              name: epkData.name,
              description: epkData.description,
              profile_image: epkData.profileImage,
              banner_image: epkData.bannerImage,
              color_hex: epkData.colorHex,
              social_links: epkData.socialLinks,
              streaming_stats: epkData.streamingStats,
              past_events: epkData.pastEvents,
              services: epkData.services,
              products: epkData.products,
              testimonials: epkData.testimonials,
              contact_info: epkData.contactInfo,
              media_images: epkData.mediaImages,
              updated_at: new Date().toISOString(),
            })
            .eq("user_id", userId)
        : supabase.from("epks").insert({
            user_id: userId,
            type: epkData.type,
            name: epkData.name,
            description: epkData.description,
            profile_image: epkData.profileImage,
            banner_image: epkData.bannerImage,
            color_hex: epkData.colorHex,
            social_links: epkData.socialLinks,
            streaming_stats: epkData.streamingStats,
            past_events: epkData.pastEvents,
            services: epkData.services,
            products: epkData.products,
            testimonials: epkData.testimonials,
            contact_info: epkData.contactInfo,
            media_images: epkData.mediaImages,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          });

      const { error } = await epkOperation;

      if (error) {
        toast.error("Error saving EPK");
        console.error(error);
        return;
      }

      toast.success("EPK saved successfully!");

      // Generate a shareable link
      const shareableLink = `${window.location.origin}/epk/${userId}`;

      // Show success message with link
      toast.success(
        <div>
          EPK saved successfully!
          <br />
          <a
            href={shareableLink}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "white", textDecoration: "underline" }}
          >
            View your EPK
          </a>
        </div>,
        { autoClose: 5000 }
      );
      onClose();
    } catch (error) {
      toast.error("Error saving EPK");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleArrayItemChange = (
    arrayName: string,
    index: number,
    field: string,
    value: string
  ) => {
    setEpkData((prev) => {
      const array = [
        ...((prev[arrayName as keyof typeof prev] as any[]) || []),
      ];
      array[index] = { ...array[index], [field]: value };
      return { ...prev, [arrayName]: array };
    });
  };

  const removeArrayItem = (arrayName: string, index: number) => {
    setEpkData((prev) => {
      const array = [
        ...((prev[arrayName as keyof typeof prev] as any[]) || []),
      ];
      array.splice(index, 1);
      return { ...prev, [arrayName]: array };
    });
  };

  const addPastEvent = () => {
    setEpkData((prev) => ({
      ...prev,
      pastEvents: [
        ...(prev.pastEvents || []),
        { title: "", date: "", venue: "" },
      ],
    }));
  };

  const addService = () => {
    setEpkData((prev) => ({
      ...prev,
      services: [
        ...(prev.services || []),
        { name: "", description: "", rate: "" },
      ],
    }));
  };

  const addProduct = () => {
    setEpkData((prev) => ({
      ...prev,
      products: [...(prev.products || []), { name: "", description: "" }],
    }));
  };

  const addTestimonial = () => {
    setEpkData((prev) => ({
      ...prev,
      testimonials: [
        ...(prev.testimonials || []),
        { quote: "", author: "", company: "" },
      ],
    }));
  };

  return (
    <EPKContainer>
      <EPKHeader>
        <H2
          style={{
            textAlign: "center",
            margin: "auto",
            fontWeight: fontWeights.bold,
            textTransform: "uppercase",
          }}
        >
          Electronic Press Kit Generator
        </H2>
        <CloseButton onClick={onClose}>
          <IoClose />
        </CloseButton>
      </EPKHeader>

      <EPKContent>
        <EPKForm>
          <Flex style={{ flexDirection: "column", gap: 24 }}>
            <Box>
              <H3 style={{ marginBottom: 16 }}>EPK Type</H3>
              <SelectWrapper>
                <StyledSelect
                  value={epkData.type}
                  onChange={(e) => handleInputChange("type", e.target.value)}
                >
                  <option value="artist">Artist</option>
                  <option value="event_producer">Event Producer</option>
                  <option value="contractor">Contractor</option>
                  <option value="vendor">Vendor</option>
                </StyledSelect>
              </SelectWrapper>
            </Box>

            <Flex $gap={8} $direction="column">
              <H3 style={{ marginBottom: 16 }}>Basic Information</H3>

              <InputField
                label="Name *"
                value={epkData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                placeholder="Your artist/band name"
                required
                isLightTheme
              />

              <InputField
                label="Description *"
                isTextarea
                value={epkData.description}
                onChange={(e) =>
                  handleInputChange("description", e.target.value)
                }
                placeholder="Tell your story..."
                style={{ minHeight: "120px" }}
                required
                isLightTheme
              />

              <Box style={{ marginTop: 16 }}>
                <InputLabel
                  style={{
                    display: "block",
                    marginBottom: 8,
                    color: colors.appBlackText,
                  }}
                >
                  Profile Image
                </InputLabel>
                <Flex style={{ alignItems: "center", gap: 12 }} $dir="column">
                  {epkData.profileImage ? (
                    <div
                      style={{
                        width: 200,
                        height: 200,
                        borderRadius: "10%",
                        overflow: "hidden",
                        border: `1px solid ${colors.lightGrey100}`,
                        cursor: "pointer",
                      }}
                      onClick={() => profileInputRef.current?.click()}
                    >
                      <img
                        src={epkData.profileImage}
                        alt="Profile"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                  ) : (
                    <div
                      style={{
                        width: 80,
                        height: 80,
                        borderRadius: "50%",
                        background: "#f0f0f0",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: "1px solid #ddd",
                        cursor: "pointer",
                      }}
                      onClick={() => profileInputRef.current?.click()}
                    >
                      No image
                    </div>
                  )}
                  <input
                    type="file"
                    id="profile-image"
                    accept="image/*"
                    onChange={handleProfileImageChange}
                    style={{ display: "none" }}
                    ref={profileInputRef}
                  />
                  <Button
                    style={{ padding: buttonPadding }}
                    as="label"
                    htmlFor="profile-image"
                  >
                    {epkData.profileImage ? "Change Image" : "Upload Image"}
                  </Button>
                </Flex>
              </Box>

              <Box style={{ marginTop: 16 }}>
                <InputLabel
                  style={{
                    display: "block",
                    marginBottom: 8,
                    color: colors.appBlackText,
                  }}
                >
                  Banner Image
                </InputLabel>
                <Flex
                  style={{
                    alignItems: "center",
                    gap: 12,
                    justifyContent: "center",
                  }}
                  $dir="column"
                >
                  {epkData.bannerImage ? (
                    <div
                      style={{
                        width: 200,
                        height: 80,
                        borderRadius: borderRadius + "px",
                        overflow: "hidden",
                        border: "1px solid #ddd",
                        cursor: "pointer",
                      }}
                      onClick={() => bannerInputRef.current?.click()}
                    >
                      <img
                        src={epkData.bannerImage}
                        alt="Banner"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                  ) : (
                    <div
                      style={{
                        width: 200,
                        height: 80,
                        borderRadius: borderRadius + "px",
                        background: "#f0f0f0",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: "1px solid #ddd",
                        flexDirection: "column",
                        gap: "4px",
                        cursor: "pointer",
                      }}
                      onClick={() => bannerInputRef.current?.click()}
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M16.5 5L19 8L21.5 5M7 11L10 7L13 11M2 19L7 14L12 19"
                          stroke="#888"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span style={{ fontSize: "12px", color: "#888" }}>
                        No banner
                      </span>
                    </div>
                  )}
                  <input
                    type="file"
                    id="banner-image"
                    accept="image/*"
                    onChange={handleBannerImageChange}
                    style={{ display: "none" }}
                    ref={bannerInputRef}
                  />
                  <Button
                    style={{ padding: buttonPadding }}
                    as="label"
                    htmlFor="banner-image"
                  >
                    {epkData.bannerImage ? "Change Banner" : "Add Banner"}
                  </Button>
                </Flex>
              </Box>

              <Box style={{ marginTop: 16 }}>
                <label style={{ display: "block", marginBottom: 8 }}>
                  Brand Color
                </label>
                <ColorPickerContainer>
                  <div style={{ position: "relative" }}>
                    <ColorPreview color={epkData.colorHex} />
                    <input
                      type="color"
                      value={epkData.colorHex}
                      onChange={(e) =>
                        handleInputChange("colorHex", e.target.value)
                      }
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        opacity: 0,
                        cursor: "pointer",
                      }}
                    />
                  </div>
                  <InputField
                    value={epkData.colorHex}
                    onChange={(e) =>
                      handleInputChange("colorHex", e.target.value)
                    }
                    placeholder="#RRGGBB"
                    style={{ flex: 1 }}
                    isLightTheme
                  />
                </ColorPickerContainer>
              </Box>
            </Flex>

            {/* Social Links */}
            <Box>
              <H3 style={{ marginBottom: 16 }}>Social Links</H3>
              <Flex $gap={8} $direction="column">
                <InputField
                  label={
                    <Flex $gap={2} $align="center">
                      <FaInstagram color="#E1306C" />
                      <span>Instagram</span>
                    </Flex>
                  }
                  value={epkData.socialLinks.instagram}
                  onChange={(e) =>
                    handleInputChange("socialLinks.instagram", e.target.value)
                  }
                  placeholder="https://instagram.com/yourusername"
                  isLightTheme
                />
                <InputField
                  label={
                    <Flex $gap={2} $align="center">
                      <FaTwitter color="#1DA1F2" />
                      <span>Twitter</span>
                    </Flex>
                  }
                  value={epkData.socialLinks.twitter}
                  onChange={(e) =>
                    handleInputChange("socialLinks.twitter", e.target.value)
                  }
                  placeholder="https://twitter.com/yourusername"
                  isLightTheme
                />
                <InputField
                  label={
                    <Flex $gap={2} $align="center">
                      <FaFacebook color="#4267B2" />
                      <span>Facebook</span>
                    </Flex>
                  }
                  value={epkData.socialLinks.facebook}
                  onChange={(e) =>
                    handleInputChange("socialLinks.facebook", e.target.value)
                  }
                  placeholder="https://facebook.com/yourpage"
                  isLightTheme
                />
                <InputField
                  label={
                    <Flex $gap={2} $align="center">
                      <FaGlobe color="#0077B5" />
                      <span>Website</span>
                    </Flex>
                  }
                  value={epkData.socialLinks.website}
                  onChange={(e) =>
                    handleInputChange("socialLinks.website", e.target.value)
                  }
                  placeholder="https://yourwebsite.com"
                  isLightTheme
                />

                {/* Streaming platform links - only show for artists */}
                {epkData.type === "artist" && (
                  <>
                    <H3 style={{ marginTop: 16, marginBottom: 8 }}>
                      Streaming Platform Links
                    </H3>
                    <InputField
                      label={
                        <Flex $gap={2} $align="center">
                          <FaSpotify color="#1DB954" />
                          <span>Spotify</span>
                        </Flex>
                      }
                      value={epkData.socialLinks.spotify || ""}
                      onChange={(e) =>
                        handleInputChange("socialLinks.spotify", e.target.value)
                      }
                      placeholder="https://open.spotify.com/artist/yourid"
                      isLightTheme
                    />
                    <InputField
                      label={
                        <Flex $gap={2} $align="center">
                          <FaSoundcloud color="#FF7700" />
                          <span>SoundCloud</span>
                        </Flex>
                      }
                      value={epkData.socialLinks.soundcloud || ""}
                      onChange={(e) =>
                        handleInputChange(
                          "socialLinks.soundcloud",
                          e.target.value
                        )
                      }
                      placeholder="https://soundcloud.com/yourusername"
                      isLightTheme
                    />
                    <InputField
                      label={
                        <Flex $gap={2} $align="center">
                          <FaYoutube color="#FF0000" />
                          <span>YouTube</span>
                        </Flex>
                      }
                      value={epkData.socialLinks.youtube || ""}
                      onChange={(e) =>
                        handleInputChange("socialLinks.youtube", e.target.value)
                      }
                      placeholder="https://youtube.com/c/yourchannel"
                      isLightTheme
                    />
                    <InputField
                      label={
                        <Flex $gap={2} $align="center">
                          <FaApple color="#FB233B" />
                          <span>Apple Music</span>
                        </Flex>
                      }
                      value={epkData.socialLinks.appleMusic || ""}
                      onChange={(e) =>
                        handleInputChange(
                          "socialLinks.appleMusic",
                          e.target.value
                        )
                      }
                      placeholder="https://music.apple.com/artist/yourid"
                      isLightTheme
                    />
                  </>
                )}
              </Flex>
            </Box>

            <Box>
              <H3 style={{ marginBottom: 16 }}>Streaming Stats</H3>

              <StreamingStatsContainer>
                <StreamingStatItem>
                  <InputField
                    label={
                      <Flex $gap={2}>
                        <FaYoutube color="#FF0000" />
                        <span>YouTube Streams</span>
                      </Flex>
                    }
                    type="number"
                    value={epkData.streamingStats?.youtube.toString() || "0"}
                    onChange={(e) =>
                      handleInputChange(
                        "streamingStats.youtube",
                        parseInt(e.target.value) || 0
                      )
                    }
                    placeholder="0"
                    style={{ flex: 1 }}
                    isLightTheme
                  />
                </StreamingStatItem>

                <StreamingStatItem>
                  <InputField
                    label={
                      <Flex $gap={2}>
                        <FaSpotify color="#1DB954" />
                        <span>Spotify Streams</span>
                      </Flex>
                    }
                    type="number"
                    value={epkData.streamingStats?.spotify.toString() || "0"}
                    onChange={(e) =>
                      handleInputChange(
                        "streamingStats.spotify",
                        parseInt(e.target.value) || 0
                      )
                    }
                    placeholder="0"
                    style={{ flex: 1 }}
                    isLightTheme
                  />
                </StreamingStatItem>

                <StreamingStatItem>
                  <InputField
                    label={
                      <Flex $gap={2}>
                        <FaApple color="#FB233B" />
                        <span>Apple Music Streams</span>
                      </Flex>
                    }
                    type="number"
                    value={epkData.streamingStats?.appleMusic.toString() || "0"}
                    onChange={(e) =>
                      handleInputChange(
                        "streamingStats.appleMusic",
                        parseInt(e.target.value) || 0
                      )
                    }
                    placeholder="0"
                    isLightTheme
                    style={{ flex: 1 }}
                  />
                </StreamingStatItem>

                <StreamingStatItem>
                  <InputField
                    label={
                      <Flex $gap={2}>
                        <FaSoundcloud color="#FF7700" />
                        <span>SoundCloud Streams</span>
                      </Flex>
                    }
                    type="number"
                    value={epkData.streamingStats?.soundcloud.toString() || "0"}
                    onChange={(e) =>
                      handleInputChange(
                        "streamingStats.soundcloud",
                        parseInt(e.target.value) || 0
                      )
                    }
                    placeholder="0"
                    style={{ flex: 1 }}
                    isLightTheme
                  />
                </StreamingStatItem>
              </StreamingStatsContainer>
            </Box>

            <Box>
              <H3 style={{ marginBottom: 16 }}>Media Gallery (Max 6 Images)</H3>

              <Box
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                style={{
                  border: `2px dashed ${
                    isActiveDrop ? colors.blue : "#eaeaea"
                  }`,
                  borderRadius: `${borderRadius}px`,
                  padding: "16px",
                  transition: "border-color 0.2s ease",
                }}
              >
                <ImagePreviewGrid>
                  {epkData.mediaImages.map((image, index) => (
                    <ImagePreviewItem key={index}>
                      <img src={image} alt={`Media ${index + 1}`} />
                      <button
                        className="remove-button"
                        onClick={() => removeMediaImage(index)}
                      >
                        <IoClose size={16} />
                      </button>
                    </ImagePreviewItem>
                  ))}

                  {epkData.mediaImages.length < 6 && (
                    <AddImageButton
                      onClick={() => fileInputRef.current?.click()}
                      as="div"
                      style={{ cursor: "pointer" }}
                    >
                      {isActiveDrop ? "Drop Images Here" : "+ Add Images"}
                    </AddImageButton>
                  )}
                </ImagePreviewGrid>

                <input
                  type="file"
                  id="media-image"
                  accept="image/*"
                  multiple
                  ref={fileInputRef}
                  onChange={handleMediaImagesChange}
                  style={{ display: "none" }}
                />

                {uploadQueue.length > 0 && (
                  <Box style={{ marginTop: 16 }}>
                    <H3 style={{ fontSize: "16px", marginBottom: 8 }}>
                      Uploading Images
                    </H3>
                    <Flex $direction="column" $gap={8}>
                      {uploadQueue.map((item) => (
                        <Flex
                          key={item.id}
                          style={{
                            padding: 8,
                            flexDirection: "column",
                            borderRadius: 4,
                            border: `1px solid #eaeaea`,
                            alignItems: "flex-start",
                            justifyContent: "flex-start",
                          }}
                        >
                          <Flex
                            style={{
                              justifyContent: "space-between",
                              marginBottom: 4,
                              width: "100%",
                            }}
                          >
                            <P style={{ color: colors.appBlackText }}>
                              {item.file.name.length > 30
                                ? `${item.file.name.substring(0, 27)}...`
                                : item.file.name}
                            </P>
                            <Flex $gap={4}>
                              {item.status === "error" && (
                                <Button
                                  onClick={() => handleRetryUpload(item.id)}
                                  style={{ padding: "4px 8px" }}
                                >
                                  Retry
                                </Button>
                              )}
                              <Button
                                onClick={() => handleRemoveFromQueue(item.id)}
                                style={{
                                  width: 24,
                                  height: 24,
                                  padding: 0,
                                  borderRadius: "50%",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  minWidth: 0,
                                  background: colors.darkGrey200,
                                }}
                              >
                                <IoClose size={12} />
                              </Button>
                            </Flex>
                          </Flex>
                          <Box
                            style={{
                              width: "100%",
                              height: 4,
                              backgroundColor: "#f0f0f0",
                              borderRadius: 2,
                            }}
                          >
                            <Box
                              style={{
                                width: `${item.progress}%`,
                                height: "100%",
                                backgroundColor:
                                  item.status === "error"
                                    ? colors.red
                                    : item.status === "success"
                                    ? colors.green
                                    : colors.blue,
                                borderRadius: 2,
                                transition: "width 0.3s ease",
                              }}
                            />
                          </Box>
                          {item.errorMessage && (
                            <P
                              style={{
                                color: colors.red,
                                fontSize: "12px",
                                marginTop: 4,
                              }}
                            >
                              {item.errorMessage}
                            </P>
                          )}
                        </Flex>
                      ))}
                    </Flex>
                  </Box>
                )}

                {epkData.mediaImages.length === 0 &&
                  uploadQueue.length === 0 && (
                    <Flex
                      style={{
                        justifyContent: "center",
                        padding: "20px",
                        color: colors.darkGrey200,
                      }}
                    >
                      Drag and drop images here or click the "+" button to add
                      images
                    </Flex>
                  )}
              </Box>
            </Box>

            {/* Common section for all types - Testimonials */}
            <Box>
              <H3 style={{ marginBottom: 16 }}>Testimonials</H3>
              <Flex $direction="column" $gap={12}>
                {epkData.testimonials?.map((testimonial, index) => (
                  <Flex
                    key={index}
                    style={{
                      border: "1px solid #eaeaea",
                      padding: "12px",
                      borderRadius: `${borderRadius}px`,
                    }}
                  >
                    <Box style={{ flex: 1 }}>
                      <InputField
                        label="Quote"
                        value={testimonial.quote}
                        onChange={(e) =>
                          handleArrayItemChange(
                            "testimonials",
                            index,
                            "quote",
                            e.target.value
                          )
                        }
                        isLightTheme
                        isTextarea
                      />
                      <Flex $gap={8}>
                        <InputField
                          label="Author"
                          value={testimonial.author}
                          onChange={(e) =>
                            handleArrayItemChange(
                              "testimonials",
                              index,
                              "author",
                              e.target.value
                            )
                          }
                          isLightTheme
                          style={{ flex: 1 }}
                        />
                        <InputField
                          label="Company/Organization (optional)"
                          value={testimonial.company || ""}
                          onChange={(e) =>
                            handleArrayItemChange(
                              "testimonials",
                              index,
                              "company",
                              e.target.value
                            )
                          }
                          isLightTheme
                          style={{ flex: 1 }}
                        />
                      </Flex>
                    </Box>
                    <Button
                      onClick={() => removeArrayItem("testimonials", index)}
                      style={{
                        alignSelf: "center",
                        marginLeft: "12px",
                        background: colors.darkGrey200,
                      }}
                    >
                      <IoClose size={16} />
                    </Button>
                  </Flex>
                ))}
                <Button
                  onClick={addTestimonial}
                  style={{ alignSelf: "flex-start", background: colors.purple }}
                >
                  + Add Testimonial
                </Button>
              </Flex>
            </Box>

            {/* Contact Information */}
            <Box>
              <H3 style={{ marginBottom: 16 }}>Contact Information</H3>
              <Flex $gap={8} $direction="column">
                <InputField
                  label="Email"
                  value={epkData.contactInfo?.email || ""}
                  onChange={(e) =>
                    handleInputChange("contactInfo.email", e.target.value)
                  }
                  isLightTheme
                />
                <InputField
                  label="Phone (optional)"
                  value={epkData.contactInfo?.phone || ""}
                  onChange={(e) =>
                    handleInputChange("contactInfo.phone", e.target.value)
                  }
                  isLightTheme
                />
              </Flex>
            </Box>

            <Flex
              style={{ justifyContent: "flex-end", gap: 12, marginTop: 16 }}
            >
              <Button
                onClick={onClose}
                style={{
                  background: colors.darkGrey200,
                  flex: 1,
                  padding: buttonPadding,
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={saveEPK}
                style={{
                  background: !loading ? colors.electric : colors.appTransGrey,
                  flex: 1,
                  padding: buttonPadding,
                }}
                disabled={loading}
              >
                {loading ? "Saving..." : "Save & Generate EPK"}
              </Button>
            </Flex>
          </Flex>
        </EPKForm>

        <EPKPreviewContainer>
          <EPKPreview epkData={epkData} />
        </EPKPreviewContainer>
      </EPKContent>
    </EPKContainer>
  );
};

export default EPKGenerator;
