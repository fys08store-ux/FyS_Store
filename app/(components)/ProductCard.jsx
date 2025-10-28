'use client';
import { useState } from 'react';
import { ShoppingCart, MessageCircle, Package } from 'lucide-react';
import ProductGallery from './ProductGallery';

export default function ProductCard({ product }){
  const price = new Intl.NumberFormat('es-CO', { style: 'currency', currency: product.currency || 'COP' })
    .format((product.price_cents || 0) / 100);

  const available = (product.stock || 0) > 0 && product.status !== 'vendido';
  const statusText = available ? (product.stock > 1 ? `Disponible (${product.stock})` : 'Disponible (1)') : 'No disponible';

  // Badges logic
  const isNew = product.created_at && new Date(product.created_at) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const isLowStock = available && product.stock <= 3;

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
    <div
      className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
    >
      {/* Product Gallery */}
      <div className="p-3">
        <div className="relative">
          <ProductGallery 
            images={product.images || []} 
            productName={product.name} 
          />
          
          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {isNew && (
              <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                ✨ NUEVO
              </span>
            )}
            {isLowStock && (
              <span className="bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                ⚠️ ÚLTIMAS
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        <a 
          href={`/producto/${product.slug || product.id}`}
          className="block"
        >
          <h3 className="font-bold text-lg line-clamp-1 group-hover:text-indigo-600 transition-colors">
            {product.name}
          </h3>
        </a>
        
        {product.description && (
          <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        )}

        {/* Price */}
        <div className="flex items-baseline gap-2">
          <p className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            {price}
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          {available ? (
            <button
              onClick={checkout}
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 hover:scale-[1.02] active:scale-[0.98]"
            >
              <ShoppingCart className="w-4 h-4" />
              {loading ? 'Procesando...' : 'Comprar Ahora'}
            </button>
          ) : (
            <button 
              disabled 
              className="flex-1 bg-gray-200 text-gray-500 py-3 rounded-xl font-semibold cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Package className="w-4 h-4" />
              No Disponible
            </button>
          )}
        </div>

        {/* WhatsApp Button */}
        {waLink && (
          <a
            href={waLink}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 w-full py-2.5 border-2 border-green-500 text-green-600 rounded-xl font-medium hover:bg-green-50 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            Consultar por WhatsApp
          </a>
        )}
      </div>
    </div>
  );
}
