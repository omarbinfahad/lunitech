import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Import your new components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Lunitech | AI Studio",
  description: "A creative AI studio for future companies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-black text-white antialiased`}>
        {/* The Navbar will appear at the top of EVERY page */}
        <Navbar />
        
        {/* The current page (like your landing page) loads here */}
        {children}
        
        {/* The Footer will appear at the bottom of EVERY page */}
        <Footer />
      </body>
    </html>
  );
}