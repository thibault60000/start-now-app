/* eslint-disable @typescript-eslint/no-non-null-assertion -- allow */

// Import defineConfig function from "drizzle-kit" package
import { defineConfig } from "drizzle-kit";

// Define and export the configuration object using defineConfig function
export default defineConfig({
  // Path to the schema file for the database migrations
  schema: "./src/db/schema.ts",

  // Output directory for generated migrations
  out: "./src/db/migrations",

  // Database dialect (e.g., PostgreSQL)
  dialect: "postgresql",

  // Database credentials, including the URL (with non-null assertion)
  dbCredentials: {
    url: process.env.POSTGRES_URL!, // Non-null assertion used for environment variable
  },

  // Enable verbose logging for database operations
  verbose: true,

  // Enable strict mode for configuration validation
  strict: true,
});
