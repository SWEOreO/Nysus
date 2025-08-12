"use client";
import { defaultLimit } from "@/constants";

import { useSponsorStore } from "@/context/providers/SponsorProvider";
import {
  borderRadius,
  Box,
  Button,
  buttonCss,
  Caption,
  colors,
  Flex,
  FlexRow,
  fontSizes,
  fontWeights,
  H1,
  H2,
  InputGroup,
  P,
  StickyBottom,
  StickyDemoHeader,
  StyledA,
  Text,
  Title,
} from "@/styles";
import { Investor, InvestorsData } from "@/types";
import { convertToRGBA, replaceTags } from "@/utils";
import { Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo, useState } from "react";
import { toast } from "react-toastify";
import styled from "styled-components";
import AutocompleteTextarea from "../AutocompleteTextarea";
import Input, { InputLabel } from "../Input";
import UserPill from "../UserPill";
import Table from "./components/Table";

type Props = {
  keys: string[];
  headerTable: {
    accessorKey: string;
    header: string;
    id: string;
  }[];
  data: InvestorsData;
  fetchInfo: {
    url: string;
    options: any;
  };
};

const SponsorshipPage = ({
  keys: outreachKeys,
  headerTable,
  data: intialData,
  fetchInfo,
}: Props) => {
  const router = useRouter();
  const [data, setData] = useState(intialData);
  const params = useSearchParams();
  const limit = params.get("limit");
  const [searchQuery, setSearchQuery] = useState(params.get("query") ?? "");
  const [onlyUnemailed, setOnlyUnemailed] = useState(false);

  const { subject, template, setSubject, setTemplate } = useSponsorStore(
    (state) => state,
  );

  const [rowsChecked, setRowsChecked] = useState<Set<string>>(new Set());
  const [selectAllChecked, setSelectAllChecked] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchInvestors = useCallback((query: string) => {
    const currentUrl = new URL(window.location.href);
    currentUrl.searchParams.set("query", query.trim()); // Append the query parameter
    window.location.href = currentUrl.toString(); // Redirect to the updated URL
  }, []);

  const handleQuery = useCallback(
    (e: any) => {
      e.preventDefault();
      fetchInvestors(searchQuery);
    },
    [fetchInvestors, searchQuery],
  );

  const validated = useCallback(() => {
    return (
      !loading &&
      rowsChecked.size > 0 &&
      subject.length > 0 &&
      template.length > 0
    );
  }, [loading, rowsChecked, subject, template]);

  const replyMap = useMemo(() => {
    const map: Record<string, any> = {};

    data.recipients?.map((reply) => {
      map[reply.recipient_email] = reply;
    });

    return map;
  }, [data.recipients]);

  const toggleRowChecked = useCallback(
    (id: string) => {
      const newSet = new Set(rowsChecked);
      const investor = data.investors[parseInt(id)];

      if (onlyUnemailed && investor.emailed) return; // Skip if already emailed

      if (rowsChecked.has(id)) {
        newSet.delete(id);
        setRowsChecked(newSet);
        if (selectAllChecked) {
          setSelectAllChecked(false);
        }
        return;
      }

      newSet.add(id);
      setRowsChecked(newSet);
      if (newSet.size === data?.investors?.length) {
        setSelectAllChecked(true);
      }
    },
    [rowsChecked, setRowsChecked, data.investors, onlyUnemailed], // {{ edit_2 }}
  );

  const previousPage = useCallback(() => {
    if (!data?.currentPage) return;

    if (data?.currentPage === 1) {
      return;
    }

    window.location.href = `/app/sponsorship-match?page=${
      data?.currentPage - 1
    }&limit=${limit ?? defaultLimit}`;
  }, [router, data.currentPage]);

  const nextPage = useCallback(() => {
    const page = data?.currentPage;
    if (!data?.totalPages || !data?.currentPage) return;

    if (data?.totalPages === -1 || page >= data?.totalPages - 1) {
      return;
    }
    window.location.href = `/app/sponsorship-match?page=${page + 1}&limit=${
      limit ?? defaultLimit
    }`;
  }, [router, data.currentPage, limit, data.totalPages]);

  const filteredTableHeaders = useMemo(
    () =>
      headerTable?.map((curr) => ({
        ...curr,
        cell: (info: any) =>
          generateLink(curr.header.trim().toLocaleLowerCase(), info.getValue()),
      })),
    [headerTable],
  );

  const handleSendBatchOutreach = useCallback(() => {
    const getEmailMap = (investor: Investor) => {
      const emailMap: Record<string, string> = {};
      for (const key of outreachKeys) {
        emailMap[key.toLowerCase()] = investor[key];
      }
      return emailMap;
    };

    const getParsedEmails = () => {
      const emailList: Record<string, string> = {};

      data.investors.forEach((investor, index) => {
        if (rowsChecked.has(index.toString())) {
          const emailMap = getEmailMap(investor);
          const parsedEmail = replaceTags(template, emailMap);
          const email = investor.email ?? investor.Email;
          if (email) {
            emailList[email] = parsedEmail;
          }
        }
      });

      return emailList;
    };
    const emailList = getParsedEmails();

    const postEmails = async () => {
      // console.log(isDevEnv);
      // if (isDevEnv) {
      //   toast(JSON.stringify(emailList));
      //   return;
      // }
      try {
        setLoading(true);

        const response = await fetch("/api/emails/send", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ emailList, subject }),
        });

        if (response.ok) {
          toast("Emails sent successfully!");
        } else {
          toast("Failed to send email. Please try again.");
        }
      } catch (error) {
        console.error("Error sending email:", error);
        toast("An error occurred while sending the emails.");
      } finally {
        setLoading(false);
        refreshData();
      }
    };

    postEmails();
  }, [data, template, outreachKeys, rowsChecked, subject]);

  const handleSetOnlyEmailed = (toSetTo: boolean) => {
    setOnlyUnemailed(toSetTo);
    if (toSetTo) {
      // Remove emailed investors from rowsChecked

      // these are indexes
      const updatedRowsChecked = new Set([...rowsChecked]);
      data.investors.forEach((investor, index) => {
        if (
          updatedRowsChecked.has(index.toString()) &&
          investor.Email in replyMap
        ) {
          updatedRowsChecked.delete(index.toString());
        }
        if (updatedRowsChecked.size === 0) {
          return;
        }
      });
      setRowsChecked(updatedRowsChecked);
    } else {
      //todo: logic for turning selectall off
      if (selectAllChecked && data.investors.length !== rowsChecked.size) {
        setSelectAllChecked(false);
      }
    }
  };

  const tableInfo = (
    <Flex $align="center">
      <Box style={{ flex: "1" }}>
        {<Text>{`${rowsChecked.size} items Selected`}</Text>}
        <Flex $gap="8px" $padding="0 4px" style={{ marginTop: 4 }}>
          <input
            type="checkbox"
            checked={onlyUnemailed}
            onChange={() => handleSetOnlyEmailed(!onlyUnemailed)}
          />
          <label>
            <Text
              style={{
                fontSize: fontSizes.small,
                color: colors.electric,
                fontWeight: fontWeights.medium,
              }}
            >
              {`Only select those you haven't emailed`}
            </Text>
          </label>
        </Flex>
      </Box>
      <Flex
        $gap="12px"
        $justify="flex-start"
        $align="center"
        style={{ marginRight: "auto", marginLeft: 12 }}
      >
        {data.emailedCount && data.emailedCount > 0 && (
          <Filter>
            Emailed
            <span
              style={{
                background: "#00000017",
                padding: 4,
                borderRadius: 8,
                textAlign: "center",
              }}
            >
              {data.emailedCount}
            </span>
          </Filter>
        )}

        {data.hotCount && data.hotCount > 0 && (
          <HotFilter>
            Hot
            <span
              style={{
                background: colors.transOrange,
                padding: 4,
                borderRadius: 8,
                textAlign: "center",
              }}
            >
              {data.hotCount}
            </span>
          </HotFilter>
        )}
      </Flex>

      <form onSubmit={handleQuery}>
        <InputGroup style={{ display: "flex", gap: 2, flexDirection: "row" }}>
          <Input
            name="query"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)} // {{ edit_4 }}
            placeholder="Search investors"
          />
          <Button
            onClick={() => {
              // Trigger the function to fetch investors with the searchQuery
              fetchInvestors(searchQuery);
            }}
            style={{
              marginTop: "8px",
              padding: "8px 12px",
              background: "#f6f6f6",
              minWidth: 0,
            }} // Small button style
          >
            <Search size={12} color={colors.appBlackText} />
          </Button>
        </InputGroup>
      </form>
    </Flex>
  );

  const footer = useMemo(() => {
    return (
      data.investors.length > 0 && (
        <PaginationFooter>
          <Button onClick={previousPage}>Previous</Button>
          <Box style={{ textAlign: "center" }}>
            <span>
              Page {data.currentPage} of {data.totalPages}
            </span>
            <div
              style={{
                fontSize: fontSizes.mediumSmall,
                color: colors.transBlackText,
              }}
            >
              {data.totalItems} items
            </div>
          </Box>
          <Button onClick={nextPage}>Next</Button>
        </PaginationFooter>
      )
    );
  }, [
    data.totalItems,
    data.currentPage,
    data.investors,
    data.totalPages,
    nextPage,
    previousPage,
  ]);

  const refreshData = useCallback(async () => {
    try {
      const response = await fetch(fetchInfo.url, fetchInfo.options);
      const newData: InvestorsData = await response.json();
      // Handle the new data as needed, e.g., update state or notify parent component
      setData(newData);
    } catch (error) {
      console.error("Error fetching data:", error);
      toast("An error occurred while refreshing data.");
    }
  }, [fetchInfo]);

  return (
    <Container>
      <SideColumn>
        <H2 style={{ marginBottom: 4 }}>Templates</H2>
        <Caption style={{ marginBottom: 12 }}>
          Use this table to send out your mass email templates
        </Caption>
        <Box>
          <InputGroup>
            <InputLabel htmlFor="subject">subject</InputLabel>
            <Input
              name="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Name"
            />
          </InputGroup>
          <AutocompleteTextarea
            content={template}
            setContent={setTemplate}
            tags={headerTable?.map((header) => header.header) ?? []}
            label="Warm Outreach Template"
          />
        </Box>

        <StickyBottom>
          <Button
            style={{
              width: "100%",
              background: validated() ? colors.darkBlue : "",
            }}
            onClick={handleSendBatchOutreach}
            disabled={!validated()}
          >
            {loading ? "Loading" : "Send Batch Outreach"}
          </Button>
        </StickyBottom>
      </SideColumn>
      <MainContent>
        <Header>
          <Flex $padding="12px 24px" style={{ width: "100%" }}>
            <Box style={{ flex: 1 }}>
              <Title>Sponsorship</Title>
              <FlexRow style={{ gap: 12, justifyContent: "flex-start" }}>
                <P>Investor Portal</P>
                <P style={{ color: colors.black }}>
                  {data.investors.length} item
                  {data.investors.length > 1 ? "s" : ""}
                </P>
              </FlexRow>
            </Box>
            <Box>
              <UserPill />
            </Box>
          </Flex>
          <SubHeader>{tableInfo}</SubHeader>
        </Header>
        {data.investors.length > 0 ? (
          <TableWrapper>
            <TableContainer>
              <Table
                columns={filteredTableHeaders ?? []}
                data={data.investors}
                replyMap={replyMap}
                toggleRowChecked={toggleRowChecked}
                rowsChecked={rowsChecked}
                setRowsChecked={setRowsChecked}
                selectedAllChecked={selectAllChecked}
                setSelectAllChecked={setSelectAllChecked}
                onlyUnemailed={onlyUnemailed}
              />
            </TableContainer>
          </TableWrapper>
        ) : (
          <Flex
            $align="center"
            $justify="center"
            style={{ flex: 1, color: colors.red }}
          >
            <H1>No Data</H1>
          </Flex>
        )}
        {data.investors.length > 0 && footer}
      </MainContent>
    </Container>
  );
};

const Container = styled.div`
  display: flex;
  flex-direction: row;
  color: ${colors.black};
  height: 100vh;
  overflow-y: hidden;
  flex: 1 1 auto;
`;

const SideColumn = styled.div`
  padding: 24px;
  height: 100%;
  border-right: solid 1px rgba(0, 0, 0, 0.03);
  width: 360px;
  flex-shrink: 0;
  background: rgb(9 21 38 / 1%);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
`;

const MainContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
`;

const Header = styled(StickyDemoHeader)`
  padding: 0;
  background-color: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);

  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 0px;
  border-radius: 0px;
`;

const SubHeader = styled(Box)`
  padding: 12px 24px;
  background: ${convertToRGBA(colors.white, 0.2)};
  flex: 1;
  width: 100%;
  border-top: solid 1px rgb(0 16 22 / 9%);
`;

const TableWrapper = styled.div`
  flex: 1;
  // overflow: hidden;
  position: relative;
`;

const TableContainer = styled.div`
  height: 100%;
  overflow-y: auto;
  padding: 24px;
`;

const PaginationFooter = styled.div`
  display: flex;
  justify-content: space-around;
  gap: 24px;
  align-items: center;
  width: 100%;
  padding: 24px;
  background-color: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);

  position: sticky;
  bottom: 0;
  z-index: 10;
`;

const Filter = styled.button<{ selected?: boolean }>`
  ${buttonCss};
  padding: 12px 16px;
  border: solid 1px #00000005;
  min-width: unset;
  display: flex;
  align-items: center;
  gap: 4px;
  border-radius: ${borderRadius}px;
  color: ${({ selected }) => (selected ? colors.white : colors.black)};
  font-weight: ${fontWeights.medium};
  font-size: ${fontSizes.small};
  background: ${colors.transBlue};
  font-weight: ${fontWeights.medium};
  box-shadow: rgba(33, 35, 38, 0.1) 0px 10px 10px -10px;
  background: ${({ selected }) =>
    selected ? colors.blue : "rgb(31 31 31 / 4%)"};
`;

const HotFilter = styled(Filter)`
  background: ${colors.transOrange};
  color: ${colors.orange};
  border: solid 1px ${colors.transOrange};

  ${({ selected }) =>
    selected &&
    `
    color: white;

  background: linear-gradient(
    to right,
    ${convertToRGBA(colors.purple, 0.96)},
    ${convertToRGBA(colors.blue, 0.86)}
`}
`;

const EmailedFilter = styled(Filter)``;

const generateLink = (trimmedHeader: string, value: string) => {
  if (trimmedHeader === "email") {
    return (
      <StyledA href={`mailto:${value}`} target="_blank">
        {value}
      </StyledA>
    );
  } else if (trimmedHeader === "linkedin") {
    return (
      <StyledA href={value} target="_blank" rel="noopener noreferrer">
        {value}
      </StyledA>
    );
  }
  return value;
};
export default SponsorshipPage;
