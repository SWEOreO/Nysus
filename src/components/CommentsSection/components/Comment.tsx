import { info } from "@/constants";
import {
  Box,
  Caption,
  SmallText,
  borderRadius,
  colors,
  fontWeights,
} from "@/styles";
import { UserPreviewType } from "@/types";
import styled from "styled-components";

const comments = [
  {
    user: info["1234"],
    comment: "I’m liking the direction here ",
  },
  {
    user: info["1235"],
    comment: "What about adding in a splash of blue @Tone?",
  },
  {
    user: info["1239"],
    comment: "What about adding purple @Omari?",
  },
];

interface Props {
  user: UserPreviewType;
  comment: any;
  id?: string;
  date: string | Date;
  handleReply?: () => void;
}

export default function Comment({ user, date, comment, handleReply }: Props) {
  const color = user.color;
  const dateText = date?.toLocaleString() ?? date;
  return (
    <Container>
      <Row>
        <SmallText style={{ fontWeight: fontWeights.bold, color }}>
          {user.name}
        </SmallText>
        <Caption>{dateText}</Caption>
      </Row>
      <SmallText style={{ marginTop: 4 }}>{comment}</SmallText>

      <Caption
        onClick={() => {
          console.log(handleReply);
        }}
      >
        reply
      </Caption>
    </Container>
  );
}

const Container = styled(Box)`
  padding: 12px 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  border: solid 1px rgba(0, 0, 0, 0.01);
  background: ${colors.commentsBlue};
  width: 100%;
  border-radius: ${borderRadius}px;
  color: ${colors.black};
`;

const Row = styled(Box)`
  display: flex;
  flex-flow: row wrap;
  align-items: center;
  justify-content: space-between;
`;
