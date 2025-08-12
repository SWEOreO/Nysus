import { getMoodBoard } from "@/actions/boardActions";
import AppLayout from "@/components/Layouts/AppLayout";
import MoodBoard from "@/components/MoodBoard/MoodBoard";
import { MoodBoardProvider } from "@/context/providers/MoodBoardProvider";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mood Board",
};

async function getBoardData(slug: string) {
  const board = await getMoodBoard(slug);
  return { board };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const { board } = await getBoardData(slug);

  if (!board) {
    return <div>Board not found</div>;
  }

  return (
    <AppLayout $isDark hasEventBg>
      <MoodBoardProvider>
        <MoodBoard board={board} />
      </MoodBoardProvider>
    </AppLayout>
  );
}
