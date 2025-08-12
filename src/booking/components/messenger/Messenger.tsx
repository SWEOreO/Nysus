import { Message } from "@/booking/components/messenger/Message";
import { Button } from "@/booking/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle
} from "@/booking/components/ui/dialog";
import {
  ArrowRight,
  Bot,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  MessageSquare,
  Send,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { toast } from "react-toastify";

// Mock data for chat messages
const initialMessages = [
  {
    id: "msg-1",
    sender: "system",
    content: "Hello! I'm Dio, your contract assistant. How can I help you today?",
    timestamp: "10:05 AM",
  },
];

interface MessengerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const Messenger: React.FC<MessengerProps> = ({ open, onOpenChange }) => {
  const [messages, setMessages] = useState(initialMessages);
  const [inputValue, setInputValue] = useState("");
  const [showContractPreview, setShowContractPreview] = useState(false);
  const [isContractFinalized, setIsContractFinalized] = useState(false);
  const router = useRouter();
  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage = {
      id: `msg-${messages.length + 1}`,
      sender: "user",
      content: inputValue,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    // Simulate response after a short delay
    setTimeout(() => {
      const responseMessage = {
        id: `msg-${messages.length + 2}`,
        sender: "system",
        content: getResponseBasedOnUserInput(inputValue),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      
      setMessages((prev) => [...prev, responseMessage]);
      
      // Show contract preview after a few messages
      if (messages.length > 3) {
        setShowContractPreview(true);
      }
    }, 1000);
  };

  // Simple function to simulate dynamic responses
  const getResponseBasedOnUserInput = (input: string) => {
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes("contract") || lowerInput.includes("agreement")) {
      return "I can help you create a performance contract. Let's start with the basics. What type of event is this for? (e.g., corporate event, wedding, festival)";
    }
    
    if (lowerInput.includes("event") || lowerInput.includes("performance")) {
      return "Great! For this event, I'll need some key details:\n\n1. Event date and time\n2. Venue location\n3. Performance duration\n4. Fee structure\n\nCould you provide these details?";
    }
    
    if (lowerInput.includes("payment") || lowerInput.includes("fee") || lowerInput.includes("deposit")) {
      return "Let's discuss payment terms. I recommend a 50% deposit to secure the date, with the remaining balance due on the day of the event. Does this work for your situation?";
    }
    
    if (lowerInput.includes("clause") || lowerInput.includes("terms")) {
      return "I can suggest some standard clauses for your contract:\n\n• Force majeure protection\n• Cancellation policy (30-day notice)\n• Technical requirements\n• Meals and accommodation\n\nWould you like me to include these in your contract?";
    }
    
    return "Thank you for that information. Is there anything specific you'd like to discuss about the contract terms or performance details?";
  };

  const handleDownloadContract = () => {
    // In a real app, this would generate and download a PDF
    toast.success("Your contract draft has been downloaded successfully.");
  };

  const handleFinalizeContract = () => {
    toast.success( "Your contract has been finalized and saved to your account.");
    
    // Show the finalized screen
    setIsContractFinalized(true);
  };

  const handleNavigateToContracts = () => {
    handleCloseMessenger();
    router.push("/contracts");
  };

  const handleCloseMessenger = () => {
    onOpenChange(false);
    // Reset states after closing animation completes
    setTimeout(() => {
      setIsContractFinalized(false);
    }, 300);
  };

  return (
    <>
      {/* Fixed messenger button */}
      {!open && (
        <div className="fixed bottom-6 right-6 z-50">
          <Button 
            className="h-14 w-14 rounded-full shadow-lg"
            onClick={() => onOpenChange(true)}
          >
            <MessageSquare className="h-6 w-6" />
          </Button>
        </div>
      )}

      {/* Full messenger UI as Dialog instead of Sheet for more screen space */}
      <Dialog open={open} onOpenChange={handleCloseMessenger}>
        <DialogContent 
          className="max-w-5xl w-[95vw] h-[85vh] p-0 flex flex-col overflow-hidden"
        >
          {isContractFinalized ? (
            <div className="flex flex-col items-center justify-center h-full p-6 text-center space-y-6">
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="h-12 w-12 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold">Contract Finalized!</h2>
              <p className="text-muted-foreground max-w-md">
                Your contract has been finalized and saved to your account. You can access it anytime from your Contracts dashboard.
              </p>
              <div className="flex gap-4 mt-6">
                <Button 
                  variant="outline" 
                  onClick={handleCloseMessenger}
                >
                  Close
                </Button>
                <Button 
                  onClick={handleNavigateToContracts}
                >
                  View in Contracts
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex h-full">
              {/* Main chat area */}
              <div className={`flex-1 flex flex-col h-full ${showContractPreview ? 'border-r' : ''}`}>
                {/* Chat header */}
                <div className="border-b p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bot className="h-5 w-5 text-primary" />
                      <DialogTitle className="text-base font-semibold">Contract Assistant</DialogTitle>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={handleCloseMessenger}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Messages area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((message) => (
                    <Message
                      key={message.id}
                      content={message.content}
                      timestamp={message.timestamp}
                      isUser={message.sender === "user"}
                    />
                  ))}
                </div>

                {/* Input area */}
                <div className="border-t p-4">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Type your message..."
                      className="flex-1 bg-secondary/30 border-0 rounded-full px-4 py-2 focus:ring-1 focus:ring-primary"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          handleSendMessage();
                        }
                      }}
                    />
                    <Button 
                      size="icon" 
                      onClick={handleSendMessage}
                      disabled={!inputValue.trim()}
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex justify-center mt-2">
                    <span className="text-xs text-muted-foreground">
                      Dio is an AI assistant designed to help with contracts
                    </span>
                  </div>
                </div>
              </div>

              {/* Contract preview sidebar - expandable */}
              <div className={`h-full flex flex-col ${showContractPreview ? 'w-[350px]' : 'w-[50px]'} transition-width duration-300 ease-in-out border-l`}>
                {!showContractPreview ? (
                  <Button 
                    variant="ghost" 
                    onClick={() => setShowContractPreview(true)}
                    className="h-full w-full flex flex-col items-center justify-center gap-4 text-xs text-muted-foreground hover:bg-secondary/20"
                  >
                    <FileText className="h-5 w-5" />
                    <ChevronRight className="h-4 w-4" />
                    <span className="rotate-90">Preview</span>
                  </Button>
                ) : (
                  <>
                    <div className="p-3 border-b bg-secondary/20">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-primary" />
                          <h4 className="text-sm font-medium">Contract Preview</h4>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-6 w-6"
                          onClick={() => setShowContractPreview(false)}
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto p-4">
                      <div className="space-y-5 text-sm">
                        <h3 className="font-bold text-base">Performance Agreement</h3>
                        
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground">Event</p>
                          <p className="font-medium">Summer Festival Performance</p>
                        </div>
                        
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground">Date</p>
                          <p className="font-medium">June 15, 2024</p>
                        </div>
                        
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground">Venue</p>
                          <p className="font-medium">Riverside Park Amphitheater</p>
                        </div>
                        
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground">Fee</p>
                          <p className="font-medium">$2,500</p>
                        </div>
                        
                        <div className="space-y-2">
                          <p className="text-xs text-muted-foreground">Payment Schedule</p>
                          <div className="text-xs space-y-1 pl-2">
                            <p>• 50% deposit ($1,250) due at signing</p>
                            <p>• Remaining balance ($1,250) due day of event</p>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <p className="text-xs text-muted-foreground">Performance Details</p>
                          <div className="text-xs space-y-1 pl-2">
                            <p>• Set time: 8:00 PM - 9:30 PM</p>
                            <p>• Sound check: 5:00 PM</p>
                            <p>• 90-minute performance</p>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <p className="text-xs text-muted-foreground">Terms</p>
                          <div className="text-xs space-y-1 pl-2">
                            <p>• 30-day cancellation policy</p>
                            <p>• Force majeure clause included</p>
                            <p>• Technical rider attached</p>
                            <p>• Meals and accommodation provided</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-4 border-t space-y-2">
                      <Button 
                        size="sm" 
                        className="w-full text-xs gap-1"
                        onClick={handleDownloadContract}
                      >
                        Download Draft
                        <Download className="h-3 w-3" />
                      </Button>
                      <Button 
                        variant="default" 
                        size="sm" 
                        className="w-full text-xs gap-1"
                        onClick={handleFinalizeContract}
                      >
                        Finalize Contract
                        <ArrowRight className="h-3 w-3" />
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};
