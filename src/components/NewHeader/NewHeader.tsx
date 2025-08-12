"use client";
import {
  Box,
  Flex,
  MaxWidthWrapper,
  colors,
  devices,
  fontSizes,
  zIndexes,
} from "@/styles";
import { BellIcon, MenuIcon, Search } from "lucide-react";
import { useState } from "react";
import styled from "styled-components";
import InputField, { MultiSelect } from "../InputField";

const genres = [
  "Pop",
  "Rock",
  "Hip-Hop",
  "Jazz",
  "Classical",
  "Electronic",
  "Country",
];

const NewHeader = () => {
  const [searchName, setSearchName] = useState("pop");
  const [searchGenres, setSearchGenres] = useState<string[]>(["Pop"]);
  const [searchDate, setSearchDate] = useState("2024-08-15");

  return (
    <SearchHeader>
      <MaxWidthWrapper>
        <SearchContainer>
          <LogoContainer style={{ marginRight: "auto" }}>
            <Logo src="/images/Emblem-N.png" alt="Logo" />
          </LogoContainer>
          <SearchBar>
            <SearchSection>
              <InputField
                label="What are you looking for? "
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
                placeholder="name, genre, etc."
                required
                isLightTheme
                containerStyle={{
                  flex: 1,
                  maxWidth: 400,
                  border: "none",
                  padding: 0,
                }}
                style={{ padding: 0 }}
              />
            </SearchSection>
            <Divider />
            <SearchSection>
              <MultiSelect
                options={genres}
                value={searchGenres || []}
                onChange={setSearchGenres}
                placeholder="Select genres..."
                label="Genre(s)"
                isLightTheme // or false for dark theme
                style={{
                  flex: 1,
                  border: "none",
                  padding: 0,
                }}
              />
            </SearchSection>
            <Divider />
            <SearchSection>
              <InputField
                label="Date"
                value={searchDate}
                onChange={(e) => setSearchDate(e.target.value)}
                placeholder="YYYY-MM-DD"
                isLightTheme
                type="date"
                containerStyle={{
                  flex: 1,
                  border: "none",
                  padding: 0,
                }}
              />
            </SearchSection>
            <SearchIconButton>
              <Search size={16} />
            </SearchIconButton>
          </SearchBar>

          <NotificationsBell style={{ marginLeft: "auto" }}>
            <BellIcon
              style={{
                fontSize: fontSizes.default,
                color: colors.black,
              }}
            />
            <MenuIcon
              style={{
                fontSize: fontSizes.default,
                color: colors.black,
              }}
            />
          </NotificationsBell>
        </SearchContainer>
      </MaxWidthWrapper>
    </SearchHeader>
  );
};

const NotificationsBell = styled(Flex)`
  align-items: center;
  gap: 16px;
  color: ${colors.appBlackText};
  font-size: ${fontSizes.default};
  cursor: pointer;
  position: relative;
`;

//TODO: make this into a header component
const LogoContainer = styled(Flex)`
  align-items: center;
  justify-content: center;
`;

const Logo = styled.img`
  height: 30px;
  width: auto;
  object-fit: contain;
  @media ${devices.tablet} {
    height: 60px;
  }
`;

const Divider = styled(Box)`
  width: 1px;
  height: 32px;
  background: #dddddd;
  margin: 8px 0;
`;

const SearchHeader = styled(Box)`
  background: rgba(255, 255, 255, 0.76);
  backdrop-filter: blur(25px);
  -webkit-backdrop-filter: blur(25px);
  border-bottom: 1px solid #ebebeb;
  padding: 24px;
  position: sticky;
  top: 0;
  width: 100%;
  z-index: ${zIndexes.header};
`;

const SearchContainer = styled(Flex)`
  justify-content: center;
  gap: 24px;
`;

const SearchBar = styled(Flex)`
  align-items: center;
  background: white;
  border: 1px solid #dddddd;
  border-radius: 40px;
  padding: 8px 8px 8px 24px;
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.04);
  transition: box-shadow 0.2s ease;
  max-width: 850px;
  width: 100%;

  &:hover {
    box-shadow: 0 4px 32px rgba(0, 0, 0, 0.15);
  }

  @media ${devices.mobile} {
    border-radius: 24px;
    padding: 4px 12px 4px 20px;
  }
`;

const SearchSection = styled(Box)`
  flex: 1;
  padding: 8px 16px;
  min-width: 0;

  @media ${devices.mobile} {
    padding: 8px 12px;
  }
`;

const SearchIconButton = styled.button`
  background: ${colors.blue2};
  border: none;
  border-radius: 50%;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: ${colors.blue};
  }
`;

export default NewHeader;
