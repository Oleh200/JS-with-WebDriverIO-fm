import { loginPage } from "../pageobjects/login.page.js";
import { inventoryPage } from "../pageobjects/inventory.page.js";

describe("Test-case 001-003", () => {
  beforeEach(async () => {
    await loginPage.goto();
  });

  it("Valid Login", async () => {
    await loginPage.setUsernameInput("standard_user");
    await loginPage.verifyLoginfield("standard_user");
    await loginPage.setPasswordInput("secret_sauce");
    await loginPage.verifyPasswordfield("secret_sauce");
    await loginPage.clickLoginButton();
    await inventoryPage.verifyInventoryPageOpened("Products");
  });

  it("Login with invalid password", async () => {
    await loginPage.goto();
    await loginPage.setUsernameInput("standard_user");
    await loginPage.verifyLoginfield("standard_user");
    await loginPage.setPasswordInput("password_value");
    await loginPage.verifyPasswordfield("password_value");
    await loginPage.clickLoginButton();
    await loginPage.verifyUserNotLoginPage(
      "Epic sadface: Username and password do not match any user in this service",
    );
  });

  it("Login with invalid login", async () => {
    await loginPage.setUsernameInput("standarD_user");
    await loginPage.verifyLoginfield("standarD_user");
    await loginPage.setPasswordInput("secret_sauce");
    await loginPage.verifyPasswordfield("secret_sauce");
    await loginPage.clickLoginButton();
    await loginPage.verifyUserNotLoginPage(
      "Epic sadface: Username and password do not match any user in this service",
    );
  });
});
