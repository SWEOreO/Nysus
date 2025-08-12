"use client";
import { links, publicImages, typeFormLink } from "@/constants";
import {
  Box,
  Caption,
  colors,
  devices,
  FadeOverlay,
  FlexRow,
  fontSizes,
  fontWeights,
  MaxWidthWrapper,
  padding,
  StyledA,
  transitionCss,
  zIndexes,
} from "@/styles";
import {
  CloseOutlined,
  InstagramOutlined,
  MenuOutlined,
} from "@ant-design/icons";
import { CalendarIcon, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import styled from "styled-components";
import Fade from "../Fade/Fade";

export default function Header({ $isDark = false, hideLinks = false }) {
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollTop, setLastScrollTop] = useState(0);
  const scrollThreshold = 0; // Define a threshold to start hiding the header

  const [scrollTop, setScrollTop] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false); // New state for menu visibility

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen); // Toggle menu visibility
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrollTop(window.scrollY);
      if (isMenuOpen) return;
      // Only enable hide/show after scrolling past the threshold
      if (scrollTop > scrollThreshold) {
        if (scrollTop > lastScrollTop) {
          // Scrolling down, hide header
          setShowHeader(false);
        } else {
          // Scrolling up, show header
          setShowHeader(true);
        }
      }

      setLastScrollTop(scrollTop <= 0 ? 0 : scrollTop);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollTop, scrollTop]);

  const styles = showHeader ? { top: 0 } : { top: "-100px" };
  const bg =
    scrollTop > scrollThreshold
      ? {
          background:
            "linear-gradient(to bottom, rgb(13 15 17 / 72%), #02020614)",
          backdropFilter: isMenuOpen ? "none" : "blur(4px)",
          WebkitBackdropFilter: isMenuOpen ? "none" : "blur(4px)",
        }
      : { background: "transparent" };

  const handleOverlayClick = (e: any) => {
    if (e.target !== e.currentTarget) return;
    toggleMenu();
  };

  const MenuComponent = isMenuOpen ? CloseOutlined : MenuOutlined;
  return (
    <>
      <Container style={{ ...styles, ...bg, transition: "all .4s" }}>
        <MaxWidthWrapper>
          <Wrapper>
            <a href="/">
              <Logo
                src={!$isDark ? publicImages.logo : publicImages.logoDark}
                alt="logo"
              />
            </a>
            {!hideLinks && (
              <MobileHideWrapper>
                <FlexRow style={{ marginLeft: "auto", gap: 12 }}>
                  <SmallLink href="/events">
                    <CalendarIcon size={16} /> Events
                  </SmallLink>
                  <SmallLink href={typeFormLink} target="_blank">
                    Get access to alpha
                    <ChevronRight color={colors.white} />
                  </SmallLink>
                </FlexRow>
              </MobileHideWrapper>
            )}

            {!hideLinks && (
              <MobileShowWrapper>
                <MenuComponent
                  onClick={toggleMenu}
                  style={{
                    fontSize: 24,
                    color: "white",
                    padding: 8,
                    zIndex: zIndexes.overlay + 1,
                    borderRadius: 24,
                  }}
                />
              </MobileShowWrapper>
            )}
          </Wrapper>
        </MaxWidthWrapper>

        <Fade show={isMenuOpen}>
          <FadeOverlay
            onClick={handleOverlayClick}
            style={{
              padding: 24,
              flexDirection: "column",
              zIndex: zIndexes.overlay,
              justifyContent: "flex-start",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
            }}
          >
            <Box
              style={{
                alignSelf: "flex-start",
                marginTop: 80,
                width: "100%",
                borderRadius: 12,
                background: colors.white,
                padding: "12px 0",
              }}
            >
              <MobileLink href="/events">
                <CalendarIcon /> Events
              </MobileLink>
              <MobileLink href={typeFormLink} target="_blank">
                Get access to alpha <ChevronRight color={colors.electric} />
              </MobileLink>
            </Box>
            <Box
              style={{
                fontSize: fontSizes.medium,
                marginTop: "auto",
                fontWeight: fontWeights.bold,
              }}
            >
              <Caption style={{ color: colors.darkGrey700, marginTop: 8 }}>
                Follow Us{" "}
              </Caption>
              <a href={links.instagram} target="_blank">
                <InstagramOutlined style={{ fontSize: 42 }} />
              </a>
            </Box>
          </FadeOverlay>
        </Fade>
      </Container>
    </>
  );
}

const Container = styled.header`
  position: fixed;
  z-index: 3;
  width: 100%;
  padding: 16px ${padding.mobileX}px;
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  top: 0;
  ${transitionCss}

  @media ${devices.tablet} {
    padding: 16px ${padding.defaultX}px 12px;
  }
`;

const Logo = styled.img`
  height: 32px;

  @media ${devices.tablet} {
    height: 48px;
  }
`;

const SmallLink = styled(StyledA)`
  color: ${colors.white};
  display: flex;
  gap: 2px;
  align-items: center;
  flex-direction: row;
  font-size: ${fontSizes.medium};
  font-weight: ${fontWeights.medium};

  padding: 8px 12px;
  border-radius: 12px;

  @media ${devices.tablet} {
    font-size: ${fontSizes.defaultPlus};
    font-weight: ${fontWeights.semiBold};
  }

  &:hover {
    background: ${colors.fadedWhite};
    color: ${colors.white};
  }
`;

const MobileLink = styled(StyledA)`
  color: ${colors.appBlackText};
  display: flex;
  gap: 8px;
  align-items: center;
  flex-direction: row;
  font-size: ${fontSizes.medium};
  font-weight: ${fontWeights.bold};

  padding: 8px 12px;
  &:not(:last-child) {
    border-bottom: solid 1px #0000000f;
  }
`;

const Wrapper = styled(Box)`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  width: 100%;
`;

const MobileHideWrapper = styled(Box)`
  display: none;
  margin-left: auto;

  @media ${devices.tablet} {
    display: block;
  }
`;
const MobileShowWrapper = styled(Box)`
  display: block;
  background: #ffffff1a;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 12px;
  margin-left: auto;
  z-index: ${zIndexes.overlay + 1};
  @media ${devices.tablet} {
    display: none;
  }
`;
