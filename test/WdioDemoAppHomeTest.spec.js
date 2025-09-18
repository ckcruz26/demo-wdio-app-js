import { WdioDemoHomePage } from "../page/WdioDemoHomePage";

describe("Home Suite", () => {

  const demoHomePage = new WdioDemoHomePage();

  beforeEach("Open the App", async () => {
    await driver.activateApp("com.wdiodemoapp");
  });

  afterEach("Terminate the App", async () => {
    await driver.terminateApp("com.wdiodemoapp");
  });

  it("Visibility Check of Elements", async () => {
    await demoHomePage.visibleAllElementsAndTxt()
  });
});
