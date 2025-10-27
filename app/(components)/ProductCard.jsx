'use client';
import Image from 'next/image';
import { useState } from 'react';

export default function ProductCard({ product }){
  const price = new Intl.NumberFormat('es-CO', { style: 'currency', currency: product.currency || 'COP' })
    .format((product.price_cents || 0) / 100);

  const img = product.images?.[0];
  const available = (product.stock || 0) > 0 && product.status !== 'vendido';
  const statusText = available ? (product.stock > 1 ? `Disponible (${product.stock})` : 'Disponible (1)') : 'No disponible';

  const waPhone = process.env.NEXT_PUBLIC_WHATSAPP_PHONE || process.env.WHATSAPP_PHONE;
  const waMsg = encodeURIComponent(`Hola, me interesa: ${product.name} (${price})`);
  const waLink = waPhone ? `https://wa.me/${waPhone}?text=${waMsg}` : null;

  const [loading, setLoading] = useState(false);

  async function checkout(){
    setLoading(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type':'application/json' },
        body: JSON.stringify({ product_id: product.id, quantity: 1 })
      });
      const data = await res.json();
      if (data?.url) window.location.href = data.url;
      else alert(data?.error || 'No se pudo iniciar el checkout');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="group border rounded-2xl p-3 hover:shadow-md transition bg-white">
      <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-gray-100 relative">
        {img ? (
          <Image src={img.url} alt={img.alt || product.name} width={800} height={600} className="h-full w-full object-cover" />
        ) : (
          <div className="h-full w-full grid place-items-center text-gray-400 text-sm">Sin imagen</div>
        )}
        <span className={`badge absolute top-2 left-2 ${available ? 'badge-green' : 'badge-gray'}`}>{statusText}</span>
      </div>
      <div className="mt-3">
        <h3 className="font-semibold leading-tight line-clamp-2">{product.name}</h3>
        <p className="text-sm text-gray-600 line-clamp-2">{product.description}</p>
        <div className="mt-2 flex items-center justify-between">
          <span className="font-bold">{price}</span>
        </div>
        <div className="mt-3 flex gap-2">
          <button onClick={checkout} disabled={!available || loading} className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed">
            {loading ? 'Procesando…' : 'Comprar'}
          </button>
          {waLink ? (<a href={waLink} target="_blank" rel="noreferrer" className="btn">WhatsApp</a>) : null}
        </div>
      </div>
    </div>
  );
}
