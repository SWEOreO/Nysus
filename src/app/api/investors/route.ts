import { accessTokenKey, userInfoKey } from "@/constants";
import { safeJsonParse } from "@/utils";
import { createClient } from "@supabase/supabase-js";
import { parse } from "csv-parse/sync";
import fs from "fs/promises";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import path from "path";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const ITEMS_PER_PAGE = 1000; // Adjust this number as needed
let investorsCache: any[] = [];
let lastCacheTime = 0;
const CACHE_DURATION_MS = 60 * 60 * 1000; // 1 hour cache duration

async function loadInvestorsIntoCache() {
  const filePath = path.join(process.cwd(), "public", "data", "investors.csv");
  const fileContents = await fs.readFile(filePath, "utf8");
  investorsCache = parse(fileContents, {
    columns: true,
    skip_empty_lines: true,
  });
  lastCacheTime = Date.now();
}

async function getInvestors(page: number, limit: number, query?: string) {
  // Check if the cache is stale
  if (Date.now() - lastCacheTime > CACHE_DURATION_MS) {
    await loadInvestorsIntoCache();
  }

  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  if (!query) {
    const paginatedInvestors = investorsCache.slice(startIndex, endIndex);

    return {
      investors: paginatedInvestors,
      totalItems: investorsCache.length,
      totalPages: Math.ceil(investorsCache.length / limit),
    };
  }

  let filteredInvestors = investorsCache;

  const lowerCaseQuery = query.toLowerCase();
  filteredInvestors = investorsCache.filter((investor) =>
    Object.values(investor).some((value) =>
      String(value).toLowerCase().includes(lowerCaseQuery)
    )
  );
  const paginatedInvestors = filteredInvestors.slice(startIndex, endIndex);

  return {
    investors: paginatedInvestors,
    totalItems: filteredInvestors.length,
    totalPages: Math.ceil(filteredInvestors.length / limit),
  };
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || String(ITEMS_PER_PAGE));
    const query = searchParams.get("query") ?? undefined;
    const allCookies = await cookies();
    const accessToken = allCookies.get(accessTokenKey)?.value;
    const userInfo = allCookies.get(userInfoKey)?.value;

    const userInfoJson = safeJsonParse(userInfo);

    // @ts-ignore
    const google_id = userInfoJson?.sub;

    const { investors, totalItems, totalPages } = await getInvestors(
      page,
      limit,
      query
    );

    const { data, error } = await supabase
      .from("email_log")
      .select("*")
      .eq("google_id", google_id);
    // .not("replied", "is", null);

    console.log({ error });

    const { count, error: error2 } = await supabase
      .from("email_log")
      .select("*", { count: "exact", head: true })
      .eq("google_id", google_id);

    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 12);

    const { count: hotCount, error: error3 } = await supabase
      .from("email_log")
      .select("*", { count: "exact", head: true })
      .eq("google_id", google_id)
      .not("replied", "is", null)
      .gte("replied", oneWeekAgo.toISOString());

    console.log({ hotCount, error3 });

    const investorsSet: Set<string> =
      investors?.reduce((set, { Email }) => {
        set.add(Email); // Directly add to the existing set
        return set; // Return the updated set
      }, new Set()) ?? new Set();

    const filteredReplies = data?.filter(({ recipient_email }) => {
      return investorsSet.has(recipient_email) ?? [];
    });

    return NextResponse.json(
      {
        investors,
        currentPage: page,
        totalPages,
        totalItems,
        itemsPerPage: limit,
        recipients: filteredReplies,
        emailedCount: count,
        hotCount,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in investors API route:", error);

    return NextResponse.json(
      { error: "Failed to fetch investors" },
      { status: 500 }
    );
  }
}

// Initialize the cache on server start
loadInvestorsIntoCache();

// Optionally, you can set a periodic refresh for the cache
setInterval(loadInvestorsIntoCache, CACHE_DURATION_MS);
