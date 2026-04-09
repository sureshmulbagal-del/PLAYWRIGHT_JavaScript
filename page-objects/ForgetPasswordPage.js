import { expect, Locator, page } from "@playwright/test";
export class ForgetPassword {
    page = page;
    EmailTextBox = Locator
    SendPasswordButton = Locator
    ForgetPasswordText = Locator
    ForgetPasswordTextSuccessMessage = Locator

    constructor(page= this.page) {
    //this.page = page
    this.page = page
    this.EmailTextBox = page.locator('#email')
    this.SendPasswordButton = page.Locator('#submit')
    this.ForgetPasswordText = page.text("Forgotten Password")
    this.ForgetPasswordTextSuccessMessage = page.text("Your password will be sent to the following email")
    };

    async entertext(emailtext = String) {
    await this.EmailTextBox.fill(emailtext);
  }
  async SendPasswordButton() {
    await this.SendPasswordButton.click();
  }

  async ForgetPasswordTextSuccessMessage() {
    await this.expect.ForgetPasswordTextSuccessMessage.toBeVisible();
    
  }
}