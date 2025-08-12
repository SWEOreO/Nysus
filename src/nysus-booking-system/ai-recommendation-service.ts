// // services/aiRecommendationService.ts
// import { OpenAI } from 'langchain/llms/openai';
// import { SupabaseVectorStore } from 'langchain/vectorstores/supabase';
// import { OpenAIEmbeddings } from 'langchain/embeddings/openai';
// import { RecursiveCharacterTextSplitter } from 'langchain/text_splitter';
// import { supabase } from './supabase-client';

// // Initialize OpenAI model
// const model = new OpenAI({
//   modelName: 'gpt-4',
//   temperature: 0.2,
//   openAIApiKey: process.env.OPENAI_API_KEY,
// });

// // Initialize embeddings
// const embeddings = new OpenAIEmbeddings({
//   openAIApiKey: process.env.OPENAI_API_KEY,
// });

// export const aiRecommendationService = {
//   // Index clauses for RAG
//   async indexClauses() {
//     try {
//       // Get all clauses
//       const { data: clauses, error } = await supabase
//         .from('clauses')
//         .select('*');

//       if (error) throw error;

//       // Prepare documents for indexing
//       const documents = clauses.map((clause) => ({
//         pageContent: clause.content,
//         metadata: {
//           id: clause.id,
//           name: clause.name,
//           category: clause.category,
//           tags: clause.tags,
//         },
//       }));

//       // Split text into chunks
//       const textSplitter = new RecursiveCharacterTextSplitter({
//         chunkSize: 1000,
//         chunkOverlap: 200,
//       });

//       const splitDocs = await textSplitter.splitDocuments(documents);

//       // Store in Supabase Vector Store
//       await SupabaseVectorStore.fromDocuments(
//         splitDocs,
//         embeddings,
//         {
//           client: supabase,
//           tableName: 'clause_embeddings',
//           queryName: 'match_clause_embeddings',
//         }
//       );

//       return { success: true, count: splitDocs.length };
//     } catch (error) {
//       console.error('Error indexing clauses:', error);
//       throw error;
//     }
//   },

//   // Get clause recommendations based on event details
//   async getClauseRecommendations(eventDetails: any) {
//     try {
//       // Create a query from event details
//       const query = `
//         Event Name: ${eventDetails.event_name}
//         Event Date: ${eventDetails.event_date}
//         Event Type: ${eventDetails.event_type || 'Not specified'}
//         Venue Type: ${eventDetails.venue_type || 'Not specified'}
//         Artist Type: ${eventDetails.artist_type || 'Not specified'}
//         Budget: ${eventDetails.budget || 'Not specified'}
//         Expected Attendance: ${eventDetails.expected_attendance || 'Not specified'}
//       `;

//       // Create vector store
//       const vectorStore = await SupabaseVectorStore.fromExistingIndex(embeddings, {
//         client: supabase,
//         tableName: 'clause_embeddings',
//         queryName: 'match_clause_embeddings',
//       });

//       // Search for similar clauses
//       const results = await vectorStore.similaritySearch(query, 5);

//       // Get unique clause IDs
//       const clauseIds = [...new Set(results.map(doc => doc.metadata.id))];

//       // Get full clause details
//       const { data: recommendedClauses, error } = await supabase
//         .from('clauses')
//         .select('*')
//         .in('id', clauseIds);

//       if (error) throw error;

//       // Generate explanation for recommendations
//       const explanation = await model.call(`
//         Based on the following event details:
//         ${query}

//         I've recommended these clauses:
//         ${recommendedClauses.map(c => `- ${c.name}: ${c.description}`).join('\n')}

//         Please explain why these clauses are relevant for this event in 2-3 sentences.
//       `);

//       return {
//         clauses: recommendedClauses,
//         explanation,
//       };
//     } catch (error) {
//       console.error('Error getting clause recommendations:', error);
//       throw error;
//     }
//   }
// };
