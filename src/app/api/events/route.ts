import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import type { Database } from "@/types/supabase";

const supabase = createClient<Database>(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
);

export async function POST(request: Request) {
  try {
    const { team_id, ...eventData } = await request.json();

    if (!team_id) {
      return NextResponse.json(
        { error: "Team ID is required" },
        { status: 400 }
      );
    }

    // Validate and format date
    const date = eventData.date ? new Date(eventData.date).toISOString() : null;
    
    // Remove empty strings for timestamp fields
    const cleanedData = {
      ...eventData,
      date: date,
      end_date: eventData.end_date ? new Date(eventData.end_date).toISOString() : null,
      time: eventData.time || null,
    };

    console.log('Cleaned data being sent to Supabase:', cleanedData);

    const { data, error } = await supabase
      .from("events")
      .insert({
        ...cleanedData,
        team_id,
      })
      .select()
      .single();

    if (error) {
      console.error("Error creating event:", error);
      return NextResponse.json(
        { error: "Failed to create event" },
        { status: 400 }
      );
    }

    return NextResponse.json({ data }, { status: 201 });
  } catch (error) {
    console.error("Error processing request:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const team_id = searchParams.get('team_id');

    if (!team_id) {
      return NextResponse.json(
        { error: "Team ID is required" },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("events")
      .select("*")
      .eq("team_id", team_id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching events:", error);
      return NextResponse.json(
        { error: "Failed to fetch events" },
        { status: 400 }
      );
    }

    return NextResponse.json({ data }, { status: 200 });
  } catch (error) {
    console.error("Error processing request:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const { id, ...updates } = await request.json();

    // First, update the event in the database
    const { data: updatedEvent, error } = await supabase
      .from("events")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("Error updating event:", error);
      return NextResponse.json(
        { error: "Failed to update event" },
        { status: 400 }
      );
    }

    // If price or currency was updated, create new Stripe checkout link
    if (updates.ticket_price || updates.currency) {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/create-checkout-session`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ event: updatedEvent }),
        });

        if (!response.ok) {
          throw new Error('Failed to update Stripe checkout link');
        }

        // The updated event will already include the new stripe_link from create-checkout-session
        const { event: eventWithStripe } = await response.json();
        return NextResponse.json({ data: eventWithStripe }, { status: 200 });
      } catch (stripeError) {
        console.error("Error updating Stripe checkout link:", stripeError);
        return NextResponse.json(
          { error: "Failed to update Stripe checkout link" },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({ data: updatedEvent }, { status: 200 });
  } catch (error) {
    console.error("Error processing request:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { id } = await request.json();

    if (!id) {
      return NextResponse.json(
        { error: "Event ID is required" },
        { status: 400 }
      );
    }

    const { error } = await supabase
      .from("events")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("Error deleting event:", error);
      return NextResponse.json(
        { error: "Failed to delete event" },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Error processing delete request:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
