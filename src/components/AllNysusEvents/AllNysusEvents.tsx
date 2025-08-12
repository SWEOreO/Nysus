"use client";
import {
  borderRadius,
  Box,
  colors,
  devices,
  Flex,
  fontSizes,
  fontWeights,
  H1,
  P,
  PageContainer,
  transitionCss,
} from "@/styles";
import { EventType } from "@/types";
import { dateFormatter } from "@/utils";
import { useMemo } from "react";
import styled from "styled-components";
import Layout from "../Layouts/HomeLayout";
const EventContainer = styled(Box)`
  border-radius: ${borderRadius}px;

  // background: ${colors.darkGrey100};
  overflow: hidden;
  ${transitionCss}
  &:hover {
    top: -1px;
    opacity: 0.8;
  }

  width: 100%;
  @media ${devices.mobile} {
    max-width: 420px;
  }

  @media ${devices.tablet} {
    max-width: 220px;
  }
`;
const EventImage = styled.img`
    width: 100%;
    height: 100%;
    /* padding-top: 100%; */
    object-fit: cover;
    aspect-ratio: 1 / 1;
}
`;
const EventTitle = styled(P)`
  font-size: ${fontSizes.default};
  font-weight: ${fontWeights.semiBold};
  color: ${colors.white};
  margin-bottom: 6px;
`;

const EventGrid = styled(Flex)`
  margin-top: 42px;
  flex-wrap: wrap;
  gap: 24px;
  justify-content: center;
  align-items: center;

  @media ${devices.tablet} {
    justify-content: flex-start;
    align-items: flex-start;
  }
`;

const AllNysusEventsPage = ({ events }: { events: EventType[] }) => {
  const renderEvent = (event: EventType, i: number) => (
    <a style={{ display: "block" }} href={`/events/${event.url_slug}`} key={i}>
      <EventContainer>
        <EventImage src={event.image_url} alt={event.title} />
        <Box style={{ padding: 8 }}>
          <EventTitle>{event.title}</EventTitle>
          <P style={{ color: colors.yellow }}>
            {event.end_date && new Date(event.end_date) < new Date() ? (
              <span style={{ textDecoration: "line-through" }}>SOLD OUT</span>
            ) : (
              dateFormatter(event.date)
            )}
          </P>
          <P style={{ color: colors.yellow }}>
            {Intl.NumberFormat("GB", {
              style: "currency",
              currency: event.currency,
              notation: "standard",
              maximumSignificantDigits: 3,
            }).format(parseFloat(event.ticket_price))}
          </P>
          <P>{event.venue}</P>
        </Box>
      </EventContainer>
    </a>
  );

  const { currentEvents, pastEvents } = useMemo(() => {
    const now = new Date();
    const visibleEvents = events.filter((event) => event?.is_visible);

    return {
      currentEvents: visibleEvents
        .filter((event) => !event.end_date || new Date(event.end_date) >= now)
        .map(renderEvent),
      pastEvents: visibleEvents
        .filter((event) => event.end_date && new Date(event.end_date) < now)
        .map(renderEvent),
    };
  }, [events]);

  return (
    <Layout>
      <Box style={{ background: colors.offBlack }}>
        <PageContainer
          style={{
            minHeight: "100vh",
            maxWidth: 1400,
            paddingTop: 120,
          }}
        >
          <H1>Current Events</H1>
          <EventGrid>{currentEvents}</EventGrid>

          <H1 style={{ marginTop: 60 }}>Past Events</H1>
          <EventGrid>{pastEvents}</EventGrid>
        </PageContainer>
      </Box>
    </Layout>
  );
};

export default AllNysusEventsPage;
