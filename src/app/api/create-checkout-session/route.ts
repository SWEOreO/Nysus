import Stripe from 'stripe';
import { createClient } from "@supabase/supabase-js"
import { NextRequest, NextResponse } from "next/server";

if (!process.env.NEXT_PUBLIC_SITE_URL) {
  throw new Error('NEXT_PUBLIC_SITE_URL environment variable is not set');
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false
    }
  }
);

export async function POST(request: NextRequest) {
  const { event } = await request.json();
  console.log("event", event);
  
  try {
    const successUrl = `${process.env.NEXT_PUBLIC_SITE_URL}/events/${event.url_slug}`;
    console.log("Success URL:", successUrl);
    
    // Create a product for the event
    const product = await stripe.products.create({
      name: event.title,
      description: event.description,
    });

    // Handle currency-specific amount conversion
    let unitAmount: number;
    if (event.currency === 'JPY') {
      // For JPY, amount should be in whole numbers
      unitAmount = Math.round(parseFloat(event.ticket_price));
    } else {
      // For other currencies, convert to smallest unit (cents, pence, etc)
      unitAmount = Math.round(parseFloat(event.ticket_price) * 100);
    }

    // Create a price for the product
    const price = await stripe.prices.create({
      product: product.id,
      unit_amount: unitAmount,
      currency: event.currency || 'USD',
    });

    // Create a payment link with the verified URL
    const paymentLink = await stripe.paymentLinks.create({
      line_items: [{ price: price.id, quantity: 1 }],
      after_completion: { 
        type: 'redirect', 
        redirect: { 
          url: successUrl
        }
      },
    });

    console.log("Payment Link URL:", paymentLink.url); // Log the URL

    // Update the event with the stripe link
    const { data, error } = await supabase
      .from("events")
      .update({ stripe_link: paymentLink.url })
      .eq("id", event.id)
      .select()  // Add this to get the updated record
      .single();

    if (error) {
      console.error("Error updating event with stripe link:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    console.log("Updated event:", data); // Log the updated event

    return NextResponse.json({ 
      url: paymentLink.url,
      event: data // Return the updated event data
    });
  } catch (error) {
    console.error("Error creating payment link:", error);
    return NextResponse.json({ error }, { status: 500 });
  }
}
