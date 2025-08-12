"use client";

import background from "@/assets/images/lil bg2.png";
import SideBar from "@/components/SideBar";
import { Box, colors } from "@/styles";
import styled from "styled-components";

export default function AppLayout({
  children,
  shrink,
  $isDark,
  style,
  hideSideBar,
  hasEventBg,
  containerStyle,
  ...rest
}: {
  children: React.ReactNode;
  shrink?: boolean;
  $isDark?: boolean;
  hideSideBar?: boolean;
  hasEventBg?: boolean;
  containerStyle?: React.CSSProperties;
} & JSX.IntrinsicElements["div"]) {
  const bg = {
    background: $isDark ? "#050607" : colors.white,
    color: $isDark ? colors.white : colors.black,
  };

  const bgStyle = {
    backgroundImage: `url('${background.src}')`,
    backgroundSize: 485,
    backgroundRepeat: "repeat",
  };
  return (
    <Box style={{ ...bg, ...(hasEventBg ? bgStyle : {}), ...style }} {...rest}>
      <Container style={{ ...(containerStyle ?? {}) }}>
        <SideBar shrink={shrink} hideSideBar={hideSideBar} />
        {children}
      </Container>
    </Box>
  );
}

const Container = styled(Box)`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row;
`;
