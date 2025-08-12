import { convertToRGBA } from "@/utils";
import styled, { css } from "styled-components";
import { colors } from "./colors";
import {
  borderRadius,
  devices,
  editorPadding,
  messagesPadding,
  padding,
  transitionCss,
} from "./constants";
import { fontSizes, fontWeights } from "./fontStyles";
import { H2, StyledA } from "./text";

export const zIndexes = {
  overlay: 10,
  comments: 9,
  contextMenu: 8,
  sidebar: 2,
  dropdown: 2,
  header: 3,
  regular: 0,
};

export const pinWidth = 320;

export const backgroundFixedCSS = css`
  background-attachment: scroll;
  @media ${devices.tablet} {
    background-attachment: fixed;
  }
`;

export const BackgroundFixed = styled.div`
  ${backgroundFixedCSS};
`;

export const baseCss = css`
  width: 100%;
  height: 100%;
  position: relative;
`;

export const Darken = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background: ${colors.darken};
  position: relative;
`;

export const Box = styled.div`
  position: relative;
  display: block;
`;

export const FeaturedH3 = styled(H2)`
  color: ${colors.blue};
  position: relative;
  font-weight: ${fontWeights.bold};
  font-size: ${fontSizes.large};
  text-transform: uppercase;
  line-height: 92%;
  letter-spacing: -1px;

  @media ${devices.tablet} {
    font-size: ${fontSizes.xlarge};
  }
`;

export const NewStickyHeader = styled.div`
  position: sticky;
  top: 0;
  text-align: center;
  align-self: flex-start;
  width: 100%;
  flex: 0 0 auto;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display: block;
  z-index: ${zIndexes.sidebar};
  // background: #000000f2;
  // background: linear-gradient(to bottom, #00000085 60%, transparent);
`;

export const InputGroup = styled(Box)`
  flex: 1 1 auto;
  flex-direction: column;

  display: flex;
  gap: 6px;
  margin-bottom: 6px;
`;

export const StickyBottom = styled.div`
  position: sticky;
  bottom: 0;
  padding: 24px;
  text-align: center;
  align-self: flex-start;
  width: 100%;
  flex: 0 0 auto;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);

  display: block;
  border-top: solid 1px rgba(0, 0, 0, 0.25);
  z-index: 1;
  background: #ffffffd1;
  margin-top: auto;
`;

export const InitialsContainer = styled(Box)`
  padding: 8px 10px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${colors.white};
`;

export const PaddingWrapper = styled(Box)`
  height: 100%;
  width: 100%;
  flex: 1;

  padding: 60px ${padding.mobileX}px;

  @media ${devices.tablet} {
    padding: 80px ${padding.defaultX}px;
  }
  > * {
    max-width: 1200px;
  }
`;

export const MaxWidthWrapper = styled(Box)`
  width: 100%;
  max-width: 1200px;
  margin: auto;
`;

export const EditorContainer = styled(Box)`
  display: flex;
  flex: 1 1 auto;
  flex-direction: row;
  // padding: ${editorPadding}px;
  padding-right: 0;
  padding-bottom: 0;
  overflow-y: auto;
`;

export const NewAppContainer = styled(Box)`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  overflow-y: auto;
`;

const areaOrInput = {
  padding: "12px 12px 8px",
  width: "100%",
  outline: "none",
  border: `solid 1px ${colors.transBlackText}`,
  borderRadius: 10,
  backgroundColor: "transparent",
  fontSize: fontSizes.default,
  fontWeight: fontWeights.light,
  color: colors.black,
  // mozAppearance: "none",
  // webkitAppearance: "none",
  "&:hover": {},
  "&::placeholder": {
    color: colors.transBlackText,
  },
  "&:disabled": {
    background: convertToRGBA(colors.black, 0.4),
    color: convertToRGBA(colors.black, 0.74),
  },
  "&:active, &:focus": {},
};
export const commentInputStyle = {
  input: areaOrInput,
  textarea: areaOrInput,
};

export const StickyDemoHeader = styled.header`
  padding: 16px 12px;
  text-align: left;
  border-radius: 10px;
  position: sticky;
  margin-bottom: 42px;
  backdrop-filter: blur(12px);
  z-index: 5;
  /* flex: 1; */
  top: 0;
  width: 100%;
  background: #00000047;
`;

export const RightColumn = styled(Box)`
  padding: ${editorPadding}px 12px ${padding.defaultY}px;
  max-width: 200px;
  margin-left: auto;
  text-align: center;
  position: sticky;
  top: 0;
  flex: 1;
  display: flex;
  flex-flow: column;
`;

export const Main = styled(Box)`
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 0px ${messagesPadding}px;
`;

export const FadeOverlay = styled(Box)`
  position: fixed;
  width: 100%;
  height: 100vh;
  top: 0;
  left: 0;
  z-index: ${zIndexes.overlay};
  background: ${colors.fadedBg};
  display: flex;
  justify-content: center;
  padding: ${padding.mobileY}px ${padding.mobileX}px;
  overflow-y: auto;
`;

export const AppContainer = styled(Box)<{ isDark?: boolean }>`
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: ${editorPadding}px ${messagesPadding}px;
  color: ${({ isDark }) => (isDark ? colors.white : colors.black)};
  overflow-y: auto;
  padding: 0;
`;

export const AppMainContainer = styled(Box)`
  padding: 12px 16px;
  flex: 1;
`;

export const AppInfoContainer = styled(Box)`
  margin: auto;
  margin-top: 24px;
  text-align: center;
  max-width: 300px;
  padding: 16px 16px;
  border-radius: 8px;
  flex: 1 1 auto;
  border: solid 1px ${colors.darkGrey400};
  background: ${colors.appBlack};
`;

export const Pill = styled(Box)`
  // background: ${colors.appTransGrey};
  background: rgb(243 245 246 / 64%);
  border-radius: ${borderRadius}px;
  align-items: center;
  justify-content: CENTER;
  display: flex;
  padding: 10px;
  backdrop-filter: blur(40px);
  border: solid 1px ${convertToRGBA(colors.darkGrey100, 0.02)};
  cursor: pointer;
  ${transitionCss}

  &:hover {
    background: ${convertToRGBA("#FFFFFF", 0.4)};
  }
`;

export const FlexRow = styled(Box)`
  display: flex;
  flex-flow: row;
  align-items: center;
`;

interface FlexProps {
  $direction?: "row" | "column";
  $dir?: "row" | "column";
  $justify?:
    | "flex-start"
    | "flex-end"
    | "center"
    | "space-between"
    | "space-around"
    | "space-evenly";
  $align?: "flex-start" | "flex-end" | "center" | "baseline" | "stretch";
  $wrap?: "nowrap" | "wrap" | "wrap-reverse";
  $gap?: string | number;
  $width?: string | number;
  $height?: string | number;
  $padding?: string | number;
  $margin?: string | number;
  $backgroundColor?: string;
}

export const Flex = styled(Box)<FlexProps>`
  display: flex;
  flex-direction: ${({ $direction, $dir }) => $direction || $dir || "row"};
  justify-content: ${({ $justify }) => $justify || "flex-start"};
  align-items: ${({ $align }) => $align || "stretch"};
  flex-wrap: ${({ $wrap }) => $wrap || "nowrap"};
  gap: ${({ $gap }) => (typeof $gap === "number" ? `${$gap}px` : $gap || "0")};
  width: ${({ $width }) =>
    typeof $width === "number" ? `${$width}px` : $width || "auto"};
  height: ${({ $height }) =>
    typeof $height === "number" ? `${$height}px` : $height || "auto"};
  padding: ${({ $padding }) =>
    typeof $padding === "number" ? `${$padding}px` : $padding || "0"};
  margin: ${({ $margin }) =>
    typeof $margin === "number" ? `${$margin}px` : $margin || "0"};
  background-color: ${({ $backgroundColor }) =>
    $backgroundColor || "transparent"};
`;

export const FlexRowBreak = styled(Flex)`
  display: flex;
  flex-flow: column;
  align-items: center;

  @media ${devices.tablet} {
    flex-direction: row;
  }
`;

export const PageContainer = styled(PaddingWrapper)`
  margin: 0 auto;
  height: 100%;
  flex: 1;
  color: ${colors.white};
  align-self: center;
`;

export const MenuList = styled.ul`
  width: 224px;
  height: auto;
  box-shadow:
    0 4px 6px -1px rgba(0, 0, 0, 0.1),
    0 2px 4px -1px rgba(0, 0, 0, 0.06);
  border-radius: 6px;
  padding: 4px;
  border: 1px solid #e4e4e7;
  background: white;
  list-style: none;
`;

export const MenuItem = styled.li<{ isFocused?: boolean }>`
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  border-radius: 6px;
  background: ${(props) => (props.isFocused ? "#f3f4f6" : "transparent")};
  border-bottom: solid 1px #0000001f;
  ${transitionCss}
  &:hover {
    background: #f3f4f6;
  }
  &:last-child {
    border-bottom: unset;
  }
`;

export const MenuItemButton = styled.button`
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
`;

export const MenuItemLink = styled(StyledA)`
  width: 100%;
  text-align: left;
  text-decoration: none;
  color: ${colors.appBlackText};
  width: 100%;
  padding: 8px 16px;
`;

export const LoadingSpinner = styled.div`
  border: 2px solid ${colors.darkGrey400};
  border-top: 2px solid ${colors.lightGrey600};
  border-radius: 50%;
  width: 24px;
  height: 24px;
  animation: spin 1s linear infinite;
  margin: auto;

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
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
