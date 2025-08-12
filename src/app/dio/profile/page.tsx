'use client';

import { ThemeProvider } from "@/booking/components/theme/ThemeProvider";
import { TooltipProvider } from "@/booking/components/ui/tooltip";
import { LanguageProvider } from "@/booking/lib/i18n/LanguageContext";
import Profile from "@/booking/pages/Profile";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

export default function DioProfilePage() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark">
        <LanguageProvider>
          <TooltipProvider>
            <Profile />
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
} 