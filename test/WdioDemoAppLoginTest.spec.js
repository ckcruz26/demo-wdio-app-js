import { WdioDemoAppLoginPage } from "../page/WdioDemoAppLoginPage";

describe("Login Suite", () => {
  const demoLoginPage = new WdioDemoAppLoginPage();

  beforeEach("Open Login Module", async () => {
    await driver.activateApp("com.wdiodemoapp");
    await demoLoginPage.redirectToLoginModule();
  });

  afterEach("Terminate Application", async () => {
    await driver.terminateApp("com.wdiodemoapp");
  });

  it("Login with Valid Credentials", async () => {
    await demoLoginPage.loginCredentials("email@yahoo.com", "P@ssw0rd1.");
  });

  it("Assert the Error Message in Input Credentials", async () => {
    await demoLoginPage.loginCredentials("email@yahoo.com", "1231321");
    await demoLoginPage.assertTxtPrompt(
      '//android.widget.TextView[@text="Please enter at least 8 characters"]',
      "Please enter at least 8 characters"
    );
  });
});
