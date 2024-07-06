import { withSentryConfig } from "@sentry/nextjs";

const nextConfig = {
  reactStrictMode: true,
};

const sentryConfig = {
  org: "lemonsqueezy-sw",
  project: "javascript-nextjs",
  authToken: process.env.SENTRY_AUTH_TOKEN,
  silent: false,
  // silent: !process.env.CI,
  // widenClientFileUpload: true,
  hideSourceMaps: true,
  disableLogger: true,
  automaticVercelMonitors: true,
};

/** @type {import('next').NextConfig} */
export default withSentryConfig(nextConfig, sentryConfig);
