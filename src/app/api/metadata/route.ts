import { NextRequest, NextResponse } from "next/server";

type Metadata = {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
};

// Simple in-memory cache
const cache = new Map<string, Metadata>();

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const url = searchParams.get("url");

  if (!url || typeof url !== "string") {
    return NextResponse.json(
      { error: "URL is required and must be a string" },
      { status: 400 }
    );
  }

  // Check cache first
  if (cache.has(url)) {
    return NextResponse.json(cache.get(url), { status: 200 });
  }

  try {
    // Fetch the HTML of the provided URL using the native fetch API
    const response = await fetch(url);

    if (!response.ok) {
      return NextResponse.json(
        { error: `Failed to fetch URL: ${response.statusText}` },
        { status: response.status }
      );
    }

    const html = await response.text();
    const data = await extractMetaTags(html);

    // Extract metadata
    const metadata: Metadata = data;

    // Cache the metadata
    cache.set(url, metadata);

    return NextResponse.json(metadata, { status: 200 });
  } catch (error: any) {
    console.error("Error fetching metadata:", error.message);
    return NextResponse.json(
      {
        error: "Failed to fetch metadata from the provided URL",
        details: error.message,
      },
      { status: 500 }
    );
  }
}

function extractMetaTags(html: string): {
  title: string;
  description: string;
  [key: string]: string;
} {
  const titleRegex = /<title[^>]*>(.*?)<\/title>/i;
  const descriptionRegex =
    /<meta[^>]*name=["']description["'][^>]*content=["'](.*?)["'][^>]*>/i;

  const titleMatch = titleRegex.exec(html);
  const descriptionMatch = descriptionRegex.exec(html);
  const title = titleMatch ? titleMatch[1] : "";
  const description = descriptionMatch ? descriptionMatch[1] : "";

  const metaTagRegex =
    /<meta\s+(?=[^>]*\bproperty=(["']?)([^"'\s>]+)\1)(?=[^>]*\bcontent=(["']?)([^"'\s>]+)\3)[^>]*>/gi;

  const meta: { [key: string]: string } = {};
  let match: RegExpExecArray | null;

  while ((match = metaTagRegex.exec(html)) !== null) {
    const key = match[2]; // Remove 'og:' prefix
    meta[key] = match[4];
  }

  return { title, description, ...meta };
}
