const { test } = ('@playwright/test');
const { LoginPage } = require('../pages/loginPage');
const { HomePage } = require('../pages/homePage');
const { AdminPage } = require('../pages/adminPage');
const { PIMPage } = require('../pages/PIMPage');
const { buzzPage } = require('../pages/buzzPage');


test('Login', async ({ page }) => {
    //Login
    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.login("Admin", "admin123");
    await page.waitForTimeout(2000);

    //Confirm user is signed in
    const home = new HomePage(page);
    await home.checkLogout();
    await page.waitForTimeout(2000);
});

test('Check home page', async ({ page }) => {
    //Login
    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.login("Admin", "admin123");

    //Check menu items
    const home = new HomePage(page);
    await home.checkMenuItems();

    //Check quick launch items
    await home.checkQuickLaunchItems();

    //Check buzz latest posts
    await home.checkBuzzLatestPosts();

    //Check toggle
    await home.checkToggle();

    //Check the search input
    await home.useSearch();

    //Check menu items are found in search
    await home.goToHomePage();
    await home.checkMenuItemsSearch();

    //Check quick launch links 
    await home.checkQuickLaunchLinks();

    //Check help URl
    await home.checkHelpPage();

    //Check AZ in the search input 
    await home.goToHomePage();
    await home.checkAZSearch();
    
});

test('Check Admin page', async ({ page }) => {
    //Login
    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.login("Admin", "admin123");
    await page.waitForTimeout(2000);

    //Go to Admin page
    const admin = new AdminPage(page);
    await admin.goToAdminPage();

    // //Check Records
    await admin.checkRecords();
    
    // //Check that username cells have values
    await admin.checkUsernamesColumn();
    
    // //Check user roles, make sure it's Admin or ESS
    await admin.checkUserRolesColumn();

    // //Check employee name has two words
    await admin.checkEmployeeNameColumn();

    //Edit employee info
    await admin.editEmployeeInfo();

});


test('Check PIM page', async ({ page }) => {
    
    //Login
    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.login("Admin", "admin123");
    await page.waitForTimeout(2000);

    //Access PIM page
    const PIM = new PIMPage(page);
    await PIM.goToPIMPage();

    //Choose ID and search it
    await PIM.searchForID();
    await page.waitForTimeout(2000);

    //Change ID and check it
    await PIM.changeEmployeeInfo();
    
});

test('Check Buzz page', async ({ page }) => {

    //Login
    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.login("Admin", "admin123");
    await page.waitForTimeout(2000);

    //Access PIM page
    const buzz = new buzzPage(page);
    await buzz.goToBuzzPage();

    //Upload photos
    await buzz.uploadPhotos();
    await page.waitForTimeout(2000);

    
    
})