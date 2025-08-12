// // components/ContractDashboard/ContractDashboard.tsx
// import React, { useState, useEffect } from 'react';
// import styled from 'styled-components';
// import { useRouter } from 'next/router';
// import { supabase } from '../../lib/supabase';
// import {
//   Table,
//   TableHead,
//   TableBody,
//   TableRow,
//   TableCell,
//   Button,
//   Badge,
//   SearchInput,
//   FilterDropdown,
//   Pagination
// } from '../ui';

// const DashboardContainer = styled.div`
//   max-width: 1200px;
//   margin: 0 auto;
//   padding: 2rem;
// `;

// const Header = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   margin-bottom: 2rem;
// `;

// const Title = styled.h1`
//   font-size: 2rem;
//   margin: 0;
// `;

// const ToolbarContainer = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   margin-bottom: 1.5rem;
// `;

// const SearchContainer = styled.div`
//   width: 300px;
// `;

// const FiltersContainer = styled.div`
//   display: flex;
//   gap: 1rem;
// `;

// const StatusBadge = styled(Badge)<{ status: string }>`
//   background-color: ${({ status }) => {
//     switch (status) {
//       case 'draft': return '#f0f0f0';
//       case 'pending': return '#ffeeba';
//       case 'signed': return '#c3e6cb';
//       case 'rejected': return '#f5c6cb';
//       case 'expired': return '#d6d8db';
//       default: return '#f0f0f0';
//     }
//   }};
//   color: ${({ status }) => {
//     switch (status) {
//       case 'draft': return '#666666';
//       case 'pending': return '#856404';
//       case 'signed': return '#155724';
//       case 'rejected': return '#721c24';
//       case 'expired': return '#383d41';
//       default: return '#666666';
//     }
//   }};
// `;

// const statusOptions = [
//   { value: 'all', label: 'All Statuses' },
//   { value: 'draft', label: 'Draft' },
//   { value: 'pending', label: 'Pending' },
//   { value: 'signed', label: 'Signed' },
//   { value: 'rejected', label: 'Rejected' },
//   { value: 'expired', label: 'Expired' },
// ];

// export default function ContractDashboard() {
//   const [contracts, setContracts] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [statusFilter, setStatusFilter] = useState('all');
//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const router = useRouter();

//   const pageSize = 10;

//   useEffect(() => {
//     fetchContracts();
//   }, [page, statusFilter]);

//   const fetchContracts = async () => {
//     setLoading(true);

//     try {
//       let query = supabase
//         .from('contracts')
//         .select(`
//           *,
//           creator:creator_id(email, first_name, last_name),
//           artist:artist_id(email, first_name, last_name),
//           venue:venue_id(email, first_name, last_name),
//           template:template_id(name)
//         `, { count: 'exact' });

//       // Apply status filter
//       if (statusFilter !== 'all') {
//         query = query.eq('status', statusFilter);
//       }

//       // Apply search if provided
//       if (searchQuery) {
//         query = query.or(`
//           event_name.ilike.%${searchQuery}%,
//           artist.first_name.ilike.%${searchQuery}%,
//           artist.last_name.ilike.%${searchQuery}%,
//           venue.first_name.ilike.%${searchQuery}%,
//           venue.last_name.ilike.%${searchQuery}%
//         `);
//       }

//       // Apply pagination
//       const from = (page - 1) * pageSize;
//       const to = from + pageSize - 1;

//       const { data, count, error } = await query
//         .order('created_at', { ascending: false })
//         .range(from, to);

//       if (error) throw error;

//       setContracts(data || []);
//       setTotalPages(Math.ceil((count || 0) / pageSize));
//     } catch (error) {
//       console.error('Error fetching contracts:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSearch = () => {
//     setPage(1); // Reset to first page
//     fetchContracts();
//   };

//   const handleStatusChange = (value: string) => {
//     setStatusFilter(value);
//     setPage(1); // Reset to first page
//   };

//   const handleCreateContract = () => {
//     router.push('/contracts/new');
//   };

//   const handleViewContract = (id: string) => {
//     router.push(`/contracts/${id}`);
//   };

//   const formatDate = (dateString: string) => {
//     return new Date(dateString).toLocaleDateString();
//   };

//   const getPartyName = (party: any) => {
//     if (!party) return 'N/A';
//     return `${party.first_name || ''} ${party.last_name || ''}`.trim() || party.email;
//   };

//   return (
//     <DashboardContainer>
//       <Header>
//         <Title>Contract Management</Title>
//         <Button
//           variant="contained"
//           color="primary"
//           onClick={handleCreateContract}
//         >
//           Create New Contract
//         </Button>
//       </Header>

//       <ToolbarContainer>
//         <SearchContainer>
//           <SearchInput
//             placeholder="Search contracts..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
//             onSearch={handleSearch}
//           />
//         </SearchContainer>

//         <FiltersContainer>
//           <FilterDropdown
//             label="Status"
//             options={statusOptions}
//             value={statusFilter}
//             onChange={handleStatusChange}
//           />
//         </FiltersContainer>
//       </ToolbarContainer>

//       <Table>
//         <TableHead>
//           <TableRow>
//             <TableCell>Event Name</TableCell>
//             <TableCell>Event Date</TableCell>
//             <TableCell>Artist</TableCell>
//             <TableCell>Venue</TableCell>
//             <TableCell>Template</TableCell>
//             <TableCell>Status</TableCell>
//             <TableCell>Created</TableCell>
//             <TableCell>Actions</TableCell>
//           </TableRow>
//         </TableHead>
//         <TableBody>
//           {loading ? (
//             <TableRow>
//               <TableCell colSpan={8} align="center">Loading...</TableCell>
//             </TableRow>
//           ) : contracts.length === 0 ? (
//             <TableRow>
//               <TableCell colSpan={8} align="center">No contracts found</TableCell>
//             </TableRow>
//           ) : (
//             contracts.map((contract) => (
//               <TableRow key={contract.id}>
//                 <TableCell>{contract.event_name}</TableCell>
//                 <TableCell>{formatDate(contract.event_date)}</TableCell>
//                 <TableCell>{getPartyName(contract.artist)}</TableCell>
//                 <TableCell>{getPartyName(contract.venue)}</TableCell>
//                 <TableCell>{contract.template?.name || 'Custom'}</TableCell>
//                 <TableCell>
//                   <StatusBadge status={contract.status}>
//                     {contract.status.charAt(0).toUpperCase() + contract.status.slice(1)}
//                   </StatusBadge>
//                 </TableCell>
//                 <TableCell>{formatDate(contract.created_at)}</TableCell>
//                 <TableCell>
//                   <Button
//                     variant="outlined"
//                     size="small"
//                     onClick={() => handleViewContract(contract.id)}
//                   >
//                     View
//                   </Button>
//                 </TableCell>
//               </TableRow>
//             ))
//           )}
//         </TableBody>
//       </Table>

//       <Pagination
//         currentPage={page}
//         totalPages={totalPages}
//         onPageChange={setPage}
//       />
//     </DashboardContainer>
//   );
// }
