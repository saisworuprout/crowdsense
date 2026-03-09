import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { GoogleAnalytics } from "@next/third-parties/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "CrowdSense — Smart Trip Planner for Patna",
  description:
    "Plan your perfect Patna trip in minutes. Explore places, understand crowd levels, book services, and generate optimized itineraries.",
  openGraph: {
    title: "CrowdSense — Smart Trip Planner for Patna",
    description: "Plan your perfect Patna trip in minutes. Explore places and understand crowd levels.",
    type: "website",
    siteName: "CrowdSense",
  },
  twitter: {
    card: "summary_large_image",
    title: "CrowdSense — Smart Trip Planner for Patna",
    description: "Plan your perfect Patna trip in minutes.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" className={cn("font-sans antialiased", inter.variable)}>
        <body>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID || "G-PLACEHOLDER"} />
        </body>
      </html>
    </ClerkProvider>
  );
}
