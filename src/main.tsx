import { createRoot, hydrateRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import { purgeExpiredStoredDetails } from "@/hooks/useLeadCapture";
import "./index.css";

// Once per page load, on every route: delete remembered download details that have expired.
purgeExpiredStoredDetails();

const rootElement = document.getElementById("root")!;
const app = (
  <HelmetProvider>
    <App />
  </HelmetProvider>
);

// If react-snap has pre-rendered the page, hydrate instead of render
if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
