# 🏪 REMATE OKUO

> Sistema completo de tienda de liquidación con inventario automático y pagos integrados

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-18.3-blue?logo=react)](https://react.dev)
[![Supabase](https://img.shields.io/badge/Supabase-Latest-green?logo=supabase)](https://supabase.com)
[![Stripe](https://img.shields.io/badge/Stripe-Latest-purple?logo=stripe)](https://stripe.com)

## ✨ Características

- 🛍️ Catálogo de productos con categorías y filtros
- 📦 Gestión automática de inventario y stock
- 💳 Checkout seguro con Stripe
- 🔔 Webhooks para actualización automática de stock
- 📊 Panel de administración protegido
- 🔐 Autenticación con Magic Links (sin contraseñas)
- 🔒 Row Level Security (RLS) para protección de datos
- 🖼️ Storage de imágenes con Supabase
- 📱 Diseño responsive con Tailwind CSS
- 💬 Integración con WhatsApp

## 🚀 Inicio Rápido

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/remate-okuo.git
cd remate-okuo

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp env.template .env.local
# Edita .env.local con tus credenciales

# 4. Iniciar servidor de desarrollo
npm run dev
```

Visita [http://localhost:3000](http://localhost:3000)

📖 **Para setup completo:** Ver [SETUP.md](./SETUP.md)

## 🛠️ Stack Tecnológico

| Capa | Tecnología |
|------|------------|
| Frontend | Next.js 14 (App Router), React 18, Tailwind CSS |
| Backend | Next.js API Routes |
| Base de Datos | PostgreSQL (Supabase) |
| Autenticación | Supabase Auth |
| Pagos | Stripe Checkout + Webhooks |
| Storage | Supabase Storage |
| Deploy | Vercel |

## 📦 Estructura del Proyecto

```
remate-okuo/
├── app/
│   ├── page.jsx                    # Home - Catálogo
│   ├── layout.jsx                  # Layout global
│   ├── login/page.jsx              # Autenticación
│   ├── admin/
│   │   ├── page.jsx                # Panel admin
│   │   └── orders/page.jsx         # Gestión de órdenes
│   ├── api/
│   │   ├── checkout/route.js       # Crear sesión Stripe
│   │   └── stripe/webhook/route.js # Webhook de Stripe
│   └── (components)/               # Componentes reutilizables
│       ├── ProductCard.jsx
│       ├── CategorySection.jsx
│       └── FiltersBar.jsx
├── lib/
│   ├── supabaseClient.js           # Cliente Supabase (browser)
│   └── supabaseServer.js           # Cliente Supabase (server)
├── supabase/sql/
│   ├── schema.sql                  # Esquema de BD y RLS
│   ├── storage_policies.sql        # Políticas de storage
│   ├── inventory.sql               # Funciones de inventario
│   └── seed.sql                    # Datos de ejemplo
├── .env.local                      # Variables de entorno (no incluido)
├── env.template                    # Plantilla de variables
└── README.md                       # Este archivo
```

## ⚙️ Configuración

### 1. Variables de Entorno

Crea un archivo `.env.local` basado en `env.template`:

```env
# Supabase (https://supabase.com/dashboard)
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key
SUPABASE_SERVICE_ROLE_KEY=tu-service-role-key

# Stripe (https://dashboard.stripe.com)
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# URLs de redirección
NEXT_PUBLIC_STRIPE_SUCCESS_URL=http://localhost:3000/?checkout=success
NEXT_PUBLIC_STRIPE_CANCEL_URL=http://localhost:3000/?checkout=cancel

# Configuración del sitio
NEXT_PUBLIC_SITE_NAME=REMATE OKUO
WHATSAPP_PHONE=573001234567
```

### 2. Base de Datos

Ejecuta estos scripts SQL en Supabase Dashboard → SQL Editor (en orden):

1. `supabase/sql/schema.sql` - Tablas y políticas
2. `supabase/sql/storage_policies.sql` - Storage de imágenes
3. `supabase/sql/inventory.sql` - Funciones de inventario
4. `supabase/sql/seed.sql` - (Opcional) Datos de prueba

### 3. Webhook de Stripe (Local)

```bash
# En una terminal separada
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Copia el `whsec_...` generado a `.env.local` como `STRIPE_WEBHOOK_SECRET`

### 4. Convertirte en Admin

1. Haz login en `/login` con tu email
2. Copia tu User ID desde Supabase → Authentication → Users
3. Ejecuta en SQL Editor:

```sql
INSERT INTO admin_users (user_id, email) 
VALUES ('tu-uuid-aqui', 'tu@email.com');
```

## 🚀 Comandos

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Iniciar servidor de desarrollo |
| `npm run build` | Crear build de producción |
| `npm start` | Iniciar servidor de producción |
| `npm run lint` | Ejecutar linter |

## 🧪 Testing

### Tarjetas de Prueba de Stripe

| Escenario | Número |
|-----------|--------|
| ✅ Pago exitoso | `4242 4242 4242 4242` |
| ❌ Pago rechazado | `4000 0000 0000 0002` |
| 🔐 Requiere 3D Secure | `4000 0025 0000 3155` |

Usa cualquier fecha futura y CVV de 3 dígitos.

## 📊 Flujo de Compra

```
1. Usuario ve catálogo → 2. Click "Comprar" 
   ↓                          ↓
3. Checkout Stripe ← 4. Stock validado
   ↓                          
5. Pago completado → 6. Webhook recibido
   ↓                          ↓
7. Stock decrementado ← 8. Orden guardada
   ↓
9. Usuario redirigido → 10. Confirmación
```

## 🔒 Seguridad

- ✅ Row Level Security (RLS) en todas las tablas
- ✅ Autenticación obligatoria para admin
- ✅ Service role solo en backend
- ✅ Verificación de webhook signatures
- ✅ Validación de stock antes de checkout
- ✅ Variables de entorno no expuestas

## 📖 Documentación Adicional

- **[SETUP.md](./SETUP.md)** - Guía completa de configuración
- **[MEJORAS_SUGERIDAS.md](./MEJORAS_SUGERIDAS.md)** - Features opcionales

## 🚀 Deploy en Vercel

1. Push tu código a GitHub
2. Importa el repositorio en [Vercel](https://vercel.com)
3. Agrega todas las variables de entorno
4. Deploy automático
5. Configura webhook de Stripe en producción:
   ```bash
   stripe listen --forward-to https://tu-dominio.vercel.app/api/stripe/webhook --live
   ```

## 🐛 Problemas Comunes

<details>
<summary><strong>Error: "STRIPE_SECRET_KEY no configurada"</strong></summary>

Verifica que `.env.local` tenga todas las variables y reinicia el servidor.
</details>

<details>
<summary><strong>Error: "Webhook signature verification failed"</strong></summary>

Asegúrate de copiar el nuevo `whsec_...` cada vez que ejecutes `stripe listen`.
</details>

<details>
<summary><strong>Las imágenes no se cargan</strong></summary>

Verifica que:
1. El bucket `product-images` exista en Supabase
2. El bucket sea público
3. Las rutas en `product_images` sean correctas
</details>

<details>
<summary><strong>No puedo acceder a /admin</strong></summary>

Verifica que:
1. Estés autenticado (haz login en `/login`)
2. Tu UUID esté en la tabla `admin_users`
</details>

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una branch (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'feat: agregar nueva funcionalidad'`)
4. Push a la branch (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de código abierto. Consulta el archivo LICENSE para más detalles.

## 💡 Créditos

Desarrollado con ❤️ para facilitar ventas de liquidación.

### Tecnologías Utilizadas

- [Next.js](https://nextjs.org) - Framework de React
- [Supabase](https://supabase.com) - Backend as a Service
- [Stripe](https://stripe.com) - Procesamiento de pagos
- [Tailwind CSS](https://tailwindcss.com) - Framework CSS

---

**Versión:** 1.3.0 | **Estado:** Producción
