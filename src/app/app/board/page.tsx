import AppLayout from "@/components/Layouts/AppLayout";
import MoodBoardList from "@/components/MoodBoard/MoodBoardList";
import { MoodBoardProvider } from "@/context/providers/MoodBoardProvider";
import { createClient } from "@/utils/supabase/server";
import type { Metadata } from "next";

const title = "Nysus Pro | Board";
const description =
  "Nysus Pro Mood Board. Create and share your mood boards with your team or clients.";

const images = "https://www.nysus.app/images/social.png";

const getMoodBoards = async (moodboardId: string) => {
  // fetch api/moodboards/[moodboardId]
  const json = (await fetch(`/api/moodboards/${moodboardId}`)).json();
  return json;
};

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

async function getData() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const teamId = user?.user_metadata?.current_team_id;
  if (!teamId) {
    return { data: [] };
  }

  // Fetch moodboards with their preview images
  const { data, error } = await supabase
    .from("moodboards")
    .select(
      `
      id,
      title,
      team_id,
      created_by,
      created_at,
      moodboard_files!inner(*)
    `
    )
    .eq("team_id", teamId)
    .order("created_at", { ascending: false })
    .limit(6, { foreignTable: "moodboard_files" }); // Limit files to 6

  if (error) {
    console.error("Error fetching moodboards:", error);
    return { error: error.message, status: 500 };
  }

  // Transform the data to include preview_images array
  const transformedData = data?.map((moodboard) => ({
    ...moodboard,
    preview_images: moodboard.moodboard_files || [],
  }));

  return { data: transformedData };
}

export default async function MoodBoardPage() {
  // const boards = await getData();
  // console.log("boards", boards);
  return (
    <AppLayout $isDark hasEventBg>
      <MoodBoardProvider>
        <MoodBoardList
        // initialBoards={boards.data as any}
        />
      </MoodBoardProvider>
    </AppLayout>
  );
}
