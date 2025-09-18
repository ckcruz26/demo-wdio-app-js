import { faker } from "@faker-js/faker";
import { WdioDemoAppSignUpPage } from "../page/WdioDemoAppSignUpPage";

describe("Sign Up Suite", () => {
  const demoSignUpPage = new WdioDemoAppSignUpPage();

  // Helper to generate test data
  const generateCredentials = () => {
    const email = faker.internet.email();
    const password = faker.internet.password({ length: 10 });
    return { email, password };
  };

  beforeEach("Open and Redirect to Sign Up", async () => {
    await driver.activateApp("com.wdiodemoapp");
    await demoSignUpPage.redirectToSignUpModule();
  });

  afterEach("Terminate Application", async () => {
    await driver.terminateApp("com.wdiodemoapp");
  });

  it("should sign up successfully when all fields are filled", async () => {
    const { email, password } = generateCredentials();

    await demoSignUpPage.signUpAccounts(email, password, password);
    // 👉 Optional: add assertion here kung may success toast / redirect
  });

  it("should show validation errors when required fields are empty", async () => {
    const password = faker.internet.password({ length: 10 });

    await demoSignUpPage.signUpAccounts("", password, "");
    
    await demoSignUpPage.validErrorMsgs(
      '//android.widget.TextView[@text="Please enter a valid email address"]',
      "Please enter a valid email address"
    );

    await demoSignUpPage.validErrorMsgs(
      '//android.widget.TextView[@text="Please enter the same password"]',
      "Please enter the same password"
    );
  });
});
