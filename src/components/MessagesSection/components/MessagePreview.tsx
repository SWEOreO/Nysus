import {
  Box,
  InitialsContainer,
  Text,
  colors,
  fontSizes,
  fontWeights,
  transitionCss,
} from "@/styles";
import { UserType } from "@/types";
import { Database } from "@/types/supabase";
import { convertToRGBA, formatAMPM, getInitials, shortenText } from "@/utils";
import { useMemo } from "react";
import styled from "styled-components";

// type MessagePreviewType = {
//   contactName?: string;
//   message?: string;
//   id?: string;
//   contactColor?: string;
//   contactImage?: string;
//   contactInitials: string;
//   isActive?: boolean;
//   lastUpdated: string;
// };

const transBlue = convertToRGBA(colors.blue, 0.08);
const transBlack = convertToRGBA(colors.black, 0.64);

type Message = Database["public"]["Tables"]["messages"]["Row"];

interface Props {
  message: Message;
  activeId?: string;
  setActiveId: (a?: any) => any;
  contact: UserType;
}

const MessagePreview = ({ message, activeId, setActiveId, contact }: Props) => {
  const borderStyles = {
    borderColor: colors.blue,
    borderStyle: "solid",
    borderWidth: 1,
  };

  const { id } = contact;

  const styles =
    activeId === id ? { ...borderStyles, background: transBlue } : {};

  const { time, initials } = useMemo(() => {
    const time = formatAMPM(new Date(message.created_at!));
    return { initials: getInitials(contact.name), time };
  }, [contact, message.created_at]);

  const shortenedText = useMemo(
    () => shortenText(message.content, 40),
    [message.content]
  );

  return (
    <Container style={styles} onClick={() => setActiveId(id)}>
      <Time>{time}</Time>
      <Row>
        <InitialsContainer style={{ background: contact.color }}>
          <Initials>{initials}</Initials>
        </InitialsContainer>
        <Box>
          <Text color={colors.black}>{contact.name}</Text>
          <Text
            style={{
              color: transBlack,
              fontSize: fontSizes.small,
              textOverflow: "ellipsis",
            }}
          >
            {shortenedText}
          </Text>
        </Box>
      </Row>
    </Container>
  );
};

const Container = styled(Box)`
  background: transparent;
  padding: 12px 8px;
  border: solid 2px transparent;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-content: flex-start;
  width: 100%;
  cursor: pointer;
  border: solid 1px transparent;
  ${transitionCss}

  &:hover {
    background: ${convertToRGBA(colors.blue, 0.14)};
  }
`;

const Time = styled(Text)`
  color: rgba(0, 16, 22, 0.41);
  font-size: ${fontSizes.xsmall};
  text-align: right;
  width: 100%;
  font-weight: ${fontWeights.default};
`;

const Row = styled(Box)`
  display: flex;
  gap: 24px;
  flex-direction: row
  align-items: center;
  justify-content: flex-start;

`;

const Initials = styled(Text)`
  font-size: 18px;
`;

export default MessagePreview;
