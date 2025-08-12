"use server"

import { NextResponse } from 'next/server';
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: Request) {
    const { eventId, url, docId } = await request.json();

    const { data, error } = await supabase.from("event_plan_documents").insert({
        event_plan_id: eventId,
        url: url,
        id: docId
    }).select();

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ data }, { status: 201 });
}

export async function DELETE(request: Request) {
    const { id } = await request.json();

    const { error } = await supabase.from("event_plan_documents").delete().eq("id", id);

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ message: "Document deleted successfully" }, { status: 200 });
}