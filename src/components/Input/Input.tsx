import {
  H1,
  H2,
  P,
  Text,
  borderRadius,
  colors,
  fontSizes,
  fontWeights,
  fonts,
  transitionCss,
} from "@/styles";
import { Elements } from "@/types";
import { convertToRGBA } from "@/utils";
import { Ref } from "react";
import styled, { css } from "styled-components";

export type InputProps = JSX.IntrinsicElements["input"] & {
  error?: string;
  icon?: JSX.Element;
  loading?: boolean;
  required?: boolean;
};

const Input = (
  { error, icon, loading, ...rest }: InputProps,
  ref?: Ref<HTMLInputElement>
) => {
  let content: JSX.Element | null = null;

  let styles = {};
  if (loading) {
    content = <Text>loading... </Text>;
  } else if (error) {
    styles = {
      borderColor: colors.red,
      color: colors.red,
    };
    content = (
      <>
        <Text style={{ color: colors.red }}>{error}</Text>
      </>
    );
  }

  return (
    <>
      <StyledInput {...rest} style={{ ...rest?.style, ...styles }} ref={ref} />
      {content}
    </>
  );
};

const baseCss = css`
  ${transitionCss}
  padding: 12px 12px 8px;
  width: 100%;
  outline: none;

  border: solid 1px transparent;
  border: 2px solid rgb(0 0 0 / 7%);

  border-radius: ${borderRadius}px;
  background-color: transparent;
  font-family: inherit;
  letter-spacing: inherit;
  font-size: ${fontSizes.default};
  font-weight: ${fontWeights.default};
  color: ${colors.black};

  -moz-appearance: none;
  -webkit-appearance: none;
`;
const StyledInput = styled.input`
  ${baseCss}

  &:hover {
    background: ${convertToRGBA(colors.blue, 0.05)};
    border-color: ${convertToRGBA(colors.black, 0.52)};
    background: ${colors.fadedGrey};
  }

  &::placeholder {
    color: ${convertToRGBA(colors.black, 0.42)};
  }

  &:disabled {
    background: ${convertToRGBA(colors.black, 0.4)};
    color: ${convertToRGBA(colors.black, 0.74)};
    cursor: not-allowed;
  }

  &:active,
  &:focus {
    border-color: ${convertToRGBA(colors.blue, 1)};
  }
`;

export const darkStyleCSS = css`
  color: ${colors.white};
  border: 0 transparent;
  background: transparent;
  border-radius: 10px;

  &:hover {
    background: ${convertToRGBA(colors.white, 0.05)};
    border-color: ${convertToRGBA(colors.white, 0.2)};
  }

  &::placeholder {
    color: ${convertToRGBA(colors.white, 0.42)};
  }
`;

export const darkStyleCSSS2 = css`
  color: ${colors.white};
  border: 0 transparent;
  border-radius: 10px;
  background: ${convertToRGBA(colors.white, 0.05)};
  border-color: ${convertToRGBA(colors.white, 0.2)};

  &::placeholder {
    color: ${convertToRGBA(colors.white, 0.42)};
  }

  &:hover {
    background: inherit;
    border-color: inherit;
    background: inherit;
  }

  &:disabled {
    background: ${convertToRGBA(colors.black, 0.4)};
    color: ${convertToRGBA(colors.black, 0.74)};
    cursor: not-allowed;
  }

  &:active,
  &:focus {
    border-color: inherit;
  }
`;

export const DarkInput = styled(Input)`
  ${darkStyleCSS}
  border: solid 2px ${colors.darkGrey400};
  &:hover {
    border-color: ${colors.blue};
  }
  &:active,
  &:focus {
    background: ${convertToRGBA(colors.white, 0.05)};
  }
`;

export const InputLabel = styled.label`
  font-family: ${fonts.normal};
  font-size: ${fontSizes.mediumSmall};
  color: ${colors.blue2};
`;

export const DescriptionInput = styled(Input)`
  border: none;
  color: ${colors.labelBlack};

  width: auto;
  min-width: 240px;
  font-size: ${fontSizes.default};
  font-weight: ${fontWeights.medium};
`;

export const createStyledInput = (
  Comp: any,
  type = "input",
  cssStyles = css``
) => {
  return styled(Comp).attrs({ as: type as Elements, dark: true })<{
    dark?: boolean;
  }>`
    ${baseCss}
    ${({ dark }) => dark && darkStyleCSS}

      ${cssStyles}
  `;
};

export const H2Input = createStyledInput(H2);

export const H1Input = createStyledInput(H1);

export const PInput = createStyledInput(P);

export const PTextArea = createStyledInput(
  P,
  "textarea",
  css`
    ${({
      // @ts-ignore
      dark,
    }) => dark && ` background: ${convertToRGBA(colors.white, 0.025)};`}
    &::placeholder {
      color: ${colors.appTransGrey};

      ${({
        // @ts-ignore
        dark,
      }) => dark && `color: ${colors.appGreyText}`}
    }
  `
);

export const TextInput = createStyledInput(Text);

import React, { useEffect, useRef, useState } from "react";

export const AutoResizeTextarea = ({
  value,
  onChange,
  placeholder,
  dark,
  ...rest
}: JSX.IntrinsicElements["textarea"] & { dark?: boolean }) => {
  const [text, setText] = useState(value || "");
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  // Adjust the height of the textarea on content change
  useEffect(() => {
    if (textareaRef.current) {
      // Reset the height to auto to correctly calculate the scrollHeight
      textareaRef.current.style.height = "auto";
      // Set the height to the scrollHeight (content height)
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [text]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    onChange?.(e);
  };

  return (
    <PTextArea
      style={{
        resize: "none", // Disable manual resizing by the user
        overflow: "hidden", // Prevent the scrollbar from appearing
      }}
      {...rest}
      ref={textareaRef}
      value={text}
      onChange={handleChange}
      placeholder={placeholder}
      rows={1} // Ensure it starts with at least one row
      dark={dark}
    />
  );
};

export const StyledTextArea = styled.textarea`
  padding: 0.75rem;
  border: 2px solid rgb(0 0 0 / 7%);
  border-radius: 8px;
  font-size: 1rem;
  width: 100%;
  min-height: 80px;
  resize: vertical;
  font-family: inherit;
  outline: inherit;
  ${transitionCss}

  &:focus, &:active {
    border-color: ${colors.blue};
  }

  &::placeholder {
    color: #6c757d;
  }

  &:hover {
    border-color: ${colors.blue};
  }
`;

export default Input;
