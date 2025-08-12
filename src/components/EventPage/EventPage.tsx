"use client";
import { useCallback, useMemo, useState } from "react"; // Import useState and useMemo

import Fade from "@/components/Fade/Fade";
import Input, { darkStyleCSSS2 } from "@/components/Input";
import { buttonFontSize, toastSettings } from "@/constants";
import { useTeam } from "@/context/providers/TeamProvider";
import useEventPage from "@/hooks/useEventPage";

import {
  AppContainer,
  AppInfoContainer,
  AppMainContainer,
  borderRadius,
  Box,
  Button,
  FadeOverlay,
  Flex,
  FlexRowBreak,
  fontSizes,
  fontWeights,
  H1,
  LoadingSpinner,
  P,
  StyledNavLink,
  transitionCss,
  zIndexes,
} from "@/styles";
import { colors } from "@/styles/colors";
import { MediaFile } from "@/types";
import { truncate } from "@/utils";
import { CalendarOutlined, FilePdfOutlined } from "@ant-design/icons";
import { DatePicker } from "antd";
import { Link, Upload } from "lucide-react";
import { toast } from "react-toastify";
import styled, { css } from "styled-components";
import AppHeader from "../AppHeader";
import InputField from "../InputField/InputField";
import { EventSyncManager } from "./EventSyncClient";
import Budget from "./components/Budget";
import DocumentList from "./components/DocumentList";
import ExpensesTracker from "./components/ExpensesTracker";
import LinkList from "./components/LinkList";
import MediaFiles from "./components/MediaFiles";
import Notes from "./components/Notes";
import { SingleLevelDropdownMenu } from "./components/SingleDropdownMenu";
import { docCopy, EventIntro, linkCopy, tabs } from "./constants";

const DarkInput = styled(Input)`
  ${darkStyleCSSS2}
  border: solid 1px ${colors.darkGrey400}
`;

const CoverPhotoContainer = styled(Box)`
  position: relative;
  width: 100%;
  min-height: 200px;
  max-height: 400px;
  background: ${colors.darkGrey400};
  border-radius: ${borderRadius}px;
  overflow: hidden;
  min-width: 240px;
  margin-bottom: 24px;
  cursor: pointer;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.9;
  }
`;

const CoverPhotoOverlay = styled(Flex)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.2s;

  ${CoverPhotoContainer}:hover & {
    opacity: 1;
  }
`;

const CoverPhoto = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const StyledSegmented = styled.div`
  // background: #252729d1;
  color: ${colors.white};
  padding: 0px 6px;
  display: flex;
  gap: 4px;
  border-radius: 6px;
`;

export const SegmentedItem = styled.button<{ active?: boolean }>`
  border: none;
  cursor: pointer;
  color: ${colors.white};
  padding: 6px 12px;
  border-radius: 4px;
  font-weight: ${fontWeights.medium};
  cursor: pointer;
  transition: all 0.2s ease;
  border-top: 2px solid transparent;
  &:hover {
    background: ${colors.darkGrey400};
  }

  ${({ active }) =>
    active &&
    css`
      background: ${colors.nysusTransWhite};
    `}
`;

const StyledFlex = styled(Flex)`
  align-items: center;
  gap: 8px;
  background: rgba(28, 28, 31, 0.42);
  border-radius: ${borderRadius};
  padding: 22px 16px;
  width: 100%;
  align-self: stretch;
  tabindex: 0;
  cursor: pointer;
  border: solid 2px transparent;
  ${transitionCss}
  &:focus {
    border: solid 2px ${colors.blue};
  }
`;

export default function EventPage({ slug = "" }) {
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [fadeOpened, setFadeOpened] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isImageLoading, setIsImageLoading] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  // List of files that are already uploaded (fetched from the server).
  const [files, setFiles] = useState<MediaFile[]>([]);
  const { selectedTeamId, userEmail, userName } = useTeam();
  console.log({ userEmail, userName }, "in team");
  const {
    selectedTab,
    handleTabChange,
    handleAddDoc,
    handleAddExpense,
    handleDeleteExpense,
    handleAddLink,
    handleDateChange,
    handleInputChange,
    filteredEvent,
    linkText,
    setLinkText,
    docText,
    setDocText,
    store,
    handleEditExpense,
    handleUpdateExpense,
    expenseToEdit,
    setExpenseToEdit,
  } = useEventPage({
    slug,
    setDatePickerOpen,
    setFadeOpened,
  });

  const {
    budget,
    completed,
    date,
    description,
    title,
    eventId,
    links,
    documents,
    expenses,
  } = filteredEvent;

  // put this out here
  const fetchFiles = useCallback(async () => {
    try {
      const res = await fetch(
        `/api/media?teamId=${selectedTeamId}&eventId=${eventId}`
      );
      if (!res.ok) {
        throw new Error("Failed to fetch files");
      }
      const { data } = await res.json();
      console.log({ data, res });
      setFiles(data || []);
    } catch (err: any) {
      toast(`Error fetching files: ${err.message}`, {
        ...toastSettings,
        type: "error",
      });
    }
  }, [selectedTeamId, eventId]);

  const renderContent = () => {
    switch (selectedTab) {
      case "Notes":
        return <Notes eventPlanId={eventId} />;
      case "Documents":
        return (
          <DocumentList
            documents={documents}
            docText={docText}
            setDocText={setDocText}
            handleAddDoc={handleAddDoc}
            store={store}
            id={eventId}
          />
        );
      case "Links":
        return (
          <LinkList
            links={links}
            linkText={linkText}
            setLinkText={setLinkText}
            handleAddLink={handleAddLink}
            store={store}
            id={eventId}
            isLoading={isLoading}
          />
        );
      case "Media files":
        return (
          selectedTeamId && (
            <MediaFiles
              fetchFiles={fetchFiles}
              eventId={slug}
              teamId={selectedTeamId}
              files={files}
              setFiles={setFiles}
            />
          )
        );

      case "Budget":
        return (
          <Budget
            budget={parseFloat(budget)}
            expenses={expenses}
            onDelete={handleDeleteExpense}
            onEdit={handleEditExpense}
            budgetOnClick={() => setFadeOpened(true)}
            event={filteredEvent}
          />
        );
      default:
        return (
          <Box>
            <H1>Details</H1>
            <FlexRowBreak
              $gap={12}
              style={{ minWidth: 300, alignItems: "stretch" }}
            >
              <Box style={{ flex: 1 }}>{uploadImageSection}</Box>
              <EventIntro style={{ flex: 1 }}>
                <Flex $align="center">
                  <InputField
                    value={title}
                    label="Title"
                    name="title"
                    placeholder="add title of the event"
                    onChange={handleInputChange}
                    style={{
                      fontSize: fontSizes.medium,
                    }}
                  />
                </Flex>
                <Box>
                  <InputField
                    value={description}
                    label="Description"
                    placeholder="enter description here"
                    name="description"
                    onChange={handleInputChange}
                    isTextarea
                    style={{
                      color: colors.lightGrey800,
                      marginTop: 12,
                      resize: "none",
                    }}
                  />
                </Box>

                <FlexRowBreak
                  style={{ marginTop: 8 }}
                  $gap="12px"
                  $justify="flex-start"
                >
                  <StyledFlex
                    $align="center"
                    $gap="8px"
                    onClick={(e: React.MouseEvent<HTMLDivElement>) => {
                      e.preventDefault();
                      setDatePickerOpen(true);
                    }}
                    style={{
                      background: "rgba(28, 28, 31, 0.42)",
                      borderRadius,
                      padding: "22px 16px",
                      width: "100%",
                      alignSelf: "stretch",
                    }}
                    tabIndex={0}
                  >
                    <P
                      style={{
                        fontSize: fontSizes.default,
                        color: colors.white,
                      }}
                    >
                      <CalendarOutlined /> {`${date}`}
                    </P>
                    <DatePicker
                      open={datePickerOpen}
                      onOpenChange={setDatePickerOpen}
                      style={{
                        fontFamily: "inherit",
                        color: colors.white,
                        border: "none",
                        visibility: "hidden",
                        width: 0,
                        position: "absolute",
                        height: 0,
                        top: 12,
                      }}
                      onChange={handleDateChange}
                    />
                  </StyledFlex>
                  <InputField
                    label="Budget"
                    value={budget}
                    placeholder="$$$$$"
                    name="budget"
                    type="number"
                    onChange={handleInputChange}
                    prefix={"$"}
                    style={{
                      color: colors.blue,
                    }}
                  />
                </FlexRowBreak>
              </EventIntro>
            </FlexRowBreak>
          </Box>
        );
    }
  };

  const renderHeaderContent = () => {
    switch (selectedTab) {
      case "Documents":
        return (
          <>
            <Box>
              <Button onClick={() => setFadeOpened(true)}>
                + Add Document
              </Button>
            </Box>
          </>
        );
      case "Links":
        return (
          <Box>
            <Button onClick={() => setFadeOpened(true)}>+ Add Link</Button>
          </Box>
        );
      case "Notes":
        return null;
      case "Media files":
        return null;
      case "Budget":
        return (
          <Box>
            <Button onClick={() => setFadeOpened(true)}>+ Add Expense</Button>
          </Box>
        );
      default:
        return null;
    }
  };

  const renderFadeContent = () => {
    switch (selectedTab) {
      case "Documents":
        return (
          <AppInfoContainer>
            <FilePdfOutlined
              style={{
                fontSize: 24,
                color: colors.lightGrey600,
                marginBottom: 12,
              }}
            />
            <P
              style={{
                color: colors.lightGrey600,
                fontSize: buttonFontSize,
                marginTop: 12,
                marginBottom: 12,
              }}
            >
              {docCopy}
            </P>
            <Flex $gap={"8px"}>
              <DarkInput
                placeholder="enter link here"
                value={docText}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setDocText(e.target.value)
                }
                name="link"
                onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                  if (e.key === "Enter") {
                    handleAddDoc();
                  }
                }}
              />
            </Flex>
          </AppInfoContainer>
        );
      case "Links":
        return (
          <AppInfoContainer style={{ top: 60 }}>
            <Link
              style={{
                fontSize: 24,
                color: colors.lightGrey600,
                margin: "auto",
                marginBottom: 12,
              }}
            />
            <P
              style={{
                color: colors.lightGrey600,
                fontSize: buttonFontSize,
                marginTop: 12,
                marginBottom: 12,
              }}
            >
              {linkCopy}
            </P>
            <Flex $gap={"8px"}>
              <DarkInput
                placeholder="enter link here"
                value={linkText}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setLinkText(e.target.value);
                }}
                name="link"
                onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                  if (e.key === "Enter") {
                    handleAddLink();
                  }
                }}
              />
            </Flex>
          </AppInfoContainer>
        );
      case "Notes":
        return null;
      case "Media files":
        return null;
      case "Budget":
        return (
          <Box style={{ margin: "auto", marginTop: 24 }}>
            <ExpensesTracker
              addExpense={handleAddExpense}
              expenseToEdit={expenseToEdit}
              onUpdate={handleUpdateExpense}
              close={() => {
                setFadeOpened(false);
                setExpenseToEdit(undefined);
              }}
            />
          </Box>
        );
      default:
        return null;
    }
  };

  const Nav = useMemo(
    () => (
      <Flex $gap={"4px"} $dir="row" style={{ flex: 1 }}>
        <Flex
          $gap={"4px"}
          $wrap="wrap"
          style={{
            zIndex: zIndexes.dropdown,
            padding: "4px 8px",
            margin: 0,
            backgroundColor: colors.nysusTransWhite,
            borderRadius: 6,
            alignItems: "center",
          }}
        >
          <StyledNavLink href="/app" style={{ color: colors.lightGrey100 }}>
            Events /{" "}
          </StyledNavLink>
          <SingleLevelDropdownMenu
            buttonLabel={truncate(title, 40)}
            items={store.events.map((event) => ({
              title: event.title,
              url: `/app/events/${event.id}`,
            }))}
            style={{ color: colors.white }}
          />
        </Flex>
        <StyledSegmented>
          {tabs.map((tab) => (
            <SegmentedItem
              key={tab}
              onClick={() => handleTabChange(tab)}
              active={selectedTab === tab}
            >
              {tab}
            </SegmentedItem>
          ))}
        </StyledSegmented>
        <Box style={{ marginLeft: "auto", paddingRight: 12 }}>
          {renderHeaderContent()}
        </Box>
      </Flex>
    ),
    [colors, title, selectedTab]
  );

  const toggleOverlayClick = useCallback(() => {
    setFadeOpened(!fadeOpened);
  }, [fadeOpened, setFadeOpened]);

  const handleOverlayClick = useCallback(
    (e: any) => {
      if (e.target !== e.currentTarget) {
        return;
      }
      toggleOverlayClick();
    },
    [toggleOverlayClick]
  );

  const handleCoverPhotoUpload = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      try {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsUploading(true);

        // Create form data
        const formData = new FormData();
        formData.append("file", file);
        formData.append("eventId", eventId);

        // Send to API route
        const response = await fetch("/api/event-plans/cover-photos", {
          method: "POST",
          body: formData,
        });

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.message);
        }

        const { url } = await response.json();

        // Update the event with new cover photo URL
        handleInputChange({
          target: {
            name: "cover_photo_url",
            value: url,
          },
        } as any);
      } catch (error) {
        console.error("Error uploading cover photo:", error);
      } finally {
        setIsUploading(false);
      }
    },
    [eventId, handleInputChange] // Add dependencies here
  );

  const uploadImageSection = (
    <label style={{ cursor: "pointer", display: "flex" }}>
      <input
        type="file"
        accept="image/*"
        onChange={handleCoverPhotoUpload}
        style={{ display: "none" }}
      />
      <CoverPhotoContainer>
        {filteredEvent.cover_photo_url ? (
          <>
            {isImageLoading && (
              <Flex
                $align="center"
                $justify="center"
                style={{
                  height: "100%",
                  position: "absolute",
                  width: "100%",
                }}
              >
                <LoadingSpinner />
              </Flex>
            )}
            <CoverPhoto
              src={filteredEvent.cover_photo_url}
              alt="Event cover"
              onLoad={() => setIsImageLoading(false)}
              style={{ opacity: isImageLoading ? 0 : 1 }}
            />
          </>
        ) : (
          <Flex
            $align="center"
            $justify="center"
            style={{ height: "100%", padding: 12 }}
          >
            <P style={{ color: colors.lightGrey600 }}>No cover photo</P>
          </Flex>
        )}
        <CoverPhotoOverlay>
          <Flex $gap="8px" $align="center" $justify="center" $padding={4}>
            <Upload size={24} color="white" />
            <P style={{ color: "white" }}>
              {isUploading ? "Uploading..." : "Click to upload cover photo"}
            </P>
          </Flex>
        </CoverPhotoOverlay>
      </CoverPhotoContainer>
    </label>
  );

  if (isLoading && !filteredEvent?.eventId) {
    return (
      <Flex
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <LoadingSpinner />
      </Flex>
    );
  }

  return (
    <Flex style={{ flex: 1 }}>
      <AppContainer>
        <EventSyncManager
          eventId={filteredEvent?.eventId}
          onLoadingChange={setIsLoading}
        />
        <AppHeader
          nav={Nav}
          userEmail={userEmail ?? undefined}
          userName={userName ?? undefined}
        ></AppHeader>
        <AppMainContainer
          //TODO: do this in a theme
          style={{ color: colors.white }}
        >
          {renderContent()}
        </AppMainContainer>
        <Fade show={fadeOpened}>
          <FadeOverlay
            onClick={handleOverlayClick}
            style={{ background: colors.fadedWhite }}
          >
            {renderFadeContent()}
          </FadeOverlay>
        </Fade>
      </AppContainer>
    </Flex>
  );
}
