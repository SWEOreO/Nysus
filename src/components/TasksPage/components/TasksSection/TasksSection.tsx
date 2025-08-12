"use client";
import AppHeader from "@/components/AppHeader";
import { taskIdKey } from "@/constants";
import { useIssueStore } from "@/context/providers/IssuesProvider";
import {
  Box,
  Button,
  FadeOverlay,
  Flex,
  H1,
  H2,
  Main,
  P,
  colors,
  devices,
  fontSizes,
  fontWeights,
  fonts,
  transitionCss,
} from "@/styles";
import { usePathname, useRouter } from "next/navigation";

import InputField from "@/components/InputField/InputField";
import { useTeam } from "@/context/providers/TeamProvider";
import { IssueType, StatusType } from "@/types";
import { convertToRGBA } from "@/utils";
import { createClient } from "@/utils/supabase/client";
import { RealtimePostgresChangesPayload } from "@supabase/supabase-js";
import dayjs from "dayjs";
import { Calendar, List, Search, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import React, { useCallback, useEffect, useRef, useState } from "react";
import styled from "styled-components";
import Task from "../Task";
import TaskManager from "../TaskManager";
import { Row } from "../TaskManager/common";
import TaskManagerPage from "../TaskManager/TaskManagerPage";
import { loadTasksFromServer } from "../TaskManager/TaskSyncServer";
import TasksLoadingAnimation from "../TasksLoadingAnimation";

const supabase = createClient();

// Helper to convert DB status to UI status
const mapDbStatusToUiStatus = (dbStatus: string): StatusType => {
  const statusMap: Record<string, StatusType> = {
    todo: { text: "To Do", icon: 1 },
    in_progress: { text: "In Progress", icon: 2 },
    done: { text: "Done", icon: 3 },
    not_doing: { text: "Not Doing", icon: 4 },
  };
  return statusMap[dbStatus];
};

export default function TasksSection({ searchFilter = "" }) {
  const router = useRouter();
  const pathname = usePathname();
  const {
    teammates,
    selectedTeam,
    userEmail,
    userName,
    selectedTeamId: teamId,
  } = useTeam();

  const {
    updateIssue,
    issueList,
    deleteIssue,
    updateAssignee,
    updateIssueList,
  } = useIssueStore((state) => state);
  const subscriptionRef = useRef<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const loadTasks = useCallback(async () => {
    if (isLoading) return;
    if (!teamId) return;
    try {
      setIsLoading(true);
      const tasks = await loadTasksFromServer(teamId);
      // Convert ISO string dates back to dayjs objects on the client
      const processedTasks = tasks.map((task) => ({
        ...task,
        dueDate: task.dueDate ? dayjs(task.dueDate) : null,
      }));
      updateIssueList(processedTasks);
    } catch (error) {
      console.error("Error in loadTasks:", error);
    } finally {
      setIsLoading(false);
    }
  }, [teamId, updateIssueList, isLoading]);

  useEffect(() => {
    loadTasks();

    // Clean up previous subscription
    if (subscriptionRef.current) {
      subscriptionRef.current.unsubscribe();
      subscriptionRef.current = null;
    }

    // Create new subscription
    const channel = supabase.channel(`tasks_${teamId}`);
    subscriptionRef.current = channel
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "tasks",
          filter: `team_id=eq.${teamId}`,
        },
        (
          payload: RealtimePostgresChangesPayload<{
            id: string;
            [key: string]: any;
          }>,
        ) => {
          if (payload.eventType === "DELETE") {
            const newList = issueList.filter(
              (task) => task.id !== payload.old.id,
            );
            updateIssueList(newList);
          } else {
            loadTasks();
          }
        },
      )
      .subscribe();

    return () => {
      if (subscriptionRef.current) {
        subscriptionRef.current.unsubscribe();
        subscriptionRef.current = null;
      }
    };
  }, [teamId]); // Remove loadTasks and issueList from dependencies

  const [showSearchModal, setShowSearchModal] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [assigneeOpen, setAssigneeOpen] = useState(false);
  const [activeIssue, setActiveIssue] = useState<IssueType | undefined>();

  const handleAssigneeSelect = (email: string) => {
    if (!activeIssue) return;
    console.log("Assigning", email, "to task", activeIssue.id);
    updateAssignee(email, activeIssue.id, selectedTeam?.name ?? "");
    setAssigneeOpen(false);
  };

  const handleTaskAssigneeSelect = (
    email: string | undefined,
    taskId: string,
  ) => {
    updateAssignee(email, taskId, selectedTeam?.name ?? "");
  };

  const taskId = searchParams.get(taskIdKey);
  useEffect(() => {
    if (taskId) {
      setIsModalOpen(true);
    }
  }, [taskId]);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const closeModal = () => {
    router.push(pathname);
    setIsModalOpen(false);
  };

  const handleItemClick = (id: string) => {
    router.push(`${pathname}?${taskIdKey}=${id}`);
    setIsModalOpen(true);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const toggleSearch = () => {
    const newState = !showSearchModal;
    setShowSearchModal(newState);
    if (newState) {
      // Focus the input when search is opened
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    } else {
      // Clear search when closing
      setSearchQuery("");
    }
  };

  const handleEscapeKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setShowSearchModal(false);
      setSearchQuery("");
    }
  };

  const [viewMode, setViewMode] = useState<"list" | "calendar">("list");

  const header = (
    <AppHeader
      userEmail={userEmail ?? undefined}
      userName={userName ?? undefined}
    >
      <HeaderContainer>
        <Row style={{ width: "100%" }}>
          <H1 style={{ fontSize: fontSizes.medium }}>Tasks</H1>
          <HeaderActions style={{ flex: "1" }}>
            <ViewToggle>
              <ViewButton
                active={viewMode === "list"}
                onClick={() => setViewMode("list")}
                aria-label="List view"
              >
                <List size={18} />
              </ViewButton>
              <ViewButton
                active={viewMode === "calendar"}
                onClick={() => setViewMode("calendar")}
                aria-label="Calendar view"
              >
                <Calendar size={18} />
              </ViewButton>
            </ViewToggle>
            <SearchContainer expanded={showSearchModal}>
              {showSearchModal ? (
                <SearchInputContainer>
                  <InputField
                    ref={searchInputRef}
                    placeholder="Search tasks..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    onKeyDown={handleEscapeKey}
                    autoFocus
                    isLightTheme
                  />
                  <ClearButton onClick={toggleSearch}>
                    <X size={18} />
                  </ClearButton>
                </SearchInputContainer>
              ) : (
                <SearchButton onClick={toggleSearch}>
                  <Search size={18} color={colors.lightGrey600} />
                </SearchButton>
              )}
            </SearchContainer>
          </HeaderActions>
        </Row>
        <Flex style={{ width: "100%", gap: 12 }}>
          <Button
            onClick={() => {
              setShowOverlay(true);
            }}
            style={{ flex: "1 1 auto", maxWidth: 300, alignSelf: "flex-start" }}
          >
            + New Task
          </Button>
        </Flex>
      </HeaderContainer>
    </AppHeader>
  );

  const filteredIssueList =
    !searchQuery.trim() && !searchFilter.trim()
      ? issueList
      : issueList.filter((issue) => {
          const query = searchQuery.trim() || searchFilter.trim();
          return (
            issue.title.toLowerCase().includes(query.toLowerCase()) ||
            (issue.description &&
              issue.description.toLowerCase().includes(query.toLowerCase()))
          );
        });

  const taskList = () => {
    if (isLoading) {
      return (
        <LoaderContainer>
          <TasksLoadingAnimation />
        </LoaderContainer>
      );
    }

    return (
      <TaskList>
        {filteredIssueList.length === 0 ? (
          <EmptyState>
            {searchQuery ? "No tasks match your search" : "No tasks yet"}
          </EmptyState>
        ) : (
          filteredIssueList.map((issue) => (
            <Task
              key={issue.id}
              taskId={issue.id}
              issue={issue}
              updateIssue={updateIssue}
              updateAssignee={handleTaskAssigneeSelect}
              deleteIssue={() => deleteIssue(issue.id)}
              onClick={(e) => {
                e.stopPropagation();
                handleItemClick(issue.id);
              }}
            />
          ))
        )}
      </TaskList>
    );
  };

  const renderCalendarView = () => {
    if (isLoading) {
      return (
        <LoaderContainer>
          <TasksLoadingAnimation />
        </LoaderContainer>
      );
    }

    return (
      <CalendarViewContainer>
        {filteredIssueList.length === 0 ? (
          <EmptyState>
            {searchQuery ? "No tasks match your search" : "No tasks yet"}
          </EmptyState>
        ) : (
          <CalendarGrid>
            {/* Calendar header with days of week */}
            <CalendarHeader>
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <CalendarDay key={day}>{day}</CalendarDay>
              ))}
            </CalendarHeader>

            {/* Calendar body - simplified version */}
            <CalendarBody>
              {/* Generate a simple 5-week calendar grid */}
              {Array.from({ length: 35 }).map((_, index) => {
                const day = index + 1;
                const tasksForDay = filteredIssueList.filter(
                  (task) => task.dueDate && task.dueDate.date() === day % 31,
                );

                return (
                  <CalendarCell key={index}>
                    <CalendarDayNumber>{day % 31 || 31}</CalendarDayNumber>
                    <CalendarTaskList>
                      {tasksForDay.map((task) => (
                        <CalendarTask
                          key={task.id}
                          onClick={() => handleItemClick(task.id)}
                        >
                          {task.title}
                        </CalendarTask>
                      ))}
                    </CalendarTaskList>
                  </CalendarCell>
                );
              })}
            </CalendarBody>
          </CalendarGrid>
        )}
      </CalendarViewContainer>
    );
  };

  return (
    <>
      <Container>
        {header}

        <Box style={{ padding: 24 }}>
          {searchQuery && (
            <SearchResultsHeader>
              <P style={{ color: colors.lightGrey600 }}>
                {filteredIssueList.length} results for "{searchQuery}"
              </P>
              {searchQuery && (
                <ClearSearchButton onClick={() => setSearchQuery("")}>
                  Clear search
                </ClearSearchButton>
              )}
            </SearchResultsHeader>
          )}
          {viewMode === "list" ? taskList() : renderCalendarView()}
        </Box>

        {/* Simplified Assignee Selection Modal */}
        {assigneeOpen && activeIssue && (
          <FadeOverlay onClick={() => setAssigneeOpen(false)}>
            <Flex
              style={{
                width: "100%",
                height: "100%",
                justifyContent: "center",
                alignItems: "center",
                padding: 20,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <AssignContainer>
                <H2 style={{ marginBottom: 24 }}>Assign Task To</H2>
                <ScrollContainer>
                  {teammates?.map((teammate) => (
                    <Assigneee
                      key={teammate.email}
                      onClick={() => handleAssigneeSelect(teammate.email)}
                    >
                      {teammate.display_name || teammate.email}
                    </Assigneee>
                  ))}
                </ScrollContainer>
              </AssignContainer>
            </Flex>
          </FadeOverlay>
        )}

        <TaskManager show={showOverlay} close={() => setShowOverlay(false)} />
        {taskId && (
          <TaskManagerPage
            show={isModalOpen}
            close={closeModal}
            taskId={taskId}
          />
        )}
      </Container>
      {/* Remove the old search modal */}
    </>
  );
}

const Container = styled(Main)`
  height: 100%;
  overflow-y: scroll;
  padding: 0;
`;

const HeaderContainer = styled(Flex)`
  font-family: ${fonts.default};
  padding: 6px 16px;
  border-radius: 12px;
  width: 99%;
  margin: auto;
  flex-wrap: wrap;
  gap: 12px;

  @media ${devices.tablet} {
    padding: 6px 12px;
  }
`;

const AssignContainer = styled(Box)`
  padding: 36px 24px;
  background: linear-gradient(45deg, #f5f5f5, #ffffff);
  border-radius: 12px;
  border: solid 1px rgb(0 82 255 / 11%);
  box-shadow: 2px 2px 2px #ffffff3b;
  width: 100%;
  max-width: 420px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;

const ScrollContainer = styled(Box)`
  flex: 1 1 auto;
  overflow-y: auto;
  max-height: 300px;
  background: #cbd2dd24;
  border: solid 1px ${convertToRGBA(colors.offBlack, 0.07)};
  border-radius: 12px;
  padding: 4px 6px;
`;

const Assigneee = styled(Box)`
  padding: 8px 12px;
  border-bottom: solid 1px hsl(0deg 0% 0% / 12%);
  cursor: pointer;
  font-weight: ${fontWeights.medium};
  ${transitionCss}
  &:hover {
    opacity: 0.8;
    background: ${colors.transBlue};
    border-radius: 4px;
    color: ${colors.blue};
  }
  &:last-child {
    border-bottom: unset;
  }
`;

const TaskList = styled(Box)`
  width: 100%;
  display: flex;
  flex-flow: column;
  gap: 8px;

  @media (max-width: 768px) {
    gap: 4px;
  }
`;

const EmptyState = styled(Box)`
  width: 100%;
  text-align: center;
  padding: 20px;
  color: ${colors.lightGrey600};
`;

const HeaderActions = styled(Box)`
  display: flex;
  gap: 12px;
  width: 100%;
  padding: 0 12px;
  margin-left: auto;
`;

const SearchContainer = styled(Box)<{ expanded: boolean }>`
  width: 100%;
  max-width: 100%;
`;

const SearchInputContainer = styled(Flex)`
  position: relative;
  width: 100%;
  align-items: center;
`;

const ClearButton = styled.button`
  position: absolute;
  right: 8px;
  background: transparent;
  border: none;
  color: ${colors.lightGrey600};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  border-radius: 50%;
  transition: all 0.2s ease;

  &:hover {
    color: ${colors.white};
    background: ${convertToRGBA(colors.lightGrey600, 0.2)};
  }
`;

const SearchResultsHeader = styled(Flex)`
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding: 0 4px;
`;

const ClearSearchButton = styled.button`
  background: transparent;
  border: none;
  color: ${colors.blue};
  cursor: pointer;
  font-size: ${fontSizes.small};
  padding: 4px 8px;
  border-radius: 4px;
  transition: all 0.2s ease;

  &:hover {
    background: ${convertToRGBA(colors.blue, 0.1)};
  }
`;

const SearchButton = styled(Button)`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  min-width: unset;
  background: ${colors.white};
  ${transitionCss}
  &:hover {
    opacity: 0.68;
  }
`;

const LoaderContainer = styled(Box)`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 100px); // Adjust based on your layout
`;

const Header = styled(Flex)`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;

const ViewToggle = styled(Flex)`
  background: ${colors.fadedGrey};
  border-radius: 8px;
  padding: 2px;
  margin-right: 12px;
  align-self: center;
`;

const ViewButton = styled.button<{ active: boolean }>`
  background: ${(props) => (props.active ? colors.white : "transparent")};
  color: ${(props) => (props.active ? colors.blue : colors.lightGrey600)};
  border: none;
  border-radius: 6px;
  padding: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    color: ${(props) => (props.active ? colors.blue : colors.lightGrey800)};
  }
`;

const CalendarViewContainer = styled(Box)`
  width: 100%;
`;

const CalendarGrid = styled(Box)`
  display: flex;
  flex-direction: column;
  border: 1px solid ${colors.lightGrey600};
  border-radius: 8px;
  overflow: hidden;
`;

const CalendarHeader = styled(Flex)`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  background: ${colors.appBlack};
  border-bottom: 1px solid ${colors.lightGrey600};
`;

const CalendarDay = styled(Box)`
  padding: 12px;
  text-align: center;
  font-weight: ${fontWeights.medium};
  color: ${colors.white};
`;

const CalendarBody = styled(Box)`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  grid-template-rows: repeat(5, 1fr);
`;

const CalendarCell = styled(Box)`
  min-height: 100px;
  padding: 8px;
  border-right: 1px solid ${colors.lightGrey600};
  border-bottom: 1px solid ${colors.lightGrey600};
  overflow: hidden;
  display: flex;
  flex-direction: column;

  &:nth-child(7n) {
    border-right: none;
  }

  &:nth-last-child(-n + 7) {
    border-bottom: none;
  }

  @media ${devices.tablet} {
    min-height: 80px;
    padding: 4px;
  }
`;

const CalendarDayNumber = styled(Box)`
  font-size: ${fontSizes.small};
  color: ${colors.lightGrey600};
  margin-bottom: 4px;
`;

const CalendarTaskList = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
  flex: 1;
`;

const CalendarTask = styled(Box)`
  background: ${colors.transBlue};
  color: ${colors.blue};
  padding: 4px 6px;
  border-radius: 4px;
  font-size: ${fontSizes.xsmall};
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: all 0.2s ease;

  &:hover {
    background: ${colors.blue};
    color: ${colors.white};
  }
`;
