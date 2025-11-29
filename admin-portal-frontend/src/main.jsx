import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ChakraProvider, extendTheme } from "@chakra-ui/react";
import App from "./App.jsx";
import ErrorBoundary from "./common/ErrorBoundary";
import "./styles/globals.css";

const theme = extendTheme({
  fonts: {
    heading: "Inter, sans-serif",
    body: "Inter, sans-serif",
  },
});

// Default to dark mode on first load (user requested dark by default)
try {
  document.documentElement.classList.add('dark');
} catch (e) {
  // ignore in environments without DOM
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ChakraProvider theme={theme}>
      <BrowserRouter>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </BrowserRouter>
    </ChakraProvider>
  </React.StrictMode>
);
