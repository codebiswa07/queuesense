import "./globals.css";
import { AuthProvider } from "@/hooks/useAuth";
import Navbar from "@/components/Navbar";
import Chatbot from "@/components/Chatbot";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "QueueSense – Real-Time Student Event Network",
  description: "Discover and RSVP to college events in real-time",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Syne:wght@700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ background: "#080C14" }}>
        <AuthProvider>
          <Navbar />
          <main>{children}</main>
          <Chatbot />
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: "#0D1220",
                color: "#F1F5F9",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "0.75rem",
                fontSize: "0.875rem",
              },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
