# 🚀 Instrucciones para Subir a GitHub

## ✅ Estado Actual

**2 Commits listos para subir:**
```
8f6b943 - Docs: Añadir CHANGELOG.md con historial de cambios
34b48d8 - Refactor: Eliminar Framer Motion y optimizar proyecto
```

**Estadísticas:**
- 📦 30 archivos modificados
- ➕ 4,052 líneas añadidas
- ➖ 1,268 líneas eliminadas
- ✨ 9 componentes nuevos
- 📄 6 páginas nuevas
- 🗑️ 6 archivos obsoletos eliminados

---

## 📤 Paso 1: Subir a GitHub

Ejecuta este comando en tu terminal:

```bash
git push origin main
```

Si es la primera vez que subes, puede pedirte autenticación de GitHub.

---

## ✅ Paso 2: Verificar en GitHub

1. Ve a tu repositorio en GitHub
2. Verifica que aparezcan los 2 nuevos commits
3. Revisa que todos los archivos estén actualizados

---

## 🌐 Paso 3 (Opcional): Deploy en Vercel

### Opción A: Deploy Automático desde GitHub

1. Ve a [vercel.com](https://vercel.com)
2. Click en **"Add New Project"**
3. Selecciona **"Import Git Repository"**
4. Elige tu repositorio de GitHub
5. Vercel detectará automáticamente Next.js

### Configurar Variables de Entorno

Añade estas variables en Vercel:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=tu_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key
SUPABASE_SERVICE_ROLE_KEY=tu_service_role_key

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=tu_stripe_public_key
STRIPE_SECRET_KEY=tu_stripe_secret_key
STRIPE_WEBHOOK_SECRET=tu_webhook_secret_produccion

# Configuración
NEXT_PUBLIC_SITE_NAME=Remate
NEXT_PUBLIC_SITE_URL=https://tu-dominio.vercel.app
NEXT_PUBLIC_WHATSAPP_PHONE=573001234567
```

### Configurar Webhook de Stripe (Producción)

1. Ve a tu Dashboard de Stripe
2. Developers → Webhooks → Add endpoint
3. URL: `https://tu-dominio.vercel.app/api/stripe/webhook`
4. Eventos: `checkout.session.completed`
5. Copia el **webhook secret** de producción
6. Actualiza `STRIPE_WEBHOOK_SECRET` en Vercel

### Deploy

Click en **"Deploy"** y espera 2-3 minutos.

---

## 🎉 Paso 4: Probar en Producción

Una vez deployado:

✅ **Verificar páginas:**
- Home: `/`
- Admin: `/admin`
- FAQ: `/faq`
- Contacto: `/contacto`
- Productos: `/producto/[slug]`

✅ **Verificar funcionalidades:**
- Login con magic link
- Subida de imágenes en admin
- Checkout con Stripe (modo test)
- Webhook de Stripe

✅ **Verificar responsive:**
- Desktop
- Tablet
- Mobile

---

## 📋 Checklist Final

- [ ] Commits subidos a GitHub
- [ ] README.md actualizado
- [ ] Variables de entorno configuradas
- [ ] Deploy en Vercel exitoso
- [ ] Webhook de Stripe configurado
- [ ] Páginas funcionando
- [ ] Admin accesible
- [ ] Checkout funcionando
- [ ] Imágenes cargando correctamente
- [ ] Responsive OK

---

## 🐛 Solución de Problemas

### Error al hacer push

```bash
# Si dice "rejected", primero haz pull
git pull origin main --rebase

# Luego push
git push origin main
```

### Error de autenticación en GitHub

```bash
# Configura tu token de GitHub
git config --global credential.helper store

# O usa SSH en lugar de HTTPS
git remote set-url origin git@github.com:tu-usuario/tu-repo.git
```

### Deploy falla en Vercel

- Verifica que las variables de entorno estén correctas
- Revisa los logs de build en Vercel
- Asegúrate de que `node_modules` no esté commiteado

---

## 📞 Soporte

Si tienes problemas:

1. Revisa la documentación en `README.md`
2. Consulta el `CHANGELOG.md` para ver cambios recientes
3. Abre un issue en GitHub
4. Contacta al equipo de desarrollo

---

**¡Listo para producción! 🚀**

