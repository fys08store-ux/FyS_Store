import { NextResponse } from 'next/server';
import Stripe from 'stripe';

export async function POST(req){
  try{
    const stripeKey = process.env.STRIPE_SECRET_KEY;
    if (!stripeKey) throw new Error('STRIPE_SECRET_KEY no configurada');
    const stripe = new Stripe(stripeKey);
    const body = await req.json();
    const { product_id, quantity = 1 } = body;

    const base = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1`;
    const headers = { apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY, Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}` };
    const res = await fetch(`${base}/products?id=eq.${product_id}&select=id,name,description,price_cents,currency,stock,status`, { headers, cache: 'no-store' });
    const [p] = await res.json();
    if (!p) throw new Error('Producto no encontrado');
    if ((p.stock || 0) < quantity || p.status === 'vendido') throw new Error('Sin stock disponible');

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [{
        price_data: {
          currency: (p.currency||'COP').toLowerCase(),
          product_data: { name: p.name, description: p.description || undefined },
          unit_amount: p.price_cents
        },
        quantity
      }],
      metadata: { product_id: p.id, quantity: String(quantity) },
      success_url: process.env.NEXT_PUBLIC_STRIPE_SUCCESS_URL || 'http://localhost:3000/?checkout=success',
      cancel_url: process.env.NEXT_PUBLIC_STRIPE_CANCEL_URL || 'http://localhost:3000/?checkout=cancel'
    });

    return NextResponse.json({ url: session.url });
  }catch(err){
    return NextResponse.json({ error: String(err) }, { status: 400 });
  }
}
