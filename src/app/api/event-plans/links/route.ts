"use server"

import { createClient } from "@supabase/supabase-js";
import { NextResponse } from 'next/server';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

function isValidUrl(s: string) {
  var res = s.match(/(http(s)?:\/\/.)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)/g);
  return (res !== null)
}

export async function POST(request: Request) {
    const { eventId, url, linkId } = await request.json();

    if (!isValidUrl(url)) {
        return NextResponse.json({ error: "Invalid URL" }, { status: 400 }); 
    }
    
    const { data, error } = await supabase.from("event_plan_links").insert({
        event_plan_id: eventId,
        url: url,
        id: linkId
    }).select();

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ data }, { status: 201 });
}

export async function DELETE(request: Request) {
    const { id } = await request.json();

    const { error } = await supabase.from("event_plan_links").delete().eq("id", id);

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ message: "Link deleted successfully" }, { status: 200 });
}