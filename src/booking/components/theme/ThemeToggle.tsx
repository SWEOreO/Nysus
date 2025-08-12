
import { Toggle } from "@/booking/components/ui/toggle";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  
  return (
    <div className="flex items-center">
      <Sun className="h-[14px] w-[14px] rotate-0 scale-100 mr-2 transition-all dark:rotate-90 dark:scale-0" />
      <Toggle
        variant="apple"
        aria-label="Toggle theme"
        pressed={theme === "dark"}
        onPressedChange={(pressed: any) => setTheme(pressed ? "dark" : "light")}
        className="h-[22px] w-[40px] rounded-full p-0.5 transition-colors"
      >
        <div
          className={`h-[16px] w-[16px] rounded-full bg-white transition-transform ${
            theme === "dark" ? "translate-x-[calc(100%-1px)]" : "translate-x-0"
          }`}
        />
      </Toggle>
      <Moon className="h-[14px] w-[14px] rotate-90 scale-0 ml-2 transition-all dark:rotate-0 dark:scale-100" />
    </div>
  );
}
