import { Navbar } from "@/booking/components/layout/Navbar";
import { Sidebar } from "@/booking/components/layout/Sidebar";
import { Calendar } from "@/booking/components/ui/calendar";
import { Card } from "@/booking/components/ui/card";
import { ConfidenceScore } from "@/booking/components/ui/ConfidenceScore";
import { Input } from "@/booking/components/ui/input";
import { Label } from "@/booking/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/booking/components/ui/popover";
import { ScrollArea } from "@/booking/components/ui/scroll-area";
import { Separator } from "@/booking/components/ui/separator";
import { Textarea } from "@/booking/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import {
  ArrowLeftIcon,
  CalendarIcon,
  CheckIcon,
  ChevronRightIcon,
  FileTextIcon,
  MapPinIcon,
  MusicIcon,
  SparklesIcon
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const selectedArtist = {
  id: "1",
  name: "Maya Stellar",
  image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&h=400&auto=format&fit=crop&q=80",
  confidence: 94,
  priceRange: { min: 15000, max: 25000, currency: "USD" },
  fee: 18500,
  serviceFee: 1850,
  total: 20350
};

type BookingStep = "artist-date" | "venue" | "budget" | "brief" | "confirmation";

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
};

const BookingRequest = () => {
  const [currentStep, setCurrentStep] = useState<BookingStep>("artist-date");
  const [date, setDate] = useState<Date>();
  const [venue, setVenue] = useState("");
  const [city, setCity] = useState("");
  const [brief, setBrief] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const goToNextStep = () => {
    switch (currentStep) {
      case "artist-date":
        setCurrentStep("venue");
        break;
      case "venue":
        setCurrentStep("budget");
        break;
      case "budget":
        setCurrentStep("brief");
        break;
      case "brief":
        setCurrentStep("confirmation");
        break;
      case "confirmation":
        handleSubmit();
        break;
    }
  };
  
  const handleSubmit = () => {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };
  
  const renderStepContent = () => {
    switch (currentStep) {
      case "artist-date":
        return (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold">Select Event Date</h2>
            <p className="text-muted-foreground">
              Choose a date for your event with {selectedArtist.name}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div>
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 rounded-full overflow-hidden mr-3">
                    <img 
                      src={selectedArtist.image} 
                      alt={selectedArtist.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg">{selectedArtist.name}</h3>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MusicIcon className="w-3.5 h-3.5 mr-1" />
                      <span>Electronic / Pop</span>
                    </div>
                  </div>
                  <div className="ml-auto">
                    <ConfidenceScore value={selectedArtist.confidence} size="sm" />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <Label>Event Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal mt-1.5",
                            !date && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {date ? format(date, "PPP") : "Select date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  
                  <div className="pt-4">
                    <div className="glassmorphism rounded-lg p-4">
                      <h4 className="font-medium mb-2">Artist Availability</h4>
                      <div className="flex items-center text-sm text-muted-foreground mb-3">
                        <CalendarIcon className="w-3.5 h-3.5 mr-1.5" />
                        <span>Available Q2-Q3 2023</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        The artist is currently on tour in Europe during Q1 2023, 
                        but will be available for bookings starting April 2023.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-muted/20 rounded-lg p-6 border border-border/50">
                <h3 className="font-medium mb-4">Booking Timeline</h3>
                <ol className="relative border-l border-primary/30">
                  <li className="mb-6 ml-6">
                    <span className="absolute flex items-center justify-center w-6 h-6 bg-primary rounded-full -left-3">
                      <CheckIcon className="w-3.5 h-3.5 text-white" />
                    </span>
                    <h4 className="font-medium">Select Artist</h4>
                    <p className="text-sm text-muted-foreground">
                      {selectedArtist.name} has been selected
                    </p>
                  </li>
                  <li className="mb-6 ml-6">
                    <span className="absolute flex items-center justify-center w-6 h-6 bg-muted rounded-full -left-3 border border-primary">
                      <span className="w-2 h-2 bg-primary rounded-full"></span>
                    </span>
                    <h4 className="font-medium">Choose Date</h4>
                    <p className="text-sm text-muted-foreground">
                      Select event date from available calendar
                    </p>
                  </li>
                  <li className="mb-6 ml-6">
                    <span className="absolute flex items-center justify-center w-6 h-6 bg-muted rounded-full -left-3">
                      <span className="w-2 h-2 bg-muted-foreground rounded-full"></span>
                    </span>
                    <h4 className="font-medium">Venue & Location</h4>
                    <p className="text-sm text-muted-foreground">
                      Provide venue details for the event
                    </p>
                  </li>
                  <li className="mb-6 ml-6">
                    <span className="absolute flex items-center justify-center w-6 h-6 bg-muted rounded-full -left-3">
                      <span className="w-2 h-2 bg-muted-foreground rounded-full"></span>
                    </span>
                    <h4 className="font-medium">Review Budget</h4>
                    <p className="text-sm text-muted-foreground">
                      Confirm booking fee and total costs
                    </p>
                  </li>
                  <li className="ml-6">
                    <span className="absolute flex items-center justify-center w-6 h-6 bg-muted rounded-full -left-3">
                      <span className="w-2 h-2 bg-muted-foreground rounded-full"></span>
                    </span>
                    <h4 className="font-medium">Finalize Request</h4>
                    <p className="text-sm text-muted-foreground">
                      Submit request to artist's representation
                    </p>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        );
      
      case "venue":
        return (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold">Venue Information</h2>
            <p className="text-muted-foreground">
              Provide details about the venue for your event
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="city">City</Label>
                  <Input 
                    id="city" 
                    placeholder="e.g., Los Angeles" 
                    className="mt-1.5"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </div>
                
                <div>
                  <Label htmlFor="venue">Venue Name</Label>
                  <Input 
                    id="venue" 
                    placeholder="e.g., The Wiltern" 
                    className="mt-1.5"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                  />
                </div>
                
                <div>
                  <Label htmlFor="capacity">Venue Capacity</Label>
                  <Input 
                    id="capacity" 
                    placeholder="e.g., 1,000" 
                    className="mt-1.5"
                  />
                </div>
                
                <div>
                  <Label htmlFor="type">Venue Type</Label>
                  <select 
                    id="type" 
                    className="w-full h-10 px-3 py-2 rounded-md border border-input bg-background mt-1.5"
                  >
                    <option value="" disabled selected>Select venue type</option>
                    <option value="club">Club</option>
                    <option value="theater">Theater</option>
                    <option value="arena">Arena</option>
                    <option value="festival">Festival</option>
                    <option value="private">Private Event</option>
                  </select>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center gap-3 p-4 bg-secondary/40 rounded-lg">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-primary/20">
                    <MapPinIcon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium">Recent Performances in Your Area</h4>
                    <p className="text-sm text-muted-foreground">
                      {selectedArtist.name} has performed in this region within the last 12 months
                    </p>
                  </div>
                </div>
                
                <div className="p-4 glassmorphism rounded-lg">
                  <h4 className="font-medium mb-3">Venue Requirements</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-primary mt-1.5" />
                      <span>Full sound system with front-of-house engineer</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-primary mt-1.5" />
                      <span>Professional lighting rig</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-primary mt-1.5" />
                      <span>2 CDJs, 1 mixer (Pioneer preferred)</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-primary mt-1.5" />
                      <span>Green room with private bathroom</span>
                    </li>
                  </ul>
                  <div className="mt-4 pt-4 border-t border-border/50">
                    <p className="text-xs text-muted-foreground">
                      Full technical rider will be provided upon request approval
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case "budget":
        return (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold">Budget Review</h2>
            <p className="text-muted-foreground">
              Review and confirm the financial details for your booking
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-6">
              <div>
                <Card className="overflow-hidden">
                  <div className="p-6">
                    <h3 className="text-lg font-medium mb-4">Booking Summary</h3>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm text-muted-foreground">Artist</div>
                          <div className="font-medium">{selectedArtist.name}</div>
                        </div>
                        <div className="h-10 w-10 rounded-full overflow-hidden">
                          <img 
                            src={selectedArtist.image} 
                            alt={selectedArtist.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </div>
                      
                      <Separator />
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm text-muted-foreground">Date</div>
                          <div className="font-medium">{date ? format(date, "MMMM d, yyyy") : "Not selected"}</div>
                        </div>
                        <CalendarIcon className="h-5 w-5 text-muted-foreground" />
                      </div>
                      
                      <Separator />
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm text-muted-foreground">Location</div>
                          <div className="font-medium">
                            {venue ? `${venue}, ${city}` : "Not specified"}
                          </div>
                        </div>
                        <MapPinIcon className="h-5 w-5 text-muted-foreground" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-secondary/50 p-6">
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-sm font-medium">Artist Fee</div>
                      <div>{formatPrice(selectedArtist.fee)}</div>
                    </div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-sm font-medium">NYSUS Service Fee (10%)</div>
                      <div>{formatPrice(selectedArtist.serviceFee)}</div>
                    </div>
                    <Separator className="mb-4" />
                    <div className="flex items-center justify-between">
                      <div className="font-medium">Total</div>
                      <div className="text-lg font-bold">{formatPrice(selectedArtist.total)}</div>
                    </div>
                  </div>
                </Card>
                
                <div className="mt-6 text-sm text-muted-foreground">
                  <p>
                    * Final price may vary based on additional requirements or changes.
                    Additional costs like travel, accommodation, and technical equipment
                    are not included in this estimate.
                  </p>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="glassmorphism rounded-lg p-5">
                  <div className="flex items-start gap-3">
                    <SparklesIcon className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <h4 className="font-medium">Price History Insight</h4>
                      <p className="text-sm text-muted-foreground mt-1 mb-3">
                        This booking is within the average price range for similar venues in your region.
                      </p>
                      <div className="h-8 bg-secondary/80 rounded-md overflow-hidden relative">
                        <div className="absolute inset-y-0 left-0 bg-primary/20 w-[30%]"></div>
                        <div className="absolute inset-y-0 left-[30%] bg-primary/40 w-[40%]"></div>
                        <div className="absolute inset-y-0 left-[70%] bg-primary/60 w-[30%]"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="h-6 w-6 rounded-full bg-white flex items-center justify-center">
                            <div className="h-2 w-2 bg-primary"></div>
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-between mt-1 text-xs text-muted-foreground">
                        <span>$15,000</span>
                        <span>$25,000</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-5 bg-secondary/40 rounded-lg">
                  <h4 className="font-medium mb-3">Payment Terms</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-primary mt-1.5" />
                      <span>50% deposit due upon booking confirmation</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-primary mt-1.5" />
                      <span>Remaining 50% due 14 days before event date</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-primary mt-1.5" />
                      <span>All payments processed securely through NYSUS platform</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );
      
      case "brief":
        return (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold">Event Brief</h2>
            <p className="text-muted-foreground">
              Provide details about your event to help the artist prepare
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-6">
              <div className="space-y-6">
                <div>
                  <Label className="mb-1.5 block">Event Description</Label>
                  <Textarea 
                    placeholder="Describe your event, audience, and specific requirements..." 
                    className="min-h-[150px]"
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                  />
                </div>
                
                <div>
                  <Label className="mb-1.5 block">Performance Duration</Label>
                  <select className="w-full h-10 px-3 py-2 rounded-md border border-input bg-background">
                    <option value="" disabled selected>Select duration</option>
                    <option value="60">60 minutes</option>
                    <option value="90">90 minutes</option>
                    <option value="120">120 minutes</option>
                    <option value="custom">Custom duration</option>
                  </select>
                </div>
                
                <div>
                  <Label className="mb-1.5 block">Upload Additional Documents</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    <FileTextIcon className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground mb-2">
                      Drag and drop event brief, floor plans, or other relevant documents
                    </p>
                    <Button variant="outline" size="sm">
                      Browse Files
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="p-5 bg-secondary/40 rounded-lg">
                  <h4 className="font-medium mb-3">Tips for a Successful Brief</h4>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-sm">
                      <div className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                        <span className="text-xs font-medium">1</span>
                      </div>
                      <span>Be specific about the event type, theme, and target audience</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <div className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                        <span className="text-xs font-medium">2</span>
                      </div>
                      <span>Mention any specific songs or style preferences you have</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <div className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                        <span className="text-xs font-medium">3</span>
                      </div>
                      <span>Include information about other performers at the event</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <div className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                        <span className="text-xs font-medium">4</span>
                      </div>
                      <span>Specify any special requirements or restrictions</span>
                    </li>
                  </ul>
                </div>
                
                <div className="glassmorphism rounded-lg p-5">
                  <h4 className="font-medium mb-3">Artist Preferences</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Based on previous bookings, {selectedArtist.name} typically prefers:
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-primary mt-1.5" />
                      <span>90-minute set duration</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-primary mt-1.5" />
                      <span>Evening/night performances (after 8 PM)</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-primary mt-1.5" />
                      <span>Meet & greet opportunities with VIP guests</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );
      
      case "confirmation":
        return (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold">Review & Confirm</h2>
            <p className="text-muted-foreground">
              Please review your booking request details before submission
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-6">
              <Card className="overflow-hidden">
                <div className="p-6">
                  <h3 className="text-lg font-medium mb-4">Booking Summary</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full overflow-hidden mr-3">
                        <img 
                          src={selectedArtist.image} 
                          alt={selectedArtist.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-medium">{selectedArtist.name}</h4>
                        <div className="text-sm text-muted-foreground">Electronic / Pop Artist</div>
                      </div>
                      <ConfidenceScore value={selectedArtist.confidence} size="sm" className="ml-auto" />
                    </div>
                    
                    <Separator />
                    
                    <div className="space-y-3">
                      <div className="flex items-start">
                        <CalendarIcon className="w-4 h-4 mr-2 mt-0.5 text-muted-foreground" />
                        <div>
                          <div className="text-sm text-muted-foreground">Event Date</div>
                          <div>{date ? format(date, "MMMM d, yyyy") : "Not selected"}</div>
                        </div>
                      </div>
                      
                      <div className="flex items-start">
                        <MapPinIcon className="w-4 h-4 mr-2 mt-0.5 text-muted-foreground" />
                        <div>
                          <div className="text-sm text-muted-foreground">Venue</div>
                          <div>{venue ? `${venue}, ${city}` : "Not specified"}</div>
                        </div>
                      </div>
                      
                      <div className="flex items-start">
                        <FileTextIcon className="w-4 h-4 mr-2 mt-0.5 text-muted-foreground" />
                        <div>
                          <div className="text-sm text-muted-foreground">Event Brief</div>
                          <div className="line-clamp-2">{brief || "No brief provided"}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-secondary/50 p-6">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-sm font-medium">Artist Fee</div>
                    <div>{formatPrice(selectedArtist.fee)}</div>
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-sm font-medium">NYSUS Service Fee (10%)</div>
                    <div>{formatPrice(selectedArtist.serviceFee)}</div>
                  </div>
                  <Separator className="mb-4" />
                  <div className="flex items-center justify-between">
                    <div className="font-medium">Total</div>
                    <div className="text-lg font-bold">{formatPrice(selectedArtist.total)}</div>
                  </div>
                </div>
              </Card>
              
              <div className="space-y-6">
                <div className="glassmorphism rounded-lg p-5">
                  <h4 className="font-medium mb-3">What Happens Next?</h4>
                  <ol className="space-y-3">
                    <li className="flex items-start gap-3 text-sm">
                      <div className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                        <span className="text-xs font-medium">1</span>
                      </div>
                      <span>Your request will be sent to {selectedArtist.name}'s management team</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <div className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                        <span className="text-xs font-medium">2</span>
                      </div>
                      <span>You'll receive a response within 2-3 business days</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <div className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                        <span className="text-xs font-medium">3</span>
                      </div>
                      <span>Once approved, you'll be guided through the contract and deposit process</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <div className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                        <span className="text-xs font-medium">4</span>
                      </div>
                      <span>A NYSUS booking manager will be assigned to assist you</span>
                    </li>
                  </ol>
                </div>
                
                <div className="p-5 bg-secondary/40 rounded-lg">
                  <h4 className="font-medium mb-3">Terms & Conditions</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    By submitting this request, you agree to NYSUS booking terms and conditions.
                  </p>
                  <div className="flex items-start gap-2 mb-6">
                    <div className="h-5 w-5 mt-0.5">
                      <input type="checkbox" id="terms" className="h-4 w-4" />
                    </div>
                    <label htmlFor="terms" className="text-sm">
                      I agree to the <a href="#" className="text-primary underline">Terms of Service</a> and 
                      <a href="#" className="text-primary underline"> Privacy Policy</a>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };
  
  const getButtonText = () => {
    switch (currentStep) {
      case "artist-date":
        return "Continue to Venue";
      case "venue":
        return "Continue to Budget";
      case "budget":
        return "Continue to Event Brief";
      case "brief":
        return "Review Request";
      case "confirmation":
        return isSuccess ? "View Booking Status" : isSubmitting ? "Submitting..." : "Submit Booking Request";
    }
  };
  
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        
        <ScrollArea className="flex-1">
          <div className="container max-w-7xl mx-auto px-6 py-8">
            <div className="flex items-center mb-6">
              <Link href="/dio">
                <Button variant="ghost" size="sm" className="gap-1.5">
                  <ArrowLeftIcon className="w-4 h-4" />
                  Back to Dashboard
                </Button>
              </Link>
              
              {isSuccess && (
                <div className="ml-auto bg-dio-success/20 text-dio-success px-3 py-1.5 rounded-full text-sm font-medium flex items-center gap-1.5">
                  <CheckIcon className="w-4 h-4" />
                  Request Submitted
                </div>
              )}
            </div>
            
            {isSuccess ? (
              <div className="text-center py-16 max-w-2xl mx-auto animate-fade-in">
                <div className="w-16 h-16 bg-dio-success/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckIcon className="w-8 h-8 text-dio-success" />
                </div>
                <h2 className="text-3xl font-bold mb-4">Booking Request Submitted!</h2>
                <p className="text-muted-foreground mb-8">
                  Your request for {selectedArtist.name} has been sent to their management team.
                  You'll receive a response within 2-3 business days.
                </p>
                <div className="p-6 glassmorphism rounded-lg mb-8">
                  <h3 className="font-medium mb-3">Booking Reference</h3>
                  <div className="text-2xl font-medium font-mono tracking-wide mb-1">BKG-{Math.floor(Math.random() * 90000) + 10000}</div>
                  <p className="text-sm text-muted-foreground">
                    Use this reference in all communications
                  </p>
                </div>
                <div className="flex gap-4 justify-center">
                  <Button variant="outline" size="lg">
                    View Booking Status
                  </Button>
                  <Link href="/dio">
                    <Button size="lg">
                      Return to Dashboard
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center mb-2">
                  <h1 className="text-3xl font-bold">New Booking Request</h1>
                  <div className="text-sm text-muted-foreground">
                    Step {currentStep === "artist-date" ? "1" : 
                          currentStep === "venue" ? "2" : 
                          currentStep === "budget" ? "3" : 
                          currentStep === "brief" ? "4" : "5"} of 5
                  </div>
                </div>
                
                <div className="h-1 bg-secondary rounded-full overflow-hidden mb-8">
                  <div 
                    className="h-full bg-primary rounded-full transition-all duration-300"
                    style={{ 
                      width: currentStep === "artist-date" ? "20%" : 
                            currentStep === "venue" ? "40%" : 
                            currentStep === "budget" ? "60%" : 
                            currentStep === "brief" ? "80%" : "100%"
                    }}
                  />
                </div>
                
                {renderStepContent()}
                
                <div className="flex justify-end mt-10">
                  {currentStep !== "artist-date" && (
                    <Button 
                      variant="outline" 
                      className="mr-4"
                      onClick={() => {
                        switch (currentStep) {
                          case "venue":
                            setCurrentStep("artist-date");
                            break;
                          case "budget":
                            setCurrentStep("venue");
                            break;
                          case "brief":
                            setCurrentStep("budget");
                            break;
                          case "confirmation":
                            setCurrentStep("brief");
                            break;
                        }
                      }}
                    >
                      Back
                    </Button>
                  )}
                  
                  <Button 
                    className="gap-1.5"
                    onClick={goToNextStep}
                    disabled={isSubmitting}
                  >
                    {getButtonText()}
                    {!isSubmitting && currentStep !== "confirmation" && (
                      <ChevronRightIcon className="w-4 h-4" />
                    )}
                    {isSubmitting && (
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    )}
                  </Button>
                </div>
              </>
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
};

export default BookingRequest;
