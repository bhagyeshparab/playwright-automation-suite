// Cross-User Booking Access Denied

// What you are testing: User A (Yahoo) creates a booking via a direct API call — no browser UI involved. User B (Gmail) logs in through the browser and tries to open that booking's URL directly. User B must see an "Access Denied" error.

const { test, expect } = require('@playwright/test');

const BASE_URL = "https://eventhub.rahulshettyacademy.com";
const API_URL = 'https://api.eventhub.rahulshettyacademy.com/api';

const YAHOO_USER = {

    email: 'bhagyeshparab24395@yahoo.com',
    password: "DreamUnited@10",
};

const GMAIL_USER = {

    email: 'bhagyeshparab24395@gmail.com',
    password: "DreamUnited@10",
};


async function loginAs(page, USER){
    await page.goto(`${BASE_URL}/login`);
    await page.getByPlaceholder('you@email.com').fill(USER.email);
    await page.getByLabel('Password').fill(USER.password);
    await page.locator('#login-btn').click();
    await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();

}

//Step 1 — Login as Yahoo user via API  -
// Use request.post() to call POST /api/auth/login - (Refer below API Doc link to construct )- https://api.eventhub.rahulshettyacademy.com/api/docs/#/Auth/post_auth_login)
//Pass { email, password } as the request body under the data key
//Assert the response is OK (loginRes.ok() is truthy)
//Parse the JSON response and extract token — you will use this for all subsequent API calls


test('Cross-user booking access denied when Gmail user opens Yahoo user booking', async ({ page, request }) => {

    //Step 1 — Login as Yahoo user via API  -
    const loginResponse = await request.post(`${API_URL}/auth/login`,
        {
            data: {
                email: YAHOO_USER.email,
                password: YAHOO_USER.password
            },
        });

    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson = await loginResponse.json();
    console.log(loginResponseJson);

    const token = loginResponseJson.token;
    console.log(token);

    //Step 2 — Fetch events via API to get a valid event ID
    //Use request.get() to call GET /api/events - (Refer below API Doc link to construct )- https://api.eventhub.rahulshettyacademy.com/api/docs/#/Events/get_events)
    //Pass Authorization: Bearer <token> in the request headers
    //Assert the response is OK
    //Parse the JSON, read data[0].id — store this as eventId


    const eventResponse = await request.get(`${API_URL}/events`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            },
        }
    );

    expect(eventResponse.ok()).toBeTruthy();
    const eventResponseJson = await eventResponse.json();
    console.log(eventResponseJson);

    const eventID = eventResponseJson.data[0].id;
    console.log(eventID);

    //Step 3 — Create a booking via API as Yahoo user
    //- Use request.post() to call POST /api/bookings  - (Refer below API Doc link to construct )-
    //https://api.eventhub.rahulshettyacademy.com/api/docs/#/Bookings/post_bookings
    //- Pass Authorization: Bearer <token> in headers
    //- Pass the booking payload in data:
    //- eventId — from Step 2
    //- customerName — any name e.g. 'Yahoo User'
    //- customerEmail — Yahoo user's email
    //- customerPhone — any 10-digit number
    //- quantity — 1
    //- Assert the response is OK
    //- Parse the JSON and extract data.id — store as yahooBookingId

    const bookingResponse = await request.post(`${API_URL}/bookings`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
            data: {
                eventId: eventID,
                customerName: 'Bhagyesh Parab',
                customerEmail: YAHOO_USER.email,
                customerPhone: "1234567809",
                quantity: 1
            },

        });

    expect(bookingResponse.ok()).toBeTruthy();
    const bookingResponseJson = await bookingResponse.json();
    console.log(bookingResponseJson);
    const yahooBookingId = bookingResponseJson.data.id;
    console.log(`Yahoo booking created via API. ID: ${yahooBookingId}`);

//Step 4 — Login as Gmail user via browser UI
//- Call your loginAs(page, GMAIL_USER) helper

await loginAs(page, GMAIL_USER);


//Step 5 — Navigate to Yahoo's booking URL as Gmail user
//- Navigate directly to /bookings/${yahooBookingId}
//- Pass { waitUntil: 'networkidle' } as the navigation option so the page fully resolves before asserting

await page.goto(`${BASE_URL}/bookings/${yahooBookingId}`, 
    {
        waitUntil: 'networkidle'
    });

//Step 6 — Validate Access Denied
//Assert text Access Denied is visible
//Assert text You are not authorized to view this booking is visible



// ── Step 6: Validate Access Denied 
await expect(page.getByText('Access Denied')).toBeVisible();
await expect(page.getByText('You are not authorized to view this booking')).toBeVisible();


});

