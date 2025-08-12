
import { Navbar } from "@/booking/components/layout/Navbar";
import { Sidebar } from "@/booking/components/layout/Sidebar";
import { Button } from "@/booking/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/booking/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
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
  ArrowDownRight,
  ArrowUpRight,
  Building,
  ChevronRight,
  CreditCard,
  Download,
  PlusCircle,
  RefreshCw,
  Share2
} from "lucide-react";
import { useState } from "react";

// Mock data for payment methods
const paymentMethods = [
  {
    id: "pm-001",
    type: "credit",
    name: "Visa ending in 4242",
    icon: CreditCard,
    isDefault: true,
    expiry: "09/25",
  },
  {
    id: "pm-002",
    type: "bank",
    name: "Chase Bank Account",
    icon: Building,
    isDefault: false,
    accountNumber: "****6789",
  },
];

// Mock data for transactions
const transactions = [
  {
    id: "trx-001",
    date: "April 25, 2024",
    type: "payment",
    description: "Payment for CON-2023-003",
    amount: 1200,
    status: "completed",
  },
  {
    id: "trx-002",
    date: "April 15, 2024",
    type: "deposit",
    description: "Deposit for CON-2023-001",
    amount: 1750,
    status: "completed",
  },
  {
    id: "trx-003",
    date: "April 10, 2024",
    type: "deposit",
    description: "Deposit for CON-2023-002",
    amount: 1400,
    status: "pending",
  },
  {
    id: "trx-004",
    date: "April 5, 2024",
    type: "deposit",
    description: "Deposit for CON-2023-004",
    amount: 900,
    status: "completed",
  },
  {
    id: "trx-005",
    date: "March 28, 2024",
    type: "payment",
    description: "Payment for archived contract",
    amount: 3500,
    status: "completed",
  },
];

// Mock data for pending payments
const pendingPayments = [
  {
    id: "pay-001",
    contractId: "CON-2023-001",
    title: "Summer Music Festival",
    dueDate: "May 10, 2024",
    amount: 1750,
  },
  {
    id: "pay-002",
    contractId: "CON-2023-004",
    title: "Anniversary Party",
    dueDate: "June 30, 2024",
    amount: 900,
  },
];

const Wallet = () => {
  const [addPaymentOpen, setAddPaymentOpen] = useState(false);
  const [makePaymentOpen, setMakePaymentOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<any>(null);

  const handleMakePayment = (payment: any) => {
    setSelectedPayment(payment);
    setMakePaymentOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="page-header">Wallet</h1>
            <Button 
              variant="outline" 
              onClick={() => window.print()}
              className="gap-2"
            >
              <Download className="h-4 w-4" />
              Export Statements
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <Card className="col-span-1">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Current Balance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline">
                  <span className="text-3xl font-bold">$5,750</span>
                  <span className="ml-2 text-xs text-muted-foreground">USD</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">Available for withdrawal</p>
              </CardContent>
              <CardFooter className="pt-0">
                <Button variant="outline" size="sm" className="w-full gap-2">
                  <Share2 className="h-4 w-4" />
                  Withdraw Funds
                </Button>
              </CardFooter>
            </Card>

            <Card className="col-span-1">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Pending Payments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline">
                  <span className="text-3xl font-bold">$2,650</span>
                  <span className="ml-2 text-xs text-muted-foreground">USD</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">Due from active contracts</p>
              </CardContent>
              <CardFooter className="pt-0">
                <Button variant="outline" size="sm" className="w-full gap-2">
                  <RefreshCw className="h-4 w-4" />
                  Refresh Status
                </Button>
              </CardFooter>
            </Card>

            <Card className="col-span-1">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Total Earnings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline">
                  <span className="text-3xl font-bold">$8,400</span>
                  <span className="ml-2 text-xs text-muted-foreground">USD</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">All-time earnings</p>
              </CardContent>
              <CardFooter className="pt-0">
                <Button variant="outline" size="sm" className="w-full gap-2">
                  <Download className="h-4 w-4" />
                  Download Report
                </Button>
              </CardFooter>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Pending Balance Payments</CardTitle>
                  <CardDescription>Payments due for your active contracts</CardDescription>
                </CardHeader>
                <CardContent>
                  {pendingPayments.length > 0 ? (
                    <div className="space-y-3">
                      {pendingPayments.map((payment) => (
                        <div key={payment.id} className="flex items-center justify-between p-3 bg-secondary/40 rounded-lg">
                          <div>
                            <p className="font-medium">{payment.title}</p>
                            <div className="flex items-center text-sm text-muted-foreground">
                              <span>{payment.contractId}</span>
                              <span className="mx-2">•</span>
                              <span>Due {payment.dueDate}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-semibold">${payment.amount}</span>
                            <Button size="sm" onClick={() => handleMakePayment(payment)}>
                              Make Payment
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-6 text-center text-muted-foreground">
                      <p>No pending payments</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <div>
                    <CardTitle>Transaction History</CardTitle>
                    <CardDescription>Your recent financial activity</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" className="gap-1">
                    <RefreshCw className="h-3 w-3" />
                    Refresh
                  </Button>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {transactions.map((transaction) => (
                        <TableRow key={transaction.id}>
                          <TableCell className="font-medium">{transaction.date}</TableCell>
                          <TableCell>{transaction.description}</TableCell>
                          <TableCell className="flex items-center">
                            {transaction.type === "payment" ? (
                              <ArrowUpRight className="h-3 w-3 mr-1 text-dio-success" />
                            ) : (
                              <ArrowDownRight className="h-3 w-3 mr-1 text-primary" />
                            )}
                            ${transaction.amount}
                          </TableCell>
                          <TableCell>
                            <span className={`inline-block px-2 py-1 rounded-full text-xs ${
                              transaction.status === "completed" 
                                ? "bg-dio-success/10 text-dio-success" 
                                : "bg-dio-warning/10 text-dio-warning"
                            }`}>
                              {transaction.status}
                            </span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
                <CardFooter className="flex justify-center py-4">
                  <Button variant="outline" size="sm" className="gap-1">
                    View All Transactions
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Payment Methods</CardTitle>
                  <CardDescription>Manage your payment options</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {paymentMethods.map((method) => {
                    const Icon = method.icon;
                    return (
                      <div 
                        key={method.id} 
                        className={`flex items-center justify-between p-3 rounded-lg ${
                          method.isDefault ? "border-2 border-primary/50" : "border border-border"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="bg-secondary p-2 rounded-md">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="font-medium">{method.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {method.type === "credit" ? `Expires ${method.expiry}` : `Account ${method.accountNumber}`}
                            </p>
                          </div>
                        </div>
                        {method.isDefault && (
                          <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                            Default
                          </span>
                        )}
                      </div>
                    );
                  })}
                </CardContent>
                <CardFooter>
                  <Button 
                    variant="outline" 
                    className="w-full gap-2"
                    onClick={() => setAddPaymentOpen(true)}
                  >
                    <PlusCircle className="h-4 w-4" />
                    Add Payment Method
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Auto-Pay Settings</CardTitle>
                  <CardDescription>Manage automatic payments</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Enable Auto-Pay</p>
                        <p className="text-sm text-muted-foreground">Pay balance dues automatically</p>
                      </div>
                      <div className="flex items-center">
                        <input 
                          type="checkbox" 
                          id="autopay" 
                          className="rounded border-gray-300 text-primary focus:ring-primary"
                        />
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        When enabled, we'll automatically charge your default payment method for any pending 
                        balance payments 3 days before the due date.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Add Payment Method Dialog */}
          <Dialog open={addPaymentOpen} onOpenChange={setAddPaymentOpen}>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Add Payment Method</DialogTitle>
                <DialogDescription>
                  Add a new card or bank account to your wallet.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col items-center gap-2 p-4 border rounded-lg cursor-pointer hover:bg-secondary/50">
                    <CreditCard className="h-8 w-8" />
                    <span className="text-sm font-medium">Credit Card</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 p-4 border rounded-lg cursor-pointer hover:bg-secondary/50">
                    <Building className="h-8 w-8" />
                    <span className="text-sm font-medium">Bank Account</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground text-center">
                  Select a payment method type to continue
                </p>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setAddPaymentOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Continue</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Make Payment Dialog */}
          <Dialog open={makePaymentOpen} onOpenChange={setMakePaymentOpen}>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Make a Payment</DialogTitle>
                <DialogDescription>
                  {selectedPayment && `Pay the balance for ${selectedPayment.title}`}
                </DialogDescription>
              </DialogHeader>
              {selectedPayment && (
                <div className="space-y-4 py-2">
                  <div className="bg-secondary/30 p-4 rounded-lg">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Contract</span>
                      <span className="text-sm font-medium">{selectedPayment.contractId}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Due Date</span>
                      <span className="text-sm font-medium">{selectedPayment.dueDate}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t">
                      <span className="font-medium">Total Amount</span>
                      <span className="font-bold">${selectedPayment.amount}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Select Payment Method</label>
                    <div className="space-y-2">
                      {paymentMethods.map((method) => {
                        const Icon = method.icon;
                        return (
                          <div 
                            key={method.id} 
                            className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-secondary/50"
                          >
                            <div className="flex items-center gap-3">
                              <Icon className="h-4 w-4" />
                              <div>
                                <p className="font-medium">{method.name}</p>
                              </div>
                            </div>
                            <input 
                              type="radio" 
                              name="paymentMethod" 
                              defaultChecked={method.isDefault}
                              className="h-4 w-4 text-primary focus:ring-primary"
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
              <DialogFooter>
                <Button variant="outline" onClick={() => setMakePaymentOpen(false)}>
                  Cancel
                </Button>
                <Button>Confirm Payment</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  );
};

export default Wallet;
