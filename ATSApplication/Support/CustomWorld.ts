import {
  Browser,
  BrowserContext,
  Page
} from "@playwright/test";

import {
  IWorldOptions,
  setWorldConstructor,
  World
} from "@cucumber/cucumber";

import { LoginPage } from "../Pages/LoginPage";

export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  loginPage!: LoginPage;

  constructor(options: IWorldOptions) {
    super(options);
  }
}

setWorldConstructor(CustomWorld);