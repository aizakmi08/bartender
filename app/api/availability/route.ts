import { NextResponse } from 'next/server';
import { getAvailableSlots } from '@/lib/availability';
import { format } from 'date-fns';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const startDate = searchParams.get('startDate') || format(new Date(), 'yyyy-MM-dd');
  const days = parseInt(searchParams.get('days') || '30', 10);

  const slots = await getAvailableSlots(startDate, days);
  
  return NextResponse.json(slots);
}

