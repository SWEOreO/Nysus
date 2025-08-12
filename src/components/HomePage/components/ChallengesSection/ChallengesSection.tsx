import {
  Box,
  colors,
  devices,
  FlexRow,
  fonts,
  fontSizes,
  fontWeights,
  MaxWidthWrapper,
  P,
  padding,
  SubTitle,
  Title,
} from "@/styles";
import { Atom, Clock, Drill } from "lucide-react";
import styled from "styled-components";

export default function ChallengesSection() {
  return (
    <Container>
      <MaxWidthWrapper>
        <Title style={{ textAlign: "center", color: colors.white }}>
          {headline}
        </Title>
        <Row style={{ maxWidth: 1200, marginTop: 32 }}>
          <BulletPoint>
            <Clock size={24} color={colors.blue} />
            <StyledSubtitle>Shrinking Timelines</StyledSubtitle>
            <StyledP style={{ marginBottom: 12 }}>
              Client expectations on planning timelines have shrunk by 50%.
            </StyledP>
          </BulletPoint>
          <BulletPoint>
            <Drill size={24} color={colors.yellow} />

            <StyledSubtitle style={{ color: colors.yellow }}>
              Far Too Many Tools
            </StyledSubtitle>

            <StyledP style={{ marginBottom: 12 }}>
              73% of event planners rely on ~5 tech tools. 12% use 6-10 tools.
            </StyledP>
          </BulletPoint>
          <BulletPoint>
            <Atom size={24} color={colors.red} />

            <StyledSubtitle style={{ color: colors.red }}>
              Disorganization
            </StyledSubtitle>

            <StyledP style={{ marginBottom: 12 }}>
              79% of event teams do not have a consolidated tech stack.
            </StyledP>
          </BulletPoint>
        </Row>

        {/* <ButtonLink
        href={typeFormLink}
        style={{
          width: "auto",
          maxWidth: 600,
          marginBottom: 32,
        }}
      >
        Event planning is complex. Make it simple with NYSUS!
      </ButtonLink> */}
      </MaxWidthWrapper>
    </Container>
  );
}

const headline = `Event Planning Team Challenges`;

/**
 * 
 * "Client expectations on planning timelines have shrunk by 50%."
"73% of event planners rely on 1-5 event tech solutions; 12% use 6-10 tools."
"79% of event teams do not have a consolidated tech stack."
 */

const Container = styled.div`
  padding: 60px ${padding.mobileX}px;
  background: #0c0c0c;

  color: black;
  display: flex;
  flex-direction: column;
  gap: 24px;

  @media ${devices.tablet} {
    padding: 180px ${padding.defaultX}px;
  }
`;

const BulletPoint = styled(Box)`
  padding: 12px;
  display: flex;
  gap: 12px;
  flex-direction: column;
  text-align: center;
  align-items: center;
`;

const StyledSubtitle = styled(SubTitle)`
  font-size: ${fontSizes.medium};
  font-family: ${fonts.normal};

  @media ${devices.tablet} {
    font-size: ${fontSizes.medium};
  }
`;
const StyledP = styled(P)`
  color: ${colors.white};
  font-weight: ${fontWeights.medium};
  font-size: ${fontSizes.defaultPlus};
`;

const Row = styled(FlexRow)`
  flex-direction: column;

  @media ${devices.laptop} {
    flex-direction: row;
  }
`;
