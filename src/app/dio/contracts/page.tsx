'use client';

import { ThemeProvider } from "@/booking/components/theme/ThemeProvider";
import { TooltipProvider } from "@/booking/components/ui/tooltip";
import { LanguageProvider } from "@/booking/lib/i18n/LanguageContext";
import Contracts from "@/booking/pages/Contracts";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

export default function DioContractsPage() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark">
        <LanguageProvider>
          <TooltipProvider>
            <Contracts />
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
} 