import { subscribeToWaitlist } from "@/actions/newWaitlistAction";
import InputField from "@/components/InputField";
import BlurText from "@/components/TextAnimations/BlurText/BlurText";
import FuzzyText from "@/components/TextAnimations/FuzzyText/FuzzyText";
import { publicImages } from "@/constants";
import {
  borderRadius,
  Button,
  colors,
  devices,
  fontWeights,
  H2,
  P,
  padding,
  StyledNavLink,
} from "@/styles";
import { Box, Flex, MaxWidthWrapper, Row } from "@/styles/shared";
import { ChevronRight } from "lucide-react";
import { useState } from "react";
import styled, { keyframes } from "styled-components";

export default function NewLandingIntro() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | undefined>(
    undefined
  );

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address");
      return;
    }

    setIsLoading(true);
    setStatus("idle");
    setErrorMessage(undefined);

    try {
      const result = await subscribeToWaitlist(email);

      if (result.error) {
        setStatus("error");
        setErrorMessage(result.error);
        return;
      }

      setStatus("success");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setErrorMessage("Failed to subscribe. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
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
          <Flex style={{ padding: 24, zIndex: 1, flexWrap: "wrap" }}>
            <img
              src={publicImages.logo}
              alt="nysus pro"
              style={{ width: 100, objectFit: "contain" }}
            />
            <StyledNavLink
              style={{
                marginLeft: "auto",
                display: "flex",
                gap: 6,
                backdropFilter: "blur(32px)",
                WebkitBackdropFilter: "blur(32px)",
                padding: 12,
                borderRadius: 12,
                backgroundColor: "#0a0e13",
                marginRight: -36,
              }}
              target="_blank"
              href="https://www.canva.com/design/DAGpX8iIcGg/6rfIpGhZ_XTecYz1UxKKHw/view?utm_content=DAGpX8iIcGg&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h74f7834a80"
            >
              For Investors <ChevronRight />
            </StyledNavLink>
          </Flex>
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
            <FadeInBox delay={1000} style={{ marginTop: 24, maxWidth: 400 }}>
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
            </FadeInBox>
          </Flex>

          <Row
            style={{
              alignItems: "center",
              marginTop: "auto",
              justifyContent: "space-between",
              padding: 24,
              zIndex: 1,
              WebkitBackdropFilter: "blur(12px)",
              backdropFilter: "blur(12px)",
            }}
          >
            <P style={{ paddingRight: 24 }}>contact@nysus.app</P>

            <FormRow onSubmit={handleSubmit}>
              {status === "success" ? (
                <P style={{ margin: "auto" }}>Thanks for subscribing!</P>
              ) : (
                <>
                  <InputField
                    placeholder="Enter your email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                    error={errorMessage}
                  />
                  <Button
                    onClick={handleSubmit}
                    disabled={isLoading}
                    style={{
                      minWidth: 120,
                      alignSelf: "stretch",
                    }}
                  >
                    {isLoading ? "Submitting..." : "Get Notified"}
                  </Button>
                </>
              )}
            </FormRow>

            <FuzzyText
              fontSize={"24px"}
              fontWeight={fontWeights.bold}
              color={colors.white}
            >
              COMING SOON
            </FuzzyText>
          </Row>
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
              opacity: 0.685,
            }}
          />

          {/* <BlurOverlay />
            <BlurOverlay2 /> */}
        </BorderWrapper>
      </MaxWidthWrapper>
    </NewContainer>
  );
}

const NewContainer = styled(Box)`
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f0f2f6;

  padding: 0px;

  @media ${devices.tablet} {
    padding: ${padding.defaultY * 2}px ${padding.defaultX}px;
  }
`;

const BorderWrapper = styled(Box)`
  border: 8px solid ${colors.darkBlue};
  border-radius: 0px;
  overflow: hidden;
  background-color: #0a0e13;

  @media ${devices.tablet} {
    border-radius: ${borderRadius}px;
  }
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

const FormRow = styled(Row).attrs({ as: "form" })`
  flex: 1;
  gap: 6px;
  flex-direction: row;
  flex-wrap: nowrap;
  margin: auto;
`;

// Add fade-in animations
const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const FadeInBox = styled(Box) <{ delay?: number }>`
  opacity: 0;
  animation: ${fadeIn} 1s ease-out forwards;
  animation-delay: ${(props) => props.delay || 0}ms;
`;

const FadeFlex = styled(Flex) <{ delay?: number }>`
  opacity: 0;
  animation: ${fadeIn} 1s ease-out forwards;
  animation-delay: ${(props) => props.delay || 0}ms;
`;
