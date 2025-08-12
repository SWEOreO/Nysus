// // pages/api/contracts/index.ts
// import type { NextApiRequest, NextApiResponse } from 'next';
// import { getServiceSupabase } from '../../../lib/supabase';
// import { templateService } from '../../../services/templateService';

// export default async function handler(req: NextApiRequest, res: NextApiResponse) {
//   const supabase = getServiceSupabase();

//   // Get user from session
//   const { user } = await supabase.auth.getUser();
//   if (!user) {
//     return res.status(401).json({ error: 'Unauthorized' });
//   }

//   if (req.method === 'GET') {
//     try {
//       const { data, error } = await supabase
//         .from('contracts')
//         .select(`
//           *,
//           creator:creator_id(email, first_name, last_name),
//           artist:artist_id(email, first_name, last_name),
//           venue:venue_id(email, first_name, last_name),
//           template:template_id(name)
//         `)
//         .order('created_at', { ascending: false });

//       if (error) throw error;
//       return res.status(200).json(data);
//     } catch (error: any) {
//       return res.status(500).json({ error: error.message });
//     }
//   }

//   if (req.method === 'POST') {
//     try {
//       const { template_id, artist_id, venue_id, event_name, event_date, input_data } = req.body;

//       // Populate template with input data
//       const populatedContent = await templateService.populateTemplate(template_id, input_data);

//       // Create contract
//       const { data, error } = await supabase
//         .from('contracts')
//         .insert({
//           template_id,
//           creator_id: user.id,
//           artist_id,
//           venue_id,
//           event_name,
//           event_date,
//           status: 'draft',
//           content: populatedContent
//         })
//         .select()
//         .single();

//       if (error) throw error;

//       // Add to contract history
//       await supabase
//         .from('contract_history')
//         .insert({
//           contract_id: data.id,
//           action: 'created',
//           performed_by: user.id,
//           data: { input_data }
//         });

//       return res.status(201).json(data);
//     } catch (error: any) {
//       return res.status(500).json({ error: error.message });
//     }
//   }

//   return res.status(405).json({ error: 'Method not allowed' });
// }
