'use server'

import { createClient } from '@/utils/supabase/server'
import { EventLink } from '@/types'

export async function fetchEventLinks(eventId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from("event_plan_links")
    .select("*")
    .eq("event_plan_id", eventId)
    
  if (error) throw error
  return data as EventLink[]
}

export async function fetchEventDocuments(eventId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from("event_plan_documents")
    .select("*")
    .eq("event_plan_id", eventId)
    
  if (error) throw error
  return data as EventLink[]
}

export async function fetchEventExpenses(eventId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from("event_plan_expenses")
    .select("*")
    .eq("event_plan_id", eventId)
    
  if (error) throw error
  return data.map((expense) => ({
    id: expense.id,
    lineItem: expense.line_item,
    expense: expense.amount,
    isExpense: expense.is_expense,
    toWhom: expense.to_whom,
    date: expense.date,
    notes: expense.notes,
  }))
}