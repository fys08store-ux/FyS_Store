import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';

export async function POST(req){
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '');
  const sig = req.headers.get('stripe-signature');
  const rawBody = await req.text();
  let event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET || '');
  } catch (err) {
    return new NextResponse(`Webhook Error: ${err.message}`, { status: 400 });
  }

  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const product_id = session?.metadata?.product_id;
    const quantity = parseInt(session?.metadata?.quantity || '1', 10);
    const email = session.customer_details?.email || session.customer_email || null;
    const payment_intent = session.payment_intent || null;
    const amount_total = session.amount_total || 0;
    const currency = session.currency || 'cop';

    // idempotencia
    const { data: exists } = await sb.from('checkout_events').select('event_id').eq('event_id', event.id).maybeSingle();
    if (!exists) {
      // Descontar stock
      await sb.rpc('decrement_stock_and_status', { p_product_id: product_id, p_qty: quantity });

      // Guardar orden
      const items = [{ product_id, quantity }];
      await sb.from('orders').insert([{
        email, amount_total, currency, payment_intent, status: 'paid', items
      }]);

      // Registrar evento
      await sb.from('checkout_events').insert([{ event_id: event.id }]);
    }
  }

  return NextResponse.json({ received: true });
}

export const config = { api: { bodyParser: false } };
