import { loginPage } from "../pageobjects/login.page.js";
import { inventoryPage } from "../pageobjects/inventory.page.js";

describe("Test-case 006", () => {
  beforeEach(async () => {
    await loginPage.goto();
    await loginPage.setUsernameInput("standard_user");
    await loginPage.setPasswordInput("secret_sauce");
    await loginPage.clickLoginButton();
  });
  it("Sorting", async () => {
    const sortingCases = [
      ["az", inventoryPage.getNames, (a, b) => a.localeCompare(b)],
      ["za", inventoryPage.getNames, (a, b) => b.localeCompare(a)],
      ["lohi", inventoryPage.getPrices, (a, b) => a - b],
      ["hilo", inventoryPage.getPrices, (a, b) => b - a],
    ];

    for (const [option, getter, compare] of sortingCases) {
      await inventoryPage.verifySorting(option, getter, compare);
    }
  });
});
