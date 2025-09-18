import { WdioDemoAppBasePage } from "./WdioDemoAppBasePage";

export class WdioDemoAppLoginPage extends WdioDemoAppBasePage {
  async redirectToLoginModule() {
    await this.waitAndClick('//android.view.View[@content-desc="Login"]');
  }

  async loginCredentials(email, password) {
    await this.waitAndType(
      '//android.widget.EditText[@content-desc="input-email"]',
      email
    );

    await this.waitAndType(
      '//android.widget.EditText[@content-desc="input-password"]',
      password
    );

    await this.waitAndClick(
      '//android.view.ViewGroup[@content-desc="button-LOGIN"]',
      "LOGIN"
    );
  }

  async validTheErrorPrompt(locator, value){
    await this.assertTxtPrompt(locator, value)
  }

  
}
