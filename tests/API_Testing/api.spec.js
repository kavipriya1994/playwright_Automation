const { test, expect } = require('@playwright/test');

test('receive user', async ({ request }) => {
    const response = await request.get('https://restful-booker.herokuapp.com/booking');
    const body = await response.json();
    console.log(body);
    await expect(response.status()).toBe(200);
});

test('post user', async ({ request }) => {
    const response = await request.post('https://restful-booker.herokuapp.com/booking', {
        data: {
            firstname: 'Steve',
            lastname: 'Smith',
            totalprice: 111,
            depositpaid: true,
            bookingdates: {
                checkin: '2013-02-23',
                checkout: '2014-10-23'
            },
            additionalneeds: 'Breakfast'
        },
        headers: {
            'Content-Type': 'application/json'
        }
    });

    const res = await response.json();
    console.log(res);
    await expect(response.status()).toBe(200);
    await expect(res).toHaveProperty('booking');
    await expect(res.booking.firstname).toBe('Steve');
    await expect(res.booking.totalprice).toBe(111);
});


