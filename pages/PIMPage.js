const { expect } = require("@playwright/test");

exports.PIMPage = class PIMPage {
    constructor(page){
        this.page = page;
        this.employmentIDinput = "//div[@class='oxd-input-group oxd-input-field-bottom-space']//div//input[@class='oxd-input oxd-input--active']";
        this.searchButton = "//button[normalize-space()='Search']";
        this.employeeIDcell = '//div[@class="oxd-table-cell oxd-padding-cell"] [2]';
        this.pencilButton = '(//i[@class="oxd-icon bi-pencil-fill"])[1]';
        this.changeIDInput = "(//input[@class='oxd-input oxd-input--active'])[2]";
        this.saveButton = "(//button[@type='submit'][normalize-space()='Save'])[1]";
        this.employeeListButton = "(//li[@class='oxd-topbar-body-nav-tab --visited'])[1]"

    }

    async goToPIMPage() {
        await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList");
        await this.page.waitForTimeout(2000);
    }

    async searchForID() {
        await this.page.waitForTimeout(2000);
        const IDcells = await this.page.$$('//div[@class="oxd-table-cell oxd-padding-cell"] [2]');
        let IDcellArray = [];

        for (let i = 0; i < IDcells.length; i++) {
            let IDcell = await IDcells[i].textContent();
            IDcellArray.push(IDcell);
        }
        
        const randomIndex = Math.floor(Math.random() * IDcellArray.length);
        const randomID = IDcellArray[randomIndex];

        await this.page.fill(this.employmentIDinput, randomID);
        await this.page.locator(this.searchButton).click();
        await this.page.waitForTimeout(200);

        const searchResultID = await this.page.locator('//div[@class="oxd-table-cell oxd-padding-cell"] [2]').textContent();
        expect(randomID == searchResultID).toBeTruthy();
        await this.page.waitForTimeout(2000);
    }

    async changeEmployeeInfo() {
        await this.page.waitForTimeout(2000);
        await this.page.locator(this.pencilButton).click();
        await this.page.waitForTimeout(200);
        const newID = `TestID_${Date.now()}`;
        await this.page.fill(this.changeIDInput, 'newID');
        await this.page.locator(this.saveButton).click();
        await this.page.waitForTimeout(2000);
        await this.page.locator(this.employeeListButton).click();

        const IDcells = await this.page.$$('//div[@class="oxd-table-cell oxd-padding-cell"] [2]');
        let flag = false;

        for(let i=0; i < IDcells.length; i++) {
            let IDcell = await IDcells[i].textContent();
            console.log(IDcell);
                if( IDcell == 'newID') {
                flag = true;
                break
            }
        }
        console.log(flag)

        expect(flag).toBeTruthy();


    }
}