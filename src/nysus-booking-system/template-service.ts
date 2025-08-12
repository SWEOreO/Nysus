// // services/templateService.ts
// import { supabase } from '../lib/supabase';
// import { Database } from '../types/supabase';

// type ContractTemplate = Database['public']['Tables']['contract_templates']['Row'];
// type Clause = Database['public']['Tables']['clauses']['Row'];

// export const templateService = {
//   async getTemplates() {
//     const { data, error } = await supabase
//       .from('contract_templates')
//       .select('*')
//       .eq('is_active', true)
//       .order('name');

//     if (error) throw error;
//     return data;
//   },

//   async getTemplateById(id: string) {
//     const { data, error } = await supabase
//       .from('contract_templates')
//       .select(`
//         *,
//         template_clauses(
//           *,
//           clauses(*)
//         )
//       `)
//       .eq('id', id)
//       .single();

//     if (error) throw error;
//     return data;
//   },

//   async createTemplate(template: Omit<ContractTemplate, 'id' | 'created_at' | 'updated_at'>) {
//     const { data, error } = await supabase
//       .from('contract_templates')
//       .insert(template)
//       .select()
//       .single();

//     if (error) throw error;
//     return data;
//   },

//   async updateTemplate(id: string, updates: Partial<ContractTemplate>) {
//     const { data, error } = await supabase
//       .from('contract_templates')
//       .update({
//         ...updates,
//         updated_at: new Date().toISOString()
//       })
//       .eq('id', id)
//       .select()
//       .single();

//     if (error) throw error;
//     return data;
//   },

//   async addClauseToTemplate(templateId: string, clauseId: string, isDefault: boolean, orderIndex: number) {
//     const { data, error } = await supabase
//       .from('template_clauses')
//       .insert({
//         template_id: templateId,
//         clause_id: clauseId,
//         is_default: isDefault,
//         order_index: orderIndex
//       })
//       .select()
//       .single();

//     if (error) throw error;
//     return data;
//   },

//   async populateTemplate(templateId: string, inputData: Record<string, any>) {
//     // Get template with clauses
//     const template = await this.getTemplateById(templateId);
//     if (!template) throw new Error('Template not found');

//     // Get template content
//     const templateContent = template.content as any;

//     // Create a deep copy of the template content
//     const populatedContent = JSON.parse(JSON.stringify(templateContent));

//     // Replace placeholders with actual data
//     const replacePlaceholders = (obj: any) => {
//       if (typeof obj === 'string') {
//         return obj.replace(/\{\{([^}]+)\}\}/g, (match, key) => {
//           const trimmedKey = key.trim();
//           return inputData[trimmedKey] !== undefined ? inputData[trimmedKey] : match;
//         });
//       } else if (Array.isArray(obj)) {
//         return obj.map(item => replacePlaceholders(item));
//       } else if (obj !== null && typeof obj === 'object') {
//         const result: Record<string, any> = {};
//         for (const key in obj) {
//           result[key] = replacePlaceholders(obj[key]);
//         }
//         return result;
//       }
//       return obj;
//     };

//     return replacePlaceholders(populatedContent);
//   }
// };
