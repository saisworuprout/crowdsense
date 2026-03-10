import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { GoogleAnalytics } from "@next/third-parties/google";

import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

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
    <html lang="en" className={cn("font-sans antialiased", inter.variable)}>
      <body>
        <ClerkProvider
          localization={{
            signIn: {
              start: {
                title: 'CrowdSense',
                subtitle: ' ',
              },
            },
            signUp: {
              start: {
                title: 'CrowdSense',
                subtitle: ' ',
              },
            },
          }}
        >
          <Navbar
            authSlot={
              <>
                <Show when="signed-out">
                  <SignInButton />
                  <SignUpButton />
                </Show>
                <Show when="signed-in">
                  <UserButton />
                </Show>
              </>
            }
            mobileAuthSlot={
              <>
                <Show when="signed-out">
                  <div className="flex w-full gap-2 *:flex-1">
                    <SignInButton />
                    <SignUpButton />
                  </div>
                </Show>
                <Show when="signed-in">
                  <div className="flex justify-center w-full">
                    <UserButton />
                  </div>
                </Show>
              </>
            }
          />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID || "G-PLACEHOLDER"} />
        </ClerkProvider>
      </body>
    </html>
  );
}
