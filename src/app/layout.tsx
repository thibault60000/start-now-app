import type { Metadata } from "next";
import { SessionProvider } from "next-auth/react";
import {
  Noto_Sans as FontSans,
  Orbitron as FontOrbitron,
} from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Start Now",
};

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
});
const orbitronFont = FontOrbitron({
  subsets: ["latin"],
  variable: "--font-heading",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full touch-manipulation">
      <body
        suppressHydrationWarning
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          fontSans.variable,
          orbitronFont.variable,
        )}
      > <SessionProvider>
        {children}
        </SessionProvider>
      </body>
    </html>
  );
}
