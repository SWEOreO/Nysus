"use client";
import AssigneeButton from "@/components/TasksPage/components/TaskManager/components/AssigneeButton";
import StatusButton from "@/components/TasksPage/components/TaskManager/components/StatusButton";
import { borderRadius, Box, devices, fontSizes, transitionCss } from "@/styles";
import { colors } from "@/styles/colors";
import { H2, Text } from "@/styles/text";
import { IssueType, StatusType } from "@/types";
import { convertToRGBA, shortenText, truncate } from "@/utils";
import { Dropdown, Flex, MenuProps } from "antd";
import dayjs from "dayjs";
import { CalendarIcon, Ellipsis, Trash2, UserCircle } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import styled from "styled-components";

const TaskContainer = styled(Box)`
  ${transitionCss}
  cursor: pointer;
  background: ${convertToRGBA(colors.darkGrey400, 0.05)};
  padding: 16px;
  border-radius: ${borderRadius}px;
  border: 1px solid ${convertToRGBA(colors.darkGrey400, 0.1)};
  margin-bottom: 12px;
  width: 100%;
  transition: all 0.2s ease-in-out;
  color: ${colors.appBlackText};

  &:hover {
    background: ${convertToRGBA(colors.darkGrey400, 0.15)};
    transform: translateY(-2px);
    box-shadow: 0 4px 12px ${convertToRGBA(colors.darkGrey400, 0.1)};
  }
`;

const TaskHeader = styled(Box)`
  display: flex;
  align-items: center;
  width: 100%;
  gap: 12px;
  margin-bottom: 8px;
`;

const TaskTitle = styled(H2)`
  font-size: ${fontSizes.defaultPlus};
  flex: 1;
  margin: 0;
`;

const ActionButton = styled(Box)`
  display: flex;
  justify-content: center;
  align-items: center;
  background: ${convertToRGBA(colors.darkGrey400, 0.2)};
  border-radius: 8px;
  padding: 8px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${convertToRGBA(colors.darkGrey400, 0.4)};
  }
`;

const DesktopContent = styled(Box)`
  display: flex;
  align-items: center;
  width: 100%;
  gap: 16px;
  margin-top: 12px;
  flex-wrap: wrap;

  @media ${devices.tablet} {
    display: none;
  }
`;

const MobileContent = styled(Box)`
  display: none;
  flex-direction: column;
  width: 100%;
  gap: 12px;
  margin-top: 12px;

  @media ${devices.tablet} {
    display: flex;
  }
`;

const ContentSection = styled(Flex)`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
`;

const DescriptionText = styled(Text)`
  color: ${convertToRGBA(colors.appBlackText, 0.8)};
  line-height: 1.5;
  font-size: ${fontSizes.default};
`;

const MenuButton = styled(Box)`
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: rotate(90deg);
  }
`;

const DeleteButton = styled(Box)`
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${colors.red};
  padding: 8px 12px;
  cursor: pointer;

  &:hover {
    background: ${convertToRGBA(colors.red, 0.1)};
    border-radius: 4px;
  }
`;

type TaskProps = {
  issue: IssueType;
  taskId: string;
  updateIssue: (a: any) => void;
  updateAssignee: (email: string | undefined, taskId: string) => void;
  deleteIssue?: () => void;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
} & JSX.IntrinsicElements["div"];

const Task = ({
  issue,
  taskId,
  updateIssue,
  updateAssignee,
  deleteIssue,
  onClick,
  ...rest
}: TaskProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleDelete = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      deleteIssue?.();
    },
    [deleteIssue],
  );

  const items: MenuProps["items"] = useMemo(
    () => [
      {
        key: "1",
        label: (
          <DeleteButton onClick={handleDelete}>
            <Trash2 size={16} />
            Delete Task
          </DeleteButton>
        ),
        danger: true,
      },
    ],
    [handleDelete],
  );

  return (
    <TaskContainer
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...rest}
      ref={null}
    >
      <TaskHeader>
        <TaskTitle>{truncate(issue.title)}</TaskTitle>
        <ActionButton onClick={(e) => e.stopPropagation()}>
          <Dropdown menu={{ items }} trigger={["click"]}>
            <MenuButton>
              <Ellipsis size={18} />
            </MenuButton>
          </Dropdown>
        </ActionButton>
      </TaskHeader>

      {/* Desktop view content */}
      <DesktopContent>
        <ContentSection style={{ flex: "0 0 120px" }}>
          <StatusButton
            status={issue.status}
            setStatus={(status: StatusType) =>
              updateIssue({ ...issue, status })
            }
            style={{ color: colors.white }}
          />
        </ContentSection>

        <DescriptionText>{shortenText(issue.description, 200)}</DescriptionText>

        <ContentSection style={{ flex: "0 0 200px" }}>
          <AssigneeButton
            assignee={issue.assigneeId}
            setAssignee={(email) => updateAssignee(email, taskId)}
            style={{ color: colors.white }}
          />
        </ContentSection>

        {issue.dueDate && (
          <ContentSection style={{ flex: "0 0 120px" }}>
            <CalendarIcon size={16} />
            <Text>{dayjs(issue.dueDate)?.format("MMM D, YYYY")}</Text>
          </ContentSection>
        )}
      </DesktopContent>

      {/* Mobile view content */}
      <MobileContent>
        <ContentSection style={{ justifyContent: "space-between" }}>
          <StatusButton
            status={issue.status}
            setStatus={(status: StatusType) =>
              updateIssue({ ...issue, status })
            }
            style={{ color: colors.white }}
          />

          {issue.dueDate && (
            <ContentSection>
              <CalendarIcon size={14} />
              <Text style={{ fontSize: fontSizes.small }}>
                {dayjs(issue.dueDate)?.format("MMM D")}
              </Text>
            </ContentSection>
          )}
        </ContentSection>

        {issue.description && (
          <DescriptionText style={{ fontSize: fontSizes.small }}>
            {shortenText(issue.description, 80)}
          </DescriptionText>
        )}

        {issue.assigneeId && (
          <ContentSection>
            <UserCircle size={14} />
            <Text style={{ fontSize: fontSizes.small }}>
              {issue.assigneeId.name}
            </Text>
          </ContentSection>
        )}
      </MobileContent>
    </TaskContainer>
  );
};

export default Task;
