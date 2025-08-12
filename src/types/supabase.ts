export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  graphql_public: {
    Tables: {
      [_ in never]: never;
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      graphql: {
        Args: {
          operationName?: string;
          query?: string;
          variables?: Json;
          extensions?: Json;
        };
        Returns: Json;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
  public: {
    Tables: {
      chats: {
        Row: {
          created_at: string | null;
          id: string;
          user_ids: string[];
        };
        Insert: {
          created_at?: string | null;
          id?: string;
          user_ids?: string[];
        };
        Update: {
          created_at?: string | null;
          id?: string;
          user_ids?: string[];
        };
        Relationships: [];
      };
      contracts: {
        Row: {
          content: Json;
          created_at: string | null;
          id: string;
          status: Database["public"]["Enums"]["contract_status"];
          team_id: string | null;
          title: string;
        };
        Insert: {
          content: Json;
          created_at?: string | null;
          id?: string;
          status: Database["public"]["Enums"]["contract_status"];
          team_id?: string | null;
          title: string;
        };
        Update: {
          content?: Json;
          created_at?: string | null;
          id?: string;
          status?: Database["public"]["Enums"]["contract_status"];
          team_id?: string | null;
          title?: string;
        };
        Relationships: [
          {
            foreignKeyName: "contracts_team_id_fkey";
            columns: ["team_id"];
            isOneToOne: false;
            referencedRelation: "teams";
            referencedColumns: ["id"];
          },
        ];
      };
      email_events: {
        Row: {
          created_at: string;
          created_by: string | null;
          id: number;
          type: string | null;
        };
        Insert: {
          created_at?: string;
          created_by?: string | null;
          id?: number;
          type?: string | null;
        };
        Update: {
          created_at?: string;
          created_by?: string | null;
          id?: number;
          type?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "email_events_created_by_fkey";
            columns: ["created_by"];
            isOneToOne: false;
            referencedRelation: "users";
            referencedColumns: ["id"];
          },
        ];
      };
      email_jobs: {
        Row: {
          created_at: string;
          created_by: string | null;
          id: number;
          recipients_count_at_creation: number | null;
          template: string | null;
        };
        Insert: {
          created_at?: string;
          created_by?: string | null;
          id?: number;
          recipients_count_at_creation?: number | null;
          template?: string | null;
        };
        Update: {
          created_at?: string;
          created_by?: string | null;
          id?: number;
          recipients_count_at_creation?: number | null;
          template?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "email_jobs_created_by_fkey";
            columns: ["created_by"];
            isOneToOne: false;
            referencedRelation: "users";
            referencedColumns: ["id"];
          },
        ];
      };
      email_list: {
        Row: {
          created_at: string;
          created_by: string | null;
          deleted_at: string | null;
          id: number;
          is_visible: boolean | null;
          label: string | null;
          owner_id: string | null;
        };
        Insert: {
          created_at?: string;
          created_by?: string | null;
          deleted_at?: string | null;
          id?: number;
          is_visible?: boolean | null;
          label?: string | null;
          owner_id?: string | null;
        };
        Update: {
          created_at?: string;
          created_by?: string | null;
          deleted_at?: string | null;
          id?: number;
          is_visible?: boolean | null;
          label?: string | null;
          owner_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "email_list_owner_id_fkey";
            columns: ["owner_id"];
            isOneToOne: false;
            referencedRelation: "users";
            referencedColumns: ["id"];
          },
        ];
      };
      email_log: {
        Row: {
          bounced_email: boolean | null;
          created_at: string;
          google_id: string | null;
          id: number;
          message_id: string;
          recipient_email: string | null;
          replied: string | null;
          sent_at: string | null;
          subject: string | null;
        };
        Insert: {
          bounced_email?: boolean | null;
          created_at?: string;
          google_id?: string | null;
          id?: number;
          message_id: string;
          recipient_email?: string | null;
          replied?: string | null;
          sent_at?: string | null;
          subject?: string | null;
        };
        Update: {
          bounced_email?: boolean | null;
          created_at?: string;
          google_id?: string | null;
          id?: number;
          message_id?: string;
          recipient_email?: string | null;
          replied?: string | null;
          sent_at?: string | null;
          subject?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "email_log_google_id_fkey";
            columns: ["google_id"];
            isOneToOne: false;
            referencedRelation: "users";
            referencedColumns: ["google_id"];
          },
        ];
      };
      epks: {
        Row: {
          banner_image: string | null;
          color_hex: string | null;
          contact_info: Json | null;
          created_at: string | null;
          description: string | null;
          id: string;
          media_images: string[] | null;
          name: string;
          past_events: Json | null;
          products: Json | null;
          profile_image: string | null;
          services: Json | null;
          social_links: Json | null;
          streaming_stats: Json | null;
          testimonials: Json | null;
          type: string;
          updated_at: string | null;
          user_id: string;
        };
        Insert: {
          banner_image?: string | null;
          color_hex?: string | null;
          contact_info?: Json | null;
          created_at?: string | null;
          description?: string | null;
          id?: string;
          media_images?: string[] | null;
          name: string;
          past_events?: Json | null;
          products?: Json | null;
          profile_image?: string | null;
          services?: Json | null;
          social_links?: Json | null;
          streaming_stats?: Json | null;
          testimonials?: Json | null;
          type?: string;
          updated_at?: string | null;
          user_id: string;
        };
        Update: {
          banner_image?: string | null;
          color_hex?: string | null;
          contact_info?: Json | null;
          created_at?: string | null;
          description?: string | null;
          id?: string;
          media_images?: string[] | null;
          name?: string;
          past_events?: Json | null;
          products?: Json | null;
          profile_image?: string | null;
          services?: Json | null;
          social_links?: Json | null;
          streaming_stats?: Json | null;
          testimonials?: Json | null;
          type?: string;
          updated_at?: string | null;
          user_id?: string;
        };
        Relationships: [];
      };
      event_plan_documents: {
        Row: {
          created_at: string | null;
          description: string | null;
          event_plan_id: string;
          id: string;
          img_url: string | null;
          title: string | null;
          updated_at: string | null;
          url: string;
        };
        Insert: {
          created_at?: string | null;
          description?: string | null;
          event_plan_id: string;
          id?: string;
          img_url?: string | null;
          title?: string | null;
          updated_at?: string | null;
          url: string;
        };
        Update: {
          created_at?: string | null;
          description?: string | null;
          event_plan_id?: string;
          id?: string;
          img_url?: string | null;
          title?: string | null;
          updated_at?: string | null;
          url?: string;
        };
        Relationships: [
          {
            foreignKeyName: "event_plan_documents_event_plan_id_fkey";
            columns: ["event_plan_id"];
            isOneToOne: false;
            referencedRelation: "event_plans";
            referencedColumns: ["id"];
          },
        ];
      };
      event_plan_expenses: {
        Row: {
          amount: number;
          category: string | null;
          created_at: string | null;
          date: string;
          event_plan_id: string;
          id: string;
          is_expense: boolean;
          line_item: string;
          notes: string | null;
          to_whom: string | null;
          updated_at: string | null;
        };
        Insert: {
          amount: number;
          category?: string | null;
          created_at?: string | null;
          date: string;
          event_plan_id: string;
          id?: string;
          is_expense: boolean;
          line_item: string;
          notes?: string | null;
          to_whom?: string | null;
          updated_at?: string | null;
        };
        Update: {
          amount?: number;
          category?: string | null;
          created_at?: string | null;
          date?: string;
          event_plan_id?: string;
          id?: string;
          is_expense?: boolean;
          line_item?: string;
          notes?: string | null;
          to_whom?: string | null;
          updated_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "event_plan_expenses_event_plan_id_fkey";
            columns: ["event_plan_id"];
            isOneToOne: false;
            referencedRelation: "event_plans";
            referencedColumns: ["id"];
          },
        ];
      };
      event_plan_links: {
        Row: {
          created_at: string | null;
          description: string | null;
          event_plan_id: string;
          id: string;
          img_url: string | null;
          title: string | null;
          updated_at: string | null;
          url: string;
        };
        Insert: {
          created_at?: string | null;
          description?: string | null;
          event_plan_id: string;
          id?: string;
          img_url?: string | null;
          title?: string | null;
          updated_at?: string | null;
          url: string;
        };
        Update: {
          created_at?: string | null;
          description?: string | null;
          event_plan_id?: string;
          id?: string;
          img_url?: string | null;
          title?: string | null;
          updated_at?: string | null;
          url?: string;
        };
        Relationships: [
          {
            foreignKeyName: "event_plan_links_event_plan_id_fkey";
            columns: ["event_plan_id"];
            isOneToOne: false;
            referencedRelation: "event_plans";
            referencedColumns: ["id"];
          },
        ];
      };
      event_plan_note_signals: {
        Row: {
          created_at: string | null;
          id: string;
          note_id: string;
          sender_id: string;
          signal: Json;
        };
        Insert: {
          created_at?: string | null;
          id?: string;
          note_id: string;
          sender_id: string;
          signal: Json;
        };
        Update: {
          created_at?: string | null;
          id?: string;
          note_id?: string;
          sender_id?: string;
          signal?: Json;
        };
        Relationships: [
          {
            foreignKeyName: "event_plan_note_signals_note_id_fkey";
            columns: ["note_id"];
            isOneToOne: false;
            referencedRelation: "event_plan_notes";
            referencedColumns: ["id"];
          },
        ];
      };
      event_plan_notes: {
        Row: {
          content: Json | null;
          created_at: string;
          edit_link: string | null;
          event_plan_id: string;
          id: string;
          title: string | null;
          view_link: string | null;
        };
        Insert: {
          content?: Json | null;
          created_at?: string;
          edit_link?: string | null;
          event_plan_id: string;
          id?: string;
          title?: string | null;
          view_link?: string | null;
        };
        Update: {
          content?: Json | null;
          created_at?: string;
          edit_link?: string | null;
          event_plan_id?: string;
          id?: string;
          title?: string | null;
          view_link?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "event_plan_notes_event_plan_id_fkey";
            columns: ["event_plan_id"];
            isOneToOne: false;
            referencedRelation: "event_plans";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "fk_event_plan_notes_event_plan";
            columns: ["event_plan_id"];
            isOneToOne: false;
            referencedRelation: "event_plans";
            referencedColumns: ["id"];
          },
        ];
      };
      event_plans: {
        Row: {
          budget: string | null;
          completed: boolean | null;
          cover_photo_url: string | null;
          created_at: string | null;
          date: string | null;
          description: string | null;
          drive_id: string | null;
          id: string;
          team_id: string | null;
          title: string;
          updated_at: string | null;
        };
        Insert: {
          budget?: string | null;
          completed?: boolean | null;
          cover_photo_url?: string | null;
          created_at?: string | null;
          date?: string | null;
          description?: string | null;
          drive_id?: string | null;
          id?: string;
          team_id?: string | null;
          title: string;
          updated_at?: string | null;
        };
        Update: {
          budget?: string | null;
          completed?: boolean | null;
          cover_photo_url?: string | null;
          created_at?: string | null;
          date?: string | null;
          description?: string | null;
          drive_id?: string | null;
          id?: string;
          team_id?: string | null;
          title?: string;
          updated_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "event_plans_team_id_fkey";
            columns: ["team_id"];
            isOneToOne: false;
            referencedRelation: "teams";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "fk_event_plans_team";
            columns: ["team_id"];
            isOneToOne: false;
            referencedRelation: "teams";
            referencedColumns: ["id"];
          },
        ];
      };
      events: {
        Row: {
          age_warning: string | null;
          artist_instagram: string | null;
          artist_name: string;
          artist_soundcloud: string | null;
          artist_spotify: string | null;
          artist_youtube: string | null;
          created_at: string | null;
          currency: string | null;
          date: string;
          description: string | null;
          end_date: string | null;
          id: string;
          image_url: string | null;
          is_visible: boolean | null;
          line_up: Json[] | null;
          organizer_id: string | null;
          quantity_available: number;
          sales_ended: boolean | null;
          sounds: Json[] | null;
          stripe_link: string | null;
          stripe_payment_link: string | null;
          team_id: string;
          ticket_price: number | null;
          ticket_sale_notes: string | null;
          time: string;
          title: string;
          updated_at: string | null;
          url_slug: string | null;
          venue: string;
          venue_location: string | null;
          youtube_video: string | null;
        };
        Insert: {
          age_warning?: string | null;
          artist_instagram?: string | null;
          artist_name: string;
          artist_soundcloud?: string | null;
          artist_spotify?: string | null;
          artist_youtube?: string | null;
          created_at?: string | null;
          currency?: string | null;
          date: string;
          description?: string | null;
          end_date?: string | null;
          id?: string;
          image_url?: string | null;
          is_visible?: boolean | null;
          line_up?: Json[] | null;
          organizer_id?: string | null;
          quantity_available: number;
          sales_ended?: boolean | null;
          sounds?: Json[] | null;
          stripe_link?: string | null;
          stripe_payment_link?: string | null;
          team_id: string;
          ticket_price?: number | null;
          ticket_sale_notes?: string | null;
          time: string;
          title: string;
          updated_at?: string | null;
          url_slug?: string | null;
          venue: string;
          venue_location?: string | null;
          youtube_video?: string | null;
        };
        Update: {
          age_warning?: string | null;
          artist_instagram?: string | null;
          artist_name?: string;
          artist_soundcloud?: string | null;
          artist_spotify?: string | null;
          artist_youtube?: string | null;
          created_at?: string | null;
          currency?: string | null;
          date?: string;
          description?: string | null;
          end_date?: string | null;
          id?: string;
          image_url?: string | null;
          is_visible?: boolean | null;
          line_up?: Json[] | null;
          organizer_id?: string | null;
          quantity_available?: number;
          sales_ended?: boolean | null;
          sounds?: Json[] | null;
          stripe_link?: string | null;
          stripe_payment_link?: string | null;
          team_id?: string;
          ticket_price?: number | null;
          ticket_sale_notes?: string | null;
          time?: string;
          title?: string;
          updated_at?: string | null;
          url_slug?: string | null;
          venue?: string;
          venue_location?: string | null;
          youtube_video?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "events_team_id_fkey";
            columns: ["team_id"];
            isOneToOne: false;
            referencedRelation: "teams";
            referencedColumns: ["id"];
          },
        ];
      };
      google: {
        Row: {
          access_token: string;
          expires_at: string;
          refresh_token: string | null;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          access_token: string;
          expires_at: string;
          refresh_token?: string | null;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          access_token?: string;
          expires_at?: string;
          refresh_token?: string | null;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      messages: {
        Row: {
          chat_id: string;
          content: string;
          created_at: string | null;
          id: string;
          user_id: string;
        };
        Insert: {
          chat_id: string;
          content: string;
          created_at?: string | null;
          id?: string;
          user_id: string;
        };
        Update: {
          chat_id?: string;
          content?: string;
          created_at?: string | null;
          id?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "messages_chat_id_fkey";
            columns: ["chat_id"];
            isOneToOne: false;
            referencedRelation: "chats";
            referencedColumns: ["id"];
          },
        ];
      };
      moodboard_files: {
        Row: {
          file_key: string;
          id: string;
          moodboard_id: string;
          original_name: string;
          type: string;
          uploaded_at: string | null;
          url: string;
        };
        Insert: {
          file_key: string;
          id?: string;
          moodboard_id: string;
          original_name: string;
          type: string;
          uploaded_at?: string | null;
          url: string;
        };
        Update: {
          file_key?: string;
          id?: string;
          moodboard_id?: string;
          original_name?: string;
          type?: string;
          uploaded_at?: string | null;
          url?: string;
        };
        Relationships: [
          {
            foreignKeyName: "moodboard_files_moodboard_id_fkey";
            columns: ["moodboard_id"];
            isOneToOne: false;
            referencedRelation: "moodboards";
            referencedColumns: ["id"];
          },
        ];
      };
      moodboards: {
        Row: {
          created_at: string | null;
          created_by: string;
          description: string | null;
          id: string;
          preview_file_key: string | null;
          team_id: string;
          title: string | null;
        };
        Insert: {
          created_at?: string | null;
          created_by: string;
          description?: string | null;
          id?: string;
          preview_file_key?: string | null;
          team_id: string;
          title?: string | null;
        };
        Update: {
          created_at?: string | null;
          created_by?: string;
          description?: string | null;
          id?: string;
          preview_file_key?: string | null;
          team_id?: string;
          title?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "moodboards_team_id_fkey";
            columns: ["team_id"];
            isOneToOne: false;
            referencedRelation: "teams";
            referencedColumns: ["id"];
          },
        ];
      };
      notifications: {
        Row: {
          created_at: string;
          id: string;
          message: string;
          payload: Json | null;
          read: boolean;
          title: string;
          type: Database["public"]["Enums"]["notification_type"];
          user_id: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          message: string;
          payload?: Json | null;
          read?: boolean;
          title: string;
          type: Database["public"]["Enums"]["notification_type"];
          user_id: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          message?: string;
          payload?: Json | null;
          read?: boolean;
          title?: string;
          type?: Database["public"]["Enums"]["notification_type"];
          user_id?: string;
        };
        Relationships: [];
      };
      platform_wallets: {
        Row: {
          created_at: string | null;
          description: string | null;
          encrypted_private_key: string;
          id: string;
          solana_address: string;
          updated_at: string | null;
          wallet_type: string;
        };
        Insert: {
          created_at?: string | null;
          description?: string | null;
          encrypted_private_key: string;
          id?: string;
          solana_address: string;
          updated_at?: string | null;
          wallet_type: string;
        };
        Update: {
          created_at?: string | null;
          description?: string | null;
          encrypted_private_key?: string;
          id?: string;
          solana_address?: string;
          updated_at?: string | null;
          wallet_type?: string;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          avatar_url: string | null;
          bio: string | null;
          company_name: string | null;
          created_at: string;
          email: string | null;
          first_name: string | null;
          id: string;
          instagram_handle: string | null;
          job_title: string | null;
          last_name: string | null;
          location: string | null;
          onboarded: boolean | null;
          phone_number: string | null;
          updated_at: string;
          welcome_email_sent: boolean | null;
          username: string;
        };
        Insert: {
          avatar_url?: string | null;
          bio?: string | null;
          company_name?: string | null;
          created_at?: string;
          email?: string | null;
          first_name?: string | null;
          id: string;
          instagram_handle?: string | null;
          job_title?: string | null;
          last_name?: string | null;
          location?: string | null;
          onboarded?: boolean | null;
          phone_number?: string | null;
          updated_at?: string;
          welcome_email_sent?: boolean | null;
          username?: string;
        };
        Update: {
          avatar_url?: string | null;
          bio?: string | null;
          company_name?: string | null;
          created_at?: string;
          email?: string | null;
          first_name?: string | null;
          id?: string;
          instagram_handle?: string | null;
          job_title?: string | null;
          last_name?: string | null;
          location?: string | null;
          onboarded?: boolean | null;
          phone_number?: string | null;
          updated_at?: string;
          welcome_email_sent?: boolean | null;
          username?: string;
        };
        Relationships: [];
      };
      tasks: {
        Row: {
          assignee_id: string | null;
          created_at: string | null;
          description: string | null;
          display_order: number | null;
          due_date: string | null;
          id: string;
          status: Database["public"]["Enums"]["task_status"] | null;
          team_id: string | null;
          title: string;
        };
        Insert: {
          assignee_id?: string | null;
          created_at?: string | null;
          description?: string | null;
          display_order?: number | null;
          due_date?: string | null;
          id?: string;
          status?: Database["public"]["Enums"]["task_status"] | null;
          team_id?: string | null;
          title: string;
        };
        Update: {
          assignee_id?: string | null;
          created_at?: string | null;
          description?: string | null;
          display_order?: number | null;
          due_date?: string | null;
          id?: string;
          status?: Database["public"]["Enums"]["task_status"] | null;
          team_id?: string | null;
          title?: string;
        };
        Relationships: [
          {
            foreignKeyName: "fk_tasks_team";
            columns: ["team_id"];
            isOneToOne: false;
            referencedRelation: "teams";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "tasks_assignee_id_fkey";
            columns: ["assignee_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "tasks_team_id_fkey";
            columns: ["team_id"];
            isOneToOne: false;
            referencedRelation: "teams";
            referencedColumns: ["id"];
          },
        ];
      };
      team_members: {
        Row: {
          assigned_at: string | null;
          email: string;
          role: Database["public"]["Enums"]["team_member_role"];
          team_id: string;
        };
        Insert: {
          assigned_at?: string | null;
          email: string;
          role: Database["public"]["Enums"]["team_member_role"];
          team_id: string;
        };
        Update: {
          assigned_at?: string | null;
          email?: string;
          role?: Database["public"]["Enums"]["team_member_role"];
          team_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "team_members_team_id_fkey";
            columns: ["team_id"];
            isOneToOne: false;
            referencedRelation: "teams";
            referencedColumns: ["id"];
          },
        ];
      };
      teams: {
        Row: {
          created_at: string | null;
          email_domain_whitelist: string[] | null;
          id: string;
          name: string;
        };
        Insert: {
          created_at?: string | null;
          email_domain_whitelist?: string[] | null;
          id?: string;
          name: string;
        };
        Update: {
          created_at?: string | null;
          email_domain_whitelist?: string[] | null;
          id?: string;
          name?: string;
        };
        Relationships: [];
      };
      user_wallets: {
        Row: {
          created_at: string | null;
          encrypted_private_key: string;
          id: string;
          solana_address: string;
          updated_at: string | null;
          user_id: string;
        };
        Insert: {
          created_at?: string | null;
          encrypted_private_key: string;
          id?: string;
          solana_address: string;
          updated_at?: string | null;
          user_id: string;
        };
        Update: {
          created_at?: string | null;
          encrypted_private_key?: string;
          id?: string;
          solana_address?: string;
          updated_at?: string | null;
          user_id?: string;
        };
        Relationships: [];
      };
      users: {
        Row: {
          access_token: string | null;
          created_at: string | null;
          deleted_at: string | null;
          email: string | null;
          email_monitoring: boolean | null;
          google_id: string | null;
          id: string;
          last_login_at: string | null;
          refresh_token: string | null;
          role_id: string | null;
          settings: string | null;
        };
        Insert: {
          access_token?: string | null;
          created_at?: string | null;
          deleted_at?: string | null;
          email?: string | null;
          email_monitoring?: boolean | null;
          google_id?: string | null;
          id?: string;
          last_login_at?: string | null;
          refresh_token?: string | null;
          role_id?: string | null;
          settings?: string | null;
        };
        Update: {
          access_token?: string | null;
          created_at?: string | null;
          deleted_at?: string | null;
          email?: string | null;
          email_monitoring?: boolean | null;
          google_id?: string | null;
          id?: string;
          last_login_at?: string | null;
          refresh_token?: string | null;
          role_id?: string | null;
          settings?: string | null;
        };
        Relationships: [];
      };
      waitlist: {
        Row: {
          additional_comments: string | null;
          company_name: string;
          company_size: string;
          created_at: string | null;
          email: string;
          how_did_you_hear_about_us: string | null;
          id: number;
          interested_features: string | null;
          job_title: string | null;
          location: string | null;
          name: string;
          subscribe_to_newsletter: boolean | null;
          updated_at: string | null;
        };
        Insert: {
          additional_comments?: string | null;
          company_name: string;
          company_size: string;
          created_at?: string | null;
          email: string;
          how_did_you_hear_about_us?: string | null;
          id?: number;
          interested_features?: string | null;
          job_title?: string | null;
          location?: string | null;
          name: string;
          subscribe_to_newsletter?: boolean | null;
          updated_at?: string | null;
        };
        Update: {
          additional_comments?: string | null;
          company_name?: string;
          company_size?: string;
          created_at?: string | null;
          email?: string;
          how_did_you_hear_about_us?: string | null;
          id?: number;
          interested_features?: string | null;
          job_title?: string | null;
          location?: string | null;
          name?: string;
          subscribe_to_newsletter?: boolean | null;
          updated_at?: string | null;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      generate_default_username: {
        Args: {
          first_name: string;
          last_name: string;
        };
        Returns: string;
      };
      get_moodboards_with_previews: {
        Args: {
          p_team_id: string;
        };
        Returns: {
          id: string;
          name: string;
          team_id: string;
          created_by: string;
          created_at: string;
          updated_at: string;
          preview_images: Json;
        }[];
      };
    };
    Enums: {
      contract_status:
        | "template_global"
        | "template_team"
        | "draft"
        | "sent"
        | "signed";
      notification_type: "task_assigned" | "message_received" | "mention";
      task_status: "todo" | "in_progress" | "done" | "not_doing";
      team_member_role: "admin" | "member" | "contractor";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type PublicSchema = Database[Extract<keyof Database, "public">];

export type Tables<
  PublicTableNameOrOptions extends
    | keyof (PublicSchema["Tables"] & PublicSchema["Views"])
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
      Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : PublicTableNameOrOptions extends keyof (PublicSchema["Tables"] &
        PublicSchema["Views"])
    ? (PublicSchema["Tables"] &
        PublicSchema["Views"])[PublicTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  PublicEnumNameOrOptions extends
    | keyof PublicSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = PublicEnumNameOrOptions extends { schema: keyof Database }
  ? Database[PublicEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : PublicEnumNameOrOptions extends keyof PublicSchema["Enums"]
    ? PublicSchema["Enums"][PublicEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof PublicSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database;
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof PublicSchema["CompositeTypes"]
    ? PublicSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;
