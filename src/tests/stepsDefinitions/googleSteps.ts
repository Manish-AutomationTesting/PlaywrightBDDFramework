import { Given, When, Then } from "@cucumber/cucumber";
import { chromium, Browser, Page } from "playwright";
import { expect } from "@playwright/test";

let browser: Browser;
let page: Page;

Given("I navigate to Google homepage", async ()=> {
  browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  page = await context.newPage();

  await page.goto("https://www.google.com");
  await page.waitForLoadState("domcontentloaded");
});

When('I enter {string} into the Search bar', async function (searchText: string) {
  const searchBox = page.locator('textarea[name="q"]');
  await searchBox.fill(searchText);
});

When("I click the search button", async function () {
  // Google hides the button until Enter is pressed
  await page.keyboard.press("Enter");
});

Then('I should see search result related to {string}', async function (keyword: string) {
  await page.waitForSelector("#search");

  const bodyText = await page.locator("body").innerText();
  expect(bodyText.toLowerCase()).toContain(keyword.toLowerCase());

  await browser.close();
});