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
import Select from "@/components/InputField/Select";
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
} from "@/styles";
import { useState } from "react";
import { FaChevronRight } from "react-icons/fa6";
import styled from "styled-components";

const performanceLengthOptions = [
  { value: "15", label: "15 minutes" },
  { value: "30", label: "30 minutes" },
  { value: "45", label: "45 minutes" },
  { value: "60", label: "60 minutes" },
];

const eventTypeOptions = [
  { value: "birthday", label: "Birthday" },
  { value: "brand", label: "Brand" },
  { value: "corporate", label: "Corporate" },
  { value: "club", label: "Club" },
  { value: "festival", label: "Festival" },
  { value: "other", label: "Other" },
];

export default function Test5Page() {
  const [formData, setFormData] = useState({
    date: "2024-12-15", // prefilled from earlier step
    startTime: "",
    performanceLength: "60",
    venueName: "",
    address: "",
    eventType: "",
    notes: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const formatTime = (time: string) => {
    if (!time) return "";
    const [hours, minutes] = time.split(":");
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? "PM" : "AM";
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <AppLayout>
      <Container>
        <H2 style={{ marginBottom: 42 }}>Finalize Details</H2>
        <Row style={{ alignItems: "flex-start" }}>
          <Box style={{ flex: "1 1 auto" }}>
            <FormHeader>
              <FormTitle
                style={{
                  color: colors.lightGrey100,
                  borderColor: colors.lightGrey100,
                }}
              >
                Offer Details
              </FormTitle>
              <FormTitle>Event Details</FormTitle>
            </FormHeader>

            <Flex $gap={24} $dir="column" style={{ padding: "12px 0" }}>
              {/* Date & Time Section */}
              <Section>
                <SectionTitle>Date & Time</SectionTitle>
                <Flex $gap={8} $dir="row" $wrap="wrap">
                  <InputField
                    value={formData.date}
                    onChange={(e) => handleInputChange("date", e.target.value)}
                    placeholder="Date"
                    label="Date"
                    isLightTheme
                    type="date"
                    containerStyle={{
                      borderWidth: 1,
                      width: "auto",
                      flex: "1 1 auto",
                    }}
                  />

                  <InputField
                    value={formData.startTime}
                    onChange={(e) =>
                      handleInputChange("startTime", e.target.value)
                    }
                    placeholder="Start Time"
                    label="Start Time"
                    isLightTheme
                    type="time"
                    required
                    containerStyle={{
                      borderWidth: 1,
                      width: "auto",
                      flex: "1 1 auto",
                    }}
                  />

                  <Box style={{ flex: "1 1 auto" }}>
                    <Select
                      value={formData.performanceLength}
                      label="Performance Length"
                      onChange={(e) =>
                        handleInputChange("performanceLength", e.target.value)
                      }
                      style={{
                        borderWidth: 1,
                        width: "auto",
                      }}
                      isLightTheme
                    >
                      {performanceLengthOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </Select>
                  </Box>
                </Flex>
              </Section>

              {/* Location Section */}
              <Section>
                <SectionTitle>Location</SectionTitle>
                <Flex $gap={16} $dir="row" $wrap="wrap">
                  <InputField
                    value={formData.venueName}
                    onChange={(e) =>
                      handleInputChange("venueName", e.target.value)
                    }
                    placeholder="Venue Name (optional)"
                    label="Venue Name (optional)"
                    isLightTheme
                    style={{ flex: "1 1 250px" }}
                    containerStyle={{
                      borderWidth: 1,
                      width: "auto",
                      flex: "1 1 auto",
                    }}
                  />

                  <InputField
                    value={formData.address}
                    onChange={(e) =>
                      handleInputChange("address", e.target.value)
                    }
                    placeholder="Address*"
                    label="Address"
                    isLightTheme
                    required
                    style={{ flex: "2 1 400px" }}
                    containerStyle={{
                      borderWidth: 1,
                      width: "auto",
                      flex: "1 1 auto",
                    }}
                  />
                </Flex>
              </Section>

              {/* Event Type Section */}
              <Section>
                <Select
                  value={formData.eventType}
                  isLightTheme
                  label="Event Type (optional)"
                  onChange={(e) =>
                    handleInputChange("eventType", e.target.value)
                  }
                  style={{
                    width: "100%",
                  }}
                >
                  <option value="">Select event type</option>
                  {eventTypeOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Select>
              </Section>

              {/* Notes Section */}
              <Section>
                <SectionTitle>Notes for Artist (Optional)</SectionTitle>
                <P
                  style={{
                    marginBottom: 12,
                    fontSize: 14,
                    color: colors.lightGrey600,
                  }}
                >
                  Tell the artist anything they should know (vibe, audience,
                  etc.)
                </P>
                <InputField
                  value={formData.notes}
                  onChange={(e) => handleInputChange("notes", e.target.value)}
                  placeholder="Enter any additional details..."
                  isLightTheme
                  isTextarea
                  style={{
                    width: "100%",
                    minHeight: 120,
                    fontSize: 16,
                  }}
                  containerStyle={{
                    borderColor: colors.black,
                    borderWidth: 1,
                  }}
                />
              </Section>

              <Button
                style={{
                  padding: 16,
                  fontSize: 18,
                  background: colors.black,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  marginTop: 24,
                  width: "auto",
                  alignSelf: "flex-start",
                  minWidth: 200,
                }}
              >
                Send Offer <FaChevronRight />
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
                <EventLocation>
                  📍 {formData.venueName || "Private Venue"} -{" "}
                  {formData.address ? "Address provided" : "Location TBD"}
                </EventLocation>
                {formData.date && (
                  <P style={{ margin: "8px 0", fontSize: 14 }}>
                    📅 {formatDate(formData.date)}
                  </P>
                )}
                {formData.startTime && (
                  <P style={{ margin: "8px 0", fontSize: 14 }}>
                    ⏰ {formatTime(formData.startTime)}
                  </P>
                )}
                {formData.performanceLength && (
                  <P style={{ margin: "8px 0", fontSize: 14 }}>
                    ⏱️{" "}
                    {
                      performanceLengthOptions.find(
                        (opt) => opt.value === formData.performanceLength
                      )?.label
                    }
                  </P>
                )}
              </EventDetails>

              <PricingSection>
                <PricingTitle>Pricing</PricingTitle>
                <ListPrice>
                  <PriceLabel>List Price</PriceLabel>
                  <PriceValue>$5,000</PriceValue>
                </ListPrice>
                <YourOffer>
                  <PriceLabel>Your Offer</PriceLabel>
                  <PriceValue>$5,000</PriceValue>
                </YourOffer>
              </PricingSection>
              <BlurredBackgroundImage
                src="https://www.heymantalent.com/media/photos/xh30n0526ioxgg.jpg?d=118336_20240830140531"
                alt="Luna Rodriguez Background"
              />
            </BookingSummary>
          </SummaryContainer>
        </Row>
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

const FormHeader = styled(Flex)`
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
  padding-left: 12px;
`;

const BackButton = styled(Button)`
  padding: 8px 12px;
  background: ${colors.lightGrey100};
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: ${colors.black};
  border: none;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background: ${colors.lightGrey2};
  }
`;

const CheckIcon = styled.span`
  color: ${colors.green};
`;

const FormTitle = styled(H3)`
  font-size: 24px;
  max-width: 300px;
  width: 100%;
  font-weight: ${fontWeights.light};
  padding-bottom: 12px;
  padding-left: 12px;
  color: ${colors.black};
  border-bottom: 1px solid ${colors.black};
`;

const Section = styled(Box)`
  margin-bottom: 8px;
`;

const SectionTitle = styled(H3)`
  font-size: 18px;
  font-weight: ${fontWeights.medium};
  margin-bottom: 16px;
  color: ${colors.black};
`;

const SummaryContainer = styled(Box)`
  flex: 1 1;
  width: 100%;

  @media ${devices.tablet} {
    width: auto;
    padding: 0;
  }
`;
