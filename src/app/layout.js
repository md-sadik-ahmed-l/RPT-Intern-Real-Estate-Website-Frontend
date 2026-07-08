import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/layout/ClientLayout";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "Homely - Find Your Dream Property",
  description:
    "Browse, search, and explore properties for rent or sale. Your trusted real estate platform with expert agents and premium listings.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${poppins.variable} ${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-background text-text antialiased">

        <ClientLayout>{children}</ClientLayout>
        
      </body>
    </html>
  );
}
