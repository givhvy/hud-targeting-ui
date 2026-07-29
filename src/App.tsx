import { ThemeProvider } from "next-themes";
import Page from "@/components/ui/demo";

export function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark">
      <Page />
    </ThemeProvider>
  );
}

export default App;
