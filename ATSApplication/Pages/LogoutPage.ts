import { Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LogoutPage extends BasePage {
  constructor(page: Page) { super(page); }

  async clickUsernameMenu() { 
    // Try to find dropdown trigger by various selectors
    try {
      // Try to find user menu by class or ID patterns
      await this.page.locator(`[class*='user'], [id*='user'], .dropdown-toggle, [aria-label*='user']`).first().waitFor({ state: "attached", timeout: 10000 });
      await this.page.locator(`[class*='user'], [id*='user'], .dropdown-toggle, [aria-label*='user']`).first().click({ force: true });
    } catch (e) {
      // Fallback: try clicking by text
      try {
        await this.clickByText('Profile');
      } catch (e2) {
        // Last resort: try topright menu\n        await this.page.locator(`a:nth-child(-1n+3)`).first().click({ force: true });
      }
    }
  }

  async clickLogoutButton() { 
    await this.clickByText('Logout');
  }

  async closeBrowser() {
    await this.page.close();
  }
}
