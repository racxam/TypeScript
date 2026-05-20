import cds, { Request } from "@sap/cds";
import { Booking } from "#cds-models/otelbrain/db";

async function onCheckingOut(req:Request) {
const {bookingId,roomServiceCharges}=req.data as {bookingId:string,roomServiceCharges:number};
const {BookingsSrv}=cds.entities;

try {
    const booking=await SELECT.one.from(BookingsSrv).where({ID:bookingId}) as Booking;
    if(!booking){
        req.reject(404,`Booking with ID ${bookingId} not found.`);
    }
    if (String(booking?.status) === 'D') {
        req.reject(400, `Booking with ID ${bookingId} is already checked out.`);
    }
    const basicRoomrate=5000;
    const finalAmount = basicRoomrate + roomServiceCharges;
    await UPDATE(BookingsSrv).set({status:'D',totalAmount:finalAmount}).where({ID:bookingId});
        return {
                receiptNumber: `REC-${Math.floor(Math.random() * 10000)}`,
                guestName: booking.guestName,
                totalPaid: finalAmount,
                success: true
            };
  

} catch (error) {
const e =error as Error;
console.error(`Error during checkout: ${e.message}`);
req.reject(500, 'An error occurred during checkout. Please try again later.');
    
}


    
};
export { onCheckingOut };