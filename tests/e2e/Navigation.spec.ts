import percySnapshot from "@percy/playwright";
import { expect, test } from "@playwright/test";

// Define a test suite for navigation scenarios
test.describe("Navigation", () => {
  // Define a nested test suite for static pages
  test.describe("Static pages", () => {
    // Define a test case to take a screenshot of the homepage
    test("should take screenshot of the homepage", async ({ page }) => {
      // Navigate to the homepage
      await page.goto("/");

      // Assert that the heading "Sign in on Take Seat Onboard" is visible on the page
      await expect(
        page.getByRole("heading", {
          name: "Sign in on Take Seat Onboard",
        }),
      ).toBeVisible();

      // Take a snapshot of the page using Percy
      await percySnapshot(page, "Homepage");
    });
  });
});
