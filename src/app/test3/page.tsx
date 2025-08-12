"use client";

import {
  ArtistName,
  AvailabilityGrid,
  AvailabilityInfo,
  AvailabilitySection,
  BannerSection,
  BookingButton,
  ClickableGalleryItem,
  ContentSection,
  Description,
  FullscreenImage,
  GalleryContainer,
  GalleryNavButton,
  ProfileImageContainer,
  ProfileSection,
  SectionTitle,
  SocialLink,
  SocialLinksContainer,
  StatCard,
  StatIcon,
  StatsContainer,
  StatTitle,
  StatValue,
  TestimonialCard,
  UsernameText,
  ViewContainer,
} from "@/components/artists/shared";
import Fade from "@/components/Fade";
import NewHeader from "@/components/NewHeader";
import { Calendar } from "@/components/ui/calendar";
import {
  Box,
  Button,
  colors,
  FadeOverlay,
  Flex,
  fontWeights,
  H2,
  MaxWidthWrapper,
  P,
  Row,
} from "@/styles";
import { convertToRGBA } from "@/utils";
import { MessageCircle } from "lucide-react";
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

interface EPKViewProps {
  username?: string;
  epkData?: any;
}

// Mock data for the EPK
const mockEPKData = {
  type: "artist",
  name: "Luna Rodriguez",
  username: "lunarodriguez",
  description:
    "Award-winning indie pop artist with over 10 million streams worldwide. Known for ethereal vocals and captivating live performances. Currently touring North America with upcoming album 'Midnight Dreams' releasing Spring 2024.",
  profile_image:
    "https://www.heymantalent.com/media/photos/xh30n0526ioxgg.jpg?d=118336_20240830140531",
  banner_image:
    "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&h=400&fit=crop",
  color_hex: "#8B5CF6",
  social_links: {
    instagram: "https://instagram.com/lunarodriguez",
    twitter: "https://twitter.com/lunarodriguez",
    spotify: "https://open.spotify.com/artist/lunarodriguez",
    youtube: "https://youtube.com/lunarodriguez",
    website: "https://lunarodriguez.com",
  },
  streaming_stats: {
    spotify: 8500000,
    youtube: 2100000,
    appleMusic: 3200000,
    soundcloud: 890000,
  },
  testimonials: [
    {
      quote:
        "Luna's performance at our festival was absolutely magical. The crowd was mesmerized from start to finish.",
      author: "Sarah Chen",
      company: "Sunset Music Festival",
    },
    {
      quote:
        "Professional, talented, and incredibly easy to work with. Luna exceeded all our expectations.",
      author: "Michael Torres",
      company: "Blue Note Venue",
    },
  ],
  media_images: [
    "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop&auto=format&q=80",
    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop&auto=format&q=60",
  ],
  availability: {
    isAvailable: true,
    nextAvailable: "Available for bookings",
    blockedDates: [],
    preferredDates: [],
  },
};

// Custom styled component for the close button to fix the linter error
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
  z-index: 999;

  &:hover {
    background: rgba(0, 0, 0, 0.8);
  }
`;

const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K";
  }
  return num.toString();
};

const ArtistPage = () => {
  const username = "lunarodriguez";
  // Use mock data instead of fetching from Supabase
  const [epkData] = useState<any>(mockEPKData);
  const [error] = useState<string | null>(null);

  // Gallery and interaction state
  const [fullscreenGallery, setFullscreenGallery] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [bannerBlur, setBannerBlur] = useState(0);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);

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

  // Function to handle booking offer
  const handleBookingOffer = () => {
    // TODO: Implement booking offer functionality
    // This could navigate to a booking form or open a modal
    console.log("Opening booking offer for:", normalizedData.name);
    alert(
      `Booking offer functionality for ${normalizedData.name} will be implemented!`
    );
  };

  // Add scroll event listener to control blur effect
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = document.body.scrollTop;
      const blurThreshold = 10;
      const maxBlur = 50;
      const maxScrollForBlur = 400;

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

    document.body.addEventListener("scroll", handleScroll);
    return () => document.body.removeEventListener("scroll", handleScroll);
  }, []);

  if (error || !epkData) {
    return (
      <div>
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
      </div>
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
    username: epkData.username || username,
    description: epkData.description,
    profileImage: epkData.profile_image || null,
    bannerImage: epkData.banner_image || null,
    colorHex: epkData.color_hex,
    socialLinks: epkData.social_links || {},
    streamingStats: epkData.streaming_stats || {},
    pastEvents: epkData.past_events || [],
    services: epkData.services || [],
    products: epkData.products || [],
    testimonials: epkData.testimonials || [],
    contactInfo: epkData.contact_info || {},
    mediaImages: epkData.media_images || [],
    availability: epkData.availability || {
      isAvailable: true,
      nextAvailable: "Available for bookings",
      blockedDates: [],
      preferredDates: [],
    },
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
              <FaX size={16} />
            </CloseButton>
          </Box>
        </FadeOverlay>
      </Fade>
    );
  };

  return (
    <>
      <NewHeader />
      <ViewContainer>
        <BannerSection
          bgImage={normalizedData.bannerImage}
          bgColor={normalizedData.colorHex}
          blurAmount={bannerBlur}
        />

        <ProfileSection>
          <MaxWidthWrapper>
            <Row style={{ alignItems: "flex-start", gap: 24 }}>
              <Row
                style={{
                  gap: 24,
                  flex: "1 1 auto",
                  alignItems: "flex-start",
                }}
              >
                <Box>
                  <ProfileImageContainer bgColor={normalizedData.colorHex}>
                    {normalizedData.profileImage ? (
                      <img
                        src={normalizedData.profileImage}
                        alt={normalizedData.name}
                        style={{
                          width: "200px",
                          height: "200px",
                          objectFit: "cover",
                        }}
                      />
                    ) : (
                      getInitials()
                    )}
                  </ProfileImageContainer>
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

                <Box>
                  <ArtistName>{normalizedData.name}</ArtistName>

                  <UsernameText color={normalizedData.colorHex}>
                    @{normalizedData.username}
                  </UsernameText>
                  <Description>{normalizedData.description}</Description>

                  <AvailabilityInfo>
                    <P
                      style={{
                        color: "#666666",
                        lineHeight: 1.6,
                        marginBottom: 16,
                      }}
                    >
                      "This artist is currently accepting booking requests for
                      events, concerts, and performances. Check the calendar for
                      available dates."
                    </P>

                    <Box
                      style={{
                        padding: 12,
                        backgroundColor: convertToRGBA(
                          normalizedData.colorHex,
                          0.1
                        ),
                        borderRadius: 8,
                        border: `1px solid ${convertToRGBA(normalizedData.colorHex, 0.2)}`,
                      }}
                    >
                      <P
                        style={{
                          color: normalizedData.colorHex,
                          fontWeight: 600,
                          margin: 0,
                          fontSize: 14,
                        }}
                      >
                        💡 Tip: Select a date on the calendar to check
                        availability for that specific day
                      </P>
                    </Box>
                  </AvailabilityInfo>
                </Box>
              </Row>

              {/* Availability Calendar Section */}
              <AvailabilitySection>
                <Button
                  style={{
                    padding: 12,
                    fontSize: 18,
                    background: colors.black,
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                  }}
                >
                  Instant Book <FaChevronRight />
                </Button>
                <BookingButton
                  accentColor={normalizedData.colorHex}
                  onClick={handleBookingOffer}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    minWidth: 200,
                  }}
                >
                  <MessageCircle size={20} />
                  Make an Offer
                </BookingButton>

                <AvailabilityGrid>
                  <Box>
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      disabled={(date) => date < new Date()}
                      className="rounded-md border border-gray-200 bg-white p-3"
                      style={{
                        backgroundColor: "#ffffff",
                        border: "1px solid #e9ecef",
                        borderRadius: "8px",
                      }}
                    />
                    {selectedDate && (
                      <Box
                        style={{
                          marginTop: 12,
                          padding: 12,
                          backgroundColor: "#f8f9fa",
                          borderRadius: 8,
                          border: "1px solid #e9ecef",
                        }}
                      >
                        <P
                          style={{
                            color: "#222222",
                            fontWeight: 600,
                            margin: 0,
                            fontSize: 14,
                          }}
                        >
                          Selected: {selectedDate.toLocaleDateString()}
                        </P>
                        <P
                          style={{
                            color: "#666666",
                            margin: 0,
                            fontSize: 13,
                            marginTop: 4,
                          }}
                        >
                          This date appears to be available for booking
                        </P>
                      </Box>
                    )}
                  </Box>
                </AvailabilityGrid>
              </AvailabilitySection>
            </Row>
          </MaxWidthWrapper>
        </ProfileSection>

        <ContentSection>
          <MaxWidthWrapper>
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
            <Row style={{ gap: 24 }}>
              {/* Artist-specific section */}
              {normalizedData.type === "artist" &&
                (normalizedData.streamingStats?.youtube > 0 ||
                  normalizedData.streamingStats?.spotify > 0 ||
                  normalizedData.streamingStats?.appleMusic > 0 ||
                  normalizedData.streamingStats?.soundcloud > 0) && (
                  <Box style={{ marginBottom: 24, flex: "1 1 auto" }}>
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
                            {formatNumber(
                              normalizedData.streamingStats.youtube
                            )}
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
                            {formatNumber(
                              normalizedData.streamingStats.spotify
                            )}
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
            </Row>
            {/* Testimonials section - common for all types */}
            {normalizedData.testimonials &&
              normalizedData.testimonials.length > 0 && (
                <Box style={{ marginBottom: 24, flex: "1 1 auto" }}>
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
                            0.05
                          ),
                          border: `1px solid ${convertToRGBA(normalizedData.colorHex, 0.15)}`,
                        }}
                      >
                        <P
                          style={{
                            fontStyle: "italic",
                            paddingLeft: 16,
                            color: "#555555",
                          }}
                        >
                          "{testimonial.quote}"
                        </P>
                        <P
                          style={{
                            textAlign: "right",
                            marginTop: 12,
                            fontWeight: fontWeights.bold,
                            color: "#222222",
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
          </MaxWidthWrapper>
        </ContentSection>

        {/* Render the fullscreen gallery */}
        {renderFullscreenGallery()}
      </ViewContainer>
    </>
  );
};

export default ArtistPage;
