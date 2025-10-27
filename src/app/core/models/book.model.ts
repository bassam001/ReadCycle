export interface ReservationInfo {
  name: string;
  address: string;
  email?: string;
  phone?: string;
  untilDate: string; // ISO date string
}

export interface Book {
  id: string;
  title: string;
  author: string;
  description?: string;
  coverUrl?: string;
  reserved: boolean;
  reservedUntil?: string; // ISO date string
  reservationInfo?: ReservationInfo;
}

