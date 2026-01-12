import {test, expect} from "../../fixtures/hooks-fixture";
import apiPathData from "../../data/api-data/api-path-data.json";
import restfulBookerApiData from "../../data/api-data/restful-booker-api-module-data.json";


test("[Restful-Booker > Booking] Verify that user is able to fetch all the booking IDs using GET API and receive valid response.",{
    tag: ['@API','@UAT'],
    annotation:{
        type: 'Test Case Link', 
        description: 'LINK-2001'
    }
}, async ({request})=>{
    const bookingIdsResp = await request.get(apiPathData.booking_path);
    const bookingIdsJsonResp = await bookingIdsResp.json();
    console.log(bookingIdsJsonResp);
    expect(bookingIdsResp.status()).toBe(200);
    expect(bookingIdsResp.statusText()).toBe('OK');
    expect(bookingIdsJsonResp).not.toBeNull();
    expect(bookingIdsResp.headers()['content-type']).toBe(restfulBookerApiData.content_type ); 
});

test("[Restful-Booker > Booking] Verify that user is able to fetch specific booking details using GET API and receive valid response.",{
    tag: ['@API','@UAT'],
    annotation:{
        type: 'Test Case Link', 
        description: 'LINK-2002'
    }
}, async ({request})=>{
    const bookingResp = await request.get(`${apiPathData.booking_path}/${restfulBookerApiData.booking_id}`);
    const bookingJsonResp = await bookingResp.json();
    console.log(bookingJsonResp);
    expect(bookingResp.status()).toBe(200);
    expect(bookingResp.statusText()).toBe('OK');
    expect(bookingJsonResp).not.toBeNull();
    expect(bookingResp.headers()['content-type']).toBe(restfulBookerApiData.content_type );
});       

test("[Restful-Booker > POST] Verify that user is able to create a new booking using POST API and receive valid response.",{
    tag: ['@API','@UAT'],
    annotation:{
        type: 'Test Case Link', 
        description: 'LINK-2003'
    }
}, async ({request})=>{
    const createBookingResp = await request.post(apiPathData.booking_path,{data: restfulBookerApiData.create_booking});
    const createBookingJsonResp = await createBookingResp.json();
    console.log(createBookingJsonResp);
    expect(createBookingResp.status()).toBe(200);
    expect(createBookingJsonResp.booking).toMatchObject(restfulBookerApiData.create_booking);
});

test("[Restful-Booker > PUT] Verify that user is able to update an existing booking using PUT API and receive valid response.",{
    tag: ['@API','@UAT'],
    annotation:{
        type: 'Test Case Link', 
        description: 'LINK-2004'
    }
}, async ({request, apiUtils})=>{
    const tokenValue = await apiUtils.createToken();
    // console.log("Token Value: ", tokenValue);
    expect(tokenValue).toBeTruthy();
    const updateBookingResp = await request.put(`${apiPathData.booking_path}/${restfulBookerApiData.booking_id2}`,{
        headers: {
            'Cookie':`token=${tokenValue}`
        },
        data: restfulBookerApiData.update_booking});
    const updateBookingJsonResp = await updateBookingResp.json();
    console.log(updateBookingJsonResp);
    expect(updateBookingResp.status()).toBe(200);
    expect(updateBookingJsonResp).not.toBeNull();
    expect(updateBookingJsonResp).toMatchObject(restfulBookerApiData.update_booking);
});

test("[Restful-Booker > PATCH] Verify that user is able to partially update an existing booking using PATCH API and receive valid response.",{
    tag: ['@API','@UAT'],
    annotation:{
        type: 'Test Case Link', 
        description: 'LINK-2005'
    },
}, async ({request, apiUtils})=>{
    const apiToken = await apiUtils.createToken();
    const partialUpdateBookingResp = await request.patch(`${apiPathData.booking_path}/${restfulBookerApiData.booking_id2}`,{
        headers: {
            'Cookie':`token=${apiToken}`
        },
        data: restfulBookerApiData.partial_update_booking
    });
    const partialUpdateBookingJsonResp =  await partialUpdateBookingResp.json();
    console.log(partialUpdateBookingJsonResp);
    expect(partialUpdateBookingResp.status()).toBe(200);
    expect(partialUpdateBookingJsonResp.firstname).toMatch(restfulBookerApiData.partial_update_booking.firstname);
    expect(partialUpdateBookingJsonResp.lastname).toMatch(restfulBookerApiData.partial_update_booking.lastname);
}); 

test("[Restful-Booker > DELETE] Verify that user is able to delete an existing booking using DELETE API and receive valid response.",{
    tag: ['@API','@UAT'],
    annotation:{
        type: 'Test Case Link', 
        description: 'LINK-2006'    
    },
}, async ({request, apiUtils})=>{
    const apiToken = await apiUtils.createToken();
    const deleteBookingResp = await request.delete(`${apiPathData.booking_path}/${restfulBookerApiData.booking_id2}`,{
        headers: {
            'Cookie':`token=${apiToken}`
        },
        data: restfulBookerApiData.partial_update_booking
    });
    expect(deleteBookingResp.status()).toBe(201);
    expect(deleteBookingResp.statusText()).toBe('Created');
    const getBookingResp = await request.get(`${apiPathData.booking_path}/${restfulBookerApiData.booking_id2}`)
        expect(getBookingResp.status()).toBe(404);
        expect(getBookingResp.statusText()).toBe('Not Found');  
}); 