// // components/ContractBuilder/ContractBuilder.tsx
// import React, { useState, useEffect } from 'react';
// import { useForm, FormProvider } from 'react-hook-form';
// import { yupResolver } from '@hookform/resolvers/yup';
// import * as yup from 'yup';
// import styled from 'styled-components';
// import { useRouter } from 'next/router';
// import { supabase } from '../../lib/supabase';
// import TemplateSelector from './TemplateSelector';
// import EventDetailsForm from './EventDetailsForm';
// import ParticipantsForm from './ParticipantsForm';
// import ClauseSelector from './ClauseSelector';
// import ContractPreview from './ContractPreview';
// import { Button, Stepper, Step, StepLabel } from '../ui';

// const schema = yup.object().shape({
//   template_id: yup.string().required('Template is required'),
//   event_name: yup.string().required('Event name is required'),
//   event_date: yup.string().required('Event date is required'),
//   artist_id: yup.string().required('Artist is required'),
//   venue_id: yup.string().required('Venue is required'),
//   // Additional validation rules
// });

// const steps = ['Select Template', 'Event Details', 'Participants', 'Customize Clauses', 'Review & Create'];

// const ContractBuilderContainer = styled.div`
//   max-width: 1200px;
//   margin: 0 auto;
//   padding: 2rem;
// `;

// const StepContainer = styled.div`
//   margin-top: 2rem;
// `;

// const ButtonContainer = styled.div`
//   display: flex;
//   justify-content: space-between;
//   margin-top: 2rem;
// `;

// export default function ContractBuilder() {
//   const [activeStep, setActiveStep] = useState(0);
//   const [template, setTemplate] = useState<any>(null);
//   const [selectedClauses, setSelectedClauses] = useState<string[]>([]);
//   const [preview, setPreview] = useState<any>(null);
//   const router = useRouter();

//   const methods = useForm({
//     resolver: yupResolver(schema),
//     defaultValues: {
//       template_id: '',
//       event_name: '',
//       event_date: '',
//       artist_id: '',
//       venue_id: '',
//       // Additional form fields
//     }
//   });

//   const { handleSubmit, watch, formState: { errors } } = methods;
//   const templateId = watch('template_id');

//   useEffect(() => {
//     if (templateId) {
//       fetchTemplate(templateId);
//     }
//   }, [templateId]);

//   const fetchTemplate = async (id: string) => {
//     try {
//       const { data, error } = await supabase
//         .from('contract_templates')
//         .select(`
//           *,
//           template_clauses(
//             *,
//             clauses(*)
//           )
//         `)
//         .eq('id', id)
//         .single();

//       if (error) throw error;
//       setTemplate(data);

//       // Set default clauses
//       const defaultClauses = data.template_clauses
//         .filter((tc: any) => tc.is_default)
//         .map((tc: any) => tc.clause_id);

//       setSelectedClauses(defaultClauses);
//     } catch (error) {
//       console.error('Error fetching template:', error);
//     }
//   };

//   const generatePreview = async () => {
//     const formData = methods.getValues();

//     try {
//       const response = await fetch('/api/contracts/preview', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           template_id: formData.template_id,
//           input_data: {
//             ...formData,
//             selected_clauses: selectedClauses
//           }
//         }),
//       });

//       if (!response.ok) throw new Error('Failed to generate preview');

//       const data = await response.json();
//       setPreview(data);
//     } catch (error) {
//       console.error('Error generating preview:', error);
//     }
//   };

//   const handleNext = () => {
//     if (activeStep === steps.length - 2) {
//       generatePreview();
//     }
//     setActiveStep((prevStep) => prevStep + 1);
//   };

//   const handleBack = () => {
//     setActiveStep((prevStep) => prevStep - 1);
//   };

//   const onSubmit = async (data: any) => {
//     try {
//       const response = await fetch('/api/contracts', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           ...data,
//           input_data: {
//             ...data,
//             selected_clauses: selectedClauses
//           }
//         }),
//       });

//       if (!response.ok) throw new Error('Failed to create contract');

//       const result = await response.json();
//       router.push(`/contracts/${result.id}`);
//     } catch (error) {
//       console.error('Error creating contract:', error);
//     }
//   };

//   const renderStepContent = (step: number) => {
//     switch (step) {
//       case 0:
//         return <TemplateSelector />;
//       case 1:
//         return <EventDetailsForm />;
//       case 2:
//         return <ParticipantsForm />;
//       case 3:
//         return (
//           <ClauseSelector
//             template={template}
//             selectedClauses={selectedClauses}
//             setSelectedClauses={setSelectedClauses}
//           />
//         );
//       case 4:
//         return <ContractPreview preview={preview} />;
//       default:
//         return null;
//     }
//   };

//   return (
//     <ContractBuilderContainer>
//       <Stepper activeStep={activeStep}>
//         {steps.map((label) => (
//           <Step key={label}>
//             <StepLabel>{label}</StepLabel>
//           </Step>
//         ))}
//       </Stepper>

//       <FormProvider {...methods}>
//         <form onSubmit={handleSubmit(onSubmit)}>
//           <StepContainer>
//             {renderStepContent(activeStep)}
//           </StepContainer>

//           <ButtonContainer>
//             <Button
//               disabled={activeStep === 0}
//               onClick={handleBack}
//               variant="outlined"
//             >
//               Back
//             </Button>

//             {activeStep === steps.length - 1 ? (
//               <Button type="submit" variant="contained" color="primary">
//                 Create Contract
//               </Button>
//             ) : (
//               <Button onClick={handleNext} variant="contained" color="primary">
//                 Next
//               </Button>
//             )}
//           </ButtonContainer>
//         </form>
//       </FormProvider>
//     </ContractBuilderContainer>
//   );
// }
