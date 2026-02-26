import { ThemeProvider, CssBaseline, createTheme } from "@mui/material";
import { useMemo, useState } from "react";
import AppRoutes from "./routes/AppRoutes";

export default function App() {
  const [mode, setMode] = useState("light");

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          background: {
            default: mode === "dark" ? "#121212" : "#fafafa",
            paper: mode === "dark" ? "#1e1e1e" : "#ffffff",
          },
        },
      }),
    [mode]
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppRoutes
        toggleTheme={() =>
          setMode((prev) => (prev === "light" ? "dark" : "light"))
        }
        mode={mode}
      />
    </ThemeProvider>
  );
}
