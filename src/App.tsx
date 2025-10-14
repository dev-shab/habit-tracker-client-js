import type { ReactNode } from "react";
import { ThemeProvider } from "@/components/ui/theme-provider";

interface AppProps {
  children?: ReactNode;
}

const App = ({ children }: AppProps) => {
  return (
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      {children}
    </ThemeProvider>
  );
};

export default App;
