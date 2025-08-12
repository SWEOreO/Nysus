"use client";
import InputField from "@/components/InputField";
import MultiSelect from "@/components/InputField/MultiSelect";
import AppLayout from "@/components/Layouts/NewAppLayout";
import {
  Box,
  colors,
  devices,
  Flex,
  fontSizes,
  H3,
  MaxWidthWrapper,
  padding,
} from "@/styles";
import { Search } from "lucide-react";
import { useState } from "react";
import styled from "styled-components";

const genres = [
  "Pop",
  "Rock",
  "Hip-Hop",
  "Jazz",
  "Classical",
  "Electronic",
  "Country",
];

const mockArtists = [
  {
    name: "DJ Kawasaki",
    image: "https://i1.sndcdn.com/artworks-000453119442-9h60gp-t500x500.jpg",
  },
  {
    name: "Young Dragon",
    image: "https://i.scdn.co/image/ab6761610000e5eb63aa7bd5af36aa30b572ec32",
  },
  {
    name: "Proper Frequency",
    image: "https://i1.sndcdn.com/avatars-Qh8NcaydWCOeIpy3-43M0Wg-t240x240.jpg",
  },
  {
    name: "Troop Brand",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4gEp5BMd8IwVzHLmJBwghTJryj0bFml4AKw&s",
  },
];

export default function TestPage() {
  const [searchName, setSearchName] = useState("");
  const [searchGenres, setSearchGenres] = useState<undefined | string[]>(
    undefined
  );
  const [searchDate, setSearchDate] = useState("");
  //TODO: make a range selector for price.
  const [searchPriceRange, setSearchPriceRange] = useState<[number, number]>([
    0,
    Number.MAX_VALUE,
  ]);

  interface Artist {
    name: string;
    image: string;
  }

  const makeArtistCard = (artist: Artist): JSX.Element => {
    return (
      <ArtistCard key={artist.name}>
        <ArtistImage src={artist.image} alt={artist.name} />
        <ArtistName>{artist.name}</ArtistName>
      </ArtistCard>
    );
  };

  return (
    <AppLayout>
      <BG>
        <Heading>
          <MaxWidthWrapper>
            <Intro>
              Welcome back, <span style={{ color: colors.blue2 }}>@omari</span>{" "}
              What deals are you trying to make?
            </Intro>
            <InputWrapper>
              <InputField
                label="What are you looking for? "
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
                placeholder="name, genre, etc."
                required
                containerStyle={{
                  flex: 1,
                  maxWidth: 400,
                }}
              />

              <MultiSelect
                options={genres}
                value={searchGenres || []}
                onChange={setSearchGenres}
                placeholder="Select genres..."
                label="Genre(s)"
                isLightTheme={false} // or false for dark theme
                style={{
                  flex: 1,
                  maxWidth: "200px",
                }}
              />
              <InputField
                label="Date"
                value={searchDate}
                onChange={(e) => setSearchDate(e.target.value)}
                placeholder="YYYY-MM-DD"
                type="date"
                containerStyle={{
                  width: "auto",
                }}
              />

              {/* <InputField
                label="Price Range"
                value={searchPriceRange}
                onChange={(e) => {
                  const value = e.target.value.split(",").map(Number);
                  if (value.length === 2) {
                    setSearchPriceRange([value[0], value[1]]);
                  }
                }}
                placeholder="min,max"
                type="text"
              /> */}
              <SearchButton
                onClick={(e) => {
                  e.preventDefault();
                  // Handle search logic here
                  console.log("Searching for:", {
                    name: searchName,
                    genres: searchGenres,
                    date: searchDate,
                    priceRange: searchPriceRange,
                  });
                }}
              >
                <Search style={{ color: colors.white }} />
              </SearchButton>
            </InputWrapper>
          </MaxWidthWrapper>
        </Heading>
      </BG>

      <Box style={{ padding: 48, color: colors.black }}>
        <MaxWidthWrapper>
          <Flex $gap={24} $dir="row" $wrap={"wrap"}>
            <Box style={{ flex: "1 1 auto", maxWidth: 600 }}>
              <H3>Trending Artists</H3>
              <Flex
                $gap={16}
                $dir="row"
                $wrap="wrap"
                style={{ padding: "16px 0", flex: "1 1 auto" }}
              >
                {mockArtists.map(makeArtistCard)}
              </Flex>
            </Box>

            <Box style={{ padding: "16px 0", flex: "1 1 auto" }}>
              <H3>Trending Regions</H3>
              <Flex
                $gap={16}
                $dir="row"
                $wrap="wrap"
                style={{ padding: "16px 0" }}
              >
                <img
                  src="/images/trending.png"
                  alt="regions"
                  style={{
                    width: "100%",
                    maxWidth: "600px",
                    objectFit: "cover",
                  }}
                />
              </Flex>
            </Box>
          </Flex>
        </MaxWidthWrapper>
      </Box>
    </AppLayout>
  );
}

const BG = styled(Box)`
  background: ${colors.black};

  background-image: url("/images/osaka.jpg");
  background-size: cover;
  background-position: center;
`;
const Heading = styled(Flex)`
  padding: 120px ${padding.mobileX}px ${padding.mobileY}px;
  min-height: 220px;
  width: 100%;
  flex-direction: column;
  align-items: center;
  background: rgba(0, 0, 0, 0.68);

  @media ${devices.tablet} {
    padding: ${padding.defaultY}px ${padding.defaultX}px;
    min-height: 420px;
  }
`;

const Intro = styled(Box)`
  text-align: center;
  color: ${colors.white};
  font-size: ${fontSizes.medium};
  padding: 16px;

  @media ${devices.tablet} {
    font-size: ${fontSizes.large};
  }
`;

const InputWrapper = styled.form`
  display: flex;
  align-items: stretch;
  gap: 6px;
  margin: auto;
  margin-top: 42px;
  margin-bottom: 12px;
  width: 100%;
  max-width: 1200px;
  flex-flow: row;
  justify-content: center;
`;

const SearchButton = styled.button`
  background: ${colors.blue2};
  border: none;
  border-radius: 50%;
  width: 48px;
  height: 48px;
  color: ${colors.white};
  padding: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s;
  margin: auto 0;
  &:hover {
    background: ${colors.blue};
  }
`;

const ArtistList = styled(Flex)`
  flex-direction: column;
  gap: 16px;
`;

const ArtistCard = styled(Flex)`
  flex-direction: column;
  gap: 8px;
`;

const ArtistImage = styled.img`
  width: 168px;
  height: 168px;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const ArtistName = styled(H3)`
  color: ${colors.black};
  margin: 0;
`;

/**
 * 1. Artist Home / Dashboard (Main)
Inspiration: Airbnb Host Home
Header (shared with buyer view):
Notifications 🔔
Account Dropdown
EPK Quick Link
New Booking Prompt
Main Sections:
Overview Panel:
Upcoming gigs (dates, venues)
Profile completion meter
“Pending actions” (e.g., contracts unsigned)
Quick Links:
Respond to inquiry
Edit profile (jumps to EPK)
Upload new media
Update availability
Shortcuts to:
Bookings
EPK Maker
Messaging
Payouts
2. EPK Maker (Profile Builder)
This is their storefront. Highest priority.
Editable Sections:
Bio / Description
Genres / Tags
Location / Touring availability
Price Range → (Toggle: Show price vs. “Contact for quote”)
Social links / Verified followers
Media (Photos, Videos, MP3s)
Extras:
Merch attached (TBD)
Visibility toggle (public/private)
3. Bookings Page
Sections:
Confirmed bookings (event name, date, buyer, amount)
Pending inquiries
Contracts Panel:
View and sign rider template (PDF attach or use app-generated one)
Reuse past rider
Current event agreement summary
Pricing Range Section
Base range
Custom toggle per offer
"Contact for Price" as fallback
4. Messaging / Negotiation Thread
Chat-based negotiation flow
Artist and Buyer thread per offer
Thread View Includes:
Offer history (each offer inline)
Dates / Locations
Contract terms
Payment method selected
System messages:
"Offer sent", "Offer countered", "Offer accepted", "Offer expired"
Triggered reminders
Messaging remains open for 1 week post-event (TBD if configurable)
5. Notifications Panel
Push and email batched notifications
Types:
New offer received
Booking updates
Payment status
System alerts (event canceled, expired, etc.)
6. Payouts
List view of past/future payouts
Status: Pending / Released / In Escrow
Linked to contract terms (Paid on Performance vs. 50/50 split)
🧑‍💼 BUYER FLOW (Booker Side)

1. Discovery Search
Like Airbnb home page
Filters:
Region
Genre
Price range
Available dates
Search bar:
Artist name
Keywords (vibe, style)
Sort options:
Popularity
Price
New
2. Search Results Page
Cards:
Artist thumbnail
Short bio
Tags (genre, city)
“Contact for Price” or actual range
Premium Insight (if subscribed):
Demand / popularity heatmap by region
Perceived booking value score
(v2: powered by Soundcharts or similar)
3. Artist Profile (EPK View)
Full EPK view as public profile
“Make an Offer” button
Merch / past events / rider availability
4. Make an Offer Modal
Pre-negotiation initiation
Form fields:
Date(s)
Location(s)
Starting offer ($)
Optional message / rider requests
5. Negotiation & Messaging Flow
Same system as artist, mirrored view
Chat UI with:
Offer status
Auto-messages for system events
Timers for expiration
Payment method toggle:
Paid Upon Performance (100% escrow, release post-event)
50/50 Split (half now, half before X days pre-event)
Post-booking messaging: remains open 7 days (TBD on extending)
6. Exclusive Merch (Post-Booking)
If artist enabled it
Buyers get access to:
Merch tied to that booking
Downloadable or shippable items
✅ Shared Elements

Header Menu:
Home
Discover / Dashboard (based on role)
Messages
Profile
Notifications
User Type Switching (TBD):
If someone is both artist & buyer, a switch toggle may appear
 * 
 */
