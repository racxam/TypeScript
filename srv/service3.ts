import cds, { Request, Service } from "@sap/cds";
import { Booking } from "#cds-models/otelbrain/db";

export class HotelService extends cds.ApplicationService {
    async init() {
        const { BookingsSrv } = this.entities;
        this.before('CREATE', BookingsSrv, (req: Request) => {

            const payload = req.data as Booking;

            if (payload.roomNumber && payload.roomNumber < 100) {
                req.reject(400, 'Invalid. Ground floor rooms at OtelBrain start at 100.');
            }

            console.log(`Processing booking for guest: ${payload.guestName}`);
        });


        this.on('READ', 'BookingsSrv', async (req: Request) => {
            const { BookingsSrv } = this.entities;
            const bookings = await SELECT.from(BookingsSrv);
            return bookings;
            // return "Hello from the HotelService! This is a custom response for the READ operation.";
        });
        
    }
}