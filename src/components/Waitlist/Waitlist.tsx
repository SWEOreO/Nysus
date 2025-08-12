"use client";
import {
  REFERRAL_SOURCES,
  useWaitlistStore,
} from "@/context/store/waitlistStore";
import { H1, P, Title } from "@/styles/text";
import React from "react";

import { waitlistBg } from "@/assets/images";
import {
  Box,
  Button,
  colors,
  devices,
  Flex,
  fonts,
  fontSizes,
  fontWeights,
  MaxWidthWrapper,
  NiceButton,
  transitionCss,
} from "@/styles";
import Image from "next/image";
import styled from "styled-components";
import Input, { InputLabel, StyledTextArea } from "../Input";
import Layout from "../Layouts/HomeLayout";

export const FormContainer = styled(MaxWidthWrapper)`
  margin: 0 auto;
  padding: 2rem;
  color: ${colors.black};
  flex: 1;

  @media ${devices.tablet} {
    padding: 4rem;
  }
`;

export const SuccessContainer = styled(Flex)`
  text-align: center;
  padding: 2rem;
  background-color: ${colors.appBlack};
  border-radius: 8px;
  width: 100%;
  height: 100vh;
  align-items: center;
  justify-content: center;
  flex-direction: column;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const Select = styled.select`
  padding: 0.75rem;
  border: 2px solid rgb(0 0 0 / 7%);
  border-radius: 8px;
  font-size: 1rem;
  width: 100%;
  outline: inherit;
  ${transitionCss}
  &:focus {
    border-color: ${colors.blue};
  }
`;

export const CheckboxGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const CheckboxLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
`;

export const ErrorText = styled.span`
  color: ${colors.red};
  font-size: 0.875rem;
  font-family: ${fonts.normal};
`;

export const Container = styled(Flex)`
  display: flex;
  flex-direction: column;

  @media ${devices.tablet} {
    flex-direction: row;
  }
`;

const Waitlist: React.FC = () => {
  const {
    email,
    name,
    companyName,
    companySize,
    location,
    jobTitle,
    howDidYouHearAboutUs,
    interestedFeatures,
    additionalComments,
    isLoading,
    isSuccess,
    error,
    validationErrors,
    setField,
    submitWaitlist,
  } = useWaitlistStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitWaitlist();
  };

  if (isSuccess) {
    return (
      <Layout hideLinks>
        <SuccessContainer $gap={16}>
          <Title>Thank you for joining our waitlist!</Title>
          <P> {`We'll be in touch soon with more information.`}</P>
          <NiceButton
            as="a"
            href="/"
            style={{
              fontWeight: fontWeights.medium,
              fontSize: fontSizes.medium,
              width: "100%",
              borderRadius: 8,
              maxWidth: 600,
            }}
          >
            Go Back To Home
          </NiceButton>
        </SuccessContainer>
      </Layout>
    );
  }

  return (
    <Layout hideLinks>
      <Container>
        <Box style={{ flex: 1, background: "black", minHeight: 320 }}>
          <Image
            src={waitlistBg}
            alt="Waitlist"
            fill
            objectFit="cover"
            objectPosition="center"
          />
        </Box>
        <FormContainer>
          <H1 style={{ fontWeight: fontWeights.medium }}>Join Our Waitlist</H1>

          <Form onSubmit={(e) => e.preventDefault()}>
            <FormGroup>
              <InputLabel htmlFor="email">Email Address*</InputLabel>
              <Input
                type="email"
                value={email}
                onChange={(e) => {
                  e.preventDefault();

                  setField("email", e.target.value);
                }}
                placeholder="Email Address"
                required
                error={validationErrors.email}
              />
            </FormGroup>

            <FormGroup>
              <InputLabel htmlFor="name">Full Name*</InputLabel>
              <Input
                type="text"
                value={name}
                onChange={(e) => {
                  e.preventDefault();

                  setField("name", e.target.value);
                }}
                placeholder="Full Name"
                required
                error={validationErrors.name}
              />
            </FormGroup>

            <FormGroup>
              <InputLabel htmlFor="companyName">Company Name*</InputLabel>
              <Input
                type="text"
                value={companyName}
                onChange={(e) => {
                  e.preventDefault();

                  setField("companyName", e.target.value);
                }}
                placeholder="Company Name"
                required
                error={validationErrors.companyName}
              />
            </FormGroup>

            <FormGroup>
              <InputLabel htmlFor="companySize">Company Size*</InputLabel>
              <Select
                value={companySize}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                  e.preventDefault();

                  setField("companySize", e.target.value);
                }}
                name="companySize"
                required
              >
                <option value="">Select Company Size *</option>
                <option value="1">Solo</option>
                <option value="1-10">2-10 employees</option>
                <option value="11-50">11-50 employees</option>
                <option value="51-200">51-200 employees</option>
                <option value="201-500">201-500 employees</option>
                <option value="500+">500+ employees</option>
              </Select>
              {validationErrors.companySize && (
                <ErrorText>{validationErrors.companySize}</ErrorText>
              )}
            </FormGroup>

            <FormGroup>
              <InputLabel htmlFor="location">Location</InputLabel>
              <Input
                type="text"
                value={location}
                onChange={(e) => {
                  e.preventDefault();

                  setField("location", e.target.value);
                }}
                placeholder="Location"
                required
              />
            </FormGroup>

            <FormGroup>
              <InputLabel htmlFor="jobTitle">Job Title</InputLabel>
              <Input
                type="text"
                value={jobTitle}
                onChange={(e) => {
                  e.preventDefault();

                  setField("jobTitle", e.target.value);
                }}
                placeholder="Job Title"
              />
            </FormGroup>

            <FormGroup>
              <InputLabel htmlFor="howDidYouHearAboutUs">
                How did you hear about us?
              </InputLabel>
              <Select
                value={howDidYouHearAboutUs}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  setField("howDidYouHearAboutUs", e.target.value)
                }
                name="howDidYouHearAboutUs"
              >
                <option value="">How did you hear about us?</option>
                {REFERRAL_SOURCES.map((source) => (
                  <option key={source} value={source}>
                    {source}
                  </option>
                ))}
              </Select>
            </FormGroup>

            <FormGroup>
              <InputLabel htmlFor="interestedFeatures">
                What features are you interested in? What would you like to see?
              </InputLabel>
              <StyledTextArea
                value={interestedFeatures}
                onChange={(e) => {
                  setField("interestedFeatures", e.target.value);
                }}
                placeholder="What features are you interested in?"
              />
            </FormGroup>

            <FormGroup>
              <InputLabel htmlFor="additionalComments">
                Additional Comments
              </InputLabel>
              <StyledTextArea
                value={additionalComments}
                onChange={(e) => setField("additionalComments", e.target.value)}
                placeholder="Additional Comments"
              />
            </FormGroup>

            {error && <ErrorText>{error}</ErrorText>}

            <Button
              type="submit"
              disabled={isLoading}
              style={{ fontSize: fontSizes.medium }}
              onClick={handleSubmit}
            >
              {isLoading ? "Submitting..." : "Join Waitlist"}
            </Button>
          </Form>
        </FormContainer>
      </Container>
    </Layout>
  );
};

export default Waitlist;
