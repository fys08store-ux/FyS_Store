# 🛒 Remate - Tienda Online con Next.js, Supabase y Stripe

> Plataforma de e-commerce moderna con gestión de inventario, pagos seguros y administración de imágenes.

## ✨ Características

- 🎨 **Diseño Moderno**: UI/UX profesional con animaciones CSS puras
- 🔐 **Autenticación**: Magic Link con Supabase Auth
- 💳 **Pagos**: Integración completa con Stripe Checkout
- 📦 **Inventario**: Sistema de gestión de stock automático
- 🖼️ **Imágenes**: Gestión de imágenes con Supabase Storage
- 📱 **Responsive**: Diseño adaptable a todos los dispositivos
- 🚀 **Rápido**: Optimizado con Next.js 14 (App Router)

## 🛠️ Tecnologías

- **Frontend**: Next.js 14, React, Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **Pagos**: Stripe
- **Hosting**: Vercel-ready

## 📦 Instalación

### 1. Clonar el repositorio

```bash
git clone <tu-repo>
cd remate_starter_plus_inventory_orders
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Copia el archivo de ejemplo y configura tus credenciales:

```bash
cp env.template .env.local
```

Edita `.env.local` con tus credenciales:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=tu_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key
SUPABASE_SERVICE_ROLE_KEY=tu_service_role_key

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=tu_stripe_public_key
STRIPE_SECRET_KEY=tu_stripe_secret_key
STRIPE_WEBHOOK_SECRET=tu_webhook_secret

# Configuración
NEXT_PUBLIC_SITE_NAME=Remate
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_WHATSAPP_PHONE=573001234567
```

### 4. Configurar Supabase

Ejecuta los scripts SQL en orden desde tu proyecto de Supabase:

1. `supabase/sql/schema.sql` - Estructura de la base de datos
2. `supabase/sql/storage_policies.sql` - Bucket de imágenes y políticas
3. `supabase/sql/inventory.sql` - Sistema de inventario
4. `supabase/sql/seed.sql` - Datos de ejemplo (opcional)

### 5. Iniciar servidor de desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📁 Estructura del Proyecto

```
app/
├── (components)/         # Componentes reutilizables
│   ├── Navbar.jsx       # Navegación principal
│   ├── HeroSection.jsx  # Hero animado
│   ├── ProductCard.jsx  # Tarjeta de producto
│   └── ...
├── admin/               # Panel de administración
│   ├── page.jsx        # Gestión de productos
│   └── orders/         # Gestión de órdenes
├── api/                 # API Routes
│   ├── checkout/       # Stripe checkout
│   └── stripe/webhook/ # Webhooks de Stripe
├── producto/[slug]/    # Página individual de producto
└── ...

lib/
├── supabaseClient.js   # Cliente de Supabase
└── supabaseServer.js   # Server-side Supabase

supabase/sql/           # Scripts SQL
```

## 🚀 Deployment

### Vercel (Recomendado)

1. Sube tu código a GitHub
2. Importa el proyecto en Vercel
3. Configura las variables de entorno
4. Deploy automático

### Variables de Entorno en Producción

Asegúrate de configurar todas las variables en tu plataforma de hosting:

- ✅ Todas las variables de `.env.local`
- ✅ `NEXT_PUBLIC_SITE_URL` con tu dominio de producción
- ✅ `STRIPE_WEBHOOK_SECRET` con el webhook de producción

## 🔑 Acceso al Admin

1. Ve a `/login`
2. Ingresa tu email
3. Haz clic en el magic link enviado a tu correo
4. Tu usuario debe estar en la tabla `admin_users` de Supabase

Para añadir un admin:

```sql
INSERT INTO admin_users (user_id) 
VALUES ('tu-user-id-de-supabase');
```

## 📸 Gestión de Imágenes

1. Ve a `/admin`
2. Crea un producto
3. Click en "Gestionar Imágenes"
4. Arrastra y suelta o selecciona imágenes
5. Las imágenes se suben automáticamente a Supabase Storage

**Notas importantes:**
- Las imágenes se optimizan automáticamente con Next.js Image
- Formato aceptado: JPG, PNG, GIF
- Tamaño máximo: 10MB por imagen
- Las URLs se guardan automáticamente en la base de datos

## 💳 Configuración de Stripe

1. **Crear webhook** en tu dashboard de Stripe:
   - URL: `https://tu-dominio.com/api/stripe/webhook`
   - Eventos: `checkout.session.completed`
   
2. **Copiar el webhook secret** y añadirlo a `.env.local`

3. **Testing con Stripe CLI** (opcional):
   ```bash
   stripe listen --forward-to localhost:3000/api/stripe/webhook
   ```

## 🎨 Personalización

### Cambiar colores

Edita `tailwind.config.js`:

```js
theme: {
  extend: {
    colors: {
      primary: '#your-color',
      // ...
    }
  }
}
```

### Animaciones personalizadas

Las animaciones CSS están en `app/globals.css`. Modifica o añade nuevas:

```css
@keyframes mi-animacion {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

## 📝 Scripts Disponibles

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build de producción
npm run start    # Iniciar producción
npm run lint     # Linter
```

## 🐛 Solución de Problemas

### Errores de hidratación

✅ **SOLUCIONADO**: Framer Motion ha sido completamente eliminado. Todas las animaciones ahora usan CSS puro.

### Imágenes no cargan

- Verifica que el bucket `product-images` existe en Supabase Storage
- Asegúrate de que el bucket es público
- Revisa las políticas RLS en Storage

### Webhook de Stripe falla

- Verifica que el `STRIPE_WEBHOOK_SECRET` es correcto
- En desarrollo, usa Stripe CLI para probar webhooks localmente
- Revisa los logs en el dashboard de Stripe

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add: Amazing Feature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver archivo `LICENSE` para más detalles.

## 💬 Soporte

¿Tienes preguntas? Abre un issue en GitHub o contacta al equipo de desarrollo.

---

**Hecho con ❤️ usando Next.js, Supabase y Stripe**
