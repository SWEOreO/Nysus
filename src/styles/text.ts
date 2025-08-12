import styled, { css } from "styled-components";
import { Button } from "./buttons";
import { colors } from "./colors";
import { devices, transitionCss } from "./constants";
import { fontSizes, fontWeights, fonts } from "./fontStyles";

export const Disabled = styled.a`
  opacity: 0.2;
`;

export const H1 = styled.h1`
  font-weight: ${fontWeights.extraBold};
  font-family: inherit;
  font-size: 48px;

  @media ${devices.tablet} {
    font-size: 64px;
  }
`;

export const H2 = styled.h2`
  font-weight: ${fontWeights.medium};
  font-family: inherit;
  font-size: ${fontSizes.medium};
`;

export const H3 = styled.h3`
  font-weight: ${fontWeights.semiBold};
  font-family: inherit;
  font-size: 18px;
`;

export const P = styled.p`
  font-weight: ${fontWeights.medium};
  font-family: inherit;
  font-size: ${fontSizes.default};
  line-height: 140%;
`;

export const Text = styled(P)`
  line-height: inherit;
  font-family: inherit;
  font-weight: ${fontWeights.default};
`;

export const SmallText = styled(Text)`
  font-size: ${fontSizes.small};
`;

export const Caption = styled(SmallText)`
  font-size: ${fontSizes.mediumSmall};
  font-weight: ${fontWeights.medium};
  color: ${colors.transBlackText};
`;

export const MonoTextSmall = styled(P)`
  font-weight: ${fontWeights.default};
  font-family: ${fonts.mono};
  font-size: ${fontSizes.small};
  color: ${colors.transBlackText};
`;

export const Title = styled(H1)`
  font-weight: ${fontWeights.bold};
  line-height: 110%;
  @media ${devices.tablet} {
    font-size: ${fontSizes.xlarge};
  }
`;

export const linkCSS = css`
  cursor: pointer;
  ${transitionCss}
  &:hover {
    opacity: 0.8;
  }
`;

export const StyledA = styled.a`
  color: ${colors.blue};
  text-decoration: none;
  font-weight: ${fontWeights.medium};
`;

export const StyledNavLink = styled(StyledA)`
  font-weight: ${fontWeights.default};
  color: ${colors.offWhite};
  font-size: ${fontSizes.default};
`;

const FormLeft = styled.div`
  display: block;
  width: 100%;
  flex: 1 1 auto;
  background-size: cover;
  @media only screen and ${devices.tablet} {
    max-height: unset;
  }
`;

const FormContainer = styled.form`
  max-width: 100%;
  flex: 1 1 auto;

  display: flex;
  flex-flow: column;

  justify-content: flex-start;
  padding: 10px;

  padding: 50px 24px;
  box-sizing: border-box;
  width: 100%;

  @media only screen and ${devices.tablet} {
    padding-bottom: 50px;
  }

  @media only screen and ${devices.desktop} {
    padding: 64px;
  }

  @media only screen and ${devices.desktopLarge} {
    flex-flow: column wrap;
    justify-content: space-evenly;
  }
`;

const FormImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: right;
`;

const FormH1 = styled(H1)`
  font-size: 64px;
  text-transform: uppercase;
  font-weight: 600;

  width: 100%;
  max-width: 500px;
  word-break: break-word;
  hyphens: auto;

  ::after {
    content: " ";
    background: ${colors.blue};
    width: 96px;
    height: 14px;
    display: block;
  }

  @media only screen and ${devices.tablet} {
    ::after {
      height: 24px;
    }
  }

  @media only screen and ${devices.desktop} {
    max-width: 600px;
  }

  @media only screen and ${devices.desktopLarge} {
    font-size: 100px;
    max-width: 900px;
  }
`;

const FormH2 = styled(H2)`
  font-size: 36px;
  text-transform: uppercase;
  font-weight: ${fontWeights.bold};

  width: 100%;
  max-width: 400px;
  word-break: break-word;
  hyphens: auto;
  margin-bottom: 24px;

  ::after {
    content: " ";
    background: ${colors.blue};
    width: 64px;
    height: 10px;
    display: block;
  }

  @media only screen and ${devices.tablet} {
    ::after {
      height: 16px;
    }
  }

  @media only screen and ${devices.desktop} {
    max-width: 500px;
  }

  @media only screen and ${devices.desktopLarge} {
    font-size: 48px;
    max-width: 700px;
  }
`;

const Input = styled.input`
  max-width: 500px;
  width: 100%;
  box-sizing: border-box;
  padding: 20px 0px 8px 5px;
  font-size: 27px;
  font-weight: 200;
  border: none;
  margin-bottom: 60px;
  border-bottom: solid 2px rgba(0, 0, 0, 0.6);
  background: rgba(0, 0, 0, 0.04);

  @media only screen and ${devices.desktop} {
    max-width: 600px;
  }

  @media only screen and ${devices.desktopLarge} {
    max-width: 900px;
  }
`;

export const TextArea = styled.textarea`
  max-width: 500px;
  width: 100%;
  box-sizing: border-box;
  padding: 20px 0px 8px 5px;
  font-size: 27px;
  font-weight: 200;
  border: none;
  margin-bottom: 60px;
  border-bottom: solid 2px rgba(0, 0, 0, 0.6);
  background: rgba(0, 0, 0, 0.04);
  min-height: 200px;
  resize: none;
  font-family: inherit;

  @media only screen and ${devices.desktop} {
    max-width: 600px;
  }

  @media only screen and ${devices.desktopLarge} {
    max-width: 900px;
  }
`;

const Submit = styled(Button)`
  ${transitionCss}
  border: none;
  background: ${colors.blue};
  color: white;
  font-family: ${fonts.default};
  box-sizing: border-box;

  font-size: ${fontSizes.default};
  font-weight: ${fontSizes.medium};

  width: 100%;
  max-width: 500px;
  padding: 16px 12px;
  &:hover {
    transform: scale(1.05);
    background-color: ${colors.blue};
  }
`;

export const SubTitle = styled(MonoTextSmall)`
  color: ${colors.blue};
`;

export const Form = {
  FormImage,
  FormContainer,
  TextArea,
  Input,
  FormH1,
  FormH2,
  FormLeft,
  Submit,
};
