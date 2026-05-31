const { expect } = require("@playwright/test");

exports.AdminPage = class AdminPage {
    constructor(page){
        this.page = page;
        this.numberOfRecords = "//span[text()[contains(.,'Records Found')]]";
        this.recordsTab = '//div[@class="oxd-table-card"]';
        this.usernameCell = '//div[@class="oxd-table-cell oxd-padding-cell"][2]';
        this.userRoleCell = '//div[@class="oxd-table-cell oxd-padding-cell"][3]';
        this.employeeNameCell = '//div[@class="oxd-table-cell oxd-padding-cell"][4]';
        this.editButton = "(//button[@type='button'])[8]";
        this.userRoleDropdown = '(//div[@class="oxd-select-wrapper"])[1]';
        this.changePasswordCheckbox = '//div[@class="oxd-checkbox-wrapper"]/label';
    }

    async goToAdminPage() {
        await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers");
        await this.page.waitForTimeout(2000);
    }
    async checkRecords() {
        let valueFromSite = await this.page.locator(this.numberOfRecords).textContent();
        const match = valueFromSite.match(/\((\d+)\)/);
        const numbers = match ? parseInt(match[1]) : 0;
        let rows = await this.page.locator(this.recordsTab).count();
        expect(numbers).toBe(rows);
    }

    async checkUsernamesColumn() {
        await this.page.waitForTimeout(2000);
        const cells = await this.page.$$('//div[@class="oxd-table-cell oxd-padding-cell"][2]');

        for(let i = 0; i < cells.length; i++) {
            let cellsValue = await cells[i].textContent();
            expect(cellsValue.length > 0).toBeTruthy();
        }
    }

    async checkUserRolesColumn() {
         await this.page.waitForTimeout(2000);
         const userRoles = await this.page.$$('//div[@class="oxd-table-cell oxd-padding-cell"][3]');

         for(let i = 0; i < userRoles.length; i++) {
            let userRolesCellValue = await userRoles[i].textContent();
            expect(userRolesCellValue == "ESS" || userRolesCellValue == "Admin").toBe(true);
         }
    }

    isTwoWords(str) {
        const words = str.trim().split(/\s+/);
        return words.length >= 2;

    }

    async checkEmployeeNameColumn() {
        await this.page.waitForTimeout(2000);
        const employeeNames = await this.page.$$('//div[@class="oxd-table-cell oxd-padding-cell"][4]');

        for(let i = 0; i < employeeNames.length; i++) {
            let employeeNamesCellValue = await employeeNames[i].textContent();
            expect(this.isTwoWords(employeeNamesCellValue)).toBeTruthy();       
        }
    }

    async editEmployeeInfo() {
        await this.page.waitForSelector(this.editButton);
        await this.page.locator(this.editButton).click();
        await this.page.waitForSelector(this.userRoleDropdown);
        await this.page.locator(this.userRoleDropdown).click();
        await this.page.waitForTimeout(200);
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('Enter');
        
        await this.page.locator(this.changePasswordCheckbox).click();
        await this.page.waitForTimeout(2000);
    }
}