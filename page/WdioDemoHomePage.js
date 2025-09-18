import { WdioDemoAppBasePage } from "./WdioDemoAppBasePage";

export class WdioDemoHomePage extends WdioDemoAppBasePage {
  async visibleAllElementsAndTxt() {
    const arrElements = [
      '//android.widget.ScrollView[@content-desc="Home-screen"]/android.view.ViewGroup/android.widget.ImageView[1]',
      '//android.widget.TextView[@text="WEBDRIVER"]',
      '//android.widget.TextView[@text="Demo app for the appium-boilerplate"]',
      '//android.widget.TextView[@text="󰀵"]',
      '//android.widget.TextView[@text="󰀲"]',
      '//android.widget.TextView[@text="Support"]',
    ];

    for (const arrElementVal of arrElements) {
      await this.visibleElements(arrElementVal);
    }
  }
}
