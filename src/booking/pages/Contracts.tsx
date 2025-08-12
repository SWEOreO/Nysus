
import { Navbar } from "@/booking/components/layout/Navbar";
import { Sidebar } from "@/booking/components/layout/Sidebar";
import { Messenger } from "@/booking/components/messenger/Messenger";
import { Button } from "@/booking/components/ui/button";
import {
  Card,
  CardContent
} from "@/booking/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/booking/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/booking/components/ui/table";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/booking/components/ui/tabs";
import {
  CheckCircle,
  Clock,
  Download,
  Eye,
  FileText
} from "lucide-react";
import { useState } from "react";

// Mock data for contracts
const contracts = [
  {
    id: "CON-2023-001",
    title: "Summer Music Festival",
    artist: "Ellie Williams",
    status: "active",
    date: "May 15, 2024",
    amount: 3500,
    deposit: 1750,
    balance: 1750,
  },
  {
    id: "CON-2023-002",
    title: "Corporate Event Performance",
    artist: "Max Richter Band",
    status: "pending",
    date: "June 3, 2024",
    amount: 2800,
    deposit: 1400,
    balance: 1400,
  },
  {
    id: "CON-2023-003",
    title: "Wedding Ceremony",
    artist: "Sarah Johnson",
    status: "completed",
    date: "April 22, 2024",
    amount: 1200,
    deposit: 1200,
    balance: 0,
  },
  {
    id: "CON-2023-004",
    title: "Anniversary Party",
    artist: "Jazz Quartet",
    status: "active",
    date: "July 10, 2024",
    amount: 1800,
    deposit: 900,
    balance: 900,
  },
  {
    id: "CON-2023-005",
    title: "Local Theater Production",
    artist: "Drama Ensemble",
    status: "pending",
    date: "August 5, 2024",
    amount: 4200,
    deposit: 2100,
    balance: 2100,
  },
];

const Contracts = () => {
  const [selectedContract, setSelectedContract] = useState<any>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [signatureModalOpen, setSignatureModalOpen] = useState(false);
  const [messengerOpen, setMessengerOpen] = useState(false);

  const handleViewContract = (contract: any) => {
    setSelectedContract(contract);
    setPreviewOpen(true);
  };

  const handleSignContract = (contract: any) => {
    setSelectedContract(contract);
    setSignatureModalOpen(true);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <CheckCircle className="h-4 w-4 text-dio-success" />;
      case "pending":
        return <Clock className="h-4 w-4 text-dio-warning" />;
      case "completed":
        return <CheckCircle className="h-4 w-4 text-muted-foreground" />;
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="page-header">Contracts Management</h1>
            <Button 
              onClick={() => setMessengerOpen(true)}
              className="gap-2"
            >
              <FileText className="h-4 w-4" />
              New Contract
            </Button>
          </div>

          <Tabs defaultValue="all" className="w-full">
            <TabsList className="mb-4">
              <TabsTrigger value="all">All Contracts</TabsTrigger>
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              <Card>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Status</TableHead>
                        <TableHead>Contract ID</TableHead>
                        <TableHead>Title</TableHead>
                        <TableHead>Artist</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {contracts.map((contract) => (
                        <TableRow key={contract.id}>
                          <TableCell>
                            <div className="flex items-center">
                              {getStatusIcon(contract.status)}
                              <span className="ml-2 capitalize">{contract.status}</span>
                            </div>
                          </TableCell>
                          <TableCell>{contract.id}</TableCell>
                          <TableCell>{contract.title}</TableCell>
                          <TableCell>{contract.artist}</TableCell>
                          <TableCell>{contract.date}</TableCell>
                          <TableCell>${contract.amount}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleViewContract(contract)}
                              >
                                <Eye className="h-4 w-4 mr-1" />
                                View
                              </Button>
                              {contract.status === "pending" && (
                                <Button
                                  variant="default"
                                  size="sm"
                                  onClick={() => handleSignContract(contract)}
                                >
                                  Review & Sign
                                </Button>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="active" className="space-y-4">
              <Card>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Status</TableHead>
                        <TableHead>Contract ID</TableHead>
                        <TableHead>Title</TableHead>
                        <TableHead>Artist</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {contracts
                        .filter((contract) => contract.status === "active")
                        .map((contract) => (
                          <TableRow key={contract.id}>
                            <TableCell>
                              <div className="flex items-center">
                                {getStatusIcon(contract.status)}
                                <span className="ml-2 capitalize">{contract.status}</span>
                              </div>
                            </TableCell>
                            <TableCell>{contract.id}</TableCell>
                            <TableCell>{contract.title}</TableCell>
                            <TableCell>{contract.artist}</TableCell>
                            <TableCell>{contract.date}</TableCell>
                            <TableCell>${contract.amount}</TableCell>
                            <TableCell className="text-right">
                              <div className="flex items-center justify-end gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleViewContract(contract)}
                                >
                                  <Eye className="h-4 w-4 mr-1" />
                                  View
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="pending" className="space-y-4">
              <Card>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Status</TableHead>
                        <TableHead>Contract ID</TableHead>
                        <TableHead>Title</TableHead>
                        <TableHead>Artist</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {contracts
                        .filter((contract) => contract.status === "pending")
                        .map((contract) => (
                          <TableRow key={contract.id}>
                            <TableCell>
                              <div className="flex items-center">
                                {getStatusIcon(contract.status)}
                                <span className="ml-2 capitalize">{contract.status}</span>
                              </div>
                            </TableCell>
                            <TableCell>{contract.id}</TableCell>
                            <TableCell>{contract.title}</TableCell>
                            <TableCell>{contract.artist}</TableCell>
                            <TableCell>{contract.date}</TableCell>
                            <TableCell>${contract.amount}</TableCell>
                            <TableCell className="text-right">
                              <div className="flex items-center justify-end gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleViewContract(contract)}
                                >
                                  <Eye className="h-4 w-4 mr-1" />
                                  View
                                </Button>
                                <Button
                                  variant="default"
                                  size="sm"
                                  onClick={() => handleSignContract(contract)}
                                >
                                  Review & Sign
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="completed" className="space-y-4">
              <Card>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Status</TableHead>
                        <TableHead>Contract ID</TableHead>
                        <TableHead>Title</TableHead>
                        <TableHead>Artist</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {contracts
                        .filter((contract) => contract.status === "completed")
                        .map((contract) => (
                          <TableRow key={contract.id}>
                            <TableCell>
                              <div className="flex items-center">
                                {getStatusIcon(contract.status)}
                                <span className="ml-2 capitalize">{contract.status}</span>
                              </div>
                            </TableCell>
                            <TableCell>{contract.id}</TableCell>
                            <TableCell>{contract.title}</TableCell>
                            <TableCell>{contract.artist}</TableCell>
                            <TableCell>{contract.date}</TableCell>
                            <TableCell>${contract.amount}</TableCell>
                            <TableCell className="text-right">
                              <div className="flex items-center justify-end gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleViewContract(contract)}
                                >
                                  <Eye className="h-4 w-4 mr-1" />
                                  View
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                >
                                  <Download className="h-4 w-4 mr-1" />
                                  Export
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Contract Preview Dialog */}
          <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
            <DialogContent className="sm:max-w-3xl">
              <DialogHeader>
                <DialogTitle>Contract Preview</DialogTitle>
                <DialogDescription>
                  {selectedContract && selectedContract.id} - {selectedContract && selectedContract.title}
                </DialogDescription>
              </DialogHeader>
              <div className="max-h-[60vh] overflow-y-auto border rounded-lg p-6 bg-secondary/30">
                {selectedContract && (
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <h3 className="font-bold text-lg">Performance Agreement</h3>
                      <span className="text-sm text-muted-foreground">ID: {selectedContract.id}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Event</p>
                        <p className="font-medium">{selectedContract.title}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Date</p>
                        <p className="font-medium">{selectedContract.date}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Artist</p>
                        <p className="font-medium">{selectedContract.artist}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Fee</p>
                        <p className="font-medium">${selectedContract.amount}</p>
                      </div>
                    </div>
                    <div className="pt-4">
                      <h4 className="font-medium mb-2">Terms and Conditions</h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        This Performance Agreement (the "Agreement") is entered into between the Client and the Artist for a performance at the Event specified above.
                      </p>
                      <p className="text-sm text-muted-foreground mb-2">
                        1. <strong>Performance.</strong> Artist agrees to perform at the Event on the specified date and time.
                      </p>
                      <p className="text-sm text-muted-foreground mb-2">
                        2. <strong>Compensation.</strong> Client agrees to pay Artist the Fee specified above. A deposit of 50% is due upon signing this Agreement, with the balance due on the day of the Event.
                      </p>
                      <p className="text-sm text-muted-foreground mb-2">
                        3. <strong>Cancellation.</strong> If Client cancels the Event with less than 30 days' notice, Client shall pay Artist 50% of the Fee. If Artist cancels for any reason other than Force Majeure, Artist shall refund the deposit to Client.
                      </p>
                      <p className="text-sm text-muted-foreground">
                        4. <strong>Force Majeure.</strong> Neither party shall be liable for failure to perform due to acts of God, illness, or other circumstances beyond their control.
                      </p>
                    </div>
                    <div className="flex justify-between pt-4 border-t">
                      <div>
                        <p className="text-sm text-muted-foreground">Last Updated</p>
                        <p className="text-sm">April 15, 2024 at 10:32 AM</p>
                      </div>
                      <div className="flex items-center">
                        {selectedContract.status === "completed" && (
                          <span className="text-sm text-dio-success flex items-center">
                            <CheckCircle className="h-3 w-3 mr-1" /> Signed on Apr 22, 2024
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <DialogFooter className="flex items-center justify-between sm:justify-between">
                <Button variant="outline" onClick={() => setPreviewOpen(false)}>
                  Close
                </Button>
                <div className="flex gap-2">
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export PDF
                  </Button>
                  {selectedContract && selectedContract.status === "pending" && (
                    <Button onClick={() => {
                      setPreviewOpen(false);
                      setSignatureModalOpen(true);
                    }}>
                      Review & Sign
                    </Button>
                  )}
                </div>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Signature Modal */}
          <Dialog open={signatureModalOpen} onOpenChange={setSignatureModalOpen}>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Review & Sign Contract</DialogTitle>
                <DialogDescription>
                  Please review the contract terms and sign to accept.
                </DialogDescription>
              </DialogHeader>
              {selectedContract && (
                <div className="space-y-4">
                  <div className="border rounded-lg p-4 bg-secondary/30 text-sm">
                    <p className="font-medium mb-2">{selectedContract.title} - {selectedContract.id}</p>
                    <p className="text-muted-foreground">
                      By signing this agreement, you accept all terms and conditions outlined in the contract document.
                    </p>
                  </div>
                  <div className="border rounded-lg p-4 min-h-[100px] flex items-center justify-center bg-white dark:bg-secondary">
                    <p className="text-muted-foreground text-sm">Sign here</p>
                  </div>
                </div>
              )}
              <DialogFooter>
                <Button variant="outline" onClick={() => setSignatureModalOpen(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={() => {
                    setSignatureModalOpen(false);
                    // Here we would handle the actual signing logic
                  }}
                >
                  Sign Contract
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Messenger open={messengerOpen} onOpenChange={setMessengerOpen} />
        </main>
      </div>
    </div>
  );
};

export default Contracts;
