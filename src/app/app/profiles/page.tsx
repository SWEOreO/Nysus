"use client";
//We could easily just do this in the server component and then send it over the client
//But this is a good example of how to do it in the client component
import { fetchEPKs } from "@/actions/epkActions";
import { DarkInput } from "@/components/Input/Input";
import AppLayout from "@/components/Layouts/AppLayout";
import {
  Box,
  Flex,
  H1,
  H2,
  MaxWidthWrapper,
  NewAppContainer,
  P,
  SmallText,
} from "@/styles";
import { colors } from "@/styles/colors";
import { borderRadius, editorPadding, transitionCss } from "@/styles/constants";
import { Search } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import styled from "styled-components";

const SearchContainer = styled(Flex)`
  margin-bottom: 32px;
  width: 100%;
  flex-direction: row;
  justify-content: flex-end;
`;

const EPKGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
  margin-top: 24px;
`;

const EPKCard = styled.div<{ color: string }>`
  background: ${colors.appBlack};
  border-radius: ${borderRadius}px;
  overflow: hidden;
  ${transitionCss}
  border: 2px solid transparent;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
    border: 2px solid ${(props) => props.color || colors.electric};
  }
`;

const EPKBanner = styled.div<{ bgImage?: string | null; bgColor: string }>`
  height: 120px;
  background-image: ${(props) =>
    props.bgImage ? `url(${props.bgImage})` : "none"};
  background-color: ${(props) =>
    !props.bgImage ? props.bgColor : "transparent"};
  background-size: cover;
  background-position: center;
`;

const EPKContent = styled.div`
  padding: 16px;
`;

const EPKProfileImage = styled.div<{
  bgImage?: string | null;
  bgColor: string;
}>`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  margin-top: -30px;
  margin-bottom: 12px;
  background-image: ${(props) =>
    props.bgImage ? `url(${props.bgImage})` : "none"};
  background-color: ${(props) =>
    !props.bgImage ? props.bgColor : "transparent"};
  background-size: cover;
  background-position: center;
  border: 3px solid ${colors.appBlack};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
`;

const TypeBadge = styled.span<{ color: string }>`
  background-color: ${(props) => `${props.color}30`};
  color: ${(props) => props.color};
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: bold;
  margin-bottom: 8px;
  display: inline-block;
`;

const EPKsPage = () => {
  const [epks, setEpks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const searchParams = useSearchParams();
  const router = useRouter();

  // Get query parameters from URL
  const query = searchParams.get("q") || "";
  const currentPage = parseInt(searchParams.get("page") || "1", 10);
  const itemsPerPage = 12; // Number of items per page

  // Local state for search input
  const [searchInput, setSearchInput] = useState(query);

  useEffect(() => {
    loadEPKs(query, currentPage, itemsPerPage);
  }, [query, currentPage]);

  const loadEPKs = async (searchQuery = "", page = 1, limit = itemsPerPage) => {
    setLoading(true);
    try {
      const result = await fetchEPKs(searchQuery, page, limit);
      if (result.success) {
        setEpks(result.data?.items || []);
        setTotalCount(result.data?.totalCount || 0);
      } else {
        console.error("Error fetching EPKs:", result.error);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    // Create new URLSearchParams object
    const params = new URLSearchParams();

    // Add search query if not empty
    if (searchInput) {
      params.set("q", searchInput);
    }

    // Reset to page 1 when searching
    params.set("page", "1");

    // Update URL with new search parameters
    router.push(`/app/profiles?${params.toString()}`);
  };

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", newPage.toString());
    router.push(`/app/profiles?${params.toString()}`);
  };

  const getInitials = (name: string) => {
    if (!name) return "";
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase();
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "artist":
        return "Artist";
      case "event_producer":
        return "Event Producer";
      case "contractor":
        return "Contractor";
      case "vendor":
        return "Vendor";
      default:
        return "Professional";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "artist":
        return colors.electric;
      case "event_producer":
        return colors.blue;
      case "contractor":
        return colors.green;
      case "vendor":
        return colors.orange;
      default:
        return colors.electric;
    }
  };

  // Calculate pagination values
  const totalPages = Math.ceil(totalCount / itemsPerPage);
  const showPagination = totalPages > 1;

  return (
    <AppLayout $isDark>
      <NewAppContainer
        style={{ padding: editorPadding, alignItems: "flex-start" }}
      >
        <MaxWidthWrapper style={{ marginTop: 0 }}>
          <SearchContainer>
            <form onSubmit={handleSearch} style={{ width: "100%" }}>
              <Flex
                style={{ justifyContent: "flex-end", alignItems: "center" }}
              >
                <DarkInput
                  type="text"
                  placeholder="Search EPKs..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  style={{ width: "100%", minWidth: 200, maxWidth: 600 }}
                />
                <button
                  type="submit"
                  style={{
                    background: colors.transGray,
                    border: "none",
                    borderRadius: borderRadius,
                    padding: "12px",
                    marginLeft: "8px",
                    cursor: "pointer",
                  }}
                >
                  <Search size={20} color="white" />
                </button>
              </Flex>
            </form>
          </SearchContainer>
          <Flex
            style={{
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 24,
            }}
          >
            <H1>Pages Search</H1>
          </Flex>

          {loading ? (
            <P>Loading EPKs...</P>
          ) : epks.length === 0 ? (
            <Box style={{ textAlign: "center", padding: "40px 0" }}>
              <H2>No pages found</H2>
              <P>
                Try adjusting your search or check back later for new pages.
              </P>
            </Box>
          ) : (
            <>
              <EPKGrid>
                {epks.map((epk) => (
                  <Link
                    href={`/users/epk/@${epk.profiles?.username}`}
                    key={epk.id}
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <EPKCard color={epk.color_hex || getTypeColor(epk.type)}>
                      <EPKBanner
                        bgImage={epk.banner_image}
                        bgColor={epk.color_hex || getTypeColor(epk.type)}
                      />
                      <EPKContent>
                        <EPKProfileImage
                          bgImage={epk.profile_image}
                          bgColor={epk.color_hex || getTypeColor(epk.type)}
                        >
                          {!epk.profile_image && getInitials(epk.name)}
                        </EPKProfileImage>

                        <TypeBadge
                          color={epk.color_hex || getTypeColor(epk.type)}
                        >
                          {getTypeLabel(epk.type)}
                        </TypeBadge>

                        <H2 style={{ fontSize: "18px", marginBottom: "8px" }}>
                          {epk.name}
                        </H2>

                        <P
                          style={{
                            color: colors.lightGrey100,
                            fontSize: "14px",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            height: "42px",
                          }}
                        >
                          {epk.description}
                        </P>

                        <P
                          style={{
                            marginTop: "8px",
                            fontSize: "14px",
                            color: epk.color_hex || colors.electric,
                          }}
                        >
                          @{epk.profiles?.username}
                        </P>
                      </EPKContent>
                    </EPKCard>
                  </Link>
                ))}
              </EPKGrid>
              <SmallText style={{ marginBottom: 16 }}>
                Showing {epks.length} of {totalCount} Profiles
                {query && ` matching "${query}"`}
              </SmallText>

              {showPagination && (
                <Pagination>
                  <PaginationButton
                    disabled={currentPage <= 1}
                    onClick={() => handlePageChange(currentPage - 1)}
                  >
                    Previous
                  </PaginationButton>

                  <PaginationInfo>
                    Page {currentPage} of {totalPages}
                  </PaginationInfo>

                  <PaginationButton
                    disabled={currentPage >= totalPages}
                    onClick={() => handlePageChange(currentPage + 1)}
                  >
                    Next
                  </PaginationButton>
                </Pagination>
              )}
            </>
          )}
        </MaxWidthWrapper>
      </NewAppContainer>
    </AppLayout>
  );
};

// Add pagination styled components
const Pagination = styled(Flex)`
  margin-top: 32px;
  justify-content: center;
  align-items: center;
  width: 100%;
`;

const PaginationButton = styled.button<{ disabled?: boolean }>`
  background: ${(props) =>
    props.disabled ? colors.lightGrey100 : colors.electric};
  color: white;
  border: none;
  border-radius: ${borderRadius}px;
  padding: 8px 16px;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  opacity: ${(props) => (props.disabled ? 0.5 : 1)};
  font-weight: 500;
  transition: background 0.2s ease;

  &:hover:not(:disabled) {
    background: ${colors.electric};
  }
`;

const PaginationInfo = styled(P)`
  margin: 0 16px;
  font-size: 14px;
`;

export default EPKsPage;
