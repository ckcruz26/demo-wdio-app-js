import { WdioDemoAppFormsPage } from "../page/WdioDemoAppFormsPage";

describe("Forms Suite", () => {
  const formsPage = new WdioDemoAppFormsPage();
  beforeEach("Open the App and Go to Forms", async () => {
    await driver.activateApp("com.wdiodemoapp");
    await formsPage.redirectToFormsModule();
  });

  afterEach("Terminate the App", async () => {
    await driver.terminateApp("com.wdiodemoapp");
  });

  it("Fill Up the Fields", async () => {
    await formsPage.fillUpTheFields("asdasdads");
  });
});
