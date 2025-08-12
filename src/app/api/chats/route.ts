import { NextResponse } from 'next/server';
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, participantIds } = body;

    if (!userId || !participantIds) {
      return NextResponse.json({ error: 'userId and participantIds are required' }, { status: 400 });
    }

    const allParticipants = [userId, ...participantIds];
    
    // Verify all users exist in auth.users
    const { data: { users }, error: userCheckError } = await supabase.auth.admin.listUsers();
    
    if (userCheckError) {
      return NextResponse.json({ error: userCheckError.message }, { status: 400 });
    }

    const validUserIds = users.map(u => u.id);
    const invalidUsers = allParticipants.filter(id => !validUserIds.includes(id));
    
    if (invalidUsers.length > 0) {
      return NextResponse.json({ error: 'Invalid user IDs provided' }, { status: 400 });
    }

    // Create chat and fetch users as before
    const { data: chatData, error: chatError } = await supabase
      .from('chats')
      .insert({
        user_ids: allParticipants
      })
      .select()
      .single();

    if (chatError) {
      return NextResponse.json({ error: chatError.message }, { status: 400 });
    }

    // Transform user data to match your existing structure
    const chatUsers = users
      .filter(user => allParticipants.includes(user.id))
      .map(user => ({
        id: user.id,
        email: user.email
      }));

    const responseData = {
      ...chatData,
      users: chatUsers
    };

    return NextResponse.json(responseData, { status: 201 });
  } catch (e) {
    console.error('POST /api/chats - Unexpected error:', e);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    // Get userId from query params
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json({ error: 'userId is required' }, { status: 400 });
    }

    // Get chats where user_ids array contains the userId
    const { data: chats, error: chatError } = await supabase
      .from('chats')
      .select('*')
      .contains('user_ids', [userId])
      .order('created_at', { ascending: false });

    if (chatError) {
      console.error('GET /api/chats - Supabase error:', chatError);
      return NextResponse.json({ error: chatError.message }, { status: 400 });
    }

    // Get all unique user IDs from all chats
    const allUserIds = [...new Set(chats.flatMap(chat => chat.user_ids))];

    // Fetch all relevant users from auth.users using admin API
    const { data: { users }, error: userError } = await supabase.auth.admin.listUsers();

    if (userError) {
      console.error('GET /api/chats - User fetch error:', userError);
      return NextResponse.json({ error: userError.message }, { status: 400 });
    }

    // Filter and transform user data
    const relevantUsers = users
      .filter(user => allUserIds.includes(user.id))
      .map(user => ({
        id: user.id,
        email: user.email
      }));

    // Combine the data
    const enrichedChats = chats.map(chat => ({
      ...chat,
      users: relevantUsers.filter(user => chat.user_ids.includes(user.id))
    }));

    return NextResponse.json(enrichedChats);
  } catch (e) {
    console.error('GET /api/chats - Unexpected error:', e);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}