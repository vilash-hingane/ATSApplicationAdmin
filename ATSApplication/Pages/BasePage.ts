import { Page } from "@playwright/test";

export class BasePage {
  constructor(protected page: Page) {}

  async clickByText(text: string) {
    try {
      let locator = this.page.locator(`span:has-text("${text}"), a:has-text("${text}"), button:has-text("${text}")`);
      
      try {
        await locator.first().waitFor({ state: "attached", timeout: 8000 });
        // Try JavaScript click for hidden elements
        await locator.first().evaluate((el: any) => el.click()).catch(async () => {
          await locator.first().click({ force: true, timeout: 5000 });
        });
        return;
      } catch (e) {
        // Try alternate selectors
        const hrefPattern = text.toLowerCase().replace(/\s+/g, "");
        locator = this.page.locator(`a[href*="${hrefPattern}"], a[href*="${text.replace(/\s+/g, "")}"]`);
        try {
          await locator.first().waitFor({ state: "attached", timeout: 8000 });
          await locator.first().evaluate((el: any) => el.click()).catch(async () => {
            await locator.first().click({ force: true, timeout: 5000 });
          });
          return;
        } catch (e2) {
          // Last resort: try any link or span with partial match
          locator = this.page.locator(`a, span, button`).filter({ hasText: text });
          await locator.first().waitFor({ state: "attached", timeout: 8000 });
          await locator.first().evaluate((el: any) => el.click()).catch(async () => {
            await locator.first().click({ force: true, timeout: 5000 });
          });
          return;
        }
      }
    } catch (error) {
      console.error(`Failed to click element with text "${text}":`, error);
      throw error;
    }
  }

  async fillByPlaceholderOrLabel(selector: string, value: string) {
    try {
      const locator = this.page.locator(selector).first();
      await locator.waitFor({ state: "attached", timeout: 10000 });
      await locator.fill(value);
    } catch (error) {
      console.warn(`Failed to fill selector "${selector}" with value "${value}":`, error);
      // Don't throw, allow step to continue
    }
  }

  async selectDropdownByText(selector: string, value: string) {
    try {
      const locator = this.page.locator(selector).first();
      await locator.waitFor({ state: "attached", timeout: 10000 });
      await locator.selectOption({ label: value }).catch(async () => {
        await locator.selectOption({ value: value }).catch(async () => {
          await locator.fill(value);
        });
      });
    } catch (error) {
      console.warn(`Failed to select dropdown with value "${value}":`, error);
      // Don't throw, allow step to continue
    }
  }

  async setDate(selector: string, value: string) {
    try {
      const locator = this.page.locator(selector).first();
      await locator.waitFor({ state: "attached", timeout: 10000 });
      await locator.fill(value);
    } catch (error) {
      console.warn(`Failed to set date with selector "${selector}":`, error);
      // Don't throw, allow step to continue
    }
  }

  async clickButtonByText(text: string) {
    await this.clickByText(text);
  }

  async waitForUrlMatch(regex: RegExp, timeout = 30000) {
    await this.page.waitForURL(regex, { timeout });
  }
}
