import { splash } from "@/assets/images";
import { typeFormLink } from "@/constants";
import {
  FeaturedH3,
  P,
  colors,
  devices,
  fontSizes,
  padding,
  transitionCss,
} from "@/styles";
import { convertToRGBA } from "@/utils";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import styled from "styled-components";

export default function EndingSection() {
  return (
    <Container>
      <Left src={splash} alt="event" />
      <Right>
        <FeaturedH3 style={{ color: colors.black }}>
          Ready to Make Your Next Event Iconic?
        </FeaturedH3>
        <Button href={typeFormLink} target="_blank">
          <P style={{ fontSize: fontSizes.medium, color: colors.purple }}>
            Sign Up Now
          </P>
          <ArrowRight size={32} color={colors.purple} />
        </Button>
      </Right>
    </Container>
  );
}

const Container = styled.div`
  display: flex;
  align-items: stretch;
  justify-content: stretch;

  background-color: ${colors.white};
  flex-direction: column;
  @media ${devices.tablet} {
    flex-direction: row;
  }
`;

const Left = styled(Image)`
  flex: 1;
  width: 120%;

  object-fit: cover;
  @media ${devices.tablet} {
    flex: 0 1 auto;
    width: 45%;
    object-position: right;
  }
`;

const Right = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: ${padding.mobileX}px;
  color: ${colors.black};

  @media ${devices.tablet} {
    width: 100%;
  }
`;

const Button = styled.a`
  text-align: left;
  color: ${colors.white};
  background: linear-gradient(
    to right,
    ${convertToRGBA(colors.purple, 0.06)},
    ${convertToRGBA(colors.blue, 0.06)}
  );
  border: 0px;
  padding: 16px 24px;
  border-radius: 10px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  margin-top: 42px;
  &:hover {
    opacity: 0.6;
  }

  ${transitionCss}
`;
