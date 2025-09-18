import { WdioDemoAppBasePage } from "./WdioDemoAppBasePage";

export class WdioDemoAppSignUpPage extends WdioDemoAppBasePage {
  async redirectToSignUpModule() {
    await this.waitAndClick('//android.view.View[@content-desc="Login"]');
    await this.waitAndClick('//android.widget.TextView[@text="Sign up"]');
  }

  async signUpAccounts(email, password, confirmPassword) {
    await this.waitAndType(
      '//android.widget.EditText[@content-desc="input-email"]',
      email
    );
    await this.waitAndType(
      '//android.widget.EditText[@content-desc="input-password"]',
      password
    );
    await this.waitAndType(
      '//android.widget.EditText[@content-desc="input-repeat-password"]',
      confirmPassword
    );

    await this.waitAndClick(
      '//android.view.ViewGroup[@content-desc="button-SIGN UP"]'
    );

    await driver.pause(2000);
  }

  async validErrorMsgs(locator, errMsg){
     await this.assertTxtPrompt(locator, errMsg)
  }
}
