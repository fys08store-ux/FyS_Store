import Navbar from '@/app/(components)/Navbar';
import Breadcrumbs from '@/app/(components)/Breadcrumbs';
import ProductGallery from '@/app/(components)/ProductGallery';
import { ShoppingCart, Heart, Share2, Package, Shield, Truck, MessageCircle } from 'lucide-react';

export const revalidate = 120;

async function fetchProduct(slug) {
  const base = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1`;
  const headers = {
    apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`
  };

  // Fetch product
  const productUrl = `${base}/products?select=*,product_images(*),categories(*)&slug=eq.${slug}`;
  const res = await fetch(productUrl, { headers, next: { revalidate } });
  
  if (!res.ok) return null;
  
  const products = await res.json();
  if (!products || products.length === 0) return null;

  const p = products[0];

  // Format product
  const product = {
    id: p.id,
    name: p.name,
    slug: p.slug,
    description: p.description,
    price_cents: p.price_cents,
    currency: p.currency,
    stock: p.stock,
    status: p.status,
    created_at: p.created_at,
    category: p.categories,
    images: (p.product_images || [])
      .sort((a, b) => a.sort_order - b.sort_order)
      .map(img => ({
        url: img.url || `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${img.file_path}`,
        alt: img.alt || p.name,
      })),
  };

  // Fetch related products
  const relatedUrl = `${base}/products?select=id,name,slug,price_cents,currency,stock,status,product_images(*)&categories.id=eq.${p.categories?.id}&id=neq.${p.id}&status=neq.oculto&limit=4`;
  const relatedRes = await fetch(relatedUrl, { headers, next: { revalidate } });
  const related = await relatedRes.json();

  const relatedProducts = related.map(r => ({
    id: r.id,
    name: r.name,
    slug: r.slug,
    price_cents: r.price_cents,
    currency: r.currency,
    stock: r.stock,
    status: r.status,
    images: (r.product_images || [])
      .sort((a, b) => a.sort_order - b.sort_order)
      .map(img => ({
        url: img.url || `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${img.file_path}`,
        alt: img.alt || r.name,
      })),
  }));

  return { product, relatedProducts };
}

// Metadata
export async function generateMetadata({ params }) {
  const data = await fetchProduct(params.slug);
  if (!data) return { title: 'Producto no encontrado' };

  const { product } = data;
  return {
    title: `${product.name} - ${process.env.NEXT_PUBLIC_SITE_NAME || 'Remate'}`,
    description: product.description || `Compra ${product.name} a un precio increíble`,
  };
}

export default async function ProductPage({ params }) {
  const data = await fetchProduct(params.slug);

  // 404
  if (!data) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
          <p className="text-gray-600 mb-6">Producto no encontrado</p>
          <a href="/" className="btn-primary">
            Volver al inicio
          </a>
        </div>
      </div>
    );
  }

  const { product, relatedProducts } = data;
  const priceFormatted = (product.price_cents / 100).toLocaleString('es-CO');
  const isNew = new Date(product.created_at) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const isLowStock = product.stock > 0 && product.stock <= 3;
  const isOutOfStock = product.stock === 0;

  // WhatsApp link
  const waPhone = process.env.NEXT_PUBLIC_WHATSAPP_PHONE || '';
  const waMessage = `Hola! Me interesa este producto: ${product.name} - ${priceFormatted} ${product.currency}`;
  const waLink = waPhone ? `https://wa.me/${waPhone}?text=${encodeURIComponent(waMessage)}` : null;

  // Fetch categories for navbar
  const base = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1`;
  const headers = {
    apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`
  };
  const categoriesRes = await fetch(`${base}/categories?select=*&order=sort_order.asc`, { headers, next: { revalidate } });
  const categories = await categoriesRes.json();

  return (
    <>
      <Navbar categories={categories} />
      
      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: product.category?.name || 'Productos', href: '/#productos' },
          { label: product.name }
        ]}
      />

      {/* Main Product Section */}
      <div className="container py-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Gallery */}
          <div>
            <ProductGallery images={product.images} productName={product.name} />
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Category & Badges */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-block bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                {product.category?.name || 'Producto'}
              </span>
              {isNew && (
                <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                  ✨ NUEVO
                </span>
              )}
              {isLowStock && (
                <span className="inline-block bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
                  ⚠️ ÚLTIMAS UNIDADES
                </span>
              )}
              {isOutOfStock && (
                <span className="inline-block bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                  ❌ AGOTADO
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              {product.name}
            </h1>

            {/* Price */}
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-100 rounded-2xl p-6">
              <p className="text-sm text-gray-600 mb-1">Precio</p>
              <p className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                ${priceFormatted}
                <span className="text-2xl ml-2">{product.currency}</span>
              </p>
              {!isOutOfStock && (
                <p className="text-sm text-green-600 font-medium mt-2">
                  ✅ Disponible · {product.stock} unidades en stock
                </p>
              )}
            </div>

            {/* Description */}
            {product.description && (
              <div>
                <h2 className="font-bold text-lg mb-2">Descripción</h2>
                <p className="text-gray-700 leading-relaxed">
                  {product.description}
                </p>
              </div>
            )}

            {/* Benefits */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-4 bg-white border border-gray-200 rounded-xl">
                <Package className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">Envío Gratis</p>
                  <p className="text-xs text-gray-600">En compras +$100k</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-white border border-gray-200 rounded-xl">
                <Shield className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">Garantía</p>
                  <p className="text-xs text-gray-600">30 días</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-white border border-gray-200 rounded-xl">
                <Truck className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">Entrega Rápida</p>
                  <p className="text-xs text-gray-600">2-5 días hábiles</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-white border border-gray-200 rounded-xl">
                <MessageCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">Soporte</p>
                  <p className="text-xs text-gray-600">24/7</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4">
              {waLink && (
                <a
                  href={waLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-3 w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  <MessageCircle className="w-6 h-6" />
                  Consultar por WhatsApp
                </a>
              )}

              <div className="flex gap-3">
                <button className="flex-1 flex items-center justify-center gap-2 bg-indigo-100 text-indigo-700 hover:bg-indigo-200 py-3 rounded-xl font-medium transition-all hover:scale-[1.02] active:scale-[0.98]">
                  <Heart className="w-5 h-5" />
                  Guardar
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 bg-purple-100 text-purple-700 hover:bg-purple-200 py-3 rounded-xl font-medium transition-all hover:scale-[1.02] active:scale-[0.98]">
                  <Share2 className="w-5 h-5" />
                  Compartir
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Productos Relacionados</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {relatedProducts.map((p) => {
                const price = (p.price_cents / 100).toLocaleString('es-CO');
                const image = p.images[0];

                return (
                  <a
                    key={p.id}
                    href={`/producto/${p.slug}`}
                    className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 hover:border-indigo-200 hover:scale-[1.02]"
                  >
                    {/* Image */}
                    <div className="relative aspect-square bg-gray-100">
                      {image ? (
                        <img
                          src={image.url}
                          alt={image.alt}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                          <Package className="w-12 h-12" />
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-indigo-600 transition-colors">
                        {p.name}
                      </h3>
                      <p className="text-xl font-bold text-indigo-600">
                        ${price} <span className="text-sm">{p.currency}</span>
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

