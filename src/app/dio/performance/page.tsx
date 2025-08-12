'use client';

import { ThemeProvider } from "@/booking/components/theme/ThemeProvider";
import { TooltipProvider } from "@/booking/components/ui/tooltip";
import { LanguageProvider } from "@/booking/lib/i18n/LanguageContext";
import Performance from "@/booking/pages/Performance";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

export default function DioPerformancePage() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark">
        <LanguageProvider>
          <TooltipProvider>
            <Performance />
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
} 