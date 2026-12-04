const base = require('@playwright/test');
const {request} = require('@playwright/test');

const loginPayload = {userEmail: "bhagyeshparab24395@gmail.com", userPassword: "DreamUnited@10"}
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960ea76c941646b7a8b3dd5"}]}
let token;
let orderId;



exports.customtest = base.test.extend(
    {

        authenticatedPage: async ({ browser }, use) => {
            const context = await browser.newContext();
            const page = await context.newPage();

            await page.goto("https://rahulshettyacademy.com/client/");
            await page.locator("#userEmail").fill("bhagyeshparab24395@gmail.com");
            await page.locator("#userPassword").fill("DreamUnited@10");
            await page.locator("#login").click();

            await page.waitForLoadState('networkidle');
            await use(page);

            //tear down

        },

        createOrder: async({}, use)=> {
            //Login API
                const apiContext = await request.newContext();
                const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
                {
                    data:loginPayload
                })//200,201,
               
                const loginResponseJson = await loginResponse.json();
                token = loginResponseJson.token;
                console.log(token);
             
                //Create Order API
                const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
                {
                    data : orderPayload,
                    headers:{
                                'Authorization' :token,
                                'Content-Type'  : 'application/json'
                            },
                })
                const orderResponseJson = await orderResponse.json();
                console.log(orderResponseJson);
                orderId = orderResponseJson.orders[0];

                await use({token,orderId});

        },

        testDataForOrder: {

            productName : 'ADIDAS ORIGINAL',
            userEmail : 'bhagyeshparab24395@gmail.com'
        }
    }

)