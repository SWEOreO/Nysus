'use client'
import { ThemeToggle } from "@/booking/components/theme/ThemeToggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/booking/components/ui/dropdown-menu";
import { useLanguage } from "@/booking/lib/i18n/LanguageContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  BellIcon,
  Globe,
  SearchIcon
} from "lucide-react";

export function Navbar() {
  const { language, changeLanguage, translations } = useLanguage();
  
  return (
    <div className="flex h-[60px] items-center border-b border-border/50 px-4 bg-background/95 backdrop-blur-md sticky top-0 z-20">
      <div className="flex-1">
        <div className="relative w-full max-w-sm">
          <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input 
            placeholder={translations.search}
            className="pl-9 bg-secondary/50 border-secondary focus-visible:ring-1 focus-visible:ring-primary/50"
          />
        </div>
      </div>
      
      <div className="flex items-center justify-end gap-4">
        <ThemeToggle />
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="gap-1.5 border-secondary">
              <Globe className="h-4 w-4" />
              <span className="text-sm">{language.toUpperCase()}</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            <DropdownMenuItem 
              className="cursor-pointer"
              onClick={() => changeLanguage('en')}
            >
              English
            </DropdownMenuItem>
            <DropdownMenuItem 
              className="cursor-pointer"
              onClick={() => changeLanguage('zh')}
            >
              中文
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        
        <Button variant="ghost" size="icon" className="relative">
          <BellIcon className="h-5 w-5" />
          <span className="absolute -top-1 -right-1 h-4 w-4 bg-primary text-[10px] font-medium rounded-full flex items-center justify-center">
            3
          </span>
        </Button>
      </div>
    </div>
  );
}
