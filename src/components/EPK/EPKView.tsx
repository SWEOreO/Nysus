"use client";

import {
  Box,
  FadeOverlay,
  Flex,
  fontSizes,
  fontWeights,
  H1,
  H2,
  H3,
  MaxWidthWrapper,
  P,
  zIndexes,
} from "@/styles";
import { colors } from "@/styles/colors";
import { borderRadius, breakpoints } from "@/styles/constants";
import { EPKType } from "@/types";
import { convertToRGBA } from "@/utils";
import { createClient } from "@/utils/supabase/client";
import { useEffect, useState } from "react";
import {
  FaApple,
  FaChevronLeft,
  FaChevronRight,
  FaFacebook,
  FaGlobe,
  FaInstagram,
  FaSoundcloud,
  FaSpotify,
  FaTwitter,
  FaX,
  FaYoutube,
} from "react-icons/fa6";
import styled from "styled-components";
import Fade from "../Fade/Fade";
import HomeLayout from "../Layouts/HomeLayout";

interface EPKViewProps {
  username: string;
  epkData?: EPKType;
}

const ViewContainer = styled.div`
  min-height: 100vh;
  background-color: #000;
  color: #fff;
  overflow-x: hidden;
`;

const BannerSection = styled.div<{
  bgImage?: string | null;
  bgColor: string;
  blurAmount?: number;
}>`
  height: 120px;
  min-height: 240px;
  max-height: 240px;
  background-image: ${(props) =>
    props.bgImage ? `url(${props.bgImage})` : "none"};
  background-color: ${(props) =>
    !props.bgImage ? props.bgColor : "transparent"};
  background-size: cover;
  background-position: center;
  position: relative;
  filter: ${(props) =>
    props.blurAmount ? `blur(${props.blurAmount}px)` : "none"};
  transition: filter 0.3s ease;

  &::after {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 120px;
    background: linear-gradient(to top, rgba(0, 0, 0, 1), rgba(0, 0, 0, 0));
  }
`;

const ProfileSection = styled(MaxWidthWrapper)`
  padding: 0 45px;
  margin-top: -80px;
  position: relative;
  z-index: 2;

  @media (min-width: ${breakpoints.tablet}px) {
    padding: 0 40px;
    margin-top: -100px;
  }
`;

const ProfileImageContainer = styled.div<{ bgColor: string }>`
  width: 240px;
  height: 240px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid #000;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  background-color: ${(props) => props.bgColor};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 42px;
  font-weight: bold;
  margin: 0 auto;

  @media (min-width: ${breakpoints.tablet}px) {
    margin: 0;
  }
`;

const ContentSection = styled(Box)`
  padding: 24px 45px;
  margin: 0 auto;

  @media (min-width: ${breakpoints.tablet}px) {
    padding: 40px;
  }
`;

const SocialLinksContainer = styled(Box)`
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin-top: 16px;
  justify-content: center;
  align-items: center;
`;

const SocialLink = styled.a<{ color: string }>`
  color: ${(props) => props.color};
  font-size: 42px;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-3px);
    filter: brightness(1.2);
  }
`;

const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 32px;

  @media (min-width: ${breakpoints.tablet}px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const StatCard = styled(Flex)<{ color: string }>`
  background: linear-gradient(
    1deg,
    ${(props) => `${props.color}20`} 0%,
    rgba(20, 20, 20, 0.07) 100%
  );
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: ${borderRadius}px;
  padding: 20px 16px;
  //   box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);

  text-align: center;
  transition: transform 0.3s ease;

  flex-direction: column;
  gap: 12px;
  &:hover {
    transform: translateY(-5px);
  }
  &::after {
    content: "";
    position: absolute;
    bottom: 0%;
    border-radius: 3px;
    width: 50%;
    left: 25%;
    height: 10px;
    background: ${(props) => props.color};
  }
`;

const GalleryContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 16px;
  margin-top: 32px;

  @media (min-width: ${breakpoints.tablet}px) {
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  }
`;

const GalleryItem = styled.div`
  aspect-ratio: 1;
  border-radius: ${borderRadius}px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.03);
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const SectionTitle = styled(H2)<{ bgColor?: string }>`
  position: relative;
  margin-top: 12px;
  margin-bottom: 12px;
  padding-bottom: 8px;
  display: inline-block;

  &:after {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    width: 20%;
    height: 12px;
    border-radius: 3px;
    background: ${(props) => props.bgColor ?? colors.electric};
  }
`;

const Description = styled(P)`
  line-height: 1.8;
  color: #ddd;
  white-space: pre-wrap;
  min-width: 200px;
  display: inline-block;
  background-color: ${colors.appBlack};
  padding: 12px 0px;
  width: auto;
  border-radius: ${borderRadius}px;
`;

const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K";
  }
  return num.toString();
};

const ShimmerAnimation = styled.div`
  background: linear-gradient(
    to right,
    rgba(40, 40, 40, 0.2) 0%,
    rgba(80, 80, 80, 0.5) 50%,
    rgba(40, 40, 40, 0.2) 100%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;

  @keyframes shimmer {
    0% {
      background-position: -200% 0;
    }
    100% {
      background-position: 200% 0;
    }
  }
`;

const ShimmerBanner = styled(ShimmerAnimation)`
  height: 120px;
  min-height: 240px;
  max-height: 480px;
  width: 100%;
`;

const ShimmerProfileImage = styled(ShimmerAnimation)`
  width: 140px;
  height: 140px;
  border-radius: 50%;
  margin: 0 auto;
  margin-top: -70px;
  position: relative;
  z-index: 2;

  @media (min-width: ${breakpoints.tablet}px) {
    width: 160px;
    height: 160px;
  }
`;

const ShimmerText = styled(ShimmerAnimation)<{ width: string; height: string }>`
  width: ${(props) => props.width};
  height: ${(props) => props.height};
  border-radius: 4px;
  margin: 10px auto;
`;

const ShimmerSocialIcons = styled.div`
  display: flex;
  gap: 16px;
  justify-content: center;
  margin-top: 20px;
`;

const ShimmerIcon = styled(ShimmerAnimation)`
  width: 32px;
  height: 32px;
  border-radius: 50%;
`;

const ShimmerStatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 32px;

  @media (min-width: ${breakpoints.tablet}px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const ShimmerStatCard = styled(ShimmerAnimation)`
  height: 100px;
  border-radius: ${borderRadius}px;
`;

const ShimmerGallery = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 16px;
  margin-top: 32px;

  @media (min-width: ${breakpoints.tablet}px) {
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  }
`;

const ShimmerGalleryItem = styled(ShimmerAnimation)`
  aspect-ratio: 1;
  border-radius: ${borderRadius}px;
`;

const ArtistName = styled(H1)`
  margin: 0;
  color: #fff;
  font-size: 2.5rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
`;

const UsernameText = styled(H2)<{ color: string }>`
  color: ${(props) => props.color};
  font-size: ${fontSizes.medium}px;
  font-weight: ${fontWeights.medium};
`;

const StatTitle = styled(H3)`
  font-size: 14px;
  color: #aaa;
`;

const StatValue = styled(P)`
  font-size: 32px;
  font-weight: bold;
  color: #fff;
`;

const StatIcon = styled.span<{ color: string }>`
  margin-right: 8px;
  color: ${(props) => props.color};
`;

const TypeBadge = styled.span<{ color: string }>`
  display: inline-block;
  padding: 4px 12px;
  border-radius: 20px;
  background-color: ${(props) => props.color + "20"};
  color: ${(props) => props.color};
  font-size: 14px;
  font-weight: bold;
  margin-top: 8px;
`;

const EventCard = styled.div`
  background: rgba(20, 20, 20, 0.7);
  border-radius: ${borderRadius}px;
  padding: 16px;
  margin-bottom: 12px;
`;

const ServiceCard = styled.div`
  background: rgba(20, 20, 20, 0.7);
  border-radius: ${borderRadius}px;
  padding: 16px;
  margin-bottom: 12px;
`;

const ProductCard = styled.div`
  background: rgba(20, 20, 20, 0.7);
  border-radius: ${borderRadius}px;
  padding: 16px;
  margin-bottom: 12px;
`;

const TestimonialCard = styled(Box)`
  background: rgba(20, 20, 20, 0.7);
  border-radius: ${borderRadius}px;
  padding: 24px;
  margin-bottom: 12px;
  position: relative;
`;

const ContactSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 24px;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  svg {
    color: ${(props) => props.color || "#fff"};
  }
`;

const FullscreenImage = styled.img`
  max-width: 90%;
  max-height: 90vh;
  object-fit: contain;
  border-radius: ${borderRadius}px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
`;

const GalleryNavButton = styled.button<{ position: "left" | "right" }>`
  position: absolute;
  top: 50%;
  ${(props) => (props.position === "left" ? "left: 20px;" : "right: 20px;")}
  transform: translateY(-50%);
  background: rgba(0, 0, 0, 0.6);
  color: white;
  border: none;
  border-radius: 50%;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s ease;
  z-index: ${zIndexes.overlay + 1};

  &:hover {
    background: rgba(0, 0, 0, 0.8);
  }

  @media (max-width: ${breakpoints.mobile}px) {
    width: 36px;
    height: 36px;
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 20px;
  right: 20px;
  background: rgba(0, 0, 0, 0.6);
  color: white;
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s ease;
  z-index: ${zIndexes.overlay + 1};

  &:hover {
    background: rgba(0, 0, 0, 0.8);
  }
`;

const ClickableGalleryItem = styled(GalleryItem)`
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.03);
  }
`;

const EPKView: React.FC<EPKViewProps> = ({
  username,
  epkData: initialEpkData,
}) => {
  const [epkData, setEpkData] = useState<any>(initialEpkData);
  const [loading, setLoading] = useState(!initialEpkData);
  const [error, setError] = useState<string | null>(null);

  // Add these new state variables
  const [fullscreenGallery, setFullscreenGallery] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  // Add state for banner blur effect
  const [bannerBlur, setBannerBlur] = useState(0);

  // Add keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!fullscreenGallery) return;

      switch (e.key) {
        case "ArrowLeft":
          navigateGallery("prev");
          break;
        case "ArrowRight":
          navigateGallery("next");
          break;
        case "ArrowUp":
          navigateGallery("prev");
          break;
        case "ArrowDown":
          navigateGallery("next");
          break;
        case "Escape":
          setFullscreenGallery(false);
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [fullscreenGallery, currentImageIndex]);

  // Add this function to handle gallery navigation
  const navigateGallery = (direction: "prev" | "next") => {
    if (!normalizedData?.mediaImages?.length) return;

    if (direction === "prev") {
      setCurrentImageIndex((prev) =>
        prev === 0 ? normalizedData.mediaImages.length - 1 : prev - 1
      );
    } else {
      setCurrentImageIndex((prev) =>
        prev === normalizedData.mediaImages.length - 1 ? 0 : prev + 1
      );
    }
  };

  // Function to open the fullscreen gallery
  const openGallery = (index: number) => {
    setCurrentImageIndex(index);
    setFullscreenGallery(true);
  };

  useEffect(() => {
    const fetchData = async () => {
      if (initialEpkData) return; // Skip fetching if data was provided

      try {
        setLoading(true);
        const supabase = createClient();

        // First, fetch the user profile by username
        const { data: userData, error: userError } = await supabase
          .from("profiles")
          .select("id")
          .eq("username", username)
          .single();

        if (userError || !userData) {
          throw new Error("User not found");
        }

        // Then fetch the EPK data using the user's ID
        const { data: epkData, error: epkError } = await supabase
          .from("epks")
          .select("*")
          .eq("user_id", userData.id)
          .single();

        if (epkError || !epkData) {
          throw new Error("EPK not found");
        }

        setEpkData({ ...epkData, username });
        setLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
        setLoading(false);
      }
    };

    fetchData();
  }, [username, initialEpkData]);

  // Add scroll event listener to control blur effect
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      // Start blurring after 50px of scroll, max blur of 10px at 200px scroll
      const blurThreshold = 5;
      const maxBlur = 30;
      const maxScrollForBlur = 100;

      if (scrollPosition > blurThreshold) {
        const blurAmount = Math.min(
          maxBlur,
          ((scrollPosition - blurThreshold) /
            (maxScrollForBlur - blurThreshold)) *
            maxBlur
        );
        setBannerBlur(blurAmount);
      } else {
        setBannerBlur(0);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (loading) {
    return (
      <HomeLayout>
        <ViewContainer>
          <ShimmerBanner />

          <Box style={{ padding: "0 24px" }}>
            <ShimmerProfileImage />

            <Box style={{ marginTop: 24, textAlign: "center" }}>
              <ShimmerText width="200px" height="36px" />
              <ShimmerText width="120px" height="24px" />

              <ShimmerSocialIcons>
                <ShimmerIcon />
                <ShimmerIcon />
                <ShimmerIcon />
                <ShimmerIcon />
              </ShimmerSocialIcons>
            </Box>
          </Box>

          <ContentSection>
            <MaxWidthWrapper>
              <Box style={{ marginBottom: 48 }}>
                <ShimmerText width="120px" height="30px" />
                <ShimmerText width="100%" height="20px" />
                <ShimmerText width="100%" height="20px" />
                <ShimmerText width="80%" height="20px" />
              </Box>

              <Box style={{ marginBottom: 48 }}>
                <ShimmerText width="180px" height="30px" />
                <ShimmerStatsContainer>
                  <ShimmerStatCard />
                  <ShimmerStatCard />
                  <ShimmerStatCard />
                  <ShimmerStatCard />
                </ShimmerStatsContainer>
              </Box>

              <Box>
                <ShimmerText width="160px" height="30px" />
                <ShimmerGallery>
                  {[...Array(6)].map((_, index) => (
                    <ShimmerGalleryItem key={index} />
                  ))}
                </ShimmerGallery>
              </Box>
            </MaxWidthWrapper>
          </ContentSection>
        </ViewContainer>
      </HomeLayout>
    );
  }

  if (error || !epkData) {
    return (
      <HomeLayout>
        <ViewContainer>
          <Flex
            style={{
              justifyContent: "center",
              alignItems: "center",
              height: "100vh",
              flexDirection: "column",
            }}
          >
            <H2>Error</H2>
            <P>{error || "EPK not found"}</P>
          </Flex>
        </ViewContainer>
      </HomeLayout>
    );
  }

  const getInitials = () => {
    if (!epkData.name) return "";
    return epkData.name
      .split(" ")
      .map((word: string) => word[0])
      .join("")
      .toUpperCase();
  };

  // Normalize data structure from database to component
  const normalizedData = {
    type: epkData.type || "artist",
    name: epkData.name,
    username: epkData.username,
    description: epkData.description,
    profileImage: epkData.profile_image || null,
    bannerImage: epkData.banner_image || null,
    colorHex: epkData.color_hex,
    socialLinks: epkData.social_links,
    streamingStats: epkData.streaming_stats,
    pastEvents: epkData.past_events || [],
    services: epkData.services || [],
    products: epkData.products || [],
    testimonials: epkData.testimonials || [],
    contactInfo: epkData.contact_info || {},
    mediaImages: epkData.media_images || [],
  };

  // Add this JSX for the fullscreen gallery view
  const renderFullscreenGallery = () => {
    if (!normalizedData?.mediaImages?.length) return null;

    return (
      <Fade show={fullscreenGallery}>
        <FadeOverlay onClick={() => setFullscreenGallery(false)}>
          <Box
            style={{
              position: "relative",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
              height: "100%",
            }}
          >
            <FullscreenImage
              src={normalizedData.mediaImages[currentImageIndex]}
              alt={`Gallery image ${currentImageIndex + 1}`}
            />

            <GalleryNavButton
              position="left"
              onClick={(e) => {
                e.stopPropagation();
                navigateGallery("prev");
              }}
              aria-label="Previous image"
            >
              <FaChevronLeft size={20} />
            </GalleryNavButton>

            <GalleryNavButton
              position="right"
              onClick={(e) => {
                e.stopPropagation();
                navigateGallery("next");
              }}
              aria-label="Next image"
            >
              <FaChevronRight size={20} />
            </GalleryNavButton>

            <CloseButton
              onClick={() => setFullscreenGallery(false)}
              aria-label="Close gallery"
            >
              <FaX size={24} />
            </CloseButton>
          </Box>
        </FadeOverlay>
      </Fade>
    );
  };

  return (
    <HomeLayout>
      <ViewContainer>
        <BannerSection
          bgImage={normalizedData.bannerImage}
          bgColor={normalizedData.colorHex}
          blurAmount={bannerBlur}
        />

        <ProfileSection>
          <MaxWidthWrapper>
            <Flex
              style={{
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: 24,
              }}
            >
              <ProfileImageContainer bgColor={normalizedData.colorHex}>
                {normalizedData.profileImage ? (
                  <img
                    src={normalizedData.profileImage}
                    alt={normalizedData.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  getInitials()
                )}
              </ProfileImageContainer>

              <Box>
                <TypeBadge color={normalizedData.colorHex}>
                  {normalizedData.type === "artist"
                    ? "Artist"
                    : normalizedData.type === "event_producer"
                    ? "Event Producer"
                    : normalizedData.type === "contractor"
                    ? "Contractor"
                    : "Vendor"}
                </TypeBadge>
                <ArtistName>{normalizedData.name}</ArtistName>

                <UsernameText color={normalizedData.colorHex}>
                  @{normalizedData.username}
                </UsernameText>

                <SocialLinksContainer>
                  {normalizedData.socialLinks.instagram && (
                    <SocialLink
                      href={normalizedData.socialLinks.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      color={normalizedData.colorHex}
                      aria-label="Instagram"
                    >
                      <FaInstagram />
                    </SocialLink>
                  )}

                  {normalizedData.socialLinks.twitter && (
                    <SocialLink
                      href={normalizedData.socialLinks.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      color={normalizedData.colorHex}
                      aria-label="Twitter"
                    >
                      <FaTwitter />
                    </SocialLink>
                  )}

                  {normalizedData.socialLinks.facebook && (
                    <SocialLink
                      href={normalizedData.socialLinks.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      color={normalizedData.colorHex}
                      aria-label="Facebook"
                    >
                      <FaFacebook />
                    </SocialLink>
                  )}

                  {normalizedData.socialLinks.website && (
                    <SocialLink
                      href={normalizedData.socialLinks.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      color={normalizedData.colorHex}
                      aria-label="Website"
                    >
                      <FaGlobe />
                    </SocialLink>
                  )}

                  {/* Add streaming platform links for artists */}
                  {normalizedData.type === "artist" && (
                    <>
                      {normalizedData.socialLinks.spotify && (
                        <SocialLink
                          href={normalizedData.socialLinks.spotify}
                          target="_blank"
                          rel="noopener noreferrer"
                          color={normalizedData.colorHex}
                          aria-label="Spotify"
                        >
                          <FaSpotify />
                        </SocialLink>
                      )}

                      {normalizedData.socialLinks.soundcloud && (
                        <SocialLink
                          href={normalizedData.socialLinks.soundcloud}
                          target="_blank"
                          rel="noopener noreferrer"
                          color={normalizedData.colorHex}
                          aria-label="SoundCloud"
                        >
                          <FaSoundcloud />
                        </SocialLink>
                      )}

                      {normalizedData.socialLinks.youtube && (
                        <SocialLink
                          href={normalizedData.socialLinks.youtube}
                          target="_blank"
                          rel="noopener noreferrer"
                          color={normalizedData.colorHex}
                          aria-label="YouTube"
                        >
                          <FaYoutube />
                        </SocialLink>
                      )}

                      {normalizedData.socialLinks.appleMusic && (
                        <SocialLink
                          href={normalizedData.socialLinks.appleMusic}
                          target="_blank"
                          rel="noopener noreferrer"
                          color={normalizedData.colorHex}
                          aria-label="Apple Music"
                        >
                          <FaApple />
                        </SocialLink>
                      )}
                    </>
                  )}
                </SocialLinksContainer>
              </Box>
            </Flex>
          </MaxWidthWrapper>
        </ProfileSection>

        <ContentSection>
          <MaxWidthWrapper>
            {normalizedData.description && (
              <Box
                style={{
                  marginBottom: 4,
                }}
              >
                <Description>{normalizedData.description}</Description>
              </Box>
            )}

            {/* Artist-specific section */}
            {normalizedData.type === "artist" &&
              (normalizedData.streamingStats?.youtube > 0 ||
                normalizedData.streamingStats?.spotify > 0 ||
                normalizedData.streamingStats?.appleMusic > 0 ||
                normalizedData.streamingStats?.soundcloud > 0) && (
                <Box style={{ marginBottom: 12 }}>
                  <SectionTitle bgColor={normalizedData.colorHex}>
                    Streaming Stats
                  </SectionTitle>
                  <StatsContainer>
                    {normalizedData.streamingStats.youtube > 0 && (
                      <StatCard color="#FF0000">
                        <Flex
                          style={{
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <StatIcon color="#FF0000">
                            <FaYoutube size={20} />
                          </StatIcon>
                          <StatTitle>YouTube</StatTitle>
                        </Flex>
                        <StatValue>
                          {formatNumber(normalizedData.streamingStats.youtube)}
                        </StatValue>
                      </StatCard>
                    )}

                    {normalizedData.streamingStats.spotify > 0 && (
                      <StatCard color="#1DB954">
                        <Flex
                          style={{
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <StatIcon color="#1DB954">
                            <FaSpotify size={20} />
                          </StatIcon>
                          <StatTitle>Spotify</StatTitle>
                        </Flex>
                        <StatValue>
                          {formatNumber(normalizedData.streamingStats.spotify)}
                        </StatValue>
                      </StatCard>
                    )}

                    {normalizedData.streamingStats.appleMusic > 0 && (
                      <StatCard color="#FB233B">
                        <Flex
                          style={{
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <StatIcon color="#FB233B">
                            <FaApple size={20} />
                          </StatIcon>
                          <StatTitle>Apple Music</StatTitle>
                        </Flex>
                        <StatValue>
                          {formatNumber(
                            normalizedData.streamingStats.appleMusic
                          )}
                        </StatValue>
                      </StatCard>
                    )}

                    {normalizedData.streamingStats.soundcloud > 0 && (
                      <StatCard color="#FF7700">
                        <Flex
                          style={{
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <StatIcon color="#FF7700">
                            <FaSoundcloud size={20} />
                          </StatIcon>
                          <StatTitle>SoundCloud</StatTitle>
                        </Flex>
                        <StatValue>
                          {formatNumber(
                            normalizedData.streamingStats.soundcloud
                          )}
                        </StatValue>
                      </StatCard>
                    )}
                  </StatsContainer>
                </Box>
              )}

            {/* Event Producer-specific section */}
            {normalizedData.type === "event_producer" &&
              normalizedData.pastEvents &&
              normalizedData.pastEvents.length > 0 && (
                <Box style={{ marginBottom: 12 }}>
                  <SectionTitle bgColor={normalizedData.colorHex}>
                    Past Events
                  </SectionTitle>
                  {normalizedData.pastEvents.map(
                    (event: any, index: number) => (
                      <EventCard key={index}>
                        <H3>{event.title}</H3>
                        <Flex
                          style={{
                            justifyContent: "space-between",
                            marginTop: 8,
                          }}
                        >
                          <P>{new Date(event.date).toLocaleDateString()}</P>
                          <P>{event.venue}</P>
                        </Flex>
                      </EventCard>
                    )
                  )}
                </Box>
              )}

            {/* Contractor-specific section */}
            {normalizedData.type === "contractor" &&
              normalizedData.services &&
              normalizedData.services.length > 0 && (
                <Box style={{ marginBottom: 12 }}>
                  <SectionTitle bgColor={normalizedData.colorHex}>
                    Services
                  </SectionTitle>
                  {normalizedData.services.map(
                    (service: any, index: number) => (
                      <ServiceCard key={index}>
                        <H3>{service.name}</H3>
                        <P style={{ marginTop: 8 }}>{service.description}</P>
                        {service.rate && (
                          <P style={{ marginTop: 8, fontWeight: "bold" }}>
                            {service.rate}
                          </P>
                        )}
                      </ServiceCard>
                    )
                  )}
                </Box>
              )}

            {/* Vendor-specific section */}
            {normalizedData.type === "vendor" &&
              normalizedData.products &&
              normalizedData.products.length > 0 && (
                <Box style={{ marginBottom: 12 }}>
                  <SectionTitle bgColor={normalizedData.colorHex}>
                    Products & Offerings
                  </SectionTitle>
                  {normalizedData.products.map(
                    (product: any, index: number) => (
                      <ProductCard key={index}>
                        <H3>{product.name}</H3>
                        <P style={{ marginTop: 8 }}>{product.description}</P>
                      </ProductCard>
                    )
                  )}
                </Box>
              )}

            {/* Testimonials section - common for all types */}
            {normalizedData.testimonials &&
              normalizedData.testimonials.length > 0 && (
                <Box style={{ marginBottom: 12 }}>
                  <SectionTitle bgColor={normalizedData.colorHex}>
                    Testimonials
                  </SectionTitle>
                  {normalizedData.testimonials.map(
                    (testimonial: any, index: number) => (
                      <TestimonialCard
                        key={index}
                        color={normalizedData.colorHex}
                        style={{
                          backgroundColor: convertToRGBA(
                            normalizedData.colorHex,
                            0.09
                          ),
                        }}
                      >
                        <P style={{ fontStyle: "italic", paddingLeft: 16 }}>
                          {testimonial.quote}
                        </P>
                        <P
                          style={{
                            textAlign: "right",
                            marginTop: 4,
                            fontWeight: fontWeights.bold,
                          }}
                        >
                          — {testimonial.author}
                          {testimonial.company && `, ${testimonial.company}`}
                        </P>
                      </TestimonialCard>
                    )
                  )}
                </Box>
              )}

            {/* Contact Information - common for all types */}
            {/* {normalizedData.contactInfo &&
            Object.values(normalizedData.contactInfo).some(
              (value) => value
            ) && (
              <Box style={{ marginBottom: 12 }}>
                <SectionTitle bgColor={normalizedData.colorHex}>
                  Contact
                </SectionTitle>
                <ContactSection>
                  {normalizedData.contactInfo.email && (
                    <ContactItem color={normalizedData.colorHex}>
                      <FaEnvelope />
                      <P>{normalizedData.contactInfo.email}</P>
                    </ContactItem>
                  )}
                  {normalizedData.contactInfo.phone && (
                    <ContactItem color={normalizedData.colorHex}>
                      <FaPhone />
                      <P>{normalizedData.contactInfo.phone}</P>
                    </ContactItem>
                  )}
                  {normalizedData.contactInfo.location && (
                    <ContactItem color={normalizedData.colorHex}>
                      <FaMapPin />
                      <P>{normalizedData.contactInfo.location}</P>
                    </ContactItem>
                  )}
                </ContactSection>
              </Box>
            )} */}

            {/* Updated Media Gallery section */}
            {normalizedData.mediaImages.length > 0 && (
              <Box>
                <SectionTitle bgColor={normalizedData.colorHex}>
                  Media Gallery
                </SectionTitle>
                <GalleryContainer>
                  {normalizedData.mediaImages.map(
                    (image: string, index: number) => (
                      <ClickableGalleryItem
                        key={index}
                        onClick={() => openGallery(index)}
                      >
                        <img src={image} alt={`Gallery image ${index + 1}`} />
                      </ClickableGalleryItem>
                    )
                  )}
                </GalleryContainer>
              </Box>
            )}
          </MaxWidthWrapper>
        </ContentSection>

        {/* Render the fullscreen gallery */}
        {renderFullscreenGallery()}
      </ViewContainer>
    </HomeLayout>
  );
};

export default EPKView;
