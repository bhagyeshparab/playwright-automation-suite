const {test,expect} = require('@playwright/test');
let webContext;
const userEmail = "bhagyeshparab24395@gmail.com";

test.beforeAll(async({browser})=>
{

    const context = await browser.newContext();
    const page = await context.newPage();
     
    await page.goto("https://rahulshettyacademy.com/client/");
    await page.locator("#userEmail").fill(userEmail);
    await page.locator("#userPassword").fill("DreamUnited@10");
    await page.locator("#login").click();

    await page.waitForLoadState('networkidle');
    await context.storageState({path: 'state.json'});
    webContext = await browser.newContext({storageState: 'state.json'})


})


test('Client App Login', async ()=>
{
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client/");
    const products = page.locator(".card-body");
    const productName = "iphone 13 pro";

    await page.locator(".card-body b").first().waitFor();
    const cartTitles = await page.locator(".card-body b").allTextContents();
    console.log(cartTitles);

    const productCount = await products.count();

    for(let i=0; i<productCount; i++){

       if(await products.nth(i).locator("b").textContent() === productName)
       {
            await products.nth(i).locator("text=  Add To Cart").click();
            break;
       }
      
    }

    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();


    const bool = page.locator(`h3:has-text("${productName}")`).isVisible();
    expect(bool).toBeTruthy();

    await page.locator("text=Checkout").click();
    await page.locator("[placeholder*='Country']").pressSequentially('ind', { delay: 100 });
    const dropDown = await page.locator(".ta-results");
    await dropDown.waitFor();

    const dropdownCount = await dropDown.locator("button").count();
    for(let i=0; i<dropdownCount; i++){
       
        const text = await dropDown.locator("button").nth(i).textContent();
        if(text === " India"){

            await dropDown.locator("button").nth(i).click();
            break;
        }

    }

    await expect(page.locator(".user__name [type='text']").first()).toHaveText(userEmail);

    await page.locator(".action__submit").click();

    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    
    const orderID = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderID);

    const trimmedOrderID = orderID.split("|")[1].trim();
    console.log(trimmedOrderID);

    await page.locator("button[routerlink*='myorders']").click();

    await page.locator("tbody").waitFor();
    const rows =  page.locator("tbody tr");
    const rowsCount = await rows.count();

    for(let i=0; i<rows; i++){

       const ordersPageMyOrderID = rows.nth(i).locator("th").textContent();
       if(trimmedOrderID.includes(ordersPageMyOrderID)){
            await rows.nth(i).locator("button").first().click();
            break;
       }
       
       const orderSummaryOrderID = await page.locator(".col-text").textContent(); 
       expect(trimmedOrderID.includes(orderSummaryOrderID)).toBeTruthy();
    }




});

test('Test Case 02', async ()=>
{
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client/");
    const products = page.locator(".card-body");
    const productName = "iphone 13 pro";
    
    await page.locator(".card-body b").first().waitFor();
    const cartTitles = await page.locator(".card-body b").allTextContents();
    console.log(cartTitles);
});