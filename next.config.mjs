import { withSentryConfig } from "@sentry/nextjs";

const nextConfig = {
  reactStrictMode: true,
};
/** @type {import('next').NextConfig} */
export default withSentryConfig(
  nextConfig,
  {
    silent: false,
    org: "lemonsqueezy-sw",
    project: "javascript-nextjs",
    authToken: process.env.SENTRY_AUTH_TOKEN,
  },
  {
    automaticVercelMonitors: true,
  },
);
