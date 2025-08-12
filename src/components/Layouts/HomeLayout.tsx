import { Box, colors, devices } from "@/styles";
import styled from "styled-components";
import Footer from "../Footer";

export default function Layout({
  children,
  hasBorder = false,
  $isDark = false,
  hideLinks,
}: {
  children: React.ReactNode;
  hasBorder?: boolean;
  $isDark?: boolean;
  hideLinks?: boolean;
}) {
  const Div = hasBorder ? BorderBox : Box;
  return (
    <Div>
      {/* <Header $isDark={$isDark} hideLinks={hideLinks} /> */}
      {children}
      <Footer />
    </Div>
  );
}

const BorderBox = styled(Box)`
  // border: solid 8px ${colors.electric};

  // @media ${devices.tablet} {
  //   border: solid 16px ${colors.electric};
  // }
`;
