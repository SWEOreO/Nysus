import AppLayout from "@/components/Layouts/AppLayout";
import SponsorshipPage from "@/components/SponsorshipPage";
import { apiUrl, defaultLimit } from "@/constants";
import { SponsorProvider } from "@/context/providers/SponsorProvider";
import { InvestorsData } from "@/types";
import { apiFetch, safeParseInt } from "@/utils";
import { Metadata } from "next";
import { cookies } from "next/headers";

const title = "Nysus Pro | Sponsorship Match";
const description = "Nysus Pro Sponsorship Match";

const images = "https://www.nysus.app/images/social.png";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    type: "website",
    title,
    description,
    images,
  },
  twitter: {
    title,
    description,
    card: "summary_large_image",
    site: "@site",
    images,
  },
};

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default async function SponsorshipMatch(props: {
  searchParams: SearchParams;
}) {
  const searchParams = await props.searchParams;

  const page = safeParseInt(searchParams?.page as string) ?? 1;
  const limit = safeParseInt(searchParams?.limit as string) ?? defaultLimit;
  const query = (searchParams?.query as string) ?? undefined;
  const encodedQuery = query && encodeURIComponent(query);

  const cookieStore = await cookies();
  const cookieHeader = cookieStore.toString(); // Convert cookies to string format

  const url =
    apiUrl +
    `/api/investors?page=${page}&limit=${limit}${
      encodedQuery && `&query=${encodedQuery}`
    }`;

  const options = {
    method: "GET",
    // credentials: "include",
    headers: {
      Cookie: cookieHeader, // Include cookies in the request headers
    },
  };

  const fetchInfo = {
    url,
    options,
  };

  const getData = async () => {
    const response = await apiFetch(
      apiUrl +
        `/api/investors?page=${page}&limit=${limit}${
          encodedQuery && `&query=${encodedQuery}`
        }`,
      {
        method: "GET",
        // credentials: "include",
        headers: {
          Cookie: cookieHeader, // Include cookies in the request headers
        },
      }
    );
    const data: InvestorsData = await response.json();

    const headers = Object.keys(data.investors?.[0] ?? {}).map(
      (header, index) => ({
        accessorKey: header,
        header: header,
        id: header + "" + index,
      })
    );

    const filteredHeaders = headers.filter(
      (header) => !header.header.includes("_") && header.header.length > 0
    );

    const keys = filteredHeaders.map(({ header }) => header);

    return {
      keys,
      headerTable: filteredHeaders,
      data,
    };
  };

  const { keys, data, headerTable } = await getData();

  return (
    <AppLayout>
      <SponsorProvider>
        <SponsorshipPage
          keys={keys}
          data={data}
          headerTable={headerTable}
          fetchInfo={fetchInfo}
        />
      </SponsorProvider>
    </AppLayout>
  );
}
