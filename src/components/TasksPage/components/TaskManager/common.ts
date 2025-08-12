import { DarkInput } from "@/components/Input";
import { borderRadius, Box, breakpoints, devices, transitionCss } from "@/styles";
import { colors } from "@/styles/colors";
import { fontSizes, fontWeights } from "@/styles/fontStyles";
import { styled } from "styled-components";

export const Container = styled(Box)`
  box-shadow: rgb(0 0 0/50%) 0px 16px 70px;
  width: 100%;
  max-width: 800px;
  padding: 16px 24px;
  background: ${colors.appBlack};
  border: solid 1px #ffffff1a;
  color: ${colors.white};
  border-radius: ${borderRadius}px;
  margin: auto;
  margin-top: 0;

  @media (max-width: ${breakpoints.tablet}px) {
    padding: 12px 16px;
    max-width: 100%;
  }
`;

export const Row = styled(Box)`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  gap: 12px;

  @media ${devices.tablet} {
    flex-direction: row;
  }
`;

export const CloseX = styled(Box)`
  color: rgba(107, 114, 128, 0.5);
  font-size: ${fontSizes.small};
  border-radius: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 8px 12px;
  cursor: pointer;

  ${transitionCss};
  &:hover {
    background: ${colors.transGray};
  }
`;

export const TitleInput = styled(DarkInput)`
  border: none !important;
  outline: none;
  font-size: ${fontSizes.default};
  font-weight: ${fontWeights.semiBold};
  padding-left: 0;
  &:hover {
    background: transparent;
  }
`;