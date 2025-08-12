// style.tsx
import {
  Box,
  Flex,
  H1,
  H3,
  colors,
  devices,
  fontSizes,
  padding,
} from "@/styles";
import styled from "styled-components";

export const NotificationsBell = styled(Flex)`
  flex-direction: row;
  align-items: center;
  gap: 16px;
  color: ${colors.appBlackText};
  font-size: ${fontSizes.default};
  cursor: pointer;
  position: relative;
`;

export const ArtistContainer = styled(Box)`
  background: ${colors.white};
  padding: ${padding.mobileY}px ${padding.mobileX}px;
  @media ${devices.tablet} {
    padding: ${padding.defaultY}px ${padding.defaultX}px;
  }
`;

export const TopSection = styled(Flex)`
  flex-direction: column;
  gap: 36px;
  align-items: center;
  @media ${devices.tablet} {
    flex-direction: row;
    align-items: flex-start;
  }
`;

export const BackButton = styled.button`
  color: ${colors.black};
  font-size: ${fontSizes.medium};
  cursor: pointer;
  text-align: left;
  &:hover {
    text-decoration: underline;
  }
`;

export const ArtworkPreview = styled.img`
  width: 100%;
  max-width: 600px;
  border-radius: 8px;
  margin-top: 36px;
`;

export const ArtistName = styled(H1)`
  margin: 10px;
  color: ${colors.black};
`;

export const ArtistMeta = styled(Box)`
  color: ${colors.lightGrey2};
  font-size: ${fontSizes.medium};
`;

export const FollowSection = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 8px 0;
`;

export const FollowerCount = styled.span`
  color: ${colors.lightGrey2};
  font-size: ${fontSizes.small};
`;

interface FollowButtonProps {
  $active?: boolean;
}

export const FollowButton = styled.button<FollowButtonProps>`
  background: ${({ $active }) => ($active ? colors.black : "transparent")};
  color: ${({ $active }) => ($active ? colors.white : colors.black)};
  border: 1px solid ${colors.black};
  border-radius: 24px;
  padding: 8px 16px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: ${fontSizes.small};
`;

export const TagContainer = styled.div`
  display: flex;
  gap: 6px;
`;

export const Tag = styled.span`
  background-color: ${colors.black};
  color: ${colors.white};
  padding: 4px 10px;
  font-size: ${fontSizes.small};
  border-radius: 12px;
`;

export const ArtistBio = styled.p`
  color: ${colors.black};
  max-width: 600px;
`;

export const GalleryTitle = styled(H3)`
  color: ${colors.black};
  margin-top: 32px;
`;

export const ArtworkGrid = styled(Flex)`
  flex-wrap: wrap;
  gap: 16px;
  justify-content: flex-start;
`;

export const ArtworkThumb = styled.img`
  width: 160px;
  height: 160px;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
`;
