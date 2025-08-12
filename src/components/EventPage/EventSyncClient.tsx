import { useEventsStore } from "@/context/providers/EventsProvider";
import { createClient } from "@/utils/supabase/client";
import React, { useCallback, useEffect, useRef } from "react";
import { fetchEventLinks, fetchEventDocuments, fetchEventExpenses } from '@/components/EventPage/EventSyncServer'
import { RealtimeChannel } from '@supabase/supabase-js';

const supabase = createClient();

export const EventSyncManager = React.memo(function EventSyncManager({
  eventId,
  onLoadingChange,
}: {
  eventId: string;
  onLoadingChange: (loading: boolean) => void;
}) {
  const store = useEventsStore((state) => state);
  const loadedRef = useRef<string | null>(null);
  const subscriptionRef = useRef<Record<string, RealtimeChannel> | null>(null);
  const loadingRef = useRef(false);

  const loadData = useCallback(async () => {
    if (!eventId || loadedRef.current === eventId || loadingRef.current) return;
    
    try {
      loadingRef.current = true;
      onLoadingChange(true);
      const [links, documents, expenses] = await Promise.all([
        fetchEventLinks(eventId),
        fetchEventDocuments(eventId),
        fetchEventExpenses(eventId)
      ]);

      store.setEventLinks(eventId, links);
      store.setEventDocuments(eventId, documents);
      store.setEventExpenses(eventId, expenses);
      loadedRef.current = eventId;
    } catch (error) {
      console.error("Error loading event data:", error);
    } finally {
      loadingRef.current = false;
      onLoadingChange(false);
    }
  }, [eventId, store, onLoadingChange]);

  const handleRealtimeUpdate = useCallback(async () => {
    if (!eventId) return;
    
    try {
      const [links, documents, expenses] = await Promise.all([
        fetchEventLinks(eventId),
        fetchEventDocuments(eventId),
        fetchEventExpenses(eventId)
      ]);

      store.setEventLinks(eventId, links);
      store.setEventDocuments(eventId, documents);
      store.setEventExpenses(eventId, expenses);
    } catch (error) {
      console.error("Error handling realtime update:", error);
    }
  }, [eventId, store]);

  // Use a single subscription setup
  const setupSubscriptions = useCallback(() => {
    if (!eventId || subscriptionRef.current) return;
    
    const channel = supabase.channel(`event_updates_${eventId}`);
    
    const tables = ['links', 'documents', 'expenses'];
    tables.forEach(table => {
      channel.on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: `event_plan_${table}`,
          filter: `event_plan_id=eq.${eventId}`,
        },
        handleRealtimeUpdate
      );
    });
    
    channel.subscribe();
    subscriptionRef.current = { main: channel };
    
    return () => {
      channel.unsubscribe();
      subscriptionRef.current = null;
    };
  }, [eventId, handleRealtimeUpdate]);

  useEffect(() => {
    setupSubscriptions();
    if (loadedRef.current !== eventId) {
      loadData();
    }
  }, [eventId, setupSubscriptions, loadData]);

  return null;
});
