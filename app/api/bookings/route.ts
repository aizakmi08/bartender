import { NextResponse } from 'next/server';
import { saveBooking, Booking } from '@/lib/bookings';
import { randomUUID } from 'crypto';

// Helper to simulate sending email
async function sendEmailNotification(booking: Booking) {
    const bartenderEmail = process.env.BARTENDER_EMAIL || "bartender@example.com";
    
    console.log(`
==================================================
[EMAIL STUB] New Booking Request
To: ${bartenderEmail}
Subject: New Booking Request: ${booking.date}

You have a new booking request!

Details:
Name: ${booking.name}
Email: ${booking.email}
Phone: ${booking.phone}
Date: ${booking.date}
Time: ${booking.startTime} - ${booking.endTime}
Guests: ${booking.guests}
Notes: ${booking.notes}

Please reply to the client via email or phone to confirm.
==================================================
    `);
}

// Helper to simulate sending SMS
async function sendSMSNotification(booking: Booking) {
    const bartenderPhone = process.env.BARTENDER_PHONE || "+15550000000";
    
    console.log(`
==================================================
[SMS STUB] Sending to ${bartenderPhone}
Message:
New Request: ${booking.name} on ${booking.date}.
${booking.guests} guests.
Call ${booking.phone} to confirm.
==================================================
    `);
    
    // In production: await twilio.messages.create({ ... })
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Basic validation
    const requiredFields = ['name', 'email', 'phone', 'date', 'startTime', 'endTime', 'guests'];
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json({ error: `Missing field: ${field}` }, { status: 400 });
      }
    }

    const booking: Booking = {
      id: randomUUID(),
      name: body.name,
      email: body.email,
      phone: body.phone,
      date: body.date,
      startTime: body.startTime,
      endTime: body.endTime,
      guests: parseInt(body.guests, 10),
      notes: body.notes || '',
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    await saveBooking(booking);
    
    // Trigger notifications in parallel
    await Promise.all([
      sendEmailNotification(booking),
      sendSMSNotification(booking)
    ]);

    return NextResponse.json({ success: true, booking });
  } catch (error) {
    console.error('Booking error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
