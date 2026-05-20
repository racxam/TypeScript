namespace otelbrain.db;

entity Bookings {
  key ID : UUID;
  guestName: String;
  roomNumber: Integer;
  isPaid: Boolean;
  status: String enum {
    PENDING = 'P';
    CONFIRMED = 'C';
  };
  
}

