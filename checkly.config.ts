/* eslint-disable import/no-extraneous-dependencies */

// Import necessary functions and constructs from "checkly" and "checkly/constructs"
import { defineConfig } from "checkly";
import { EmailAlertChannel, Frequency } from "checkly/constructs";

// Create an instance of EmailAlertChannel for sending email alerts
const emailChannel = new EmailAlertChannel("email-channel-1", {
  address: `${process.env.CHECKLY_EMAIL_ADDRESS}`, // Email address from environment variable
  sendDegraded: true, // Flag to send alerts for degraded checks
});

// Define the Checkly configuration using defineConfig function
export const config = defineConfig({
  projectName: "Next.js Boilerplate", // Name of the Checkly project
  logicalId: "nextjs-boilerplate", // Logical ID for the Checkly configuration
  repoUrl: "https://github.com/thibault60000/saas-test-lemonsqueezye", // TODO : GitHub repository URL
  checks: {
    locations: ["eu-west-1", "us-east-1"], // Check locations
    tags: ["website"], // Tags associated with the checks
    runtimeId: "2024.07", // Runtime ID/version
    environmentVariables: [
      {
        key: "PRODUCTION_URL",
        value: `${process.env.NEXT_PUBLIC_APP_URL}`, // Production URL from environment variable
      },
    ],
    browserChecks: {
      frequency: Frequency.EVERY_24H, // Frequency of browser checks
      testMatch: "**/tests/e2e/**/*.check.spec.ts", // Glob pattern for test files
      alertChannels: [emailChannel], // Alert channels for browser checks
    },
  },
  cli: {
    runLocation: "eu-west-1", // CLI run location
    reporters: ["list"], // CLI reporters
  },
});

// Export the configuration object as default
export default config;
