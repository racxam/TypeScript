using { otelbrain.db as my } from '../db/schema';

service HotelService @(path:'api/otelservice') {
    entity BookingsSrv as projection on my.Bookings;
    action checkoutGuest( bookingId: UUID, roomServiceCharges: Integer ) returns {
        receiptNumber: String;
        guestName: String;
        totalPaid: Integer;
        success: Boolean;
    };
}