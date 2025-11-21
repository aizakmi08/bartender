import fs from 'fs/promises';
import path from 'path';

const BOOKINGS_FILE = path.join(process.cwd(), 'data', 'bookings.json');

export type BookingStatus = 'pending' | 'approved' | 'cancelled' | 'completed';

export interface Booking {
  id: string;
  name: string;
  email: string;
  phone?: string;
  date: string; // ISO date string YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  guests: number;
  notes?: string;
  status: BookingStatus;
  createdAt: string;
}

export async function getBookings(): Promise<Booking[]> {
  try {
    const data = await fs.readFile(BOOKINGS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    // If file doesn't exist or error, return empty
    return [];
  }
}

export async function saveBooking(booking: Booking): Promise<void> {
  const bookings = await getBookings();
  bookings.push(booking);
  await fs.writeFile(BOOKINGS_FILE, JSON.stringify(bookings, null, 2));
}

export async function updateBookingStatus(id: string, status: BookingStatus): Promise<Booking | null> {
  const bookings = await getBookings();
  const index = bookings.findIndex(b => b.id === id);
  
  if (index === -1) return null;
  
  bookings[index].status = status;
  await fs.writeFile(BOOKINGS_FILE, JSON.stringify(bookings, null, 2));
  return bookings[index];
}

export async function deleteBooking(id: string): Promise<boolean> {
  let bookings = await getBookings();
  const initialLength = bookings.length;
  bookings = bookings.filter(b => b.id !== id);
  
  if (bookings.length === initialLength) return false;
  
  await fs.writeFile(BOOKINGS_FILE, JSON.stringify(bookings, null, 2));
  return true;
}
