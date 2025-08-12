"use client";

import Image from "next/image";

import {
  Box,
  colors,
  fontSizes,
  fontWeights,
  fonts,
  transitionCss,
} from "@/styles";
import styled from "styled-components";

interface Props {
  input: string;
  handleInputChange: (value: string) => void;
  addMessage: () => void;
  handleOnKeyDown: (e: React.KeyboardEvent) => void;
}

const SendMessageSection = ({
  input,
  handleInputChange,
  addMessage,
  handleOnKeyDown,
}: Props) => {
  return (
    <Container>
      <Prompt>
        <InputContainer>
          <InsideInput
            value={input}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder="Type a message"
            onKeyDown={handleOnKeyDown}
          />
        </InputContainer>
      </Prompt>
      <Bottom>
        {/* <Media src={media} alt="media button" /> */}
        {/* <Attachment src={attachment} alt="file attachment button" /> */}
        <SendButton onClick={addMessage}>Send</SendButton>
      </Bottom>
    </Container>
  );
};

const Container = styled(Box)`
  margin-top: auto;
  width: 100%;
  padding: 24px;
  border-top-color: rgba(0, 0, 0, 0.09);
  border-top-width: 1px;
  background: rgba(255, 255, 255, 0.89);
  border-top-style: solid;
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);

  position: sticky;
  bottom: 0;
  height: 220px;
`;

const Prompt = styled(Box)<{ disabled?: boolean }>`
  align-items: center;
  flex-direction: row;
  display: flex;
  background: ${colors.white};
  border: solid 1px rgba(0, 0, 0, 0.08);
  width: 100%;
  ${transitionCss}

  :focus-within {
    border-left-color: ${colors.blue};
  }

  ${({ disabled }) =>
    disabled &&
    `
    border-left-color: ${colors.white};
    background-color: #2f2f2ffe;
  `}
`;

const InputContainer = styled(Box)`
  padding: 12px;
  width: 100%;
`;

const InsideInput = styled.textarea`
  ${transitionCss}
  resize: none;

  flex: 1;
  width: 100%;
  background-color: transparent;
  color: ${colors.black};
  border: 0;
  outline: none;
  font-size: ${fontSizes.default};
  line-height: 1.42;
  font-family: ${fonts.default};
  font-weight: ${fontWeights.light};
  min-height: 60px;

  &::placeholder {
    color: rgba(0, 0, 0, 0.3);
  }
`;

const Bottom = styled(Box)`
  width: 100%;
  background: rgba(0, 0, 0, 0.07);
  padding: 12px;
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  gap: 24px;
`;

const Media = styled(Image)<{ size: number }>`
  width: ${(props) => props.size}px;
  object-fit: contain;
`;

const Attachment = styled(Image)<{ size: number }>`
  width: ${(props) => props.size}px;
  object-fit: contain;
`;

const SendButton = styled.button`
  background-color: ${colors.blue};
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-size: ${fontSizes.small};
  font-weight: ${fontWeights.medium};
  ${transitionCss}

  &:hover {
    background-color: ${colors.darkBlue};
  }
`;

export default SendMessageSection;
