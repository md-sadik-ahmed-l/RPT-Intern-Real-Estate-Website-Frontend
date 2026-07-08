"use client";

import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { ThemeProvider } from "@/components/ThemeProvider";
import { useAOS } from "@/hooks/useAOS";

export default function ClientLayout({ children }) {
  useAOS();

  return (
    <ThemeProvider>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <ScrollToTop />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#1D3557",
            color: "#fff",
          },
        }}
      />
    </ThemeProvider>
  );
}
