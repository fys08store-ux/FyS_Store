# 📖 Guía Completa de Setup - REMATE OKUO

Esta guía te llevará paso a paso desde cero hasta tener tu tienda funcionando completamente.

## 📋 Requisitos Previos

Antes de empezar, asegúrate de tener:

- **Node.js 18+** instalado ([descargar](https://nodejs.org/))
- **npm** o **yarn** como gestor de paquetes
- **Git** instalado
- Cuenta en **[Supabase](https://supabase.com)** (gratuita)
- Cuenta en **[Stripe](https://stripe.com)** (modo test gratuito)
- **[Stripe CLI](https://stripe.com/docs/stripe-cli)** instalado
- Editor de código (VS Code recomendado)

---

## 🚀 Paso 1: Clonar e Instalar

### 1.1 Clonar el Repositorio

```bash
git clone https://github.com/tu-usuario/remate-okuo.git
cd remate-okuo
```

### 1.2 Instalar Dependencias

```bash
npm install
```

Esto instalará todas las dependencias del proyecto (~100 MB).

---

## 🗄️ Paso 2: Configurar Supabase

### 2.1 Crear Proyecto en Supabase

1. Ve a https://supabase.com/dashboard
2. Click en **"New Project"**
3. Elige un nombre (ej: `remate-okuo`)
4. Elige una contraseña fuerte para la base de datos
5. Selecciona una región cercana
6. Click en **"Create new project"**
7. Espera ~2 minutos mientras se crea

### 2.2 Obtener Credenciales

En tu proyecto de Supabase:

1. Ve a **Settings** (⚙️) → **API**
2. Copia estos valores:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon/public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role key** (click "Reveal") → `SUPABASE_SERVICE_ROLE_KEY`

⚠️ **IMPORTANTE:** Nunca expongas el `service_role` key en el frontend.

### 2.3 Ejecutar Scripts SQL

En Supabase Dashboard → **SQL Editor**:

#### Script 1: Schema Principal

Copia y ejecuta el contenido de `supabase/sql/schema.sql`

Esto creará:
- Tablas: `categories`, `products`, `product_images`, `orders`, `admin_users`, `inquiries`
- Políticas de seguridad (RLS)
- Índices para optimización

#### Script 2: Storage Policies

Copia y ejecuta el contenido de `supabase/sql/storage_policies.sql`

Esto creará:
- Bucket `product-images` para almacenar imágenes
- Políticas de acceso (lectura pública, escritura service_role)

#### Script 3: Inventory Functions

Copia y ejecuta el contenido de `supabase/sql/inventory.sql`

Esto creará:
- Tabla `checkout_events` para idempotencia
- Función `decrement_stock_and_status` para manejar inventario

#### Script 4: Datos de Ejemplo (Opcional)

Copia y ejecuta el contenido de `supabase/sql/seed.sql`

Esto creará categorías de ejemplo: Electrónicos, Hogar, Herramientas.

---

## 🔐 Paso 3: Configurar Variables de Entorno

### 3.1 Crear Archivo .env.local

```bash
cp env.template .env.local
```

### 3.2 Editar .env.local

Abre `.env.local` y completa con tus credenciales:

```env
# ============================================
# SUPABASE
# ============================================
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOi...

# ============================================
# STRIPE
# ============================================
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# URLs de redirección
NEXT_PUBLIC_STRIPE_SUCCESS_URL=http://localhost:3000/?checkout=success
NEXT_PUBLIC_STRIPE_CANCEL_URL=http://localhost:3000/?checkout=cancel

# ============================================
# CONFIGURACIÓN DEL SITIO
# ============================================
NEXT_PUBLIC_SITE_NAME=REMATE OKUO
WHATSAPP_PHONE=573001234567
```

---

## 💳 Paso 4: Configurar Stripe

### 4.1 Crear Cuenta y Obtener Keys

1. Ve a https://dashboard.stripe.com/register
2. Completa el registro
3. Ve a **Developers** → **API keys**
4. Copia **Secret key** (empieza con `sk_test_...`)
5. Pégala en `.env.local` como `STRIPE_SECRET_KEY`

### 4.2 Configurar Webhook Local

Para desarrollo local, necesitas el Stripe CLI:

```bash
# Inicia el listener de webhooks
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Este comando mostrará algo como:

```
> Ready! Your webhook signing secret is whsec_xxxxxxxxxxxxx
```

Copia el `whsec_...` y pégalo en `.env.local` como `STRIPE_WEBHOOK_SECRET`

⚠️ **IMPORTANTE:** Debes ejecutar este comando cada vez que trabajes en local.

---

## 🎬 Paso 5: Iniciar el Proyecto

### 5.1 Iniciar Servidor de Desarrollo

En una terminal:

```bash
npm run dev
```

Deberías ver:

```
✓ Ready in 2.1s
- Local:        http://localhost:3000
```

### 5.2 Verificar en el Navegador

Abre http://localhost:3000

Deberías ver la página principal (aunque sin productos aún).

---

## 👤 Paso 6: Convertirte en Admin

### 6.1 Hacer Login por Primera Vez

1. Ve a http://localhost:3000/login
2. Ingresa tu email
3. Revisa tu correo
4. Haz click en el **enlace mágico**
5. Serás redirigido al admin

### 6.2 Agregar tu Usuario a admin_users

1. Ve a Supabase Dashboard → **Authentication** → **Users**
2. Copia tu **User ID** (UUID)
3. Ve a **SQL Editor**
4. Ejecuta este SQL (reemplaza con tus datos):

```sql
INSERT INTO admin_users (user_id, email) 
VALUES ('xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx', 'tu@email.com');
```

5. Ahora ya eres admin permanentemente

### 6.3 Verificar Acceso Admin

1. Ve a http://localhost:3000/admin
2. Deberías ver el panel de administración
3. Ve a http://localhost:3000/admin/orders
4. Deberías ver la lista de órdenes (vacía inicialmente)

---

## 📦 Paso 7: Crear tu Primer Producto

### 7.1 Subir una Imagen

1. Ve a Supabase Dashboard → **Storage**
2. Busca el bucket `product-images`
3. Sube una imagen (ej: `producto-1.jpg`)
4. La ruta será algo como: `product-images/producto-1.jpg`

### 7.2 Crear Producto en SQL

Ve a Supabase → SQL Editor y ejecuta:

```sql
-- Primero, obtén el ID de una categoría
SELECT id, name FROM categories;

-- Crear producto
INSERT INTO products (
  slug, 
  name, 
  description, 
  price_cents, 
  category_id, 
  stock, 
  status
) VALUES (
  'producto-ejemplo',
  'Producto de Ejemplo',
  'Este es un producto de prueba',
  5000000,  -- $50.000 COP (en centavos)
  'xxx-xxx-xxx',  -- ID de la categoría
  5,  -- Stock: 5 unidades
  'disponible'
);

-- Obtener el ID del producto recién creado
SELECT id FROM products WHERE slug = 'producto-ejemplo';

-- Asociar la imagen con el producto
INSERT INTO product_images (
  product_id,
  file_path,
  alt,
  sort_order
) VALUES (
  'id-del-producto',  -- ID del producto
  'product-images/producto-1.jpg',
  'Producto de ejemplo',
  0
);
```

### 7.3 Verificar en el Catálogo

Ve a http://localhost:3000 y deberías ver tu producto!

---

## 🧪 Paso 8: Probar una Compra

### 8.1 Asegúrate de que Stripe Listen esté corriendo

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

### 8.2 Realizar Compra de Prueba

1. Ve a http://localhost:3000
2. Click en **"Comprar"** de un producto
3. Usa tarjeta de prueba: `4242 4242 4242 4242`
4. Fecha: cualquier fecha futura
5. CVV: cualquier 3 dígitos
6. Completa el pago

### 8.3 Verificar el Flujo

Deberías ver en la terminal del `stripe listen`:

```
✔ Received event: checkout.session.completed
```

Y en la terminal de Next.js:

```
✓ Stock decrementado
✓ Orden creada
```

### 8.4 Verificar la Orden

1. Ve a http://localhost:3000/admin/orders
2. Deberías ver la orden recién creada
3. Ve a Supabase → Table Editor → `products`
4. El stock debería haber disminuido en 1

---

## 🎯 Próximos Pasos

¡Felicidades! Tu tienda está funcionando. Ahora puedes:

### Agregar más productos
- Manualmente por SQL
- O implementar un formulario en /admin (ver MEJORAS_SUGERIDAS.md)

### Personalizar el sitio
- Cambia `NEXT_PUBLIC_SITE_NAME` en `.env.local`
- Modifica los estilos en `app/globals.css`
- Personaliza los componentes

### Configurar para producción
- Ver sección "Deploy en Vercel" del README.md

---

## 🐛 Solución de Problemas

### Error: "Cannot find module '@/lib/supabaseClient'"

Solución: Asegúrate de que existe el archivo `jsconfig.json`:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

Reinicia el servidor después de crear este archivo.

### Error: "fetch failed" al cargar la home

Solución: Verifica que:
1. Las credenciales de Supabase en `.env.local` sean correctas
2. Hayas ejecutado los scripts SQL
3. Las tablas existan en Supabase

### Error: "Webhook signature verification failed"

Solución:
1. Asegúrate de que `stripe listen` esté corriendo
2. Copia el nuevo `whsec_...` a `.env.local`
3. Reinicia el servidor de Next.js

### No puedo acceder a /admin

Solución:
1. Verifica que estés autenticado (login en `/login`)
2. Verifica que tu UUID esté en la tabla `admin_users`
3. Revisa la consola del navegador para ver errores

### Las imágenes no se cargan

Solución:
1. Verifica que el bucket `product-images` exista
2. Asegúrate de que sea público
3. Verifica que las rutas en `product_images` sean correctas

---

## 📞 ¿Necesitas Ayuda?

- 📖 Revisa el [README.md](./README.md)
- 💡 Lee [MEJORAS_SUGERIDAS.md](./MEJORAS_SUGERIDAS.md)
- 🐛 Reporta bugs en GitHub Issues

---

**¡Éxito con tu tienda!** 🎉

