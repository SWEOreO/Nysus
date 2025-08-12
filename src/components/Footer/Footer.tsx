"use client";
import { links, publicImages } from "@/constants";
import {
  Caption,
  colors,
  Flex,
  H2,
  linkCSS,
  MaxWidthWrapper,
  P,
  StyledA,
} from "@/styles";
import { devices } from "@/styles/constants";
import { InstagramOutlined } from "@ant-design/icons";
import { memo } from "react";
import styled from "styled-components";

const Footer = () => {
  return (
    <Container>
      <MaxWidthWrapper>
        <DesktopGrid>
          {/* Left Column */}
          <Column>
            <H2>Nysus Pro, Inc</H2>
            <Flex
              style={{
                flexDirection: "column",
                gap: 12,
                marginTop: 20,
                alignItems: "flex-start",
              }}
            >
              <a
                href="https://www.producthunt.com/posts/nysus-pro?embed=true&utm_source=badge-featured&utm_medium=badge&utm_souce=badge-nysus&#0045;pro"
                target="_blank"
              >
                <img
                  src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=669801&theme=light"
                  alt="Nysus&#0032;Pro - The&#0032;trusted&#0032;event&#0032;planning&#0032;platform | Product Hunt"
                  style={{ width: 250, height: 54 }}
                  width={250}
                  height={54}
                />
              </a>
              <img
                src={publicImages.osaka}
                alt="osaka innovation hub"
                style={{ height: 90, objectFit: "contain" }}
              />
            </Flex>
          </Column>

          {/* Middle Column */}
          <Column>
            <H2>Addresses</H2>
            <AddressSection>
              <Caption style={{ color: colors.darkGrey700 }}>
                United States
              </Caption>
              <P>
                251 Little Falls Drive, Wilmington, New Castle County, Delaware
                19808.
              </P>

              <Caption style={{ color: colors.darkGrey700, marginTop: 16 }}>
                Japan
              </Caption>
              <P>Osaka, Chuo Ward, Namba</P>
            </AddressSection>
          </Column>

          {/* Right Column */}
          <Column>
            <H2>Stay Connected</H2>
            <SocialLinks>
              <Link href="/privacy-policy" target="_blank">
                Privacy Policy
              </Link>
              <Link href="mailto:contact@nysus.app" target="_blank">
                contact@nysus.app
              </Link>
              <SocialIconLink href={links.instagram} target="_blank">
                <InstagramOutlined />
              </SocialIconLink>
            </SocialLinks>
          </Column>
        </DesktopGrid>
      </MaxWidthWrapper>
    </Container>
  );
};

const Container = styled.footer`
  padding-bottom: 4rem;
  padding-top: 2rem;
  border-top: solid 24px ${colors.offBlack};
  background: black;
  padding-left: 45px;
  padding-right: 45px;

  @media ${devices.tablet} {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }
`;

const Link = styled(StyledA)`
  padding: 2px 0;
  color: ${colors.white};

  ${linkCSS}

  @media ${devices.tablet} {
    padding: 12px 0;
  }
`;

const DesktopGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;

  @media ${devices.tablet} {
    grid-template-columns: repeat(3, 1fr);
    gap: 3rem;
  }
`;

const Column = styled.div`
  margin-bottom: 2rem;

  @media ${devices.tablet} {
    margin-bottom: 0;
  }
`;

const AddressSection = styled.div`
  margin-top: 1rem;
`;

const SocialLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1rem;
`;

const SocialIconLink = styled.a`
  color: ${colors.white};
  font-size: 2rem;

  &:hover {
    color: ${colors.blue};
  }
`;

export default memo(Footer);
