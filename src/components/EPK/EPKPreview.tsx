import { Box, colors, Flex, H1, H2, H3, P } from "@/styles";
import { borderRadius } from "@/styles/constants";
import { EPKType } from "@/types";
import React from "react";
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
import styled from "styled-components";

interface EPKPreviewProps {
  epkData: EPKType;
}

const PreviewContainer = styled.div`
  height: 100%;
  background-color: #000;
  color: #fff;
  overflow-y: auto;
  position: relative;
`;

const BannerSection = styled.div<{ bgImage?: string | null; bgColor: string }>`
  height: 30vh;
  min-height: 180px;
  max-height: 300px;
  background-image: ${(props) =>
    props.bgImage ? `url(${props.bgImage})` : "none"};
  background-color: ${(props) =>
    !props.bgImage ? props.bgColor : "transparent"};
  background-size: cover;
  background-position: center;
  position: relative;
`;

const ProfileSection = styled.div`
  padding: 0 16px;
  margin-top: -60px;
  position: relative;
  z-index: 2;
`;

const ProfileImageContainer = styled.div<{ bgColor: string }>`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid #000;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  background-color: ${(props) => props.bgColor};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 32px;
  font-weight: bold;
  margin: 0 auto;

  @media (min-width: 768px) {
    margin: 0;
  }
`;

const ContentSection = styled.div`
  padding: 16px;
  max-width: 100%;
  margin: 0 auto;
`;

const SocialLinksContainer = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 12px;
  justify-content: center;

  @media (min-width: 768px) {
    justify-content: flex-start;
  }
`;

const SocialLink = styled.span<{ color?: string }>`
  color: ${(props) => props.color || "#fff"};
  font-size: 42px;
`;

const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-top: 24px;
`;

const StatCard = styled.div<{ color: string }>`
  background: rgba(20, 20, 20, 0.7);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: ${borderRadius}px;
  padding: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  border-left: 3px solid ${(props) => props.color};
  text-align: center;

  h3 {
    font-size: 12px;
    color: #aaa;
    margin-bottom: 4px;
  }

  p {
    font-size: 18px;
    font-weight: bold;
    color: #fff;
  }

  .icon {
    margin-right: 6px;
    color: ${(props) => props.color};
  }
`;

const GalleryContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
  gap: 8px;
  margin-top: 24px;
`;

const GalleryItem = styled.div`
  aspect-ratio: 1;
  border-radius: ${borderRadius}px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const SectionTitle = styled(H2)`
  position: relative;
  margin-bottom: 16px;
  padding-bottom: 8px;
  display: inline-block;
  font-size: 18px;
`;

const Description = styled(P)`
  line-height: 1.6;
  color: #ddd;
  white-space: pre-wrap;
  font-size: 14px;
  max-height: 120px;
  overflow: hidden;
  position: relative;
`;

const PreviewLabel = styled.div`
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  z-index: 10;
`;

const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K";
  }
  return num.toString();
};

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

const TestimonialCard = styled.div`
  background: rgba(20, 20, 20, 0.7);
  border-radius: ${borderRadius}px;
  padding: 16px;
  margin-bottom: 12px;
  position: relative;

  &:before {
    content: '"';
    position: absolute;
    top: 8px;
    left: 12px;
    font-size: 48px;
    color: ${(props) => props.color || "#444"};
    opacity: 0.3;
  }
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

const EPKPreview: React.FC<EPKPreviewProps> = ({ epkData }) => {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase();
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "artist":
        return "Artist";
      case "event_producer":
        return "Event Producer";
      case "contractor":
        return "Contractor";
      case "vendor":
        return "Vendor";
      default:
        return "Professional";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "artist":
        return colors.electric;
      case "event_producer":
        return colors.blue;
      case "contractor":
        return colors.green;
      case "vendor":
        return colors.orange;
      default:
        return colors.electric;
    }
  };

  return (
    <PreviewContainer>
      <PreviewLabel>PREVIEW</PreviewLabel>

      <BannerSection bgImage={epkData.bannerImage} bgColor={epkData.colorHex} />

      <ProfileSection>
        <Flex style={{ alignItems: "center", gap: 16 }}>
          <ProfileImageContainer bgColor={epkData.colorHex}>
            {epkData.profileImage ? (
              <img
                src={epkData.profileImage}
                alt={epkData.name}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              getInitials(epkData.name)
            )}
          </ProfileImageContainer>

          <Box>
            <H1
              style={{
                margin: 0,
                color: "#fff",
                fontSize: "1.8rem",
                textShadow: "0 2px 4px rgba(0,0,0,0.3)",
              }}
            >
              {epkData.name}
            </H1>

            <TypeBadge color={getTypeColor(epkData.type)}>
              {getTypeLabel(epkData.type)}
            </TypeBadge>

            <SocialLinksContainer>
              {epkData.socialLinks.instagram && (
                <SocialLink color={epkData.colorHex}>
                  <FaInstagram />
                </SocialLink>
              )}

              {epkData.socialLinks.twitter && (
                <SocialLink color={epkData.colorHex}>
                  <FaTwitter />
                </SocialLink>
              )}

              {epkData.socialLinks.facebook && (
                <SocialLink color={epkData.colorHex}>
                  <FaFacebook />
                </SocialLink>
              )}

              {epkData.socialLinks.website && (
                <SocialLink color={epkData.colorHex}>
                  <FaGlobe />
                </SocialLink>
              )}

              {epkData.type === "artist" && (
                <>
                  {epkData.socialLinks.spotify && (
                    <SocialLink color={epkData.colorHex}>
                      <FaSpotify />
                    </SocialLink>
                  )}

                  {epkData.socialLinks.soundcloud && (
                    <SocialLink color={epkData.colorHex}>
                      <FaSoundcloud />
                    </SocialLink>
                  )}

                  {epkData.socialLinks.youtube && (
                    <SocialLink color={epkData.colorHex}>
                      <FaYoutube />
                    </SocialLink>
                  )}

                  {epkData.socialLinks.appleMusic && (
                    <SocialLink color={epkData.colorHex}>
                      <FaApple />
                    </SocialLink>
                  )}
                </>
              )}
            </SocialLinksContainer>
          </Box>
        </Flex>
      </ProfileSection>

      <ContentSection>
        {epkData.description && (
          <Box style={{ marginBottom: 12 }}>
            <SectionTitle>About</SectionTitle>
            <Description>{epkData.description}</Description>
          </Box>
        )}

        {epkData.type === "artist" && epkData.streamingStats && (
          <Box style={{ marginBottom: 12 }}>
            <SectionTitle>Streaming Stats</SectionTitle>
            <StatsContainer>
              {epkData.streamingStats?.youtube > 0 && (
                <StatCard color="#FF0000">
                  <Flex
                    style={{
                      alignItems: "center",
                      marginBottom: 4,
                      justifyContent: "center",
                    }}
                  >
                    <FaYoutube className="icon" size={16} />
                    <H3>YouTube</H3>
                  </Flex>
                  <P>{formatNumber(epkData.streamingStats?.youtube)}</P>
                </StatCard>
              )}

              {epkData.streamingStats?.spotify > 0 && (
                <StatCard color="#1DB954">
                  <Flex
                    style={{
                      alignItems: "center",
                      marginBottom: 4,
                      justifyContent: "center",
                    }}
                  >
                    <FaSpotify className="icon" size={16} />
                    <H3>Spotify</H3>
                  </Flex>
                  <P>{formatNumber(epkData.streamingStats?.spotify)}</P>
                </StatCard>
              )}

              {epkData.streamingStats?.appleMusic > 0 && (
                <StatCard color="#FB233B">
                  <Flex
                    style={{
                      alignItems: "center",
                      marginBottom: 4,
                      justifyContent: "center",
                    }}
                  >
                    <FaApple className="icon" size={16} />
                    <H3>Apple Music</H3>
                  </Flex>
                  <P>{formatNumber(epkData.streamingStats?.appleMusic)}</P>
                </StatCard>
              )}

              {epkData.streamingStats?.soundcloud > 0 && (
                <StatCard color="#FF7700">
                  <Flex
                    style={{
                      alignItems: "center",
                      marginBottom: 4,
                      justifyContent: "center",
                    }}
                  >
                    <FaSoundcloud className="icon" size={16} />
                    <H3>SoundCloud</H3>
                  </Flex>
                  <P>{formatNumber(epkData.streamingStats?.soundcloud)}</P>
                </StatCard>
              )}
            </StatsContainer>
          </Box>
        )}

        {epkData.type === "event_producer" &&
          epkData.pastEvents &&
          epkData.pastEvents.length > 0 && (
            <Box style={{ marginBottom: 12 }}>
              <SectionTitle>Past Events</SectionTitle>
              {epkData.pastEvents.map((event, index) => (
                <EventCard key={index}>
                  <H3>{event.title}</H3>
                  <Flex
                    style={{ justifyContent: "space-between", marginTop: 8 }}
                  >
                    <P>{new Date(event.date).toLocaleDateString()}</P>
                    <P>{event.venue}</P>
                  </Flex>
                </EventCard>
              ))}
            </Box>
          )}

        {epkData.type === "contractor" &&
          epkData.services &&
          epkData.services.length > 0 && (
            <Box style={{ marginBottom: 12 }}>
              <SectionTitle>Services</SectionTitle>
              {epkData.services.map((service, index) => (
                <ServiceCard key={index}>
                  <H3>{service.name}</H3>
                  <P style={{ marginTop: 8 }}>{service.description}</P>
                  {service.rate && (
                    <P style={{ marginTop: 8, fontWeight: "bold" }}>
                      {service.rate}
                    </P>
                  )}
                </ServiceCard>
              ))}
            </Box>
          )}

        {epkData.type === "vendor" &&
          epkData.products &&
          epkData.products.length > 0 && (
            <Box style={{ marginBottom: 12 }}>
              <SectionTitle>Products & Offerings</SectionTitle>
              {epkData.products.map((product, index) => (
                <ProductCard key={index}>
                  <H3>{product.name}</H3>
                  <P style={{ marginTop: 8 }}>{product.description}</P>
                </ProductCard>
              ))}
            </Box>
          )}

        {epkData.testimonials && epkData.testimonials.length > 0 && (
          <Box style={{ marginBottom: 12 }}>
            <SectionTitle>Testimonials</SectionTitle>
            {epkData.testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} color={epkData.colorHex}>
                <P style={{ fontStyle: "italic", paddingLeft: 16 }}>
                  "{testimonial.quote}"
                </P>
                <P
                  style={{
                    textAlign: "right",
                    marginTop: 8,
                    fontWeight: "bold",
                  }}
                >
                  — {testimonial.author}
                  {testimonial.company && `, ${testimonial.company}`}
                </P>
              </TestimonialCard>
            ))}
          </Box>
        )}

        {/* {epkData.contactInfo && (
          <Box style={{ marginBottom: 12 }}>
            <SectionTitle>Contact</SectionTitle>
            <ContactSection>
              {epkData.contactInfo.email && (
                <ContactItem color={epkData.colorHex}>
                  <FaEnvelope />
                  <P>{epkData.contactInfo.email}</P>
                </ContactItem>
              )}
              {epkData.contactInfo.phone && (
                <ContactItem color={epkData.colorHex}>
                  <FaPhone />
                  <P>{epkData.contactInfo.phone}</P>
                </ContactItem>
              )}
              {epkData.contactInfo.location && (
                <ContactItem color={epkData.colorHex}>
                  <FaMapMarkerAlt />
                  <P>{epkData.contactInfo.location}</P>
                </ContactItem>
              )}
            </ContactSection>
          </Box>
        )} */}

        {epkData.mediaImages.length > 0 && (
          <Box>
            <SectionTitle>Media Gallery</SectionTitle>
            <GalleryContainer>
              {epkData.mediaImages.map((image, index) => (
                <GalleryItem key={index}>
                  <img
                    src={image}
                    alt={`Gallery image ${index + 1}`}
                    loading="lazy"
                  />
                </GalleryItem>
              ))}
            </GalleryContainer>
          </Box>
        )}
      </ContentSection>
    </PreviewContainer>
  );
};

export default EPKPreview;
