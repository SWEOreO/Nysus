'use server'

import { createClient } from "@/utils/supabase/server";

/**
 * Fetches published EPKs with optional search filtering
 * @param query Optional search query to filter EPKs
 * @param page Page number for pagination
 * @param limit Number of items per page
 * @returns Array of EPK data with creator usernames
 */
export async function fetchEPKs(query = "", page = 1, limit = 12) {
  try {
    const supabase = await createClient();
    const offset = (page - 1) * limit;
    
    // Create a base query
    let supabaseQuery = supabase
      .from('epks')
      .select('*, profiles!inner(*)', { count: 'exact' });
    
    // Add search filter if query is provided
    if (query) {
      const searchTerm = `%${query}%`;
      supabaseQuery = supabaseQuery
        .or(`name.ilike.${searchTerm},description.ilike.${searchTerm}`)
        .filter('profiles.username', 'ilike', searchTerm);
    }
    
    // Add pagination
    const { data, error, count } = await supabaseQuery
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    console.log(data);
    if (error) throw error;

    return { 
      success: true, 
      data: {
        items: data || [],
        totalCount: count || 0
      }
    };
  } catch (error) {
    console.error('Error fetching EPKs:', error);
    return { 
      success: false, 
      error: 'Failed to fetch EPKs' 
    };
  }
} 