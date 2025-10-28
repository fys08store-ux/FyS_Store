'use client';
import Navbar from '@/app/(components)/Navbar';
import Breadcrumbs from '@/app/(components)/Breadcrumbs';
import { Shield, Eye, Lock, Database, Cookie, Mail, UserCheck } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <>
      <Navbar categories={[]} />
      <Breadcrumbs items={[{ label: 'Política de Privacidad' }]} />

      <div className="container py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Política de Privacidad
          </h1>
          <p className="text-gray-600 text-lg">
            Última actualización: {new Date().toLocaleDateString('es-CO')}
          </p>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto">
          {/* Introduction */}
          <div className="bg-indigo-50 border-2 border-indigo-200 rounded-2xl p-6 mb-8">
            <div className="flex items-start gap-4">
              <Shield className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-lg text-indigo-900 mb-2">Tu Privacidad es Importante</h3>
                <p className="text-indigo-800 leading-relaxed">
                  En nuestra tienda, tomamos muy en serio la protección de tus datos personales. 
                  Esta política explica cómo recopilamos, usamos y protegemos tu información.
                </p>
              </div>
            </div>
          </div>

          {/* Sections */}
          <div className="space-y-8">
            {/* 1. Information Collection */}
            <section className="bg-white rounded-2xl border-2 border-gray-100 p-8">
              <div className="flex items-center gap-3 mb-4">
                <Database className="w-6 h-6 text-blue-600" />
                <h2 className="text-2xl font-bold text-gray-900">1. Información que Recopilamos</h2>
              </div>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                <p>
                  <strong>Información de Cuenta:</strong> Cuando creas una cuenta o realizas una compra, 
                  recopilamos tu nombre, correo electrónico y número de teléfono.
                </p>
                <p>
                  <strong>Información de Pago:</strong> Para procesar pagos, recopilamos información de 
                  facturación. Esta información es procesada de forma segura por Stripe y nunca almacenamos 
                  datos completos de tarjetas de crédito.
                </p>
                <p>
                  <strong>Información de Envío:</strong> Recopilamos tu dirección de envío para procesar y 
                  entregar tus pedidos.
                </p>
                <p>
                  <strong>Información de Navegación:</strong> Recopilamos datos sobre cómo utilizas nuestro 
                  sitio web, incluyendo páginas visitadas, tiempo de navegación y preferencias.
                </p>
              </div>
            </section>

            {/* 2. How We Use Information */}
            <section className="bg-white rounded-2xl border-2 border-gray-100 p-8">
              <div className="flex items-center gap-3 mb-4">
                <Eye className="w-6 h-6 text-green-600" />
                <h2 className="text-2xl font-bold text-gray-900">2. Cómo Usamos tu Información</h2>
              </div>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                <p>Utilizamos tu información personal para:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Procesar y entregar tus pedidos</li>
                  <li>Comunicarnos contigo sobre tus compras</li>
                  <li>Enviar confirmaciones de pedidos y actualizaciones de envío</li>
                  <li>Responder a tus consultas y solicitudes de soporte</li>
                  <li>Mejorar nuestros productos y servicios</li>
                  <li>Enviar ofertas y promociones (solo si aceptaste recibirlas)</li>
                  <li>Prevenir fraudes y garantizar la seguridad</li>
                  <li>Cumplir con obligaciones legales</li>
                </ul>
              </div>
            </section>

            {/* 3. Data Sharing */}
            <section className="bg-white rounded-2xl border-2 border-gray-100 p-8">
              <div className="flex items-center gap-3 mb-4">
                <UserCheck className="w-6 h-6 text-purple-600" />
                <h2 className="text-2xl font-bold text-gray-900">3. Compartir Información</h2>
              </div>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                <p>
                  <strong>No vendemos tu información personal.</strong> Sin embargo, podemos compartir tu 
                  información con:
                </p>
                <p>
                  <strong>Proveedores de Servicios:</strong> Empresas que nos ayudan a operar nuestro negocio 
                  (procesamiento de pagos, envíos, hosting, análisis).
                </p>
                <p>
                  <strong>Cumplimiento Legal:</strong> Cuando sea requerido por ley o para proteger nuestros 
                  derechos legales.
                </p>
                <p>
                  <strong>Empresas de Logística:</strong> Para procesar y entregar tus pedidos.
                </p>
                <p>
                  Todos nuestros proveedores están obligados contractualmente a proteger tu información y 
                  solo pueden usarla para los propósitos específicos que les asignamos.
                </p>
              </div>
            </section>

            {/* 4. Cookies */}
            <section className="bg-white rounded-2xl border-2 border-gray-100 p-8">
              <div className="flex items-center gap-3 mb-4">
                <Cookie className="w-6 h-6 text-orange-600" />
                <h2 className="text-2xl font-bold text-gray-900">4. Cookies y Tecnologías Similares</h2>
              </div>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                <p>
                  Utilizamos cookies y tecnologías similares para mejorar tu experiencia en nuestro sitio.
                </p>
                <p>
                  <strong>¿Qué son las cookies?</strong> Las cookies son pequeños archivos de texto que se 
                  almacenan en tu dispositivo cuando visitas nuestro sitio web.
                </p>
                <p>
                  <strong>Tipos de cookies que usamos:</strong>
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li><strong>Esenciales:</strong> Necesarias para el funcionamiento del sitio</li>
                  <li><strong>Funcionales:</strong> Recuerdan tus preferencias</li>
                  <li><strong>Analíticas:</strong> Nos ayudan a entender cómo usas el sitio</li>
                  <li><strong>Marketing:</strong> Para mostrar anuncios relevantes (solo con tu consentimiento)</li>
                </ul>
                <p>
                  Puedes controlar las cookies a través de la configuración de tu navegador.
                </p>
              </div>
            </section>

            {/* 5. Data Security */}
            <section className="bg-white rounded-2xl border-2 border-gray-100 p-8">
              <div className="flex items-center gap-3 mb-4">
                <Lock className="w-6 h-6 text-red-600" />
                <h2 className="text-2xl font-bold text-gray-900">5. Seguridad de Datos</h2>
              </div>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                <p>
                  Tomamos medidas técnicas y organizativas para proteger tu información personal:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Encriptación SSL/TLS para todas las transmisiones de datos</li>
                  <li>Almacenamiento seguro en servidores protegidos</li>
                  <li>Acceso restringido solo a personal autorizado</li>
                  <li>Auditorías regulares de seguridad</li>
                  <li>Procesamiento de pagos a través de Stripe (certificado PCI-DSS)</li>
                </ul>
                <p>
                  Sin embargo, ningún método de transmisión por Internet es 100% seguro. Aunque nos 
                  esforzamos por proteger tu información, no podemos garantizar seguridad absoluta.
                </p>
              </div>
            </section>

            {/* 6. Your Rights */}
            <section className="bg-white rounded-2xl border-2 border-gray-100 p-8">
              <div className="flex items-center gap-3 mb-4">
                <UserCheck className="w-6 h-6 text-indigo-600" />
                <h2 className="text-2xl font-bold text-gray-900">6. Tus Derechos</h2>
              </div>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                <p>Tienes derecho a:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Acceder</strong> a tu información personal que tenemos</li>
                  <li><strong>Corregir</strong> información inexacta o incompleta</li>
                  <li><strong>Eliminar</strong> tu cuenta y datos personales</li>
                  <li><strong>Oponerte</strong> al procesamiento de tus datos para marketing</li>
                  <li><strong>Portabilidad:</strong> Recibir una copia de tus datos en formato estructurado</li>
                  <li><strong>Retirar consentimiento</strong> en cualquier momento</li>
                </ul>
                <p>
                  Para ejercer estos derechos, contáctanos a través de nuestro correo electrónico o 
                  formulario de contacto.
                </p>
              </div>
            </section>

            {/* 7. Data Retention */}
            <section className="bg-white rounded-2xl border-2 border-gray-100 p-8">
              <div className="flex items-center gap-3 mb-4">
                <Database className="w-6 h-6 text-purple-600" />
                <h2 className="text-2xl font-bold text-gray-900">7. Retención de Datos</h2>
              </div>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                <p>
                  Conservamos tu información personal solo durante el tiempo necesario para cumplir con 
                  los propósitos descritos en esta política o según lo requiera la ley.
                </p>
                <p>
                  <strong>Información de cuenta:</strong> Mientras tu cuenta esté activa
                </p>
                <p>
                  <strong>Información de pedidos:</strong> Mínimo 5 años para cumplir con obligaciones fiscales
                </p>
                <p>
                  <strong>Marketing:</strong> Hasta que retires tu consentimiento
                </p>
              </div>
            </section>

            {/* 8. Children's Privacy */}
            <section className="bg-white rounded-2xl border-2 border-gray-100 p-8">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-6 h-6 text-green-600" />
                <h2 className="text-2xl font-bold text-gray-900">8. Privacidad de Menores</h2>
              </div>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                <p>
                  Nuestros servicios no están dirigidos a menores de 18 años. No recopilamos 
                  intencionalmente información personal de menores de edad.
                </p>
                <p>
                  Si descubrimos que hemos recopilado información de un menor sin el consentimiento 
                  parental adecuado, la eliminaremos inmediatamente.
                </p>
              </div>
            </section>

            {/* 9. Changes */}
            <section className="bg-white rounded-2xl border-2 border-gray-100 p-8">
              <div className="flex items-center gap-3 mb-4">
                <Eye className="w-6 h-6 text-orange-600" />
                <h2 className="text-2xl font-bold text-gray-900">9. Cambios a Esta Política</h2>
              </div>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                <p>
                  Podemos actualizar esta política de privacidad ocasionalmente. Te notificaremos sobre 
                  cambios significativos por correo electrónico o mediante un aviso destacado en nuestro sitio.
                </p>
                <p>
                  La fecha de "Última actualización" al inicio de esta política indica cuándo fue 
                  modificada por última vez.
                </p>
              </div>
            </section>

            {/* 10. Contact */}
            <section className="bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-200 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <Mail className="w-6 h-6 text-indigo-600" />
                <h2 className="text-2xl font-bold text-gray-900">10. Contacto</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                Si tienes preguntas sobre esta política de privacidad o cómo manejamos tus datos, contáctanos:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li><strong>Email:</strong> privacidad@tutienda.com</li>
                <li><strong>WhatsApp:</strong> +57 300 123 4567</li>
                <li>
                  <a href="/contacto" className="text-indigo-600 hover:text-indigo-700 font-semibold">
                    Formulario de contacto →
                  </a>
                </li>
              </ul>
            </section>
          </div>

          {/* Footer Note */}
          <div className="mt-12 text-center text-sm text-gray-500">
            <p>
              Esta política de privacidad es efectiva desde {new Date().toLocaleDateString('es-CO')}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

