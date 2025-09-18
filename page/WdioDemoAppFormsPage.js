import { WdioDemoAppBasePage } from "./WdioDemoAppBasePage";

export class WdioDemoAppFormsPage extends WdioDemoAppBasePage {
  async redirectToFormsModule() {
    await this.waitAndClick('//android.view.View[@content-desc="Forms"]');
  }

  async fillUpTheFields(inputVal) {
    const locators = {
      inputField: '//android.widget.EditText[@content-desc="text-input"]',
      inputResult:
        '//android.widget.TextView[@content-desc="input-text-result"]',
      switch: '//android.widget.Switch[@content-desc="switch"]',
      dropdownTrigger: '//android.widget.EditText[@resource-id="text_input"]',
      activeBtn: '//android.view.ViewGroup[@content-desc="button-Active"]',
    };

    const dropdownOptions = [
      "Select an item...",
      "webdriver.io is awesome",
      "Appium is awesome",
      "This app is awesome",
    ].map(
      (text) =>
        `//android.widget.CheckedTextView[@resource-id="android:id/text1" and @text="${text}"]`
    );

    await this.waitAndType(locators.inputField, inputVal);
    await this.assertTxtPrompt(locators.inputResult, inputVal);

    for (let i = 0; i < 3; i++) {
      await this.waitAndClick(locators.switch);
    }

    for (const option of dropdownOptions) {
      await this.waitAndClick(locators.dropdownTrigger);
      await this.waitAndClick(option);
    }

    await this.waitAndClick(locators.activeBtn);
  }
}
