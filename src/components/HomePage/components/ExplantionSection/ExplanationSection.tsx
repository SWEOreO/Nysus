import {
  colors,
  devices,
  Flex,
  fontSizes,
  MaxWidthWrapper,
  P,
  padding,
  Title,
} from "@/styles";
import styled from "styled-components";

const headline = `Our Story`;

const Container = styled.div`
  background: black;
  color: ${colors.white};
  display: flex;
  flex-direction: column;
  gap: 24px;
  align-items: flex-start;

  padding: 60px ${padding.mobileX}px;

  @media ${devices.tablet} {
    padding: 80px ${padding.defaultX}px;
  }
  > * {
    max-width: 1200px;
  }
`;

const StyledP = styled(P)`
  font-size: ${fontSizes.medium};
  text-align: left;
  max-width: 900px;
`;

const VideoContainer = styled.div`
  width: 100%;
  aspect-ratio: 16/9;
  margin: 24px 0;
`;

const ResponsiveIframe = styled.iframe`
  width: 100%;
  height: 100%;
  border: none;
`;

export default function ExplanationSection() {
  return (
    <Container>
      <MaxWidthWrapper
        style={{ display: "flex", flexDirection: "column", gap: 24 }}
      >
        <Title>{headline}</Title>
        <Flex $dir="column" $gap={20}>
          <StyledP style={{ marginBottom: 12, color: colors.white }}>
            Nysus brings a visionary approach to event production, specializing
            in bespoke experiences for nightlife’s elite.
          </StyledP>
          <StyledP style={{ marginBottom: 12, color: colors.white }}>
            With a global reach across Asia and the United States, we blend
            cultural insights to craft unforgettable music-centered events and
            brand activations.
          </StyledP>
          <StyledP>
            Our project management platform is tailored for event producers,
            offering powerful tools for seamless collaboration, idea generation,
            and detailed organization—perfecting every event from start to
            finish.
          </StyledP>
        </Flex>
        <VideoContainer>
          <ResponsiveIframe
            src="https://www.youtube.com/embed/ZCy-MF1NuAk"
            title="NYSUS video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </VideoContainer>
      </MaxWidthWrapper>
    </Container>
  );
}
