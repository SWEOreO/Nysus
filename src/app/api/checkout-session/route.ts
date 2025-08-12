// app/api/create-checkout-session/route.js
import { NextRequest, NextResponse } from 'next/server';
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

export async function POST(req: NextRequest) {
  const { eventId } = await req.json(); // Get the event ID from the request body

  try {
    // Look up event details using eventId (e.g., from your database)
    const eventDetails = { 
        name: 'test',
        price: 10000
    } // Assume you have a function that fetches event details

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `Ticket for ${eventDetails.name}`, // Use event name
            },
            unit_amount: eventDetails.price, // Use event-specific price
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: 'https://your-site.com/success',
      cancel_url: 'https://your-site.com/cancel',
    });

    return NextResponse.json({ id: session.id });
  } catch (error) {
    return NextResponse.json({ error }, { status: 500 });
  }
}
