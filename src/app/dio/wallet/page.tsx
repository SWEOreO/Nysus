'use client';

import { ThemeProvider } from "@/booking/components/theme/ThemeProvider";
import { TooltipProvider } from "@/booking/components/ui/tooltip";
import { LanguageProvider } from "@/booking/lib/i18n/LanguageContext";
import Wallet from "@/booking/pages/Wallet";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

export default function DioWalletPage() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark">
        <LanguageProvider>
          <TooltipProvider>
            <Wallet />
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
} 