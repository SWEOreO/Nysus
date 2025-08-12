import {
  Box,
  MaxWidthWrapper,
  P,
  Title,
  colors,
  devices,
  fontWeights,
  fonts,
  padding,
} from "@/styles";
import { useMemo } from "react";
import styled from "styled-components";

const featuresHighlighted = [
  "Instant messaging & communication",
  "Project organization and archiving",
  "AI assisted Ideation",
  "Multimedia & Document Management",
  "Budget Management",
  "Vendor management & pay portal",
  "Team collaboration & mood board creation",
];

const HighLightedFeatures = () => {
  const highlights = useMemo(() => {
    return featuresHighlighted.map((text, key) => (
      <StyledHighlight key={key}>{text}</StyledHighlight>
    ));
  }, []);
  return (
    <Container>
      <MaxWidthWrapper>
        <FlexContainer>
          <Box style={{ width: "100%" }}>
            <Title style={{ margin: "auto", textAlign: "center" }}>
              NEW GEN FEATURES
            </Title>
          </Box>
          {highlights}
        </FlexContainer>
      </MaxWidthWrapper>
    </Container>
  );
};

const Container = styled.div`
  padding: 80px ${padding.mobileX}px;
  background: linear-gradient(
    -45deg,
    ${colors.red},
    ${colors.blue},
    ${colors.electric}
  );
  background-size: 400% 400%;
  animation: gradient 18s ease infinite;

  @media ${devices.tablet} {
    padding: 180px ${padding.defaultX}px;
  }
`;

const FlexContainer = styled(Box)`
  display: flex;
  flex-flow: row wrap;
  gap: 24px;
  align-items: center;
  justify-content: center;
`;

const StyledHighlight = styled(P)`
  font-family: ${fonts.mono};
  font-weight: ${fontWeights.medium};
  text-align: center;
  min-width: 250px;
  padding: 16px 32px;
  background: rgba(0, 16, 22, 0.04);
  border-radius: 10px;
`;
export default HighLightedFeatures;
