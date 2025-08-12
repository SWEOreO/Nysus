export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      event_plan_notes: {
        Row: {
          content: Json | null
          created_at: string
          event_plan_id: string | null
          id: string
          title: string | null
        }
      }
    }
  }
}