'use server'

import { createClient } from '@/utils/supabase/server';
import jwt from 'jsonwebtoken';

const WS_JWT_SECRET = process.env.WEBSOCKET_JWT_SECRET!;

type SharedNoteResponse = 
  | { error: string }
  | { noteId: string };

export async function getSharedNoteId(type: string, token: string): Promise<SharedNoteResponse> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('event_plan_notes')
    .select('id')
    .eq(`${type}_link`, token)
    .single();

  if (error || !data) {
    return { error: 'Note not found or link is invalid' };
  }

  return { noteId: data.id };
}

export async function getShareWsToken(noteId: string, access: 'view' | 'edit') {
  return jwt.sign(
    { 
      type: 'share',
      noteId,
      access
    }, 
    WS_JWT_SECRET,
    { expiresIn: '24h' }
  );
} 