// // services/signatureService.ts
// import { supabase } from '../lib/supabase';
// import DocuSign from 'docusign-esign';
// import { ethers } from 'ethers';

// // DocuSign configuration
// const docusignConfig = {
//   integrationKey: process.env.DOCUSIGN_INTEGRATION_KEY,
//   apiBasePath: process.env.DOCUSIGN_BASE_PATH,
//   accountId: process.env.DOCUSIGN_ACCOUNT_ID,
//   userId: process.env.DOCUSIGN_USER_ID,
//   privateKey: process.env.DOCUSIGN_PRIVATE_KEY
// };

// export const signatureService = {
//   // DocuSign integration
//   async createDocuSignEnvelope(contractId: string, signers: Array<{ email: string, name: string, role: string }>, documentBase64: string) {
//     try {
//       // Initialize DocuSign API client
//       const dsApiClient = new DocuSign.ApiClient();
//       dsApiClient.setBasePath(docusignConfig.apiBasePath);

//       // Create JWT token for authentication
//       const jwtToken = await dsApiClient.requestJWTUserToken(
//         docusignConfig.integrationKey,
//         docusignConfig.userId,
//         'signature impersonation',
//         docusignConfig.privateKey,
//         3600
//       );

//       // Set access token
//       dsApiClient.addDefaultHeader('Authorization', `Bearer ${jwtToken.body.access_token}`);

//       // Create envelope definition
//       const envelopeDefinition = new DocuSign.EnvelopeDefinition();
//       envelopeDefinition.emailSubject = 'Please sign this contract';

//       // Add document
//       const document = new DocuSign.Document();
//       document.documentBase64 = documentBase64;
//       document.name = 'Contract';
//       document.fileExtension = 'pdf';
//       document.documentId = '1';
//       envelopeDefinition.documents = [document];

//       // Add recipients
//       const recipients = new DocuSign.Recipients();
//       recipients.signers = signers.map((signer, index) => {
//         const docuSignSigner = new DocuSign.Signer();
//         docuSignSigner.email = signer.email;
//         docuSignSigner.name = signer.name;
//         docuSignSigner.recipientId = (index + 1).toString();
//         docuSignSigner.routingOrder = (index + 1).toString();

//         // Add signature tab
//         const signHere = new DocuSign.SignHere();
//         signHere.documentId = '1';
//         signHere.pageNumber = '1';
//         signHere.recipientId = (index + 1).toString();
//         signHere.tabLabel = 'SignHereTab';
//         signHere.xPosition = '200';
//         signHere.yPosition = `${200 + (index * 100)}`;

//         docuSignSigner.tabs = new DocuSign.Tabs();
//         docuSignSigner.tabs.signHereTabs = [signHere];

//         return docuSignSigner;
//       });

//       envelopeDefinition.recipients = recipients;
//       envelopeDefinition.status = 'sent';

//       // Create envelope
//       const envelopesApi = new DocuSign.EnvelopesApi(dsApiClient);
//       const envelope = await envelopesApi.createEnvelope(docusignConfig.accountId, { envelopeDefinition });

//       // Update contract with envelope ID
//       await supabase
//         .from('contracts')
//         .update({
//           signature_data: {
//             docusign_envelope_id: envelope.envelopeId,
//             status: 'sent',
//             signers: signers
//           },
//           status: 'pending'
//         })
//         .eq('id', contractId);

//       // Add to contract history
//       await supabase
//         .from('contract_history')
//         .insert({
//           contract_id: contractId,
//           action: 'signature_requested',
//           data: {
//             docusign_envelope_id: envelope.envelopeId,
//             signers: signers
//           }
//         });

//       return envelope;
//     } catch (error) {
//       console.error('DocuSign error:', error);
//       throw error;
//     }
//   },

//   // Web3 signature integration
//   async createWeb3Signature(contractId: string, contractHash: string, signature: string, signerAddress: string) {
//     try {
//       // Verify signature
//       const recoveredAddress = ethers.utils.verifyMessage(contractHash, signature);

//       if (recoveredAddress.toLowerCase() !== signerAddress.toLowerCase()) {
//         throw new Error('Invalid signature');
//       }

//       // Get contract
//       const { data: contract, error } = await supabase
//         .from('contracts')
//         .select('*')
//         .eq('id', contractId)
//         .single();

//       if (error) throw error;

//       // Update signature data
//       const signatureData = contract.signature_data || {};
//       const signatures = signatureData.web3_signatures || [];

//       signatures.push({
//         signer_address: signerAddress,
//         signature: signature,
//         timestamp: new Date().toISOString()
//       });

//       // Update contract
//       await supabase
//         .from('contracts')
//         .update({
//           signature_data: {
//             ...signatureData,
//             web3_signatures: signatures
//           },
//           status: signatures.length >= 2 ? 'signed' : 'pending'
//         })
//         .eq('id', contractId);

//       // Add to contract history
//       await supabase
//         .from('contract_history')
//         .insert({
//           contract_id: contractId,
//           action: 'web3_signature_added',
//           data: {
//             signer_address: signerAddress,
//             timestamp: new Date().toISOString()
//           }
//         });

//       return { success: true };
//     } catch (error) {
//       console.error('Web3 signature error:', error);
//       throw error;
//     }
//   },

//   // Check signature status
//   async checkSignatureStatus(contractId: string) {
//     try {
//       const { data: contract, error } = await supabase
//         .from('contracts')
//         .select('*')
//         .eq('id', contractId)
//         .single();

//       if (error) throw error;

//       const signatureData = contract.signature_data || {};

//       // Check DocuSign status if available
//       if (signatureData.docusign_envelope_id) {
//         // Initialize DocuSign API client
//         const dsApiClient = new DocuSign.ApiClient();
//         dsApiClient.setBasePath(docusignConfig.apiBasePath);

//         // Create JWT token for authentication
//         const jwtToken = await dsApiClient.requestJWTUserToken(
//           docusignConfig.integrationKey,
//           docusignConfig.userId,
//           'signature impersonation',
//           docusignConfig.privateKey,
//           3600
//         );

//         // Set access token
//         dsApiClient.addDefaultHeader('Authorization', `Bearer ${jwtToken.body.access_token}`);

//         // Get envelope status
//         const envelopesApi = new DocuSign.EnvelopesApi(dsApiClient);
//         const envelope = await envelopesApi.getEnvelope(
//           docusignConfig.accountId,
//           signatureData.docusign_envelope_id
//         );

//         // Update contract status if all signatures are completed
//         if (envelope.status === 'completed') {
//           await supabase
//             .from('contracts')
//             .update({
//               status: 'signed',
//               signature_data: {
//                 ...signatureData,
//                 status: 'completed',
//                 completed_at: new Date().toISOString()
//               }
//             })
//             .eq('id', contractId);

//           // Add to contract history
//           await supabase
//             .from('contract_history')
//             .insert({
//               contract_id: contractId,
//               action: 'signatures_completed',
//               data: {
//                 completed_at: new Date().toISOString()
//               }
//             });
//         }

//         return {
//           status: envelope.status,
//           signers: envelope.recipients.signers.map((signer: any) => ({
//             email: signer.email,
//             name: signer.name,
//             status: signer.status,
//             signed_at: signer.signedDateTime
//           }))
//         };
//       }

//       // Return Web3 signature status if available
//       if (signatureData.web3_signatures) {
//         return {
//           status: signatureData.web3_signatures.length >= 2 ? 'completed' : 'pending',
//           signers: signatureData.web3_signatures.map((sig: any) => ({
//             address: sig.signer_address,
//             signed_at: sig.timestamp
//           }))
//         };
//       }

//       return { status: 'not_started' };
//     } catch (error) {
//       console.error('Error checking signature status:', error);
//       throw error;
//     }
//   }
// };
