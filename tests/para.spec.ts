import { test, expect } from "@playwright/test";

test("Verify ParaBank home page loads with expected title", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("ParaBank | Welcome | Online Banking");
});
