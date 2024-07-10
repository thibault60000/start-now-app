// Import the withSentryConfig function from the @sentry/nextjs package.
// This function is used to wrap the Next.js configuration with Sentry's configuration.
import { withSentryConfig } from "@sentry/nextjs";

// Define the basic Next.js configuration object.
// reactStrictMode helps identify potential problems in the application by running extra checks and warnings.
const nextConfig = {
  reactStrictMode: true,

  // TODO : Use local image on libraries components and remove that 
  images: {
    remotePatterns: [
        {
            protocol: 'https',
            hostname: '**',
            port: '',
            pathname: '**',
        },
    ],
},
};

// Define the Sentry configuration object.
// This includes organization and project identifiers, as well as an authentication token and other options.
const sentryConfig = {
  org: process.env.SENTRY_ORG_NAME, // The name of the organization in Sentry.
  project: process.env.SENTRY_PROJECT_NAME, // The name of the project in Sentry.
  authToken: process.env.SENTRY_AUTH_TOKEN, // The authentication token for Sentry, retrieved from environment variables.
  silent: false, // If true, suppresses all logs from the Sentry webpack plugin.
  disableLogger: true, // If true, disables the Sentry logger.
  automaticVercelMonitors: true, // If true, automatically configures Sentry monitors for Vercel deployments.
};

/** @type {import('next').NextConfig} */
// Export the combined configuration, wrapping the Next.js configuration with the Sentry configuration.
export default withSentryConfig(nextConfig, sentryConfig);
