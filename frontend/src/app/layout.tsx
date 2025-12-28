import type { Metadata } from "next";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Suspense } from "react"; 
import { Libre_Baskerville, Space_Grotesk } from "next/font/google";
import ClientLayoutContent from "@/components/ClientLayoutContent";

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-libre-baskerville",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Kunjung",
  description: "Curated villas in Bandung",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#FCFBF7]">
        <Suspense fallback={null}>
          <ClientLayoutContent>{children}</ClientLayoutContent>
        </Suspense>
      </body>
    </html>
  );
}
