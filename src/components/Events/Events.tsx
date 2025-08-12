"use client";
import Fade from "@/components/Fade/Fade";
import { DarkInput, InputLabel } from "@/components/Input";
import { buttonFontSize } from "@/constants";
import { useEventsStore } from "@/context/providers/EventsProvider";
import { useTeam } from "@/context/providers/TeamProvider";
import useEditEvent from "@/hooks/useEditEvent";
import {
  AppContainer,
  Box,
  Button,
  CircleButton,
  FadeOverlay,
  Flex,
  FlexRow,
  H1,
  H2,
  InputGroup,
  P,
  Pill,
  colors,
  editorPadding,
  fontSizes,
  fontWeights,
  fonts,
  messagesPadding,
} from "@/styles";
import { convertToRGBA } from "@/utils";
import { FilterOutlined, FolderFilled } from "@ant-design/icons";
import { DatePicker } from "antd";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import styled from "styled-components";
import AppHeader from "../AppHeader";
import EventPreview from "./components/EventPreview";

// Styled Components
const Main = styled(Box)`
  padding: ${editorPadding}px ${messagesPadding}px;
  flex: 1;
`;

const AppInfoContainer = styled(Box)`
  margin: 24px auto 0;
  text-align: center;
  max-width: 325px;
  padding: 16px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.04);
  cursor: pointer;
  flex: 1;
  &:hover {
    background: rgba(255, 255, 255, 0.01);
  }
`;

const StyledInputLabel = styled(InputLabel)`
  font-family: ${fonts.default};
  font-weight: ${fontWeights.default};
  font-size: ${fontSizes.mediumSmall};
  color: #ffffffde;
`;

const LoaderContainer = styled(Box)`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 100px);
`;

const ModalBox = styled(Box)`
  padding: 24px;
  background: ${colors.darkGrey};
  align-self: flex-start;
  border-radius: 12px;
  width: 100%;
  max-width: 800px;
  margin-top: 60px;
  border: 1px solid rgba(255, 255, 255, 0.16);
`;

const ModalHeader = styled(FlexRow)`
  border-bottom: 1px solid #ffffff1a;
  color: ${colors.white};
`;

// Constants
const NO_INFO_TEXT =
  "When you create a new event, it will appear here. Click the 'New event' button on the top right to get started";

export default function Events() {
  const router = useRouter();
  const { selectedTeamId, userEmail, userName } = useTeam();
  console.log({ userEmail, userName }, "in events");
  const { events, setAllEvents } = useEventsStore((state) => state);
  const [eventOpened, setEventOpened] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [isLoadingDetails, setIsLoadingDetails] = useState(true);

  // Fetch events
  useEffect(() => {
    if (!selectedTeamId) return;

    const fetchEvents = async () => {
      try {
        // Fetch basic event data
        const response = await fetch(
          `/api/event-plans?teamId=${selectedTeamId}`
        );
        if (!response.ok) throw new Error("Failed to fetch events");
        const { data } = await response.json();
        setAllEvents(data);
        setIsInitialLoad(false);

        // Fetch detailed data
        const detailsResponse = await fetch(
          `/api/event-plans?teamId=${selectedTeamId}&includeDetails=true`
        );
        if (!detailsResponse.ok)
          throw new Error("Failed to fetch event details");
        const { data: detailsData } = await detailsResponse.json();
        setAllEvents(detailsData);
        setIsLoadingDetails(false);
      } catch (error) {
        console.error("Error fetching events:", error);
        setIsInitialLoad(false);
        setIsLoadingDetails(false);
      }
    };

    fetchEvents();
  }, [selectedTeamId, setAllEvents]);

  // Form handling
  const {
    formState,
    handleInputChange,
    handleDateChange,
    handleSubmit,
    clear,
  } = useEditEvent({
    close: () => setEventOpened(false),
    teamId: selectedTeamId || null,
    initialState: undefined,
  });

  // Event handlers
  const toggleOverlayClick = useCallback(() => {
    setEventOpened((prev) => !prev);
  }, []);

  const handleOverlayClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) {
        clear();
        setEventOpened(false);
      }
    },
    [clear]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") setEventOpened(false);
      if (e.key === "Enter" && !e.shiftKey) handleSubmit();
    },
    [handleSubmit]
  );

  // Render components
  const renderHeader = useMemo(
    () => (
      <AppHeader
        userEmail={userEmail ?? undefined}
        userName={userName ?? undefined}
      >
        <Flex
          style={{
            fontFamily: fonts.default,
            padding: "6px 16px",
            borderRadius: 12,
            width: "99%",
            margin: "auto",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <H1 style={{ fontSize: fontSizes.medium }}>All Events / Projects</H1>
          <Flex style={{ width: "100%", gap: 12 }}>
            <Pill>
              <FilterOutlined
                style={{ fontSize: buttonFontSize }}
                color="white"
              />
            </Pill>
            <Button onClick={toggleOverlayClick}>+ New Project</Button>
          </Flex>
        </Flex>
      </AppHeader>
    ),
    [toggleOverlayClick, userEmail, userName]
  );

  const renderNoTeamSelected = () => (
    <AppContainer>
      <Main>
        <Box
          style={{
            textAlign: "center",
            maxWidth: 1200,
            margin: "80px auto 0",
          }}
        >
          <H1>Select or Create a Team</H1>
          <P style={{ margin: "20px 0" }}>
            You need to be part of a team to create and manage events.
          </P>
          <Button
            onClick={() => router.push("/app/team")}
            style={{ width: 200 }}
          >
            Go to Teams
          </Button>
        </Box>
      </Main>
    </AppContainer>
  );

  const renderEventsList = useMemo(() => {
    if (isInitialLoad && events.length === 0) {
      return (
        <LoaderContainer>
          <Loader2 size={24} className="animate-spin" />
        </LoaderContainer>
      );
    }

    if (events.length === 0) {
      return (
        <AppInfoContainer onClick={toggleOverlayClick}>
          <FolderFilled
            style={{
              fontSize: 24,
              color: colors.lightGrey600,
              marginBottom: 12,
            }}
          />
          <P style={{ color: colors.lightGrey600, fontSize: buttonFontSize }}>
            {NO_INFO_TEXT}
          </P>
        </AppInfoContainer>
      );
    }

    return (
      <Flex
        $wrap="wrap"
        $align="flex-start"
        $gap={24}
        style={{ width: "100%", flex: 1 }}
      >
        {events.map((event) => (
          <EventPreview
            key={event.id}
            event={event}
            isLoadingDetails={isLoadingDetails && !isInitialLoad}
          />
        ))}
      </Flex>
    );
  }, [events, toggleOverlayClick, isLoadingDetails, isInitialLoad]);

  const renderNewEventForm = () => (
    <ModalBox>
      <ModalHeader>
        <H2>Create New Event</H2>
        <CircleButton
          style={{
            marginLeft: "auto",
            minWidth: "unset",
            background: convertToRGBA(colors.appBlack, 0.01),
          }}
          onClick={() => setEventOpened(false)}
        >
          X
        </CircleButton>
      </ModalHeader>
      <Flex $direction="column" $gap={4} $padding="12px 0">
        <InputGroup>
          <StyledInputLabel htmlFor="title">Event Title</StyledInputLabel>
          <DarkInput
            placeholder="Event Title"
            name="title"
            value={formState.title}
            onChange={handleInputChange}
            style={{ background: colors.appDarkInputBg }}
          />
        </InputGroup>
        <InputGroup>
          <StyledInputLabel htmlFor="description">
            Event Description
          </StyledInputLabel>
          <DarkInput
            placeholder="Event Description"
            name="description"
            value={formState.description}
            onChange={handleInputChange}
            style={{ background: colors.appDarkInputBg }}
          />
        </InputGroup>
        <Flex $gap={12}>
          <InputGroup>
            <StyledInputLabel htmlFor="date">Event Date</StyledInputLabel>
            <DatePicker
              className="white-placeholder"
              style={{
                fontFamily: "inherit",
                background: colors.appDarkInputBg,
                color: colors.white,
                border: "none",
              }}
              value={formState.date}
              onChange={handleDateChange}
            />
          </InputGroup>
          <InputGroup>
            <StyledInputLabel htmlFor="budget">
              Budget (Optional: You can add this later)
            </StyledInputLabel>
            <DarkInput
              placeholder="What is the budget for this event?"
              name="budget"
              type="number"
              value={formState.budget}
              onChange={handleInputChange}
              style={{ background: colors.appDarkInputBg }}
            />
          </InputGroup>
        </Flex>
      </Flex>
      <FlexRow style={{ justifyContent: "flex-end", gap: 6 }}>
        <Button onClick={handleSubmit}>Save</Button>
      </FlexRow>
    </ModalBox>
  );

  // No team selected state
  if (!selectedTeamId) {
    return renderNoTeamSelected();
  }

  // Main render
  return (
    <AppContainer>
      {renderHeader}
      <Main>{renderEventsList}</Main>
      <Fade show={eventOpened}>
        <FadeOverlay onClick={handleOverlayClick} onKeyDown={handleKeyDown}>
          {renderNewEventForm()}
        </FadeOverlay>
      </Fade>
    </AppContainer>
  );
}
