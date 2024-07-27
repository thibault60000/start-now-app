import type { Metadata } from "next";
import Script from "next/script";
import * as Sentry from "@sentry/nextjs";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Toaster } from "@/components/toaster";

export const metadata: Metadata = {
  title: "Dashboard | Lemon Squeezy Next.js Subscription Boilerplate",
};

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  Sentry.captureException(new Error("This is a test error"));

  return (
    <>
      {/* Load the Lemon Squeezy's Lemon.js script before the page is interactive. */}
      <Script
        src="https://app.lemonsqueezy.com/js/lemon.js"
        strategy="beforeInteractive"
      />

      <div className="text-surface-500 grid h-lvh grid-cols-[270px_1fr] text-sm leading-6">
        <Sidebar />
        {children}
      </div>
      <Toaster position="bottom-right" />
    </>
  );
}
