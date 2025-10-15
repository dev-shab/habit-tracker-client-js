import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ui/theme-provider";
import { Button } from "@/components/ui/button";

export function ModeToggle() {
  const { theme, setTheme } = useTheme();

  return theme === "light" ? (
    <Button variant="ghost" size="icon" aria-label="Submit" onClick={() => setTheme("dark")}>
      <Moon />
    </Button>
  ) : (
    <Button variant="ghost" size="icon" aria-label="Submit" onClick={() => setTheme("light")}>
      <Sun />
    </Button>
  );
}
