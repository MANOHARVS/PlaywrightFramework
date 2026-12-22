
import { test, expect } from '../fixtures/testFixtures';
import { loginData } from '../utils/testData';

test('Verify successful login', async ({ loginPage, page }) => {

    // Navigate to application
    await loginPage.navigateToLoginPage();

    // Login using valid credentials
    await loginPage.login(
        loginData.validUsername,
        loginData.validPassword
    );

    // Validate successful login
    await page.waitForTimeout(2000);
    await expect(page).toHaveURL(/inventory.html/);
    await page.waitForTimeout(2000);

    await expect(
        page.locator('.inventory_list')
    ).toBeVisible();

});
