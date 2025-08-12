import {
  Box,
  Button,
  RightColumn,
  borderRadius,
  colors,
  fontWeights,
  fonts,
  linkCSS,
} from "@/styles";
import { CommentType } from "@/types";
import { FaComment } from "react-icons/fa6";
import styled from "styled-components";
import CommentsSection from "../CommentsSection";

interface Props {
  setShowComments: (a: boolean) => void;
  showComments?: boolean;
  comments: CommentType[];
  addComment: (c: CommentType) => void;
  children?: React.ReactNode;
}

export default function ActionSideColumn({
  setShowComments,
  showComments,
  comments,
  addComment,
  children,
}: Props) {
  return (
    <>
      <RightColumn>
        <Row>
          <ShareButton onClick={() => console.log("clicked")}>
            Share
          </ShareButton>
          <CommentButton
            size={16}
            color={colors.transBlackText}
            onClick={() => setShowComments(true)}
          />
        </Row>
        {children}
      </RightColumn>
      {
        // showComments && (
        <CommentsSection
          show={showComments}
          close={() => setShowComments(false)}
          comments={comments}
          addComment={addComment}
        />
      }
    </>
  );
}

const Row = styled(Box)`
  width: 100%;
  display: flex;
  flex-flow: row wrap;
  align-items: center;
  gap: 24px;
  padding: 12px 0;
`;

const CommentButton = styled(FaComment)`
  ${linkCSS}
  flex: 1;
`;

const ShareButton = styled(Button)`
  border: none;
  outline: none;
  cursor: pointer;
  background: transparent;
  border-radius: ${borderRadius}px;
  color: ${colors.black};
  padding: 8px 12px;
  text-align: center;
  font-family: ${fonts.default};
  font-size: 12px;
  font-weight: ${fontWeights.semiBold};
  width: auto;
  transition: all 0.115s linear;
`;
