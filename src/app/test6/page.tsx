"use client";

import AppLayout from "@/components/Layouts/NewAppLayout";
import { colors, Flex, fontSizes, MaxWidthWrapper } from "@/styles";
import { BellIcon, MenuIcon } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { mockArtists } from "../test2/constants";
import {
  ArtistBio,
  ArtistContainer,
  ArtistMeta,
  ArtistName,
  ArtworkGrid,
  ArtworkPreview,
  ArtworkThumb,
  BackButton,
  FollowButton,
  FollowerCount,
  FollowSection,
  GalleryTitle,
  NotificationsBell,
  Tag,
  TagContainer,
  TopSection,
} from "./style";

export default function ArtistInfoPage() {
  const searchParams = useSearchParams();
  const artistParam = searchParams.get("artist");
  const artistId = artistParam ? Number(artistParam) : null;
  const artist = mockArtists.find((a) => a.id === artistId);
  const [isFollowing, setIsFollowing] = useState(false);
  const [followerCount, setFollowerCount] = useState(artist?.followers || 0);

  const handleFollowToggle = () => {
    setIsFollowing((prev) => !prev);
    setFollowerCount((prev) => (isFollowing ? prev - 1 : prev + 1));
  };

  const handleBackClick = () => {
    if (typeof window !== "undefined") {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        window.location.href = "/test2";
      }
    }
  };

  if (!artist) {
    return (
      <AppLayout>
        <ArtistContainer>
          <MaxWidthWrapper>
            <Flex $gap={32} $dir="column" $wrap="wrap">
              <div>Artist not found.</div>
            </Flex>
            <Flex style={{ marginTop: "32px" }}>
              <BackButton onClick={handleBackClick}>← Back</BackButton>
            </Flex>
          </MaxWidthWrapper>
        </ArtistContainer>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <ArtistContainer>
        <MaxWidthWrapper>
          <Flex $gap={32} $dir="column" $wrap="wrap">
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

            <Flex style={{ marginTop: "32px" }}>
              <BackButton onClick={handleBackClick}>← Back</BackButton>
            </Flex>

            <TopSection>
              <ArtworkPreview src={artist.image} alt={artist.name} />
              <div>
                <ArtistName>{artist.name}</ArtistName>
                <ArtistMeta>{artist.location}</ArtistMeta>

                <FollowSection>
                  <FollowButton
                    $active={isFollowing}
                    onClick={handleFollowToggle}
                  >
                    {isFollowing ? "Following" : "Follow Artist"}
                  </FollowButton>
                  <FollowerCount>{followerCount} followers</FollowerCount>
                </FollowSection>

                <ArtistBio>{artist.bio}</ArtistBio>

                <TagContainer>
                  {artist.genres.map((genre) => (
                    <Tag key={genre}>{genre}</Tag>
                  ))}
                </TagContainer>
              </div>
            </TopSection>

            <GalleryTitle>Album</GalleryTitle>

            <ArtworkGrid>
              {artist.album.map((albumUrl, albumIdx) => (
                <ArtworkThumb
                  key={albumIdx}
                  src={albumUrl}
                  alt={`${artist.id}-${albumIdx}`}
                />
              ))}
            </ArtworkGrid>
          </Flex>
        </MaxWidthWrapper>
      </ArtistContainer>
    </AppLayout>
  );
}
