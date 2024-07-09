import { DrizzleAdapter } from "@auth/drizzle-adapter";
import NextAuth, { type NextAuthConfig } from "next-auth";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import Facebook from "next-auth/providers/facebook";
import { db } from "./db/schema";

// Destructure the NextAuth return values: handlers, auth, signIn, signOut
export const { handlers, auth, signIn, signOut } = NextAuth({
  // Configure NextAuth with DrizzleAdapter as the adapter, using the provided database schema
  adapter: DrizzleAdapter(db),

  // Configure GitHub & Google as the authentication provider
  providers: [GitHub, Google, Facebook],

  // Set the base path for NextAuth API routes
  basePath: "/api/auth",

  // Customize the signIn page URL
  pages: {
    signIn: "/", // Sign in page is set to the root URL
  },

  // Define callbacks for various authentication events
  callbacks: {
    authorized: ({ request: { nextUrl }, auth: midAuth }) => {
      console.log(
        "authorized callback",
        nextUrl.pathname,
        midAuth?.user?.email,
      );

      const isLoggedIn = Boolean(midAuth?.user); // Check if user is logged in
      const isOnDashboard = nextUrl.pathname.startsWith("/dashboard"); // Check if user is accessing the dashboard

      if (isOnDashboard) {
        // Redirect unauthenticated users to the login page
        return isLoggedIn;
      } else if (isLoggedIn) {
        // Redirect authenticated users to the dashboard
        return Response.redirect(new URL("/dashboard", nextUrl));
      }

      // Allow unauthenticated users to access other pages
      return true;
    },
  },
} satisfies NextAuthConfig); // Type assertion for NextAuthConfig
