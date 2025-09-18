export class WdioDemoAppBasePage {
  /**
   * Wait for element, type value, and verify input
   */
  async waitAndType(locator, value) {
    const el = await $(locator);
    await expect(el).toBeDisplayed();

    await el.setValue(value);
  }

  /**
   * Wait for element and click it
   */
  async waitAndClick(locator) {
    const element = await $(locator);
    await expect(element).toBeDisplayed();

    await element.click();
  }

  /**
   * Assert element text equals expected value
   */
  async assertTxtPrompt(locator, expectedText) {
    const element = await $(locator);
    await expect(element).toBeDisplayed();

    const actualText = await element.getText();
    expect(actualText).toEqual(
      expectedText,
      `❌ Expected text to be "${expectedText}" but got "${actualText}"`
    );
  }

  async visibleElements(locator) {
    const element = await $(locator);

    await expect(element).toBeDisplayed();
    await driver.pause(2000);
  }
}
