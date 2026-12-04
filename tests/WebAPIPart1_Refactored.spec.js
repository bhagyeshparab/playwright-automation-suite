
const {test, expect, request} = require('@playwright/test');
const {customtest} = require('./utils/fixtures.js');

const loginPayload = {userEmail: "bhagyeshparab24395@gmail.com", userPassword: "DreamUnited@10"}
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960ea76c941646b7a8b3dd5"}]}
let token;
let orderId;

 
 
//create order is success
customtest('@API Place the order', async ({page, createOrder})=>
{
    page.addInitScript(value => {
 
        window.localStorage.setItem('token',value);
    }, createOrder.token );
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");
 
    await page.locator("tbody tr").filter({hasText : createOrder.orderId}).getByRole("button", {name: "View"}).click();
    
    const orderIdDetails =await page.locator(".col-text").textContent();
    expect(createOrder.orderId.includes(orderIdDetails)).toBeTruthy();
 
});
 
//Verify if order created is showing in history page
// Precondition - create order
 