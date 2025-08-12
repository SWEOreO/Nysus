"use client";
import { Box, Flex } from "@/styles";
import { colors } from "@/styles/colors";
import { convertToRGBA } from "@/utils";
import styled, { keyframes } from "styled-components";

const shimmer = keyframes`
  0% {
    background-position: -468px 0;
  }
  100% {
    background-position: 468px 0;
  }
`;

const LoadingContainer = styled(Box)`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px;
`;

const TaskSkeleton = styled(Box)`
  height: 120px;
  border-radius: 12px;
  background: ${convertToRGBA(colors.darkGrey400, 0.05)};
  border: 1px solid ${convertToRGBA(colors.darkGrey400, 0.1)};
  padding: 16px;
  position: relative;
  overflow: hidden;

  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      to right,
      ${convertToRGBA(colors.darkGrey400, 0)} 8%,
      ${convertToRGBA(colors.darkGrey400, 0.1)} 18%,
      ${convertToRGBA(colors.darkGrey400, 0)} 33%
    );
    background-size: 800px 104px;
    animation: ${shimmer} 1.5s infinite linear;
  }
`;

const TitleSkeleton = styled(Box)`
  height: 24px;
  width: 70%;
  background: ${convertToRGBA(colors.darkGrey400, 0.2)};
  border-radius: 6px;
  margin-bottom: 16px;
`;

const ContentSkeleton = styled(Flex)`
  gap: 16px;
  margin-top: 16px;
`;

const StatusSkeleton = styled(Box)`
  height: 28px;
  width: 100px;
  background: ${convertToRGBA(colors.darkGrey400, 0.2)};
  border-radius: 6px;
`;

const DescriptionSkeleton = styled(Box)`
  height: 20px;
  flex: 1;
  background: ${convertToRGBA(colors.darkGrey400, 0.15)};
  border-radius: 6px;
`;

const AssigneeSkeleton = styled(Box)`
  height: 28px;
  width: 150px;
  background: ${convertToRGBA(colors.darkGrey400, 0.2)};
  border-radius: 6px;
`;

const TasksLoadingAnimation = () => {
  return (
    <LoadingContainer>
      {[1, 2, 3, 4].map((index) => (
        <TaskSkeleton key={index}>
          <TitleSkeleton />
          <ContentSkeleton>
            <StatusSkeleton />
            <DescriptionSkeleton />
            <AssigneeSkeleton />
          </ContentSkeleton>
        </TaskSkeleton>
      ))}
    </LoadingContainer>
  );
};

export default TasksLoadingAnimation;
