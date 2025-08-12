"use client";
import {
  ArtistGenre,
  ArtistImage,
  ArtistImageContainer,
  ArtistInfo,
  ArtistLocation,
  ArtistName,
  BlurredBackgroundImage,
  BookingSummary,
  DisclaimerSection,
  DisclaimerText,
  DisclaimerTitle,
  EventDetails,
  EventLocation,
  ListPrice,
  PriceLabel,
  PriceValue,
  PricingSection,
  PricingTitle,
  SummaryHeader,
  YourOffer,
} from "@/components/booking/shared";
import InputField from "@/components/InputField";
import Radio from "@/components/InputField/Radio";
import AppLayout from "@/components/Layouts/NewAppLayout";
import {
  Box,
  Button,
  colors,
  devices,
  Flex,
  fontWeights,
  H2,
  H3,
  P,
  padding,
  Row,
  transitionCss,
} from "@/styles";
import { convertToRGBA } from "@/utils";
import React, { useState } from "react";
import { FaChevronRight } from "react-icons/fa6";
import styled from "styled-components";

const options = [
  { value: "full", label: "Full Offer" },
  { value: "10%", label: "10% below list price" },
  { value: "20%", label: "20% below list price" },
  { value: "custom", label: "Custom Offer" },
];

export default function Test4Page() {
  const [selectedOption, setSelectedOption] = useState(options[0].value);
  const [customOffer, setCustomOffer] = useState(1000);
  const [customMessage, setCustomMessage] = useState("");

  const handleOptionChange = (e: any) => {
    setSelectedOption(e.target.value);
  };

  return (
    <AppLayout>
      <Container>
        <H2 style={{ marginBottom: 42 }}> You're almost there...</H2>
        <Row style={{ alignItems: "flex-start" }}>
          <Box style={{ flex: "1 1 auto" }}>
            <OfferTitle>Offer</OfferTitle>

            <Flex $gap={0} $dir="column" style={{ padding: "12px 0" }}>
              <H2
                style={{
                  marginBottom: 12,
                  fontWeight: fontWeights.light,
                  fontSize: 20,
                }}
              >
                Select an offer..
              </H2>
              <P>Your offer..</P>
              {options.map((option, i) => (
                <React.Fragment key={i}>
                  <OfferSelect
                    checked={selectedOption === option.value}
                    onChange={handleOptionChange}
                    value={option.value}
                    name={option.value}
                    style={{
                      fontSize: 16,
                      fontWeight: fontWeights.default,
                      color: colors.black,
                      opacity: selectedOption === option.value ? 1 : 0.65,
                    }}
                    defaultColor={colors.lightGrey100}
                  >
                    {option.label}
                  </OfferSelect>
                  {option.value === "custom" &&
                    selectedOption === option.value && (
                      <InputField
                        value={customOffer}
                        onChange={(e: any) => setCustomOffer(e.target.value)}
                        placeholder="Enter your offer"
                        isLightTheme
                        type="number"
                        min={0}
                        prefix={"$"}
                        style={{
                          padding: 12,
                          fontSize: 18,
                          fontWeight: fontWeights.bold,
                        }}
                        containerStyle={{
                          background: colors.transGray,
                        }}
                      />
                    )}
                </React.Fragment>
              ))}
              <Box style={{ marginTop: 24 }}>
                <InputField
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  placeholder="Enter your message (recommended)"
                  isLightTheme
                  isTextarea
                  style={{
                    width: "100%",
                    minHeight: 140,
                  }}
                  containerStyle={{
                    borderColor: colors.black,
                    borderWidth: 1,
                  }}
                />
              </Box>

              <Box style={{ marginTop: 24 }}>
                <DisclaimerSection>
                  <DisclaimerTitle>
                    Offers are binding only if accepted by the artist.
                  </DisclaimerTitle>
                  <DisclaimerText>
                    If your offer is accepted, payment will be processed
                    immediately. Please note that this sale is not final until
                    your offer is accepted.
                  </DisclaimerText>
                </DisclaimerSection>
              </Box>
              <Button
                style={{
                  padding: 12,
                  fontSize: 16,
                  background: colors.black,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  marginTop: 24,
                  width: "auto",
                  alignSelf: "flex-start",
                  minWidth: 240,
                }}
              >
                Next Steps <FaChevronRight />
              </Button>
            </Flex>
          </Box>
          <SummaryContainer>
            <BookingSummary>
              <SummaryHeader>
                <ArtistImageContainer>
                  <ArtistImage
                    src="https://www.heymantalent.com/media/photos/xh30n0526ioxgg.jpg?d=118336_20240830140531"
                    alt="Luna Rodriguez"
                  />
                </ArtistImageContainer>
                <ArtistInfo>
                  <ArtistName>Luna Rodriguez</ArtistName>
                  <ArtistGenre>Indie Pop Artist</ArtistGenre>
                  <ArtistLocation>📍 New York, NY</ArtistLocation>
                </ArtistInfo>
              </SummaryHeader>

              <EventDetails>
                {/* <EventTitle>Private Performance</EventTitle> */}
                {/* <EventDate>December 15, 2024</EventDate>
                <EventTime>7:00 PM - 10:00 PM</EventTime> */}
                <EventLocation>📍 Private Venue - Manhattan</EventLocation>
              </EventDetails>
              {/* 
              <ServiceBreakdown>
                <BreakdownTitle>Service Details</BreakdownTitle>
                <ServiceItem>
                  <ServiceLabel>Performance Duration</ServiceLabel>
                  <ServiceValue>3 hours</ServiceValue>
                </ServiceItem>
                <ServiceItem>
                  <ServiceLabel>Set Type</ServiceLabel>
                  <ServiceValue>Live Band Performance</ServiceValue>
                </ServiceItem>
                <ServiceItem>
                  <ServiceLabel>Sound System</ServiceLabel>
                  <ServiceValue>Professional PA Included</ServiceValue>
                </ServiceItem>
                <ServiceItem>
                  <ServiceLabel>Travel Distance</ServiceLabel>
                  <ServiceValue>Within 50 miles</ServiceValue>
                </ServiceItem>
              </ServiceBreakdown> */}

              <PricingSection>
                <PricingTitle>Pricing</PricingTitle>
                <ListPrice>
                  <PriceLabel>List Price</PriceLabel>
                  <PriceValue>$5,000</PriceValue>
                </ListPrice>
                <YourOffer>
                  <PriceLabel>Your Offer</PriceLabel>
                  <PriceValue>
                    $
                    {selectedOption === "custom"
                      ? customOffer
                      : selectedOption === "full"
                        ? "5,000"
                        : selectedOption === "10%"
                          ? "4,500"
                          : "4,000"}
                  </PriceValue>
                </YourOffer>
              </PricingSection>
              <BlurredBackgroundImage
                src="https://www.heymantalent.com/media/photos/xh30n0526ioxgg.jpg?d=118336_20240830140531"
                alt="Luna Rodriguez Background"
              />
            </BookingSummary>
          </SummaryContainer>
        </Row>
        <Box></Box>
      </Container>
    </AppLayout>
  );
}

const Container = styled(Box)`
  color: ${colors.black};
  padding: ${padding.mobileY}px ${padding.mobileX}px;
  padding-top: 140px;
  background: colors.white;
  @media ${devices.tablet} {
    padding: ${padding.defaultY}px 45px;
    padding-top: 160px;
  }
`;

const OfferTitle = styled(H3)`
  font-size: 24px;
  max-width: 300px;
  width: 100%;
  font-weight: ${fontWeights.light};
  padding-bottom: 12px;
  padding-left: 12px;
  color: ${colors.black};
  border-bottom: 1px solid ${colors.black};
`;

const OfferSelect = styled(Radio)`
  padding: 16px;
  width: 100%;
  border: solid 1px ${convertToRGBA(colors.black, 0.12)};
  border-radius: 0px;
  ${transitionCss}
  &:hover {
    background: ${colors.transGray};
    opacity: 1 !important;
  }
`;

const SummaryContainer = styled(Box)`
  flex: 1 1 auto;
  width: 100%;

  @media ${devices.tablet} {
    width: auto;
    padding: 0;
  }
`;
