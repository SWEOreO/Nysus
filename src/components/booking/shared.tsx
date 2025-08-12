import { Box, colors, Flex, fontSizes, fontWeights, H3, P } from "@/styles";
import { convertToRGBA } from "@/utils";
import styled from "styled-components";

export const DisclaimerSection = styled(Box)`
  padding: 20px;
  background: ${colors.transGray};
  border-radius: 8px;
  border-left: 4px solid ${colors.black};
`;

export const DisclaimerTitle = styled(H3)`
  font-size: 16px;
  font-weight: ${fontWeights.bold};
  color: ${colors.black};
  margin-bottom: 8px;
`;

export const DisclaimerText = styled.p`
  font-size: 14px;
  color: ${colors.black};
  opacity: 0.8;
  line-height: 1.4;
  margin: 0;
`;

export const BookingSummary = styled(Box)`
  background: ${colors.white};
  border-radius: 12px;
  padding: 24px;
  margin-left: 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  height: fit-content;
  z-index: 1;
  overflow: hidden;
  margin-top: 16px;
  width: 100%;

  @media (max-width: 768px) {
    margin: 0px;
    width: auto;
  }
`;

export const BlurredBackgroundImage = styled.img`
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: blur(32px);
  rotate: 20deg;
  opacity: 0.2;
  z-index: -1;
`;

export const SummaryHeader = styled(Flex)`
  gap: 16px;
  margin-bottom: 24px;
  align-items: flex-start;
  flex-direction: column;
`;

export const ArtistImageContainer = styled(Box)`
  width: 80px;
  height: 80px;
  border-radius: 24px;
  overflow: hidden;
`;

export const ArtistImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  align-self: flex-start;
`;

export const ArtistInfo = styled(Flex)`
  flex-flow: row wrap;
  gap: 8px;
  flex: 1;
  align-items: center;
  align-self: flex-start;
`;

export const ArtistName = styled(H3)`
  font-size: ${fontSizes.default};
  color: ${colors.black};
`;

export const ArtistGenre = styled(P)`
  font-size: ${fontSizes.small};
  color: ${colors.black};
  opacity: 0.7;
`;

export const ArtistLocation = styled(P)`
  font-size: 12px;
  color: ${colors.black};
  opacity: 0.6;
  margin: 0;
`;

export const EventDetails = styled(Flex)`
  flex-direction: column;
  gap: 2px;
  margin-bottom: 8px;
  padding: 16px;
  background: ${colors.transGray};
  border-radius: 8px;
  font-size: ${fontSizes.default};
`;

export const EventTitle = styled(H3)`
  font-size: 18px;
  font-weight: ${fontWeights.bold};
  color: ${colors.black};
`;

export const EventDate = styled(P)``;

export const EventTime = styled(P)`
  opacity: 0.8;
`;

export const EventLocation = styled(P)`
  font-size: 14px;
  color: ${colors.black};
  opacity: 0.8;
  margin: 0;
`;

export const ServiceBreakdown = styled(Box)`
  margin-bottom: 24px;
`;

export const BreakdownTitle = styled(H3)`
  font-size: 16px;
  font-weight: ${fontWeights.bold};
  color: ${colors.black};
  margin: 0 0 12px 0;
`;

export const ServiceItem = styled(Flex)`
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid ${convertToRGBA(colors.black, 0.05)};

  &:last-child {
    border-bottom: none;
  }
`;

export const ServiceLabel = styled(P)`
  font-size: 14px;
  color: ${colors.black};
  opacity: 0.7;
  margin: 0;
`;

export const ServiceValue = styled(P)`
  font-size: 14px;
  font-weight: ${fontWeights.medium};
  color: ${colors.black};
  margin: 0;
`;

export const PricingSection = styled(Box)`
  margin-bottom: 24px;
  padding: 16px;
  background: ${convertToRGBA(colors.black, 0.02)};
  border-radius: 8px;
`;

export const PricingTitle = styled(H3)`
  font-size: 16px;
  font-weight: ${fontWeights.bold};
  color: ${colors.black};
  margin: 0 0 12px 0;
`;

export const ListPrice = styled(Flex)`
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

export const YourOffer = styled(Flex)`
  justify-content: space-between;
  align-items: center;
  padding-top: 8px;
  border-top: 1px solid ${convertToRGBA(colors.black, 0.1)};
`;

export const PriceLabel = styled(P)`
  font-size: 14px;
  color: ${colors.black};
  opacity: 0.7;
  margin: 0;
`;

export const PriceValue = styled(P)`
  font-size: 16px;
  font-weight: ${fontWeights.bold};
  color: ${colors.black};
  margin: 0;
`;
