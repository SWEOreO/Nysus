"use client";
import InputField, { MultiSelect } from "@/components/InputField";
import Select from "@/components/Select";
import {
  Box,
  Button,
  colors,
  devices,
  Flex,
  fontSizes,
  MaxWidthWrapper,
  P,
  padding,
  transitionCss,
  zIndexes,
} from "@/styles";
import { convertToRGBA } from "@/utils";
import { BellIcon, Heart, MenuIcon, Search, Star } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import styled from "styled-components";
import { ArtistType, mockArtists } from "./constants";

const genres = [
  "Pop",
  "Rock",
  "Hip-Hop",
  "Jazz",
  "Classical",
  "Electronic",
  "Country",
];

const sortOptions = [
  { value: "recommended", label: "Recommended" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
  { value: "new", label: "Newest Artists" },
];

export default function SearchResultsPage() {
  const [searchName, setSearchName] = useState("pop");
  const [searchGenres, setSearchGenres] = useState<string[]>(["Pop"]);
  const [searchDate, setSearchDate] = useState("2024-08-15");
  const [sortBy, setSortBy] = useState("recommended");
  const [showFilters, setShowFilters] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [hoveredArtist, setHoveredArtist] = useState<ArtistType | null>(null);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const toggleFilter = (e: React.MouseEvent) => {
    const filter = e.currentTarget.getAttribute("name") ?? "";
    setActiveFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter]
    );
  };

  const toggleFavorite = (artistId: number) => {
    setFavorites((prev) =>
      prev.includes(artistId)
        ? prev.filter((id) => id !== artistId)
        : [...prev, artistId]
    );
  };

  const header = (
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

  const makeArtistCard = (artist: ArtistType) => (
    <Link href={`/test6?artist=${artist.id}`}>
      <ArtistCard
        key={artist.id}
        onMouseEnter={() => setHoveredArtist(artist)}
        onMouseLeave={() => setHoveredArtist(null)}
      >
        <ImageContainer>
          <ArtistImage style={{ backgroundImage: `url('${artist.image}')` }}>
            <FavoriteButton
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite(artist.id);
              }}
              isFavorited={favorites.includes(artist.id)}
            >
              <Heart
                size={20}
                fill={favorites.includes(artist.id) ? "#FF385C" : "none"}
                stroke={favorites.includes(artist.id) ? "#FF385C" : "white"}
              />
            </FavoriteButton>
            {artist.isTrending && <TrendingBadge>Trending</TrendingBadge>}
            <div>
              {artist.genres.map((genre) => (
                <span
                  key={genre}
                  style={{
                    display: "inline-block",
                    background: "transparent",
                    color: colors.white,
                    borderRadius: "12px",
                    border: `1px solid ${colors.white}`,
                    backdropFilter: "blur(4px)",
                    WebkitBackdropFilter: "blur(4px)",
                    padding: "2px 10px",
                    fontSize: "12px",
                    fontWeight: 500,
                    marginRight: "6px",
                    marginBottom: "4px",
                  }}
                >
                  {genre}
                </span>
              ))}
            </div>
          </ArtistImage>
        </ImageContainer>

        <CardInfo>
          <CardHeader>
            <LocationText>{artist.location}</LocationText>
            <RatingSection>
              <Star size={12} fill="#FF385C" stroke="#FF385C" />
              <RatingText>{artist.rating}</RatingText>
            </RatingSection>
          </CardHeader>

          <ArtistTitle>{artist.name}</ArtistTitle>
          <AvailabilityText>Available {artist.nextAvailable}</AvailabilityText>

          <PriceSection>
            <PriceText showPrice={artist.showPrice}>
              {artist.showPrice ? artist.priceRange : "Contact for price"}
            </PriceText>
            {artist.showPrice && <PerNight>per event</PerNight>}
          </PriceSection>
        </CardInfo>
      </ArtistCard>
    </Link>
  );

  return (
    <>
      {/* Search Header */}
      {header}

      <MainContent>
        <MaxWidthWrapper>
          {/* Filter Bar */}
          <FilterBar>
            <FilterSection>
              <FilterChip
                active={activeFilters.includes("price")}
                name="price"
                onClick={toggleFilter}
              >
                Price
              </FilterChip>
              <FilterChip
                active={activeFilters.includes("type")}
                name="type"
                onClick={toggleFilter}
              >
                Type of event
              </FilterChip>
              <FilterChip
                active={activeFilters.includes("instant")}
                name="instant"
                onClick={toggleFilter}
              >
                Instant Book
              </FilterChip>
              <FilterChip
                active={activeFilters.includes("more")}
                name="more"
                onClick={toggleFilter}
              >
                More filters
              </FilterChip>
            </FilterSection>
            <SortSection>
              <Select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Select>
            </SortSection>
          </FilterBar>

          {/* Results Summary */}

          {/* Artist Cards Grid */}
          <ArtistGrid>
            {mockArtists
              .filter((artist) => {
                return true;
              })
              .sort((a, b) => {
                //note from omari: this is a retarded way to sort, but it works for now
                // this should be an object and be in the backend not this string shit

                if (sortBy === "price-low") {
                  return (
                    parseInt(a.priceRange.split(" - ")[0].replace("$", "")) -
                    parseInt(b.priceRange.split(" - ")[0].replace("$", ""))
                  );
                }

                if (sortBy === "price-high") {
                  if (a.priceRange.toLowerCase() === "contact for price")
                    return 1;
                  if (b.priceRange.toLowerCase() === "contact for price")
                    return -1;
                  return (
                    parseInt(b.priceRange.split(" - ")[1].replace("$", "")) -
                    parseInt(a.priceRange.split(" - ")[1].replace("$", ""))
                  );
                }
                if (sortBy === "rating") {
                  return b.rating - a.rating; // Descending order
                }
                if (sortBy === "new") {
                  return b.id - a.id; // Assuming higher ID means newer
                }
                return 0; // Recommended or default order
              })
              .map(makeArtistCard)}
          </ArtistGrid>
          <ResultsSummary>
            <ResultsSubtext>
              {mockArtists.length} artists · Aug 15 – Aug 20 · 2 guests
            </ResultsSubtext>
          </ResultsSummary>
        </MaxWidthWrapper>

        {/* Cool SVG background with blurred artist image */}
        <HoveredArtistBg>
          {hoveredArtist && (
            <svg
              width="100%"
              height="300"
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                zIndex: 0,
                pointerEvents: "none",
              }}
            >
              <defs>
                <filter id="blur" x="0" y="0">
                  <feGaussianBlur stdDeviation="18" />
                </filter>
                <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fff" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <g filter="url(#blur)">
                <text
                  x="0%"
                  y="70%"
                  textAnchor="left"
                  dominantBaseline="middle"
                  fontSize="200"
                  fontWeight="bold"
                  fill={colors.blue2}
                  opacity="0.75"
                  style={{
                    fontFamily: "inherit, sans-serif",
                    letterSpacing: 2,
                  }}
                >
                  {hoveredArtist.name}
                </text>
              </g>
              <rect x="0" y="0" width="100%" height="400" fill="url(#fade)" />
            </svg>
          )}
        </HoveredArtistBg>
      </MainContent>
    </>
  );
}

const HoveredArtistBg = styled(Box)`
  position: fixed;
  width: 100%;
  height: 400px;
  overflow: hidden;
  opacity: 0.25;
  bottom: 0;
  width: 100%;
  z-index: -1;
`;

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

const SearchHeader = styled(Box)`
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(25px);
  -webkit-backdrop-filter: blur(25px)
  border-bottom: 1px solid #ebebeb;
  padding: 24px;
  //this isnt working TODO: fix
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

const SearchLabel = styled(Box)`
  font-size: 12px;
  font-weight: 600;
  color: #222222;
  margin-bottom: 2px;
`;

const SearchInput = styled.input`
  border: none;
  outline: none;
  background: transparent;
  font-size: 14px;
  color: #717171;
  width: 100%;

  &::placeholder {
    color: #717171;
  }
`;

const GenreInput = styled(Box)`
  font-size: 14px;
  color: #717171;
  cursor: pointer;
`;

const DateInput = styled.input`
  border: none;
  outline: none;
  background: transparent;
  font-size: 14px;
  color: #717171;
  width: 100%;
`;

const Divider = styled(Box)`
  width: 1px;
  height: 32px;
  background: #dddddd;
  margin: 8px 0;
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

const MainContent = styled(Box)`
  // background: white;
`;

const FilterBar = styled(Flex)`
  justify-content: center;
  align-items: center;
  padding: 4px;
  gap: 16px;
  border-bottom: 1px solid #ebebeb;

  @media ${devices.mobile} {
    gap: 16px;
  }
`;

const FilterSection = styled(Box)`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`;

const FilterChip = styled(Button)<{ active?: boolean }>`
  border: 1px solid ${(props) => (props.active ? "#222222" : "#DDDDDD")};
  border-radius: 24px;
  background: ${(props) => (props.active ? "#222222" : "white")};
  color: ${(props) => (props.active ? "white" : "#222222")};
  white-space: nowrap;
`;

const SortSection = styled(Box)`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const SortSelect = styled.select`
  padding: 8px 12px;
  border: 1px solid #dddddd;
  border-radius: 8px;
  background: white;
  font-size: 14px;
  cursor: pointer;
  outline: none;

  &:focus {
    border-color: #222222;
  }
`;

const ResultsSummary = styled(Box)`
  padding: 2px 16px;
  text-align: center;
`;

const ResultsSubtext = styled(P)`
  color: #717171;
  font-size: 14px;
  margin: 8px 0 0 0;
`;

const ArtistGrid = styled(Box)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(312px, 1fr));
  gap: 32px 24px;
  padding: 24px ${padding.mobileX}px;

  @media ${devices.tablet} {
    padding: 24px ${padding.defaultX}px;
    gap: 40px 32px;
  }
`;

const ArtistCard = styled(Box)`
  cursor: pointer;
  flex: 1 1 auto;
  width: 100%;
  ${transitionCss}
  &:hover {
    transform: translateY(-2px);
  }

  @media ${devices.tablet} {
    max-width: 380px;
    padding-bottom: 24px;
  }
`;

const ImageContainer = styled(Box)`
  position: relative;
  margin-bottom: 12px;
`;

const ArtistImage = styled(Flex)`
  position: relative;
  width: 100%;
  height: 280px;
  border-radius: 16px;
  overflow: hidden;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  align-items: flex-end;
  padding: 12px;
  @media ${devices.mobile} {
    height: 240px;
  }
`;

const PlaceholderImage = styled(Box)`
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;

  &::after {
    content: "🎵";
    font-size: 48px;
    opacity: 0.6;
  }
`;

const FavoriteButton = styled.button<{ isFavorited: boolean }>`
  position: absolute;
  top: 12px;
  right: 12px;
  background: rgba(0, 0, 0, 0.3);
  border: none;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(0, 0, 0, 0.5);
    transform: scale(1.1);
  }
`;

const TrendingBadge = styled(Box)`
  position: absolute;
  top: 12px;
  left: 12px;
  background: ${convertToRGBA(colors.green, 0.8)};
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
  color: #003219;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const CardInfo = styled(Box)`
  padding: 0 4px;
`;

const CardHeader = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
`;

const LocationText = styled(Box)`
  font-size: 15px;
  font-weight: 500;
  color: #222222;
`;

const RatingSection = styled(Box)`
  display: flex;
  align-items: center;
  gap: 4px;
`;

const RatingText = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: #222222;
`;

const ArtistTitle = styled(Box)`
  font-size: 15px;
  color: #717171;
  margin-bottom: 4px;
`;

const AvailabilityText = styled(Box)`
  font-size: 15px;
  color: #717171;
  margin-bottom: 8px;
`;

const PriceSection = styled(Box)`
  display: flex;
  align-items: baseline;
  gap: 4px;
`;

const PriceText = styled.span<{ showPrice: boolean }>`
  font-size: 16px;
  font-weight: 600;
  color: #222222;
`;

const PerNight = styled.span`
  font-size: 16px;
  color: #222222;
  font-weight: 400;
`;
