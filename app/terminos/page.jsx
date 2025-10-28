'use client';
import Navbar from '@/app/(components)/Navbar';
import Breadcrumbs from '@/app/(components)/Breadcrumbs';
import { FileText, Shield, Package, CreditCard, RefreshCw, AlertCircle } from 'lucide-react';

export default function TermsPage() {
  return (
    <>
      <Navbar categories={[]} />
      <Breadcrumbs items={[{ label: 'Términos y Condiciones' }]} />

      <div className="container py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Términos y Condiciones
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
              <AlertCircle className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-lg text-indigo-900 mb-2">Importante</h3>
                <p className="text-indigo-800 leading-relaxed">
                  Al utilizar nuestro sitio web y realizar compras, aceptas estos términos y condiciones 
                  en su totalidad. Por favor, léelos cuidadosamente antes de realizar tu compra.
                </p>
              </div>
            </div>
          </div>

          {/* Sections */}
          <div className="space-y-8">
            {/* 1. General */}
            <section className="bg-white rounded-2xl border-2 border-gray-100 p-8">
              <div className="flex items-center gap-3 mb-4">
                <FileText className="w-6 h-6 text-indigo-600" />
                <h2 className="text-2xl font-bold text-gray-900">1. Términos Generales</h2>
              </div>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                <p>
                  Estos términos y condiciones rigen el uso de nuestro sitio web y la compra de productos 
                  a través de nuestra plataforma.
                </p>
                <p>
                  Al acceder y utilizar este sitio web, aceptas cumplir con estos términos. Si no estás 
                  de acuerdo con alguna parte de estos términos, no debes usar nuestro sitio.
                </p>
                <p>
                  Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios 
                  entrarán en vigor inmediatamente después de su publicación en el sitio.
                </p>
              </div>
            </section>

            {/* 2. Products */}
            <section className="bg-white rounded-2xl border-2 border-gray-100 p-8" id="productos">
              <div className="flex items-center gap-3 mb-4">
                <Package className="w-6 h-6 text-green-600" />
                <h2 className="text-2xl font-bold text-gray-900">2. Productos y Precios</h2>
              </div>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                <p>
                  <strong>Disponibilidad:</strong> Todos los productos están sujetos a disponibilidad. 
                  Nos reservamos el derecho de limitar las cantidades de productos que ofrecemos.
                </p>
                <p>
                  <strong>Precios:</strong> Los precios están expresados en pesos colombianos (COP) e 
                  incluyen IVA cuando aplica. Nos reservamos el derecho de modificar los precios sin previo aviso.
                </p>
                <p>
                  <strong>Descripciones:</strong> Hacemos nuestro mejor esfuerzo para describir con precisión 
                  los productos. Sin embargo, no garantizamos que las descripciones sean 100% exactas, completas 
                  o libres de errores.
                </p>
                <p>
                  <strong>Imágenes:</strong> Las imágenes de los productos son referenciales. Los colores pueden 
                  variar ligeramente debido a las configuraciones de pantalla.
                </p>
              </div>
            </section>

            {/* 3. Payments */}
            <section className="bg-white rounded-2xl border-2 border-gray-100 p-8" id="pagos">
              <div className="flex items-center gap-3 mb-4">
                <CreditCard className="w-6 h-6 text-blue-600" />
                <h2 className="text-2xl font-bold text-gray-900">3. Pagos y Facturación</h2>
              </div>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                <p>
                  <strong>Métodos de pago:</strong> Aceptamos tarjetas de crédito y débito a través de Stripe. 
                  Todos los pagos se procesan de forma segura.
                </p>
                <p>
                  <strong>Seguridad:</strong> No almacenamos información de tarjetas de crédito en nuestros 
                  servidores. Toda la información de pago es manejada por Stripe de forma segura y encriptada.
                </p>
                <p>
                  <strong>Confirmación:</strong> Recibirás una confirmación por correo electrónico una vez que 
                  tu pago sea procesado exitosamente.
                </p>
                <p>
                  <strong>Facturación:</strong> Emitimos factura electrónica para todas las compras. La factura 
                  será enviada a tu correo electrónico después de confirmar el pago.
                </p>
              </div>
            </section>

            {/* 4. Shipping */}
            <section className="bg-white rounded-2xl border-2 border-gray-100 p-8" id="envios">
              <div className="flex items-center gap-3 mb-4">
                <Package className="w-6 h-6 text-purple-600" />
                <h2 className="text-2xl font-bold text-gray-900">4. Envíos y Entregas</h2>
              </div>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                <p>
                  <strong>Cobertura:</strong> Realizamos envíos a todo Colombia a través de empresas de 
                  logística confiables.
                </p>
                <p>
                  <strong>Costo:</strong> El envío es GRATIS en compras superiores a $100.000 COP. Para 
                  compras menores, el costo varía según la ciudad de destino.
                </p>
                <p>
                  <strong>Tiempos:</strong> Los envíos tardan entre 2 a 5 días hábiles según la ubicación. 
                  Ciudades principales: 2-3 días. Otras ciudades: 3-5 días.
                </p>
                <p>
                  <strong>Rastreo:</strong> Una vez enviado tu pedido, recibirás un número de guía para 
                  rastrear tu envío en tiempo real.
                </p>
                <p>
                  <strong>Responsabilidad:</strong> Una vez entregado el pedido a la transportadora, no nos 
                  hacemos responsables por retrasos causados por fuerza mayor o situaciones fuera de nuestro control.
                </p>
              </div>
            </section>

            {/* 5. Returns */}
            <section className="bg-white rounded-2xl border-2 border-gray-100 p-8" id="devoluciones">
              <div className="flex items-center gap-3 mb-4">
                <RefreshCw className="w-6 h-6 text-orange-600" />
                <h2 className="text-2xl font-bold text-gray-900">5. Devoluciones y Garantías</h2>
              </div>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                <p>
                  <strong>Garantía:</strong> Todos nuestros productos tienen garantía de 30 días contra 
                  defectos de fabricación.
                </p>
                <p>
                  <strong>Devoluciones:</strong> Aceptamos devoluciones dentro de los primeros 30 días si:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>El producto presenta defectos de fabricación</li>
                  <li>El producto recibido no corresponde con el pedido</li>
                  <li>El producto llegó dañado durante el envío</li>
                </ul>
                <p>
                  <strong>Condiciones:</strong> Para procesar una devolución, el producto debe estar en su 
                  empaque original, sin usar, y con todos sus accesorios.
                </p>
                <p>
                  <strong>Proceso:</strong> Para iniciar una devolución, contáctanos por WhatsApp o correo 
                  con tu número de orden y fotos del producto.
                </p>
                <p>
                  <strong>Reembolsos:</strong> Los reembolsos se procesan en 5-10 días hábiles una vez 
                  recibido y verificado el producto devuelto.
                </p>
              </div>
            </section>

            {/* 6. Liability */}
            <section className="bg-white rounded-2xl border-2 border-gray-100 p-8">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-6 h-6 text-red-600" />
                <h2 className="text-2xl font-bold text-gray-900">6. Limitación de Responsabilidad</h2>
              </div>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                <p>
                  No seremos responsables por daños indirectos, incidentales, especiales o consecuentes 
                  que resulten del uso o la imposibilidad de usar nuestros productos o servicios.
                </p>
                <p>
                  Nuestra responsabilidad máxima será limitada al precio del producto comprado.
                </p>
              </div>
            </section>

            {/* 7. Contact */}
            <section className="bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-200 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Contacto</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Si tienes preguntas sobre estos términos y condiciones, puedes contactarnos:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li><strong>Email:</strong> info@tutienda.com</li>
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
              Estos términos y condiciones son efectivos desde {new Date().toLocaleDateString('es-CO')}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

