import SharedNoteClient from "./client";

export default async function SharedNotePage({
  params
}: {
  params: Promise<{ type: string; token: string }>
}) {
  const { type, token } = await params;
  return <SharedNoteClient type={type} token={token} />;
} 