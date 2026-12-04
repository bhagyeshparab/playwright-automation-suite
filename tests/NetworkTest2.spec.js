const { test,expect } = require('@playwright/test');
 
 
test('@QW Security test request intercept', async ({ page }) => {
 
 
     //Browser send request->{}-> API gives response ->-> Response renders on browser
 
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("bhagyeshparab24395@gmail.com");
    await page.locator("#userPassword").fill("DreamUnited@10");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
 
    await page.locator("button[routerlink*='myorders']").click();
    
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route=> route.continue({url : "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6"}) );
    await page.locator("button:has-text('View')").first().click();
 
    await page.pause();
    await expect(page.getByText("You are not authorize to view this order")).toBeVisible();
 
 
})