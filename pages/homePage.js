const { expect } = require("@playwright/test");

exports.HomePage = class HomePage {
    constructor(page){
        this.page = page;
        this.usernameDropDown = "//span[@class='oxd-userdropdown-tab']";
        this.logoutButton = "//a[normalize-space()='Logout']";
        this.menuItem = '//ul[@class="oxd-main-menu"]/li';
        this.quickLaunchItem = '//div[@class="orangehrm-quick-launch-heading"]';
        this.buzzLatestPost = "//div[contains(@class, 'orangehrm-buzz-widget-card')]";
        this.searchInput = "//input[@placeholder='Search']";
        this.searchResult = '//span[@class="oxd-text oxd-text--span oxd-main-menu-item--name"]';
        this.toggleButton = "//button[@role='none']";
        this.sidebarToggled = "//aside[@class='oxd-sidepanel toggled']";
        this.helpButton = "//button[@title='Help']";
    }

    async checkLogout() {
        await this.page.locator(this.usernameDropDown).click();
        expect (this.page.locator(this.logoutButton)).toBeVisible(); 
    }

    async checkMenuItems() {
        await this.page.waitForSelector(this.menuItem);
        const menuLength = await this.page.locator(this.menuItem).count();
        expect(menuLength).toBe(12);
    }

    async checkQuickLaunchItems() {
        await this.page.waitForSelector(this.quickLaunchItem);
        const quickLaunchLength = await this.page.locator(this.quickLaunchItem).count();
        expect(quickLaunchLength).toBe(6);
    }

    async checkBuzzLatestPosts() {
        await this.page.waitForSelector(this.buzzLatestPost);
        const buzzLatestPostsLength = await this.page.locator(this.buzzLatestPost).count();
        expect(buzzLatestPostsLength).toBe(5);
    }

    async useSearch() {
        await this.page.waitForSelector(this.searchInput);
        await this.page.fill(this.searchInput, 'hello');
        await this.page.waitForTimeout(300);
        const count = await this.page.locator(this.menuItem).count();
        expect(count).toBe(0);
}

    async checkAZSearch() {
        await this.page.waitForSelector(this.searchInput);
        const alphabet = "abcdefghijklmnopqrstuvwxyz";
    
        await this.page.waitForTimeout(2000);

        for (let i = 0; i < alphabet.length; i++) {
            let char = alphabet[i];
            await this.page.fill(this.searchInput, char);
            await this.page.waitForTimeout(100);
        
            const menuItems1 = await this.page.$$(this.menuItem);
        
            if (menuItems1.length > 0) {
                for (let j of menuItems1) {
                    let item = await j.textContent();
                    expect(item.toLowerCase()).toContain(char);
            }
        }
    }

        await this.page.fill(this.searchInput, '');
}


    async goToHomePage() {
        await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
        await this.page.waitForTimeout(2000);
    }

    async checkMenuItemsSearch() {
        await this.page.waitForSelector(this.searchInput);
        const menuItems2 = await this.page.$$(this.menuItem);
        let finalSearch = await this.page.$$(this.searchResult);


        for(let i = 0; i < menuItems2.length; i++) {
            let choice = await menuItems2[i].textContent();
            await this.page.fill(this.searchInput, choice);
            await this.page.waitForTimeout(200);
            const check = await this.page.locator(this.searchResult).first().textContent();
            expect(choice.trim()).toBe(check.trim());
        }

        await this.page.fill(this.searchInput, '');

    }

    async checkToggle() {
        await this.page.waitForSelector(this.toggleButton);
        await this.page.locator(this.toggleButton).click();
        expect (this.page.locator(this.sidebarToggled)).toHaveClass('oxd-sidepanel toggled');
        await this.page.locator(this.toggleButton).click();
    }

    async checkHelpPage() {
        await this.page.waitForSelector(this.helpButton);
        const oldURL = await this.page.url();
        await this.page.locator(this.helpButton).click();
        const newPage = await this.page.waitForEvent('popup');
        const newUrl = newPage.url();
        expect(oldURL).not.toBe(newUrl);
    }

    async checkQuickLaunchLinks() {
        await this.page.waitForSelector(this.quickLaunchItem);
        //const quickLaunchItems = await this.page.locator(this.quickLaunchItem);
        const items = this.page.locator('//button[@class="oxd-icon-button orangehrm-quick-launch-icon"]');
        const count = await items.count();
        await this.page.waitForTimeout(5000);
        const currentUrl = await this.page.url();

        for(let i = 0; i < count; i++) {
            const title = await items.nth(i).getAttribute('title');
            await this.page.locator(`//button[@title="${title}"]`).click();
            await this.page.waitForURL(/opensource-demo\.orangehrmlive\.com\//);
            const brandNewUrl = await this.page.url();
            expect(brandNewUrl !== currentUrl).toBeTruthy();
            await this.page.goBack();
            //await this.page.waitForTimeout(2000);
        }
    }
}
