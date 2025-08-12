import { Navbar } from "@/booking/components/layout/Navbar";
import { Sidebar } from "@/booking/components/layout/Sidebar";
import { Badge } from "@/booking/components/ui/badge";
import { Button } from "@/booking/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/booking/components/ui/dropdown-menu";
import { Input } from "@/booking/components/ui/input";
import { ScrollArea } from "@/booking/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/booking/components/ui/tabs";
import { Textarea } from "@/booking/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import {
  ArrowLeft,
  Calendar,
  ChevronDown,
  Clock,
  Filter,
  Minus,
  MoreHorizontal,
  Plus,
  Search,
  Send,
  User
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

// Sample booking request data
const initialBookingRequests = [
  {
    id: "req-000",
    artistName: "Épine Rouge",
    eventName: "Crimson Bloom Exhibition",
    eventDate: "2025-12-22",
    location: "Paris, France",
    status: "pending",
    submittedDate: "2025-06-22",
    fee: "$18,000",
    avatar: "/images/Épine-Rouge.png",
    offerAttemptsLeft: 3,
    currentOffer: {
      location: "Paris, France",
      date: "2025-12-22",
      price: "$18,000"
    }
  },
  {
    id: "req-001",
    artistName: "Cosmic Wave",
    eventName: "Summer Sonic Festival",
    eventDate: "2024-07-15",
    location: "Tokyo, Japan",
    status: "pending",
    submittedDate: "2024-03-18",
    fee: "$15,000",
    avatar: "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?q=80&w=100&auto=format",
    offerAttemptsLeft: 3,
    currentOffer: {
      location: "Tokyo, Japan",
      date: "2024-07-15",
      price: "$15,000"
    }
  },
  {
    id: "req-002",
    artistName: "The Velvet Sound",
    eventName: "Rock the City",
    eventDate: "2024-08-22",
    location: "Berlin, Germany",
    status: "approved",
    submittedDate: "2024-03-10",
    fee: "$8,500",
    avatar: "https://images.unsplash.com/photo-1721322800607-8c38375eef04?q=80&w=100&auto=format",
    offerAttemptsLeft: 3,
    currentOffer: {
      location: "Berlin, Germany",
      date: "2024-08-22",
      price: "$8,500"
    }
  },
  {
    id: "req-003",
    artistName: "Echo Valley",
    eventName: "Folk & Roots Festival",
    eventDate: "2024-09-05",
    location: "Melbourne, Australia",
    status: "confirmed",
    submittedDate: "2024-02-28",
    fee: "$12,000",
    avatar: "https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=100&auto=format",
    offerAttemptsLeft: 3,
    currentOffer: {
      location: "Melbourne, Australia",
      date: "2024-09-05",
      price: "$12,000"
    }
  },
  {
    id: "req-004",
    artistName: "Midnight Pulse",
    eventName: "Electronic Dreams",
    eventDate: "2024-06-30",
    location: "Barcelona, Spain",
    status: "denied",
    submittedDate: "2024-03-05",
    fee: "$9,800",
    avatar: "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?q=80&w=100&auto=format",
    offerAttemptsLeft: 3,
    currentOffer: {
      location: "Barcelona, Spain",
      date: "2024-06-30",
      price: "$9,800"
    }
  },
  {
    id: "req-005",
    artistName: "Silver Lining",
    eventName: "Summer Music Festival",
    eventDate: "2024-07-08",
    location: "Seoul, South Korea",
    status: "pending",
    submittedDate: "2024-03-20",
    fee: "$7,500",
    avatar: "https://images.unsplash.com/photo-1721322800607-8c38375eef04?q=80&w=100&auto=format",
    offerAttemptsLeft: 3,
    currentOffer: {
      location: "Seoul, South Korea",
      date: "2024-07-08",
      price: "$7,500"
    }
  },
  {
    id: "req-006",
    artistName: "Urban Legends",
    eventName: "Hip Hop Showcase",
    eventDate: "2024-08-12",
    location: "New York, USA",
    status: "approved",
    submittedDate: "2024-03-15",
    fee: "$18,000",
    avatar: "https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=100&auto=format",
    offerAttemptsLeft: 3,
    currentOffer: {
      location: "New York, USA",
      date: "2024-08-12",
      price: "$18,000"
    }
  },
];

// Status component
const StatusBadge = ({ status }: { status: string }) => {
  const getStatusProps = () => {
    switch (status) {
      case "pending":
        return { variant: "outline" as const, className: "border-yellow-500 text-yellow-500 bg-yellow-500/10" };
      case "approved":
        return { variant: "outline" as const, className: "border-green-500 text-green-500 bg-green-500/10" };
      case "confirmed":
        return { variant: "outline" as const, className: "border-primary text-primary bg-primary/10" };
      case "denied":
        return { variant: "outline" as const, className: "border-destructive text-destructive bg-destructive/10" };
      default:
        return { variant: "outline" as const };
    }
  };

  const displayText = status.charAt(0).toUpperCase() + status.slice(1);
  const props = getStatusProps();

  return (
    <Badge {...props}>
      {displayText}
    </Badge>
  );
};

const BookingRequestRow = ({ request, onCancelRequest }: { request: typeof initialBookingRequests[0], onCancelRequest: (id: string) => void }) => {
  const eventDate = new Date(request.eventDate);
  const formattedDate = eventDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const [isOfferDialogOpen, setIsOfferDialogOpen] = useState(false);
  const [isMessageDialogOpen, setIsMessageDialogOpen] = useState(false); 
  const [messageContent, setMessageContent] = useState(""); 

  const [offerDetails, setOfferDetails] = useState({
    location: request.location,
    date: request.eventDate,
    price: parseInt(request.fee.replace(/[^0-9]/g, ''))
  });
  const [offerAttemptsLeft, setOfferAttemptsLeft] = useState(request.offerAttemptsLeft);
  const [currentOffer, setCurrentOffer] = useState(request.currentOffer);


  const handleCancel = () => {
    onCancelRequest(request.id);
  };

  const handleMakeOffer = () => {
    if (offerAttemptsLeft > 0) {
      console.log(`Making new offer to ${request.artistName}:`, offerDetails);
      alert(`New offer sent to ${request.artistName}: Location: ${offerDetails.location}, Date: ${offerDetails.date}, Price: $${offerDetails.price.toLocaleString()}`);

      setCurrentOffer({
        location: offerDetails.location,
        date: new Date(offerDetails.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }),
        price: `$${offerDetails.price.toLocaleString()}`
      });
      setOfferAttemptsLeft(prev => prev - 1);
      setIsOfferDialogOpen(false);
    } else {
      alert("You have no more offer attempts left for this booking.");
    }
  };

  const handlePriceChange = (amount: number) => {
    setOfferDetails(prev => ({
      ...prev,
      price: Math.max(0, prev.price + amount)
    }));
  };

  const handleAcceptOffer = () => {
    alert(`Offer for ${request.artistName} accepted!`);
    setIsOfferDialogOpen(false);
  };

  const handleRejectOffer = () => {
    alert(`Offer for ${request.artistName} rejected!`);
    setIsOfferDialogOpen(false);
  };

  const handleSendMessage = () => {
    if (messageContent.trim()) {
      console.log(`Message to ${request.artistName}:`, messageContent);
      alert(`Message sent to ${request.artistName}: "${messageContent}"`);
      setMessageContent(""); 
      setIsMessageDialogOpen(false); 
    } else {
      alert("Please enter a message before sending.");
    }
  };


  return (
    <Dialog>
      <div className="flex items-center border-b border-border/40 hover:bg-accent/30 transition-colors cursor-pointer">
        <DialogTrigger asChild>
          <div className="flex items-center flex-1"> 
            <div className="p-4 flex items-center gap-3 flex-1">
              <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                <img src={request.avatar} alt={request.artistName} className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="font-medium text-foreground hover:underline">{request.artistName}</h3>
                <p className="text-sm text-muted-foreground">{request.eventName}</p>
              </div>
            </div>

            <div className="p-4 flex-1 hidden md:block">
              <div className="flex items-center gap-2">
                <Calendar size={14} className="text-muted-foreground" />
                <span className="text-foreground">{formattedDate}</span>
              </div>
              <div className="text-sm text-muted-foreground mt-1">{request.location}</div>
            </div>

            <div className="p-4 flex-1 hidden lg:block">
              <div className="font-medium text-foreground">{request.fee}</div>
              <div className="text-sm text-muted-foreground">Booking Fee</div>
            </div>

            <div className="p-4 flex-1 flex justify-center">
              <StatusBadge status={request.status} />
            </div>
          </div>
        </DialogTrigger>


        <div className="p-4 flex-shrink-0">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="hover:bg-accent">
                <MoreHorizontal size={16} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-popover text-popover-foreground border border-border">
              <DialogTrigger asChild>
                <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="hover:bg-accent hover:text-accent-foreground">
                  View Details
                </DropdownMenuItem>
              </DialogTrigger>

              {/* Make Offer / Message Artist */}
              <DropdownMenuItem onSelect={() => setIsOfferDialogOpen(true)} className="hover:bg-accent hover:text-accent-foreground">
                Make an Offer
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setIsMessageDialogOpen(true)} className="hover:bg-accent hover:text-accent-foreground">
                Message Artist
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-border" />
              <DropdownMenuItem onClick={handleCancel} disabled={request.status === "denied"} className="hover:bg-accent hover:text-accent-foreground">
                Cancel Request
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Pop-up Modal Content - View Details */}
      <DialogContent className="max-w-3xl w-full max-h-[90vh] rounded-xl overflow-hidden flex flex-col bg-background text-foreground border border-border">
        <DialogTitle asChild>
          <VisuallyHidden>{`${request.artistName} - ${request.eventName}`}</VisuallyHidden>
        </DialogTitle>
        <div className="relative shrink-0">
          <img
            src={request.avatar}
            alt="Header"
            className="w-full h-64 object-cover"
          />
          <div className="absolute inset-0 flex flex-col justify-end items-center text-white bg-black/40 p-4">
            <h2 className="text-2xl font-bold">{request.artistName}</h2>
            <p className="text-sm">{request.location} — {formattedDate}</p>
            {/* Rating - Optional */}
            <div className="mt-2 bg-yellow-500 text-black px-2 py-1 text-xs rounded-full">4.9 ★</div>
          </div>
        </div>

        <div className="p-6 bg-background overflow-y-auto" style={{ maxHeight: 'calc(90vh - 16rem)' }}>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="w-full justify-center mb-4 bg-muted text-muted-foreground">
              <TabsTrigger value="overview" className="data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm">Overview</TabsTrigger>
              <TabsTrigger value="data" className="data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm">Data</TabsTrigger>
              <TabsTrigger value="about" className="data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm">About</TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="/images/Épine-Rouge-2.jpg"
                  alt="Art 1"
                  className="rounded-lg w-full h-42 object-cover"
                />
                <div className="relative">
                  <img
                    src="/images/Épine-Rouge-display.jpg"
                    alt="Art 2"
                    className="rounded-lg w-full h-42 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/60 text-white flex justify-center items-center text-2xl font-bold">
                    10+
                  </div>
                </div>
              </div>

              <div className="mt-4 text-md text-muted-foreground space-y-2">
                <p>
                  In this evening's showcase, audiences are invited to witness a new era of storytelling through art.
                  This is not just an exhibition. It is a confession. A soft scream... a revelation in color.
                </p>
                <p><strong className="text-foreground">Location:</strong> {request.location}</p>
                <p><strong className="text-foreground">Date:</strong> {formattedDate}</p>
                <p><strong className="text-foreground">Price:</strong> {request.fee}</p>
              </div>
            </TabsContent>

            <TabsContent value="data">
              <p className="text-sm text-muted-foreground">More detailed data coming soon...</p>
            </TabsContent>

            <TabsContent value="about">
              <p className="text-sm text-muted-foreground">Biography and artist background info here.</p>
            </TabsContent>
          </Tabs>

          <div className="mt-6 flex justify-center">
            <Button className="px-8 py-2 text-white bg-red-700 hover:bg-red-800 rounded-full">
              Continue →
            </Button>
          </div>
        </div>
      </DialogContent>

      {/* Make an Offer Dialog */}
      <Dialog open={isOfferDialogOpen} onOpenChange={setIsOfferDialogOpen}>
        <DialogContent className="max-w-md p-0 overflow-hidden rounded-lg bg-background text-foreground border border-border">
          <DialogTitle asChild>
            <VisuallyHidden>Offer to {request.artistName}</VisuallyHidden>
          </DialogTitle>
          <div className="bg-card p-4 border-b border-border flex items-center justify-between">
            <Button variant="ghost" size="icon" onClick={() => setIsOfferDialogOpen(false)} className="rounded-full hover:bg-accent">
              <ArrowLeft size={20} />
            </Button>
            <div className="flex items-center gap-3 flex-grow ml-4">
              <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                <img src = "/images/disco.jpeg" alt={request.artistName} className="w-full h-full object-cover" />
              </div>
              <span className="font-semibold text-lg text-foreground">Buyer 001</span>
            </div>
            {offerAttemptsLeft > 0 && (
              <Badge className="bg-primary text-primary-foreground">
                {offerAttemptsLeft} attempts left
              </Badge>
            )}
            {offerAttemptsLeft === 0 && (
              <Badge variant="destructive">
                No attempts left
              </Badge>
            )}
          </div>

          <div className="p-4 bg-muted/20 space-y-4"> 
            <div className="bg-card p-4 rounded-lg shadow-sm border border-border">
              <h3 className="font-semibold text-md mb-2 text-foreground">Current Offer Details</h3>
              <div className="text-sm text-muted-foreground space-y-1">
                <p><strong className="text-foreground">Location:</strong> {currentOffer.location}</p>
                <p><strong className="text-foreground">Date:</strong> {currentOffer.date}</p>
                <p><strong className="text-foreground">Price:</strong> {currentOffer.price}</p>
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <Button variant="outline" className="bg-green-600 text-white hover:bg-green-700 border-green-600" onClick={handleAcceptOffer}>Accept</Button>
                <Button variant="outline" className="bg-red-600 text-white hover:bg-red-700 border-red-600" onClick={handleRejectOffer}>Reject</Button>
              </div>
            </div>

            {/* Make New Offer Section */}
            <div className="bg-card p-4 rounded-lg shadow-sm border border-border">
              <h3 className="font-semibold text-md mb-2 text-foreground">Make a New Offer</h3>

              <div className="mb-3">
                <label htmlFor="offer-location" className="text-sm font-medium text-muted-foreground block mb-1">Location</label>
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="offer-location"
                    placeholder="Location"
                    className="pl-10 bg-input text-foreground border-input placeholder-muted-foreground"
                    value={offerDetails.location}
                    onChange={(e) => setOfferDetails(prev => ({ ...prev, location: e.target.value }))}
                    disabled={offerAttemptsLeft === 0}
                  />
                </div>
              </div>

              {/* Date Input */}
              <div className="mb-3">
                <label htmlFor="offer-date" className="text-sm font-medium text-muted-foreground block mb-1">Date</label>
                <div className="relative">
                  <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="offer-date"
                    type="date"
                    value={offerDetails.date}
                    onChange={(e) => setOfferDetails(prev => ({ ...prev, date: e.target.value }))}
                    className="pl-10 bg-input text-foreground border-input"
                    disabled={offerAttemptsLeft === 0}
                  />
                </div>
              </div>

              {/* Price Adjustment */}
              <div className="mb-4">
                <label htmlFor="offer-price" className="text-sm font-medium text-muted-foreground block mb-1">Price</label>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handlePriceChange(-1000)}
                    disabled={offerAttemptsLeft === 0}
                    className="border-input bg-background hover:bg-accent"
                  >
                    <Minus size={16} />
                  </Button>
                  <Input
                    id="offer-price"
                    type="number"
                    value={offerDetails.price}
                    onChange={(e) => setOfferDetails(prev => ({ ...prev, price: parseInt(e.target.value) || 0 }))}
                    className="flex-1 text-center bg-input text-foreground border-input"
                    disabled={offerAttemptsLeft === 0}
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handlePriceChange(1000)}
                    disabled={offerAttemptsLeft === 0}
                    className="border-input bg-background hover:bg-accent"
                  >
                    <Plus size={16} />
                  </Button>
                </div>
              </div>

              <Button
                className="w-full bg-[#8B4513] hover:bg-[#A0522D] text-white"
                onClick={handleMakeOffer}
                disabled={offerAttemptsLeft === 0}
              >
                Make an Offer
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Message Artist Dialog */}
      <Dialog open={isMessageDialogOpen} onOpenChange={setIsMessageDialogOpen}>
        <DialogContent className="max-w-md p-0 overflow-hidden rounded-lg bg-background text-foreground border border-border">
          <DialogTitle asChild>
            <VisuallyHidden>Message {request.artistName}</VisuallyHidden>
          </DialogTitle>
          <div className="bg-card p-4 border-b border-border flex items-center">
            <Button variant="ghost" size="icon" onClick={() => setIsMessageDialogOpen(false)} className="rounded-full hover:bg-accent">
              <ArrowLeft size={20} />
            </Button>
            <div className="flex items-center gap-3 flex-grow ml-4">
              <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                <img src={request.avatar} alt={request.artistName} className="w-full h-full object-cover" />
              </div>
              <span className="font-semibold text-lg text-foreground">Message {request.artistName}</span>
            </div>
          </div>

          <div className="p-4 bg-muted/20 space-y-4 flex flex-col flex-1">
            <div className="flex-1 min-h-[100px] flex items-center justify-center text-muted-foreground text-sm border border-dashed border-border rounded-md p-4">
              Start your conversation here...
            </div>
            <Textarea
              placeholder={`Type your message to ${request.artistName}...`}
              value={messageContent}
              onChange={(e) => setMessageContent(e.target.value)}
              className="min-h-[80px] bg-input text-foreground border-input placeholder-muted-foreground"
            />
            <Button
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              onClick={handleSendMessage}
            >
              <Send size={16} className="mr-2" /> Send Message
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </Dialog>
  );
};

const BookingRequests = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [bookingRequests, setBookingRequests] = useState(initialBookingRequests);
  const [activeTab, setActiveTab] = useState("all");

  const handleCancelRequest = (id: string) => {
    setBookingRequests((prevRequests) =>
      prevRequests.map((request) =>
        request.id === id ? { ...request, status: "denied" } : request
      )
    );
  };

  const filteredRequests = bookingRequests.filter(request => {
    const matchesSearch =
      request.artistName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.eventName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTab =
      activeTab === "all" || request.status === activeTab;

    return matchesSearch && matchesTab;
  });

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />

        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
              <h1 className="text-2xl font-bold text-foreground">Booking Requests</h1>
              <Link href="/dio/booking-request">
                <Button>Create New Request</Button>
              </Link>
            </div>

            <div className="bg-card border border-border rounded-lg mb-6">
              <div className="p-4 border-b border-border">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="relative flex-1 min-w-[240px]">
                    <Input
                      placeholder="Search requests..."
                      className="pl-10 bg-input text-foreground border-input placeholder-muted-foreground"
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                    />
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                      <Search size={16} />
                    </div>
                  </div>

                  <Button variant="outline" size="sm" className="h-9 gap-2 border-input bg-background hover:bg-accent text-foreground">
                    <Filter size={14} />
                    <span>Filter</span>
                    <ChevronDown size={14} />
                  </Button>

                  <Button variant="outline" size="sm" className="h-9 gap-2 border-input bg-background hover:bg-accent text-foreground">
                    <Clock size={14} />
                    <span>Last 30 days</span>
                    <ChevronDown size={14} />
                  </Button>

                  <Button variant="outline" size="sm" className="h-9 gap-2 border-input bg-background hover:bg-accent text-foreground">
                    <User size={14} />
                    <span>All agents</span>
                    <ChevronDown size={14} />
                  </Button>
                </div>
              </div>

              <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
                <div className="px-4 border-b border-border">
                  <TabsList className="h-10 w-full justify-start gap-4 bg-transparent">
                    <TabsTrigger value="all" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:rounded-none h-10 rounded-none text-muted-foreground data-[state=active]:text-foreground">
                      All Requests
                    </TabsTrigger>
                    <TabsTrigger value="pending" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:rounded-none h-10 rounded-none text-muted-foreground data-[state=active]:text-foreground">
                      Pending
                    </TabsTrigger>
                    <TabsTrigger value="approved" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:rounded-none h-10 rounded-none text-muted-foreground data-[state=active]:text-foreground">
                      Approved
                    </TabsTrigger>
                    <TabsTrigger value="confirmed" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:rounded-none h-10 rounded-none text-muted-foreground data-[state=active]:text-foreground">
                      Confirmed
                    </TabsTrigger>
                    <TabsTrigger value="denied" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:rounded-none h-10 rounded-none text-muted-foreground data-[state=active]:text-foreground">
                      Denied
                    </TabsTrigger>
                  </TabsList>
                </div>

                {["all", "pending", "approved", "confirmed", "denied"].map(statusTab => (
                  <TabsContent key={statusTab} value={statusTab} className="mt-0">
                    <ScrollArea className="h-[calc(100vh-280px)]">
                      <div className="min-w-[600px]">
                        {filteredRequests.filter(request => statusTab === "all" || request.status === statusTab).length > 0 ? (
                          filteredRequests.filter(request => statusTab === "all" || request.status === statusTab).map(request => (
                            <BookingRequestRow
                              key={request.id}
                              request={request}
                              onCancelRequest={handleCancelRequest}
                            />
                          ))
                        ) : (
                          <div className="flex flex-col items-center justify-center h-64 text-center p-4">
                            <div className="rounded-full bg-muted w-12 h-12 flex items-center justify-center mb-4">
                              <Calendar className="h-6 w-6 text-muted-foreground" />
                            </div>
                            <h3 className="text-lg font-medium text-foreground mb-2">No booking requests found</h3>
                            <p className="text-muted-foreground max-w-md">
                              We couldn't find any booking requests matching your search criteria for this status. Try adjusting your filters or create a new request.
                            </p>
                            <Link href="/dio/booking-request">
                              <Button className="mt-4">Create New Request</Button>
                            </Link>
                          </div>
                        )}
                      </div>
                    </ScrollArea>
                  </TabsContent>
                ))}
              </Tabs>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingRequests;