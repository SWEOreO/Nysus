'use client';

import ArtistProfile from "@/booking/pages/ArtistProfile";

export default async function DioArtistProfilePage({ params }: any) {
  const { id } = await params;
  return <ArtistProfile params={{ id }} />;
} 