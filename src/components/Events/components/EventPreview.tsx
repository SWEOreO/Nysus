import { useEventsStore } from "@/context/providers/EventsProvider";
import {
  borderRadius,
  Box,
  colors,
  devices,
  Flex,
  fontSizes,
  fontWeights,
  H2,
  P,
  transitionCss,
} from "@/styles";
import { EventPreview } from "@/types";
import { convertToRGBA, truncate } from "@/utils";
import { Dropdown, MenuProps } from "antd";
import dayjs from "dayjs";
import { Calendar, Ellipsis, FileText, Link } from "lucide-react";
import { useMemo } from "react";
import { toast } from "react-toastify";
import styled from "styled-components";

const StyledImage = styled.img`
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  opacity: 0.25;
  filter: blur(8px);
  -webkit-filter: blur(8px);
  transition: all 0.3s ease;
`;

const Container = styled.a`
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-self: stretch;
  border: solid 4px #0b0b0b45;
  border-radius: ${borderRadius}px;
  padding: 12px 16px;
  color: ${colors.white};
  background: ${colors.darkBlue};
  box-shadow: rgb(255 255 255 / 10%) 0px 12px 22px -20px,
    rgb(0 0 0 / 20%) 0px 8px 16px -8px;
  min-height: 260px;
  min-width: 280px;
  width: 100%;
  position: relative;
  top: 0px;
  z-index: 1;
  overflow: hidden;
  cursor: pointer;
  gap: 12px;
  ${transitionCss}

  &:hover {
    top: -4px;
    border-color: ${colors.blue};
    background: #000000;
    box-shadow: rgb(67 142 254 / 20%) 0px 12px 28px -5px,
      rgb(0 0 0 / 30%) 0px 8px 16px -8px;
    transform: scale(1.01);
  }

  &:hover ${StyledImage} {
    filter: blur(1.2px);
    -webkit-filter: blur(1.2px);
    opacity: 0.35;
  }

  @media ${devices.tablet} {
    min-width: 360px;
    min-height: 300px;
    max-width: 360px;
    border-radius: 32px;
    padding: 24px;
  }
`;

const AddContainer = styled(Flex)`
  padding: 4px;
  border-radius: 4px;
  color: ${colors.blue};
  gap: 4px;
  align-items: center;
  justify-content: flex-start;
  font-weight: ${fontWeights.medium};
  ${transitionCss};
`;

const InfoText = styled(P)`
  color: ${colors.darkGrey700};
  font-size: ${fontSizes.mediumSmall};
  font-weight: ${fontWeights.medium};
`;

const BudgetText = styled(InfoText)`
  color: ${colors.green};
  padding: 4px 8px;
  border-radius: 8px;
  background: ${convertToRGBA(colors.green, 0.3)};
  display: flex;
  align-items: center;
  gap: 4px;
`;

const DateText = styled(InfoText)`
  background: #ffffff33;
  padding: 4px 8px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 4px;
`;

const StatsContainer = styled(Flex)`
  gap: 12px;
  background: #ffffff17;
  border-radius: 12px;
  padding: 12px;
  justify-content: space-around;
  border: 1px solid rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
`;

const StatItem = styled(Flex)`
  gap: 4px;
  align-items: center;
  padding: 4px 8px;
  border-radius: 8px;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }
`;

const StatValue = styled(P)`
  color: ${colors.white};
  font-weight: ${fontWeights.light};
  font-size: ${fontSizes.mediumSmall};
`;

const StatLabel = styled(StatValue)`
  color: ${colors.lightGrey800};
`;

const ActionButton = styled.div`
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.05);
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.15);
  }
`;

const EventBadge = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
  padding: 4px 10px;
  background: ${colors.blue};
  color: white;
  border-radius: 20px;
  font-size: ${fontSizes.small};
  font-weight: ${fontWeights.medium};
  opacity: 0;
  transform: translateY(-10px);
  transition: all 0.3s ease;

  ${Container}:hover & {
    opacity: 1;
    transform: translateY(0);
  }
`;

const ShimmerEffect = styled.div`
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.1),
    transparent
  );
  animation: shimmer 2s infinite;
  z-index: 0;

  @keyframes shimmer {
    0% {
      left: -100%;
    }
    100% {
      left: 100%;
    }
  }
`;

type Props = {
  event: EventPreview & {
    notes_count?: number;
    links_count?: number;
    documents_count?: number;
    created_at?: string;
  };
  isLoadingDetails?: boolean;
};

export default function EventPreviewContainer({
  event: eventData,
  isLoadingDetails,
}: Props) {
  const {
    title,
    description,
    date,
    budget,
    id,
    notes_count = 0,
    links_count = 0,
    documents_count = 0,
    created_at,
    cover_photo_url,
  } = eventData;

  const removeEvent = useEventsStore((state) => state.removeEvent);

  const handleDeleteEvent = async (eventId: string) => {
    try {
      // Optimistically update local state
      removeEvent(eventId);

      const response = await fetch(`/api/event-plans`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: eventId }),
      });

      if (!response.ok) {
        throw new Error("Failed to delete event");
      }

      toast.success("Event deleted successfully");
    } catch (error) {
      console.error("Error deleting event:", error);
      toast.error("Failed to delete event. Please try again.");
    }
  };

  const items: MenuProps["items"] = useMemo(
    () => [
      {
        key: "2",
        danger: true,
        label: <Box onClick={() => handleDeleteEvent(id)}>Delete event</Box>,
      },
    ],
    [id]
  );

  const handleDropdownClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  // Calculate if the event is upcoming (within the next 30 days)
  const isUpcoming =
    date &&
    dayjs(date).diff(dayjs(), "day") <= 30 &&
    dayjs(date).diff(dayjs(), "day") >= 0;

  return (
    <Container href={`/app/events/${id}`}>
      {isUpcoming && <EventBadge>Upcoming</EventBadge>}

      <Flex $gap="8px" $justify="space-between">
        <H2 style={{ fontWeight: fontWeights.bold }}>{title}</H2>
        <Box onClick={handleDropdownClick}>
          <Dropdown
            menu={{ items }}
            overlayStyle={{
              background: colors.darkGrey100,
            }}
          >
            <ActionButton>
              <Ellipsis style={{ color: colors.lightGrey2, fontSize: 16 }} />
            </ActionButton>
          </Dropdown>
        </Box>
      </Flex>

      <Box>
        <P
          style={{
            color: colors.lightGrey2,
            fontWeight: fontWeights.default,
            lineHeight: 1.5,
          }}
        >
          {truncate(description)}
        </P>
      </Box>

      {(date || budget) && (
        <Flex $padding="2px 0" $align="center" $justify="space-between">
          {date && (
            <DateText style={{ color: colors.white }}>
              <Calendar size={14} />
              {dayjs(date).format("ddd, MMM D")}
            </DateText>
          )}
          {budget && <BudgetText>${budget}</BudgetText>}
        </Flex>
      )}

      <StatsContainer>
        <StatItem>
          <FileText size={14} color={colors.lightGrey800} />
          <StatValue>{notes_count}</StatValue>
          <StatLabel>Notes</StatLabel>
        </StatItem>
        <StatItem>
          <Link size={14} color={colors.lightGrey800} />
          <StatValue>{links_count}</StatValue>
          <StatLabel>Links</StatLabel>
        </StatItem>
        <StatItem>
          <FileText size={14} color={colors.lightGrey800} />
          <StatValue>{documents_count}</StatValue>
          <StatLabel>Docs</StatLabel>
        </StatItem>
      </StatsContainer>

      {cover_photo_url && <StyledImage src={cover_photo_url} alt={title} />}

      {isLoadingDetails && <ShimmerEffect />}
    </Container>
  );
}
