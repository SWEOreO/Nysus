// types/supabase.ts
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          first_name: string | null;
          last_name: string | null;
          role: "admin" | "organizer" | "artist" | "venue" | "manager";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          first_name?: string | null;
          last_name?: string | null;
          role: "admin" | "organizer" | "artist" | "venue" | "manager";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          first_name?: string | null;
          last_name?: string | null;
          role?: "admin" | "organizer" | "artist" | "venue" | "manager";
          created_at?: string;
          updated_at?: string;
        };
      };
      contract_templates: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          content: Json;
          version: number;
          is_active: boolean;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          content: Json;
          version?: number;
          is_active?: boolean;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          content?: Json;
          version?: number;
          is_active?: boolean;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      clauses: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          content: string;
          category: string;
          tags: string[] | null;
          is_required: boolean;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          content: string;
          category: string;
          tags?: string[] | null;
          is_required?: boolean;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          content?: string;
          category?: string;
          tags?: string[] | null;
          is_required?: boolean;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      contracts: {
        Row: {
          id: string;
          template_id: string | null;
          creator_id: string;
          artist_id: string | null;
          venue_id: string | null;
          event_name: string;
          event_date: string;
          status: "draft" | "pending" | "signed" | "rejected" | "expired";
          content: Json;
          signature_data: Json | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          template_id?: string | null;
          creator_id: string;
          artist_id?: string | null;
          venue_id?: string | null;
          event_name: string;
          event_date: string;
          status: "draft" | "pending" | "signed" | "rejected" | "expired";
          content: Json;
          signature_data?: Json | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          template_id?: string | null;
          creator_id?: string;
          artist_id?: string | null;
          venue_id?: string | null;
          event_name?: string;
          event_date?: string;
          status?: "draft" | "pending" | "signed" | "rejected" | "expired";
          content?: Json;
          signature_data?: Json | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      // Additional tables definitions...
    };
  };
}
