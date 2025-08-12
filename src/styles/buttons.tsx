import { convertToRGBA } from "@/utils";
import styled, { css } from "styled-components";
import { colors } from "./colors";
import { borderRadius, buttonBorderRadius, transitionCss } from "./constants";
import { fontSizes, fontWeights, fonts } from "./fontStyles";

const linkCSS = css`
  cursor: pointer;
  ${transitionCss}
  &:hover {
    opacity: 0.8;
  }
`;

export const buttonCss = css`
  border: none;
  outline: none;
  cursor: pointer;
  background: ${colors.blue2};
  color: ${colors.white};
  border-radius: ${borderRadius}px;
  min-width: 80px;
  padding: 8px 16px;
  text-align: center;
  font-family: ${fonts.default};
  font-size: ${fontSizes.mediumSmall};
  font-weight: ${fontWeights.medium};
  ${linkCSS}
`;

export const Button = styled.button<{ $dark?: boolean; $grey?: boolean }>`
  ${buttonCss}

  ${({ $dark }) =>
    $dark &&
    `
    color: ${colors.blue};
    background: ${colors.appTransGrey};
  `}

  ${({ $grey }) =>
    $grey &&
    `
    background: ${colors.darkGrey600};
    color: ${colors.white};
  `}

  &:disabled {
    background: ${colors.fadedGrey};
    color: ${colors.lightGrey600};
    cursor: not-allowed;
  }
`;

export const ButtonLink = styled.a.attrs({ target: "_blank" })<{
  $dark?: boolean;
}>`
  ${buttonCss}
  font-size: ${fontSizes.default};
  border-radius: 32px;
  display: block;

  ${({ $dark }) =>
    $dark &&
    `
    color: ${colors.blue};
                background: ${colors.appTransGrey};
  `}

  &:disabled {
    background: ${colors.fadedGrey};
    color: ${colors.appBlackText};
  }
`;

export const CircleButton = styled(Button)`
  border: none;
  outline: none;
  cursor: pointer;
  background: #00000005;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  width: 46px;
  height: 46px;
  border-radius: 46px;
  box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 12px;
  background: ${colors.darkBlue};
`;

export const StyledButton = styled(Button)`
  font-size: ${fontSizes.mediumSmall};
  min-width: 100px;
  padding: 8px 12px;
  text-align: center;
  border: solid 1px;
  border-color: ${convertToRGBA(colors.blue, 0.15)};
  background: ${convertToRGBA(colors.blue, 0.1)};
  color: ${colors.black};
  font-weight: ${fontWeights.medium};

  &:disabled {
    background: ${convertToRGBA(colors.black, 0.4)};
    color: ${convertToRGBA(colors.black, 0.74)};
    cursor: not-allowed;
  }
`;

export const NiceButton = styled.button`
  min-width: 48px;
  padding: 6px 24px;
  text-align: center;
  background: ${colors.transBlue};
  color: ${colors.blue};
  outline: none;
  display: block;
  border: none;
  border-radius: 24px;
  ${linkCSS};
`;

export const StyledCancelButton = styled(StyledButton)`
  text-align: center;
  border-color: rgba(0, 0, 0, 0.02);
  background: ${convertToRGBA(colors.black, 0.09)};
  color: ${colors.black};
  border-color: ${convertToRGBA(colors.blue, 0.09)};
`;

//TODO: clean this up or remove it
export const SelectionButton = styled.button`
  font: inherit;
  display: flex;
  flex-direction: row;
  border: none;
  padding: 6px 10px;
  border-radius: ${buttonBorderRadius}px;
  align-items: center;
  background: ${colors.darkGrey200};
  gap: 8px;

  font-family: ${fonts.default};
  font-size: ${fontSizes.mediumSmall};
  font-weight: ${fontWeights.medium};
  color: ${colors.white};
  ${transitionCss}

  &:hover {
    background: ${colors.blue};
  }
`;

// Google sign-up button
export const GoogleButton = styled(Button)`
  background: white;
  color: ${colors.black};
  border: 1px solid ${colors.darkGrey300};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-weight: ${fontWeights.bold};

  &:hover {
    background-color: ${colors.transGray};
  }
`;

// Divider component for separating sections
export const Divider = styled.div`
  display: flex;
  align-items: center;
  text-align: center;
  margin: 24px 0;

  &::before,
  &::after {
    content: "";
    flex: 1;
    border-bottom: 1px solid ${colors.darkGrey300};
  }

  &::before {
    margin-right: 12px;
  }

  &::after {
    margin-left: 12px;
  }

  span {
    font-size: ${fontSizes.small};
    color: ${colors.darkGrey500};
  }
`;