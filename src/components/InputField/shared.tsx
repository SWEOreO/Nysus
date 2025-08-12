import {
  borderRadius,
  Box,
  colors,
  fontSizes,
  fontWeights,
  transitionCss,
} from "@/styles";
import styled, { css } from "styled-components";

export const Container = styled(Box)<{
  $isfocused?: boolean;
  $isLightTheme?: boolean;
}>`
  background: ${({ $isLightTheme }) =>
    $isLightTheme ? colors.white : "rgba(28, 28, 31, 0.42)"};

  border: solid 2px
    ${({ $isLightTheme }) =>
      $isLightTheme ? "rgb(0 0 0 / 7%)" : "transparent"};
  border-radius: ${borderRadius}px;
  padding: 6px 12px 6px 8px;
  width: 100%;
  transition: border-color 0.3s ease;
  text-align: left;
  ${transitionCss}
  ${({ $isfocused, $isLightTheme }) =>
    $isfocused &&
    css`
      border-color: ${$isLightTheme ? colors.blue2 : colors.blue};
      background: ${$isLightTheme
        ? "rgba(255, 255, 255, 0.97)"
        : "rgba(28, 28, 31, 0.56)"};

      backdrop-filter: blur(4px);
      -webkit-backdrop-filter: blur(4px);
    `}
`;

export const Label = styled.label<{ $isLightTheme?: boolean }>`
  font-size: ${fontSizes.mediumSmall};
  color: ${({ $isLightTheme }) =>
    $isLightTheme ? colors.black : colors.white};
  font-weight: ${fontWeights.medium};
`;
