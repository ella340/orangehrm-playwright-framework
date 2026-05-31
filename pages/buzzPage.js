const { expect } = require("@playwright/test");
const path = require('path');

exports.buzzPage = class buzzPage {
    constructor(page){
        this.page = page;
        this.sharePhotosButton = '//button[@class="oxd-glass-button"][1]';
        this.uploadFile = '//div[@class="oxd-input-group oxd-input-field-bottom-space"]//input';
        this.shareButton = "//div[@class='oxd-form-actions orangehrm-buzz-post-modal-actions']//button[1]";
        this.whatIsOnYourMindInput = '//div[@class="orangehrm-buzz-post-modal-header-text"]//textarea[@placeholder="What\'s on your mind?"]';
        this.postText = '(//p[@class="oxd-text oxd-text--p orangehrm-buzz-post-body-text"])[1]';
    }

    async goToBuzzPage() {
        await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/buzz/viewBuzz");
        await this.page.waitForTimeout(2000);
 }

    async uploadPhotos() {
        await this.page.waitForTimeout(2000);
        await this.page.locator(this.sharePhotosButton).click();
        const fileInput = this.page.locator(this.uploadFile);
        await fileInput.setInputFiles(path.join(__dirname, '../image/imageForUpload.png'));
        await this.page.fill(this.whatIsOnYourMindInput, 'Check me now');
        await this.page.locator(this.shareButton).click();
        await expect (this.page.locator(this.postText)).toHaveText('Check me now');
        await this.page.waitForTimeout(2000);

    }

}