"use client";

import { createBrowserClient } from "@supabase/ssr";

let clientConnectionCount = 0;
let sharedClient: ReturnType<typeof createBrowserClient> | null = null;

export function createClient() {
  if (sharedClient) {
    return sharedClient;
  }

  clientConnectionCount++;

  sharedClient = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );

  return sharedClient;
}
