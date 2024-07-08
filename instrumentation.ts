// This file is used to dynamically load Sentry configuration based on the runtime environment.

export async function register() {
  // Check if the application is running in a Node.js environment
  if (process.env.NEXT_RUNTIME === "nodejs") {
    // If running in Node.js, import the Sentry server configuration
    await import("./sentry.server.config");
  }

  // Check if the application is running in an Edge environment
  if (process.env.NEXT_RUNTIME === "edge") {
    // If running in an Edge environment, import the Sentry edge configuration
    await import("./sentry.edge.config");
  }
}
