"use client";
import {
  borderRadius,
  Box,
  Button,
  ButtonLink,
  Caption,
  colors,
  devices,
  Flex,
  FlexRow,
  fontSizes,
  fontWeights,
  H1,
  H2,
  H3,
  MaxWidthWrapper,
  P,
  PaddingWrapper,
  StyledA,
} from "@/styles";
import ReactPlayer from "react-player";

import { EventType } from "@/types";
import { convertToRGBA, dateFormatter } from "@/utils";
import {
  InfoCircleOutlined,
  InstagramOutlined,
  SpotifyOutlined,
  YoutubeFilled,
} from "@ant-design/icons";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useMemo } from "react";
import { FaSoundcloud } from "react-icons/fa6";
import styled from "styled-components";
import Layout from "../Layouts/HomeLayout";

// Styled components
const PageContainer = styled(PaddingWrapper)`
  margin: 0 auto;
  height: 100%;
  flex: 1;
  color: ${colors.white};
  align-self: center;
`;

const EventImage = styled.img`
  width: 100%;
  object-fit: cover;
  border-radius: 8px;
  height: auto;
  max-height: 420px;
  aspect-ratio: 1 / 1;
  position: sticky;
  top: 0;

  @media ${devices.tablet} {
    max-height: unset;
  }
`;

const EventTitle = styled(H1)`
  font-size: 1.25em;
  margin-top: 20px;
  @media ${devices.tablet} {
    font-size: 2.5em;
  }
`;

const EventInfo = styled(Box)``;

const EventDate = styled(H2)`
  font-size: ${fontSizes.defaultPlus};
  color: ${colors.yellow};
  font-weight: ${fontWeights.semiBold};
`;

const Venue = styled(P)`
  font-size: 1.2em;
  color: ${colors.white};
`;

const Description = styled(P)`
  // background: #0000000a;
  // padding: 24px;
  margin-top: 16px;
  border-radius: ${borderRadius}px;
  font-size: ${fontSizes.defaultPlus};
`;

const BuyButton = styled(ButtonLink)<{ disabled?: boolean }>`
  font-size: ${fontSizes.defaultPlus};
  font-weight: ${fontWeights.medium};
  padding-left: 12px;
  padding-right: 12px;
  min-width: 162px;
  border-radius: ${borderRadius}px;

  ${({ disabled }) =>
    disabled &&
    `
   
    background: ${colors.darkGrey700};
    color: ${colors.darkGrey};

    `}
`;

const Background = styled(Box)`
  flex: 1;
  min-height: 100vh;
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
`;

const Blur = styled(Flex)`
  height: 100%;

  min-height: 100vh;
  padding: 24px 0;
  background: ${convertToRGBA(colors.appBlack, 0.996)};
  flex-direction: column;

  @media ${devices.tablet} {
    background: #000000ab;
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
  }
`;

const Row = styled(FlexRow)`
  flex-direction: column;
  gap: 24px;

  @media ${devices.tablet} {
    flex-direction: row;
  }
`;

const PriceInfo = styled(Flex)`
  padding: 16px 16px;
  border-radius: ${borderRadius}px;
  background: rgb(25 25 28 / 42 %);

  align-items: center;

  position: fixed;
  bottom: 0;
  z-index: 4;
  width: 100%;
  margin: auto;
  left: 0;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);

  @media ${devices.tablet} {
    background: #00000070;
    margin: 16px auto;
    position: sticky;
    backdrop-filter: unset;
  }
`;

const Price = styled(P)`
  font-size: ${fontSizes.medium};
  font-weight: ${fontWeights.bold};
`;

const Name = styled(P)`
  font-weight: ${fontWeights.medium};
  font-size: ${fontSizes.defaultPlus};
`;

const StyledH3 = styled(H3)`
  color: ${colors.white};
`;

const Left = styled(Box)`
  flex: 1;
  max-width: 900px;
  position: relative;

  @media ${devices.tablet} {
    align-self: flex-start;
  }
`;

const StyledImage = styled.img`
  border-radius: ${borderRadius}px;
  aspect-ratio: 1 / 1;
  max-width: 120px;
  flex: 1;
  object-fit: cover;
`;

const MapsButton = styled(Button)`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  @media ${devices.tablet} {
    width: auto;
    margin-right: auto;
  }
`;
const NysusEventsPage: React.FC<{ event: EventType }> = ({ event }) => {
  const router = useRouter();
  const imageUrl = event.image_url;

  const date = useMemo(
    () => dateFormatter(event.date),
    [event.date, dateFormatter]
  );

  console.log(event);

  const renderedSounds = useMemo(() => {
    if (!event.sounds) return null;

    const sounds = event.sounds.map(({ title }, i) => {
      return (
        <StyledA style={{ color: colors.yellow }} key={i} target="_blank">
          {" "}
          {title}{" "}
        </StyledA>
      );
    });
    return (
      <Box>
        <StyledH3>Gallery:</StyledH3>
        <Flex $gap={6} $dir="row" $wrap="wrap">
          {sounds}
        </Flex>
      </Box>
    );
  }, [event.sounds]);

  // since this should be static this might be worse
  const renderedSuppport = useMemo(() => {
    if (!event.line_up) return null;
    const line_up_links = event.line_up.map(
      ({ title, instagram, link, image }, i) => {
        return (
          <StyledA
            style={{ color: colors.yellow, fontSize: fontSizes.default }}
            key={i}
            target="_blank"
            href={link || instagram}
          >
            {image && <StyledImage src={image} />}
            <P style={{ marginTop: 4 }}>{title} </P>
          </StyledA>
        );
      }
    );
    return (
      <Box>
        <StyledH3>Line Up</StyledH3>
        <Box style={{ marginTop: 6 }} />
        <Flex $gap="12px" $dir="row" $wrap="wrap">
          {line_up_links}
        </Flex>
      </Box>
    );
  }, [event.line_up]);

  const renderedVenue = useMemo(() => {
    if (!event.venue_location) return null;
    const googleMap = `https://maps.google.com/?q=${event.venue} ${event.venue_location}`;
    console.log(googleMap);
    return (
      <Flex
        $dir="column"
        style={{
          marginTop: 8,
          marginBottom: 8,
          padding: "24px 0",
          borderTopColor: colors.transWhite,
          borderTopStyle: "solid",
          borderTopWidth: 1,
          borderBottomColor: colors.transWhite,
          borderBottomStyle: "solid",
          borderBottomWidth: 1,
          gap: 12,
        }}
      >
        <StyledH3>Venue</StyledH3>
        <P style={{ fontSize: 16 }}>{event.venue}</P>

        <P>
          {event.venue_location}
          {/* TODO: add copy link */}
        </P>
        <MapsButton
          $dark
          onClick={() => {
            window.open(googleMap, "_blank");
          }}
          title={`${event.venue} google maps link`}
        >
          Open In Maps <ArrowUpRight size={12} />
        </MapsButton>
      </Flex>
    );
  }, [event.venue_location]);

  const renderedEmbed = useMemo(() => {
    if (!event.artist_youtube) return null;
    return (
      <Flex
        $dir="column"
        style={{
          marginTop: 8,
          marginBottom: 8,
          padding: "24px 0",
          borderTopColor: colors.transWhite,
          borderTopStyle: "solid",
          borderTopWidth: 1,
          borderBottomColor: colors.transWhite,
          borderBottomStyle: "solid",
          borderBottomWidth: 1,
          gap: 12,
          width: "100%",
        }}
      >
        <ReactPlayer url={event.artist_youtube} width="100%" />
      </Flex>
    );
  }, [event.venue_location]);

  const ageWarning = useMemo(() => {
    if (!event.age_warning) return null;
    return (
      <Flex
        $dir="row"
        style={{
          padding: "6px 0",
          gap: 12,
        }}
      >
        <InfoCircleOutlined size={14} style={{ color: colors.white }} />
        <Caption
          style={{
            color: colors.appGreyText,
            width: "100%",
            fontSize: fontSizes.defaultPlus,
          }}
        >
          {" "}
          {event.age_warning}{" "}
        </Caption>
      </Flex>
    );
  }, [event.age_warning]);

  const eventEnded = event?.end_date
    ? new Date(event.end_date) < new Date()
    : false;

  return (
    <Layout hasBorder>
      <Background style={{ backgroundImage: `url('${imageUrl}')` }}>
        <Blur>
          <PageContainer>
            <Row style={{ alignSelf: "center", margin: "auto" }}>
              <Left>
                <EventImage src={imageUrl} alt={event.title} />
              </Left>
              <Flex style={{ flex: 1 }} $direction="column" $gap="12px">
                <EventTitle>{event.title}</EventTitle>
                <EventInfo>
                  <Venue>{event.venue}</Venue>
                  <Flex
                    $align="center"
                    $gap="12px"
                    $padding="12px 0"
                    style={{ color: colors.yellow, fontSize: 18 }}
                  >
                    <Name>{event.artist_name}</Name>
                    {event.artist_instagram && (
                      <a
                        href={event.artist_instagram}
                        target="_blank"
                        title="instagram link"
                      >
                        <InstagramOutlined />
                      </a>
                    )}
                    {event.artist_spotify && (
                      <a
                        href={event.artist_spotify}
                        target="_blank"
                        title="spotify link"
                      >
                        <SpotifyOutlined />
                      </a>
                    )}
                    {event.artist_soundcloud && (
                      <a
                        href={event.artist_soundcloud}
                        target="_blank"
                        title="soundcloud link"
                      >
                        <FaSoundcloud />
                      </a>
                    )}
                    {event.artist_youtube && (
                      <a
                        href={event.artist_youtube}
                        target="_blank"
                        title="youtube link"
                      >
                        <YoutubeFilled />
                      </a>
                    )}
                  </Flex>

                  <PriceInfo
                    $justify="flex-start"
                    style={{ flexDirection: "column" }}
                  >
                    <Flex
                      $justify="space-between"
                      $align="center"
                      style={{ width: "100%" }}
                    >
                      <Price>
                        {Intl.NumberFormat("GB", {
                          style: "currency",
                          currency: event.currency,
                          notation: "standard",
                          maximumSignificantDigits: 3,
                        }).format(parseFloat(event.ticket_price))}
                      </Price>
                      <BuyButton
                        href={
                          event.sales_ended || eventEnded
                            ? undefined
                            : event.stripe_link ?? undefined
                        }
                        aria-disabled={event.sales_ended || eventEnded}
                        disabled={event.sales_ended || eventEnded}
                      >
                        {event.sales_ended
                          ? eventEnded
                            ? "Event Ended"
                            : "Online Sales Ended."
                          : "Buy now"}
                      </BuyButton>
                    </Flex>

                    {event.sales_ended && event?.ticket_sale_notes && (
                      <Caption
                        style={{
                          color: colors.appGreyText,
                          width: "100%",
                          padding: "8px 0",
                          textAlign: "right",
                        }}
                      >
                        {event?.ticket_sale_notes}
                      </Caption>
                    )}
                  </PriceInfo>
                  <EventDate>
                    {date} ● {event.time}
                  </EventDate>
                  {ageWarning}
                </EventInfo>
                {event.description && event.description.length !== 0 && (
                  <Box style={{ marginTop: 12, marginBottom: 12 }}>
                    {event.description?.split("\n").map((line, index) => (
                      <Description key={index}>{line}</Description>
                    ))}
                  </Box>
                )}
                {renderedVenue}
                {renderedSounds}
                {renderedSuppport}
                {renderedEmbed}
              </Flex>
            </Row>
          </PageContainer>
          <PaddingWrapper
            style={{
              paddingTop: 12,
              margin: "auto",
              textAlign: "right",
            }}
          >
            <MaxWidthWrapper>
              <Button
                $dark
                onClick={() => router.push("/events")}
                style={{ marginBottom: "16px" }}
              >
                <Flex $dir="row" $gap="6px">
                  <ArrowLeft />
                  All Events
                </Flex>
              </Button>
            </MaxWidthWrapper>
          </PaddingWrapper>
        </Blur>
      </Background>
    </Layout>
  );
};

export default React.memo(NysusEventsPage);
