import EventPage from "@/components/EventPage";
import AppLayout from "@/components/Layouts/AppLayout";
import { EventsProvider } from "@/context/providers/EventsProvider";

export default async function SlugEventPage({
  params,
  searchParams,
}: {
  params: any;
  searchParams: any;
}) {
  const { slug } = await params;

  return (
    <AppLayout $isDark hasEventBg>
      <EventsProvider>
        <EventPage slug={slug} />
      </EventsProvider>
    </AppLayout>
  );
}
