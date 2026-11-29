// The root App Router layout provides metadata, global styles, and shared client state.
import "../styles.css";
import { AppProviders } from "../src/context/AppContext.jsx";
import AppLayout from "../src/components/AppLayout.jsx";

export const metadata = {
  title: "Current — India Flood Response",
  description: "A bilingual India flood-response app with live CWC station warnings and nationwide request intake.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body>
        <AppProviders>
          <AppLayout>{children}</AppLayout>
        </AppProviders>
      </body>
    </html>
  );
}
