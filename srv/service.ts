import { Service,Request } from "@sap/cds";
import { Booking } from "#cds-models/otelbrain/db";
import { onCheckingOut } from "./Utils/index";

module.exports = async function (srv:Service) {

    srv.before('CREATE', 'BookingsSrv', (req: Request) => {

        const payload = req.data as Booking;

        if (payload.roomNumber && payload.roomNumber < 100) {
            req.reject(400, 'Invalid. Ground floor rooms at OtelBrain start at 100.');
        }

        console.log(`Processing booking for guest: ${payload.guestName}`);
    });

    srv.on('READ', 'BookingsSrv', async (req: Request) => {
        const { BookingsSrv } = srv.entities;
        const bookings = await SELECT.from(BookingsSrv);
        return bookings;
    });
    srv.on('checkoutGuest', onCheckingOut);

}