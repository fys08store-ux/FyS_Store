# 🚀 Mejoras Sugeridas para REMATE OKUO

Este documento contiene mejoras opcionales que puedes implementar después del setup inicial.

## 🔒 Seguridad

### 1. Verificación de Admin más robusta

**Problema:** Las páginas admin solo verifican si el usuario está autenticado, pero no validan si está en `admin_users`.

**Solución:**
Crear un middleware o hook personalizado para verificar admin:

```typescript
// lib/checkAdmin.js
export async function checkAdmin(supabase) {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { isAdmin: false, user: null };
  
  const { data } = await supabase
    .from('admin_users')
    .select('user_id')
    .eq('user_id', user.id)
    .single();
  
  return { isAdmin: !!data, user };
}
```

### 2. Rate Limiting en el Webhook

**Problema:** El webhook puede ser llamado múltiples veces rápidamente.

**Solución:**
Agregar rate limiting usando Vercel KV o Upstash Redis.

### 3. Validación de Webhook Signature más estricta

**Mejora:** Agregar timeout para eventos antiguos en el webhook:

```javascript
// En webhook/route.js
const eventAge = Date.now() - (event.created * 1000);
const maxAge = 5 * 60 * 1000; // 5 minutos
if (eventAge > maxAge) {
  return new NextResponse('Event too old', { status: 400 });
}
```

---

## 🎨 UI/UX

### 1. Skeleton Loading

Agregar estados de carga para mejor UX:

```jsx
// components/ProductSkeleton.jsx
export function ProductSkeleton() {
  return (
    <div className="animate-pulse border rounded-2xl p-3">
      <div className="aspect-[4/3] bg-gray-200 rounded-xl"></div>
      <div className="mt-3 space-y-2">
        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
      </div>
    </div>
  );
}
```

### 2. Notificaciones Toast

En lugar de `alert()`, usar notificaciones más profesionales:

```bash
npm install react-hot-toast
```

```jsx
import toast from 'react-hot-toast';

// En vez de alert(error)
toast.error(error.message);
toast.success('Producto creado');
```

### 3. Modal para vista previa de productos

Agregar un modal con galería de imágenes y detalles completos antes de comprar.

### 4. Paginación en Admin

Las listas pueden crecer mucho. Agregar paginación:

```jsx
const ITEMS_PER_PAGE = 20;
const [page, setPage] = useState(1);

// En el query
.range((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE - 1)
```

---

## 🛠️ Funcionalidades

### 1. Edición Inline de Productos

**Mejora sugerida en Admin:**

```jsx
const [editing, setEditing] = useState(null);

async function updateProduct(id, field, value) {
  await supabaseClient
    .from('products')
    .update({ [field]: value })
    .eq('id', id);
  // Refrescar lista
}

// En la tabla
<td onDoubleClick={() => setEditing(p.id)}>
  {editing === p.id ? (
    <input 
      defaultValue={p.name}
      onBlur={(e) => {
        updateProduct(p.id, 'name', e.target.value);
        setEditing(null);
      }}
    />
  ) : p.name}
</td>
```

### 2. Upload de Imágenes desde Admin

Agregar un endpoint para subir imágenes:

```javascript
// app/api/upload/route.js
import { supabaseServer } from '@/lib/supabaseServer';

export async function POST(req) {
  const formData = await req.formData();
  const file = formData.get('file');
  const productId = formData.get('product_id');
  
  const sb = supabaseServer();
  const fileName = `${productId}/${Date.now()}-${file.name}`;
  
  const { data, error } = await sb.storage
    .from('product-images')
    .upload(fileName, file);
  
  if (error) return Response.json({ error: error.message }, { status: 400 });
  
  // Insertar en product_images
  await sb.from('product_images').insert([{
    product_id: productId,
    file_path: `product-images/${fileName}`,
    sort_order: 0
  }]);
  
  return Response.json({ success: true, path: fileName });
}
```

### 3. Búsqueda en Tiempo Real

Implementar búsqueda con debounce:

```jsx
import { useDebounce } from 'use-debounce';

const [search, setSearch] = useState('');
const [debouncedSearch] = useDebounce(search, 500);

useEffect(() => {
  // Buscar con debouncedSearch
}, [debouncedSearch]);
```

### 4. Filtros Avanzados

- Rango de precios con slider
- Múltiples categorías
- Estado (nuevo/usado/reacondicionado)
- Ordenamiento por más opciones

### 5. Carrito de Compras

Permitir comprar múltiples productos a la vez:

```javascript
// Usar localStorage o estado global
const [cart, setCart] = useState([]);

// En checkout
const line_items = cart.map(item => ({
  price_data: {
    currency: item.currency.toLowerCase(),
    product_data: { name: item.name },
    unit_amount: item.price_cents
  },
  quantity: item.quantity
}));
```

### 6. Sistema de Reservas

Agregar status "reservado" con timeout automático:

```sql
-- Nueva tabla
CREATE TABLE reservations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id),
  reserved_until TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Función para limpiar reservas expiradas
CREATE OR REPLACE FUNCTION cleanup_expired_reservations()
RETURNS void AS $$
BEGIN
  UPDATE products SET status = 'disponible'
  WHERE id IN (
    SELECT product_id FROM reservations
    WHERE reserved_until < NOW()
  );
  DELETE FROM reservations WHERE reserved_until < NOW();
END;
$$ LANGUAGE plpgsql;
```

---

## 📊 Analytics y Tracking

### 1. Google Analytics

```jsx
// app/layout.jsx
<Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
<Script id="google-analytics">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${GA_ID}');
  `}
</Script>
```

### 2. Event Tracking

Trackear eventos importantes:
- Producto visto
- Botón "Comprar" clickeado
- Checkout iniciado
- Compra completada
- WhatsApp clickeado

```javascript
function trackEvent(eventName, properties) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, properties);
  }
}
```

### 3. Dashboard de Métricas en Admin

Crear página `/admin/analytics` con:
- Total de ventas
- Productos más vendidos
- Conversión por categoría
- Gráficas de ventas por día/semana/mes

---

## 🔍 SEO

### 1. Metadata Dinámica

```jsx
// app/page.jsx
export async function generateMetadata({ searchParams }) {
  const cat = searchParams?.cat;
  if (cat) {
    return {
      title: `${cat} - ${siteName}`,
      description: `Encuentra ${cat} a precios de remate`
    };
  }
  return {
    title: siteName,
    description: 'Artículos de remate'
  };
}
```

### 2. Structured Data (Schema.org)

```jsx
// En ProductCard
<script type="application/ld+json">
  {JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "offers": {
      "@type": "Offer",
      "price": product.price_cents / 100,
      "priceCurrency": product.currency,
      "availability": available ? "InStock" : "OutOfStock"
    }
  })}
</script>
```

### 3. Sitemap Dinámico

```javascript
// app/sitemap.js
export default async function sitemap() {
  const products = await fetchProducts();
  
  return [
    { url: 'https://tudominio.com', lastModified: new Date() },
    ...products.map(p => ({
      url: `https://tudominio.com/product/${p.slug}`,
      lastModified: p.updated_at
    }))
  ];
}
```

### 4. robots.txt

```javascript
// app/robots.js
export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/api/']
    },
    sitemap: 'https://tudominio.com/sitemap.xml'
  };
}
```

---

## 🚀 Performance

### 1. Optimización de Imágenes

Ya estás usando `next/image`, pero asegúrate de:
- Subir imágenes en formato WebP
- Usar múltiples tamaños (thumbnails)
- Lazy loading automático

### 2. Caching Estratégico

```javascript
// Diferentes estrategias de revalidación
export const revalidate = 60; // 1 minuto para páginas de productos
export const revalidate = 300; // 5 minutos para categorías
export const revalidate = 0; // Sin cache para admin
```

### 3. Streaming con Suspense

```jsx
import { Suspense } from 'react';

<Suspense fallback={<ProductSkeleton />}>
  <ProductList />
</Suspense>
```

### 4. CDN para Imágenes

Considerar Cloudflare Images o ImageKit.io para optimización automática.

---

## 📧 Email y Notificaciones

### 1. Emails Transaccionales

Integrar Resend o SendGrid para enviar:
- Confirmación de compra al cliente
- Notificación de nueva orden al admin

```javascript
// app/api/send-confirmation/route.js
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  const { email, order } = await req.json();
  
  await resend.emails.send({
    from: 'ventas@tudominio.com',
    to: email,
    subject: '¡Gracias por tu compra!',
    html: `<h1>Orden #${order.id}</h1>...`
  });
  
  return Response.json({ success: true });
}
```

### 2. Notificaciones Push (Telegram/Discord)

Enviar notificación al admin cuando hay una nueva orden:

```javascript
// En webhook después de crear orden
await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    chat_id: process.env.TELEGRAM_CHAT_ID,
    text: `🎉 Nueva orden: ${email} - $${amount_total/100}`
  })
});
```

---

## 🧪 Testing

### 1. Tests Unitarios (Vitest)

```bash
npm install -D vitest @testing-library/react
```

```javascript
// tests/ProductCard.test.jsx
import { render, screen } from '@testing-library/react';
import ProductCard from '@/app/(components)/ProductCard';

test('muestra el precio correctamente', () => {
  const product = { name: 'Test', price_cents: 10000, currency: 'COP' };
  render(<ProductCard product={product} />);
  expect(screen.getByText(/100/)).toBeInTheDocument();
});
```

### 2. Tests E2E (Playwright)

```bash
npm install -D @playwright/test
```

```javascript
// tests/e2e/checkout.spec.js
test('flujo de compra completo', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await page.click('text=Comprar');
  await page.fill('[placeholder="Card number"]', '4242424242424242');
  await page.click('text=Pay');
  await expect(page).toHaveURL(/checkout=success/);
});
```

---

## 🔐 Hardening de Seguridad

### 1. Content Security Policy

```javascript
// next.config.js
const nextConfig = {
  async headers() {
    return [{
      source: '/(.*)',
      headers: [
        {
          key: 'Content-Security-Policy',
          value: "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; ..."
        }
      ]
    }];
  }
};
```

### 2. CORS en APIs

```javascript
// En cada route.js
export async function POST(req) {
  const origin = req.headers.get('origin');
  const allowedOrigins = [process.env.NEXT_PUBLIC_SITE_URL];
  
  if (!allowedOrigins.includes(origin)) {
    return new NextResponse('Forbidden', { status: 403 });
  }
  // ... rest of logic
}
```

### 3. Input Sanitization

```bash
npm install dompurify
```

```javascript
import DOMPurify from 'dompurify';

const clean = DOMPurify.sanitize(userInput);
```

---

## 📱 Progressive Web App (PWA)

### 1. Agregar Manifest

```json
// public/manifest.json
{
  "name": "REMATE OKUO",
  "short_name": "Remate",
  "theme_color": "#000000",
  "background_color": "#ffffff",
  "display": "standalone",
  "start_url": "/",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    }
  ]
}
```

### 2. Service Worker

```bash
npm install next-pwa
```

---

## 🎯 Priorización de Mejoras

### 🔥 Alta Prioridad (Semana 1)
1. ✅ Verificación de admin robusta
2. ✅ Upload de imágenes desde admin
3. ✅ Emails de confirmación
4. ✅ Notificaciones de nuevas órdenes

### 🟡 Media Prioridad (Semana 2-3)
1. Edición inline de productos
2. Sistema de reservas
3. Búsqueda mejorada
4. Dashboard de analytics
5. SEO (metadata, sitemap, robots.txt)

### 🟢 Baja Prioridad (Backlog)
1. Carrito de compras
2. PWA
3. Tests E2E completos
4. Filtros avanzados
5. Notificaciones push

---

## 📝 Notas Finales

- Implementa las mejoras de forma incremental
- Prueba cada mejora en local antes de deploy
- Documenta los cambios
- Haz commits pequeños y descriptivos
- Considera el impacto en performance de cada mejora

---

¿Quieres implementar alguna de estas mejoras? Avísame y te ayudo! 🚀


