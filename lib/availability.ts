import fs from 'fs/promises';
import path from 'path';
import { Booking, getBookings } from './bookings';
import { addDays, format, parse } from 'date-fns';

const AVAILABILITY_FILE = path.join(process.cwd(), 'data', 'availability.json');

export interface TimeSlot {
  start: string; // HH:mm
  end: string;   // HH:mm
}

export interface DailySchedule {
  [key: string]: TimeSlot[]; // "0" (Sun) - "6" (Sat)
}

export interface DateOverride {
  date: string; // YYYY-MM-DD
  slots: TimeSlot[]; // Empty array means unavailable
}

export interface AvailabilityConfig {
  recurring: DailySchedule;
  overrides: DateOverride[];
}

export async function getAvailabilityConfig(): Promise<AvailabilityConfig> {
  try {
    const data = await fs.readFile(AVAILABILITY_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return { recurring: {}, overrides: [] };
  }
}

export async function saveAvailabilityConfig(config: AvailabilityConfig): Promise<void> {
  await fs.writeFile(AVAILABILITY_FILE, JSON.stringify(config, null, 2));
}

export async function getAvailableSlots(startDate: string, days: number = 30): Promise<Record<string, TimeSlot[]>> {
  // "No available hours needed" - user implies open availability.
  // We return a full day slot for every day so the calendar renders them as available.
  // We won't strictly enforce existing bookings here for the calendar view either, 
  // or we could, but let's keep it simple: All days are open.
  
  const result: Record<string, TimeSlot[]> = {};
  const start = parse(startDate, 'yyyy-MM-dd', new Date());

  for (let i = 0; i < days; i++) {
    const current = addDays(start, i);
    const dateStr = format(current, 'yyyy-MM-dd');
    
    // Return a generic "all day" slot.
    // The frontend won't use this for validation anymore, 
    // but the Availability component uses the existence of a key to show the date button.
    result[dateStr] = [{ start: "00:00", end: "23:59" }];
  }

  return result;
}

export function parseTime(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

export function formatTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
}
