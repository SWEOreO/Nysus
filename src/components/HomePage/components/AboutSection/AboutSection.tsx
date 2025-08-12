import { demo } from "@/assets/images";
import { typeFormLink } from "@/constants";
import {
  Box,
  FeaturedH3,
  H2,
  MaxWidthWrapper,
  P,
  Text,
  colors,
  devices,
  fontSizes,
  fontWeights,
  padding,
  transitionCss,
} from "@/styles";
import {
  ArrowRight,
  BadgeCheck,
  FolderPen,
  Lightbulb,
  MessageCircle,
  Rocket,
} from "lucide-react";
import Image from "next/image";
import { useMemo } from "react";
import styled from "styled-components";

type FeatureType = {
  title: string;
  text: string;
  icon?: React.ReactNode;
};

const iconSize = 32;

const features: Record<string, FeatureType> = {
  communication: {
    title: "Seamless Collaboration",
    text: "Communicate Instantly with Notes, Comments, and Messaging",
    icon: <MessageCircle color={colors.blue} size={iconSize} />,
  },
  ideation: {
    title: "Ignite Your Ideas",
    text: "Brainstorm, Organize, and Refine with this Powerful Tool.",
    icon: <Lightbulb color={colors.blue} size={iconSize} />,
  },
  organization: {
    title: "Stay Organized",
    text: "Folders, Team Spaces, and Multimedia Notes All in One Place.",
    icon: <FolderPen color={colors.blue} size={iconSize} />,
  },
  inspiration: {
    title: "Spark Creativity",
    text: "Generate Ideas with AI Tools or Craft Your Vision with Mood Boards.",
    icon: <Rocket color={colors.blue} size={iconSize} />,
  },
  evaluation: {
    title: "Perfect Your Plans",
    text: "Collaborate, give feedback, and work with your team to enhance your concepts, craft the ultimate strategy, and create a memorable experience.",
    icon: <BadgeCheck color={colors.blue} size={iconSize} />,
  },
};

const featureKeys = Object.keys(features);

const StyledList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 32px 0;
`;

const ListItem = styled.li`
  position: relative;
  padding-left: 24px;
  margin: 8px 0;
  font-size: ${fontSizes.medium};
  font-weight: ${fontWeights.medium};

  color: ${colors.blue};

  &:before {
    content: "•";
    position: absolute;
    left: 8px;
    color: ${colors.blue};
  }
`;

const StyledP = styled(P)`
  margin-bottom: 12px;
  color: ${colors.black};
  font-weight: ${fontWeights.medium};
  font-size: ${fontSizes.medium};
  max-width: 900px;
`;

const StyledBox = styled(Box)`
  width: 100%;
  padding: 12px 0;
  margin-top: 24px;
  text-align: left;
  display: block;
  justify-content: stretch;

  @media ${devices.tablet} {
    justify-content: flex-end;
    display: flex;
  }
`;

export default function AboutSection() {
  const featuresRendered = useMemo(() => {
    return featureKeys.map((key) => {
      const { title, text, icon } = features[key];
      return (
        <FeatureItem key={key}>
          {icon}
          <H2
            style={{
              fontSize: fontSizes.defaultPlus,
              marginTop: 12,
              fontWeight: fontWeights.semiBold,
            }}
          >
            {title}
          </H2>
          <P style={{ fontSize: fontSizes.default }}>{text}</P>
        </FeatureItem>
      );
    });
  }, []);
  return (
    <Container>
      <MaxWidthWrapper>
        <FeaturedH3 style={{ maxWidth: 700, marginBottom: 32 }}>
          Crafted by Producers, <br /> Powered for Productivity
        </FeaturedH3>
        <StyledP>
          From ideation to execution, Nysus Pro simplifies every step of the
          planning process.
        </StyledP>
        <StyledP>
          Built by industry insiders, our platform offers powerful features to
          supercharge your workflow.
        </StyledP>
        <StyledP>
          {`From task management to
          vendor coordination, your team deserves a tool that works as hard as
          you do. Here’s what Nysus delivers:`}
        </StyledP>
        <StyledList>
          <ListItem>Brand Activations</ListItem>
          <ListItem>Corporate Event Coordination</ListItem>
          <ListItem>Music & Entertainment Productions</ListItem>
          <ListItem>Exclusive Nightlife Experiences</ListItem>
        </StyledList>
        <StyledP>
          <i>and so much more.</i>
        </StyledP>
        <FLexRow>
          <LeftContainer>
            <FeatureRow>{featuresRendered}</FeatureRow>
          </LeftContainer>
          <RightContainer>
            <DemoImage src={demo} alt="nysus pro demo" />
          </RightContainer>
        </FLexRow>
        <StyledBox>
          <Button
            href={typeFormLink}
            target="_blank"
            style={{
              border: `solid 1px ${colors.blue}`,
            }}
          >
            <Text
              style={{
                fontSize: fontSizes.medium,
                color: colors.blue,
                fontWeight: fontWeights.semiBold,
              }}
            >
              Get Early Access
            </Text>
            <ArrowRight
              size={32}
              color={colors.blue}
              style={{ marginLeft: 4 }}
            />
          </Button>
        </StyledBox>
      </MaxWidthWrapper>
    </Container>
  );
}

const Container = styled.div`
  padding: 40px ${padding.mobileX}px;

  color: ${colors.white};
  width: 100%;
  min-height: 600px;

  display: flex;
  flex-direction: column;

  @media ${devices.tablet} {
    padding: 180px ${padding.defaultX}px;
  }
`;

const FLexRow = styled.div`
  margin-top: 80px;
  margin-bottom: auto;
  display: flex;
  flex-direction: column;
  width: 100%;
  margin-bottom: auto;
  gap: 48px;
  justify-content: flex-start;
  align-items: flex-start;
  @media ${devices.tablet} {
    flex-flow: column;
  }
`;

const FeatureRow = styled.div`
  margin-top: 32px;
  display: flex;
  flex-flow: row wrap;
  justify-content: center;
  align-items: flex-start;
  width: 100%;
  gap: 32px;

  color: ${colors.black};

  @media ${devices.tablet} {
    flex-flow: row wrap;
    justify-content: flex-start;
  }
`;

const LeftContainer = styled.div`
  margin-right: auto;
  flex: 1;
`;

const RightContainer = styled.div`
  margin-left: auto;

  flex: 1;
  @media ${devices.tablet} {
  }
`;

const DemoImage = styled(Image)`
  width: 100%;
  height: auto;
  margin: auto;
`;

const FeatureItem = styled(Box)`
  width: 100%;
  display: flex;
  gap: 12px;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  @media ${devices.mobile} {
    align-items: flex-start;
    text-align: left;
    max-width: 200px;
  }
`;

const Button = styled.a`
  margin-left: auto;
  text-align: center;
  color: ${colors.blue};
  border: 0px;
  padding: 16px 24px;
  border-radius: 10px;
  display: flex;
  flex-flow: row wrap;
  justify-content: center;
  &:hover {
    opacity: 0.6;
  }

  ${transitionCss}
`;
