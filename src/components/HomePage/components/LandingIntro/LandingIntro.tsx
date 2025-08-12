"use client";

import { whiteArrow } from "@/assets/images";
import InputField from "@/components/InputField";
import BlurText from "@/components/TextAnimations/BlurText/BlurText";
import { publicImages, typeFormLink } from "@/constants";
import {
  Box,
  Button,
  H1,
  H2,
  MaxWidthWrapper,
  P,
  backgroundFixedCSS,
  borderRadius,
  colors,
  devices,
  fontSizes,
  fontWeights,
  fonts,
  padding,
  transitionCss,
} from "@/styles";
import NextImage from "next/image";
import { useEffect, useRef, useState } from "react";
import styled from "styled-components";

const topText = "Plan. Create. Execute. ";
const mainText = "The trusted event planning platform.";

const keenaReccommendation =
  "At NYSUS, we believe that event planning should be stressless. So, we designed an app that streamlines your tasks and planning to make your events effortless and uneventful, as they should be.";

const backgroundImages = [
  publicImages.squad,
  publicImages.disco,
  publicImages.wavy,
  publicImages.background,
];

const StyledLink = styled.a`
  padding-left: 12px;
  border-radius: 12px;
  margin-top: 24px;
  width: 100%;
  gap: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  text-decoration: none;
  background: ${colors.fadedWhite};
  ${transitionCss}

  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  padding: 12px;
  flex: 1 1 auto;

  @media ${devices.tablet} {
    margin-left: auto;
    margin-top: auto;
    width: auto;
  }

  &:hover {
    background: #ffffff33;
  }
`;

export default function LandingIntro() {
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const initialImageIndex = useRef(Math.floor(Math.random() * 4));

  const [currentImageIndex, setCurrentImageIndex] = useState(
    initialImageIndex.current
  );
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if device is mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768); // Using common tablet breakpoint
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    // Preload all images before starting the rotation
    const loadImages = async () => {
      const imagePromises = backgroundImages.map((src) => {
        return new Promise((resolve, reject) => {
          const img = new Image();
          img.src = src;
          img.onload = resolve;
          img.onerror = reject;
        });
      });

      try {
        await Promise.all([...imagePromises]);
        setImagesLoaded(true);
        setCurrentImageIndex(initialImageIndex.current);
      } catch (error) {
        console.error("Error preloading images:", error);
        setImagesLoaded(true);
        setCurrentImageIndex(initialImageIndex.current);
      }
    };

    loadImages();
  }, []);

  useEffect(() => {
    if (!imagesLoaded || isMobile) return; // Don't start animation on mobile

    // Add initial delay before starting the rotation
    const initialDelay = setTimeout(() => {
      // Start the regular interval after the initial delay
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length);
      }, 7000);

      return () => clearInterval(interval);
    }, 500); // .5 second initial delay

    // Clean up both timers
    return () => clearTimeout(initialDelay);
  }, [imagesLoaded, isMobile]);

  return (
    <>
      <Container
        style={{
          backgroundImage: `url('${backgroundImages[currentImageIndex]}')`,
        }}
      >
        <Darken>
          <MaxWidthWrapper
            style={{
              marginTop: 0,
              flexDirection: "column",
              display: "flex",
              alignItems: "flex-start",
              flex: 1,
            }}
          >
            <Box style={{ marginTop: 120 }} />
            <HeaderCaption>{topText} </HeaderCaption>
            <HeaderText>
              {mainText} <br /> Start to finish.
            </HeaderText>
            <Flex>
              <HeaderSub>{keenaReccommendation}</HeaderSub>

              <StyledLink href={typeFormLink} target="_blank">
                <P
                  style={{
                    fontWeight: fontWeights.bold,
                    fontSize: fontSizes.default,
                    color: colors.white,
                  }}
                >
                  Sign Up For Our Beta
                </P>
                <ArrowContainer>
                  <Arrow src={whiteArrow} alt="arrow" />
                </ArrowContainer>
              </StyledLink>
            </Flex>
          </MaxWidthWrapper>
        </Darken>
      </Container>
      <NewContainer>
        <MaxWidthWrapper
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            maxWidth: 1600,
          }}
        >
          <BorderWrapper
            style={{ flex: 1, display: "flex", flexDirection: "column" }}
          >
            <Box style={{ padding: 24, zIndex: 1 }}>
              <img
                src={publicImages.logo}
                alt="nysus pro"
                style={{ width: 100, objectFit: "contain" }}
              />
            </Box>
            <Flex
              style={{
                padding: 24,
                marginTop: "auto",
                textAlign: "center",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                zIndex: 1,
              }}
            >
              <BlurText
                text="Nysus Pro"
                styles={{ fontSize: 72, fontWeight: fontWeights.extraBold }}
                delay={1000}
              />
              <Box style={{ marginTop: 24, maxWidth: 400 }}>
                <H2
                  style={{
                    textAlign: "center",
                    fontWeight: fontWeights.light,
                    fontSize: 24,
                  }}
                >
                  The ML-Powered data-driven marketplace for finding & booking
                  music talent worldwide.
                </H2>
              </Box>
            </Flex>
            <Flex
              style={{
                alignItems: "center",
                marginTop: "auto",
                justifyContent: "flex-end",
                padding: 24,
                zIndex: 1,
              }}
            >
              <Flex
                style={{
                  width: 200,
                  marginRight: 24,
                  gap: 6,
                  flexDirection: "row",
                  margin: "auto",
                  flexWrap: "nowrap",
                }}
              >
                <InputField
                  placeholder="Enter your email"
                  style={{
                    width: 200,
                  }}
                />
                <Button
                  style={{
                    minWidth: 120,
                    alignSelf: "stretch",
                  }}
                >
                  Get Notified
                </Button>
              </Flex>
              <P
                style={{
                  fontSize: fontSizes.small,
                  fontWeight: fontWeights.light,
                  color: colors.white,
                }}
              >
                COMING SOON
              </P>
            </Flex>
            <BlurOverlay3 />

            <video
              src="/vids/background.mp4"
              autoPlay
              loop
              muted
              style={{
                position: "absolute",
                width: "100%",
                height: "100%",
                top: 0,
                left: 0,
                objectFit: "cover",
                zIndex: 0,
              }}
            />

            {/* <BlurOverlay />
            <BlurOverlay2 /> */}
          </BorderWrapper>
        </MaxWidthWrapper>
      </NewContainer>
    </>
  );
}

const Container = styled.div`
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: black;

  ${backgroundFixedCSS}
  // background-image: url('${publicImages.background}');
  background-size: cover;
  background-position: top;
  color: ${colors.white};
  transition: background-image 2s cubic-bezier(0.59, 0.16, 0.42, 0.88);
`;

const NewContainer = styled(Box)`
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f0f2f6;

  padding: ${padding.mobileY}px ${padding.mobileX}px;

  @media ${devices.tablet} {
    padding: ${padding.defaultY * 2}px ${padding.defaultX}px;
  }
`;

const BorderWrapper = styled(Box)`
  border: 8px solid ${colors.darkBlue};
  border-radius: ${borderRadius}px;
  overflow: hidden;
`;

const Darken = styled(Box)`
  flex-direction: column;
  display: flex;
  align-items: flex-start;
  flex: 1;
  background: ${colors.darken};
  padding: ${padding.mobileY}px ${padding.mobileX}px;

  @media ${devices.tablet} {
    padding: ${padding.defaultY * 2}px ${padding.defaultX}px;
  }
`;

export const HeaderText = styled(H1)`
  font-weight: ${fontWeights.extraBold};
  color: ${colors.white};
  line-height: 120%;
  margin-top: 24px;
  width: 100%;
  font-size: 42px;
  max-width: 790px;
  overflow-wrap: break-word;
  @media ${devices.tablet} {
    font-size: 64px;
  }
`;

const HeaderCaption = styled(P)`
  font-weight: ${fontWeights.light};
  font-family: ${fonts.mono};
  text-transform: uppercase;
`;

const HeaderSub = styled(P)`
  max-width: 900px;
  line-height: 140%;
  font-size: ${fontSizes.medium};

  @media ${devices.tablet} {
  }
`;

const ArrowContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding: 12px;
  margin-left: auto;
  align-items: center;
  justify-content: center;
  border-radius: 100px;
`;

const Arrow = styled(NextImage)`
  object-fit: contain;
  height: 24px;
  width: 24px;
  @media ${devices.tablet} {
    height: 36px;
    width: 36px;
  }
`;

const Flex = styled(Box)`
  display: flex;
  align-items: flex-start;
  flex-direction: row;
  flex-wrap: wrap;
  width: 100%;
  margin-top: auto;
  gap: 24;
  color: ${colors.white};
`;

const BlurOverlay = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  width: 20%;
  height: 15%;
  pointer-events: none;
  z-index: 0;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
`;

const BlurOverlay2 = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  width: 20%;
  height: 15%;
  pointer-events: none;
  z-index: 0;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
`;

const BlurOverlay3 = styled.div`
  position: absolute;
  bottom: 0;
  right: 0;
  width: 160px;
  height: 80px;
  pointer-events: none;
  z-index: 0;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  background-color: #0a0e1357;
`;
