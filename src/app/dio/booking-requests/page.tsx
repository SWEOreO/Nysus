'use client';

import { ThemeProvider } from "@/booking/components/theme/ThemeProvider";
import { TooltipProvider } from "@/booking/components/ui/tooltip";
import { LanguageProvider } from "@/booking/lib/i18n/LanguageContext";
import BookingRequests from "@/booking/pages/BookingRequests";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

export default function DioBookingRequestsPage() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark">
        <LanguageProvider>
          <TooltipProvider>
            <BookingRequests />
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
} 