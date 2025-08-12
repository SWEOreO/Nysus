import {
  borderRadius,
  Box,
  breakpoints,
  Button,
  colors,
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
import { styled } from "styled-components";

export const ViewContainer = styled.div`
  min-height: 100vh;
  background-color: #ffffff;
  color: #222222;
  overflow-x: hidden;
`;

export const BannerSection = styled.div<{
  bgImage?: string | null;
  bgColor: string;
  blurAmount?: number;
}>`
  height: 240px;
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
    background: linear-gradient(
      to top,
      rgba(0, 0, 0, 0.91),
      rgba(255, 255, 255, 0)
    );
  }
`;

export const ProfileSection = styled(MaxWidthWrapper)`
  padding: 0 45px;
  margin-top: -80px;
  position: relative;
  z-index: 2;

  @media (min-width: ${breakpoints.tablet}px) {
    padding: 0 40px;
    margin-top: -100px;
  }
`;

export const ProfileImageContainer = styled.div<{ bgColor: string }>`
  width: 200px;
  height: 200px;
  min-width: 200px;
  border-radius: 200px;
  overflow: hidden;
  border: 4px solid #ffffff;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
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

export const ContentSection = styled(Box)`
  padding: 0px 24px 24px;
  margin: 0 auto;
`;

export const SocialLinksContainer = styled(Box)`
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin-top: 16px;
  justify-content: flex-start;
  align-items: center;
`;

export const SocialLink = styled.a<{ color: string }>`
  color: ${(props) => props.color};
  font-size: 42px;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-3px);
    filter: brightness(1.2);
  }
`;

export const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 32px;

  @media (min-width: ${breakpoints.tablet}px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

export const StatCard = styled(Flex)<{ color: string }>`
  background: linear-gradient(
    1deg,
    ${(props) => `${props.color}10`} 0%,
    rgba(255, 255, 255, 0.8) 100%
  );
  width: 220px;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid ${(props) => `${props.color}20`};
  border-radius: ${borderRadius}px;
  padding: 20px 16px;

  text-align: center;
  transition: transform 0.3s ease;

  flex-direction: column;
  gap: 12px;
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  }
`;

export const GalleryContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 16px;
  margin-top: 32px;

  @media (min-width: ${breakpoints.tablet}px) {
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  }
`;

export const GalleryItem = styled.div`
  aspect-ratio: 1;
  border-radius: ${borderRadius}px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.03);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const SectionTitle = styled(H2)<{ bgColor?: string }>`
  position: relative;
  margin-top: 4px;
  padding-bottom: 4px;
  display: inline-block;
  color: #222222;
`;

export const Description = styled(P)`
  line-height: 1.8;
  color: #555555;
  white-space: pre-wrap;
  min-width: 200px;
  display: inline-block;
  background-color: #f8f9fa;
  padding: 16px 20px;
  width: auto;
  border-radius: ${borderRadius}px;
  border: 1px solid #e9ecef;
`;

// Shimmer animations updated for light theme
export const ShimmerAnimation = styled.div`
  background: linear-gradient(
    to right,
    rgba(240, 240, 240, 0.3) 0%,
    rgba(200, 200, 200, 0.5) 50%,
    rgba(240, 240, 240, 0.3) 100%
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

export const ShimmerBanner = styled(ShimmerAnimation)`
  height: 120px;
  min-height: 240px;
  max-height: 480px;
  width: 100%;
`;

export const ShimmerProfileImage = styled(ShimmerAnimation)`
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

export const ShimmerText = styled(ShimmerAnimation)<{
  width: string;
  height: string;
}>`
  width: ${(props) => props.width};
  height: ${(props) => props.height};
  border-radius: 4px;
  margin: 10px auto;
`;

export const ShimmerSocialIcons = styled.div`
  display: flex;
  gap: 16px;
  justify-content: center;
  margin-top: 20px;
`;

export const ShimmerIcon = styled(ShimmerAnimation)`
  width: 32px;
  height: 32px;
  border-radius: 50%;
`;

export const ShimmerStatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 32px;

  @media (min-width: ${breakpoints.tablet}px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

export const ShimmerStatCard = styled(ShimmerAnimation)`
  height: 100px;
  border-radius: ${borderRadius}px;
`;

export const ShimmerGallery = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 16px;
  margin-top: 32px;

  @media (min-width: ${breakpoints.tablet}px) {
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  }
`;

export const ShimmerGalleryItem = styled(ShimmerAnimation)`
  aspect-ratio: 1;
  border-radius: ${borderRadius}px;
`;

export const ArtistName = styled(H1)`
  margin: 0;
  color: ${colors.white};
  font-size: 2.5rem;
  text-shadow: none;
`;

export const UsernameText = styled(H2)<{ color: string }>`
  color: ${(props) => props.color};
  font-size: ${fontSizes.medium}px;
  font-weight: ${fontWeights.medium};
`;

export const StatTitle = styled(H3)`
  font-size: 14px;
  color: #666666;
`;

export const StatValue = styled(P)`
  font-size: 32px;
  font-weight: bold;
  color: #222222;
`;

export const StatIcon = styled.span<{ color: string }>`
  margin-right: 8px;
  color: ${(props) => props.color};
`;

export const TypeBadge = styled.span<{ color: string }>`
  display: inline-block;
  padding: 4px 12px;
  border-radius: 20px;
  background-color: ${(props) => props.color + "15"};
  color: ${(props) => props.color};
  font-size: 14px;
  font-weight: bold;
  margin-top: 8px;
  border: 1px solid ${(props) => props.color + "30"};
`;

export const EventCard = styled.div`
  background: #ffffff;
  border: 1px solid #e9ecef;
  border-radius: ${borderRadius}px;
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
`;

export const ServiceCard = styled.div`
  background: #ffffff;
  border: 1px solid #e9ecef;
  border-radius: ${borderRadius}px;
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
`;

export const ProductCard = styled.div`
  background: #ffffff;
  border: 1px solid #e9ecef;
  border-radius: ${borderRadius}px;
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
`;

export const TestimonialCard = styled(Box)`
  background: #ffffff;
  border: 1px solid #e9ecef;
  border-radius: ${borderRadius}px;
  padding: 24px;
  margin-bottom: 12px;
  position: relative;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
`;

export const ContactSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 24px;
`;

export const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  svg {
    color: ${(props) => props.color || "#222"};
  }
`;

export const FullscreenImage = styled.img`
  max-width: 90%;
  max-height: 90vh;
  object-fit: contain;
  border-radius: ${borderRadius}px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
`;

export const GalleryNavButton = styled.button<{ position: "left" | "right" }>`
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

export const CloseButton = styled.button`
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

export const ClickableGalleryItem = styled(GalleryItem)`
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.03);
  }
`;

// New styled components for availability and booking
export const AvailabilitySection = styled(Flex)`
  background: #ffffff;
  border: 1px solid #e9ecef;
  border-radius: ${borderRadius}px;
  padding: 24px;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  max-width: 320px;
  flex-direction: column;
  gap: 6px;
  align-items: center;
`;

export const BookingSection = styled.div`
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  border: 2px solid #e9ecef;
  border-radius: ${borderRadius}px;
  padding: 32px 24px;
  margin-bottom: 24px;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
`;

export const BookingButton = styled(Button)<{ accentColor: string }>`
  background: ${(props) => props.accentColor};
  color: white;
  padding: 12px;
  font-size: 18px;
  font-weight: 600;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
`;

export const AvailabilityGrid = styled(Flex)`
  display: flex;
  gap: 24px;
  margin-top: 20px;
  flex-direction: column;
`;

export const AvailabilityInfo = styled.div`
  padding: 16px;
  margin-top: 12px;
  background: #f8f9fa;
  border-radius: ${borderRadius}px;
  border: 1px solid #e9ecef;
`;

export const AvailabilityStatus = styled.div<{ isAvailable: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  background: ${(props) => (props.isAvailable ? "#d4edda" : "#f8d7da")};
  color: ${(props) => (props.isAvailable ? "#155724" : "#721c24")};
  border: 1px solid ${(props) => (props.isAvailable ? "#c3e6cb" : "#f5c6cb")};
  margin-bottom: 16px;
`;
