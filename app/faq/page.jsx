'use client';
import { useState } from 'react';
import Navbar from '@/app/(components)/Navbar';
import Breadcrumbs from '@/app/(components)/Breadcrumbs';
import { ChevronDown, HelpCircle, Package, CreditCard, Truck, RefreshCw } from 'lucide-react';

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(null);

  const categories = [
    {
      title: "Preguntas Generales",
      icon: HelpCircle,
      color: "from-blue-500 to-blue-600",
      faqs: [
        {
          question: "¿Qué es esta tienda?",
          answer: "Somos una tienda online especializada en remates y ofertas exclusivas. Ofrecemos productos de calidad a precios increíbles."
        },
        {
          question: "¿Los productos son nuevos o usados?",
          answer: "Todos nuestros productos son nuevos y originales. Cada producto viene con su respectiva garantía."
        },
        {
          question: "¿Cómo puedo contactarlos?",
          answer: "Puedes contactarnos por WhatsApp haciendo clic en el botón de WhatsApp en cualquier producto, o visitando nuestra página de contacto."
        }
      ]
    },
    {
      title: "Pedidos y Pagos",
      icon: CreditCard,
      color: "from-green-500 to-green-600",
      faqs: [
        {
          question: "¿Qué métodos de pago aceptan?",
          answer: "Aceptamos tarjetas de crédito y débito (Visa, Mastercard, American Express) a través de Stripe, nuestro procesador de pagos seguro."
        },
        {
          question: "¿Es seguro comprar aquí?",
          answer: "Sí, totalmente seguro. Utilizamos Stripe para procesar los pagos, que es uno de los sistemas más seguros del mundo. Nunca almacenamos información de tarjetas."
        },
        {
          question: "¿Puedo cancelar mi pedido?",
          answer: "Sí, puedes cancelar tu pedido antes de que sea enviado. Contáctanos lo antes posible por WhatsApp para procesar la cancelación."
        },
        {
          question: "¿Emiten factura?",
          answer: "Sí, emitimos factura electrónica para todas las compras. La recibirás en tu correo después de confirmar el pago."
        }
      ]
    },
    {
      title: "Envíos y Entregas",
      icon: Truck,
      color: "from-purple-500 to-purple-600",
      faqs: [
        {
          question: "¿Cuánto cuesta el envío?",
          answer: "El envío es GRATIS en compras mayores a $100.000 COP. Para compras menores, el costo de envío se calcula según la ciudad de destino."
        },
        {
          question: "¿Cuánto tarda el envío?",
          answer: "Los envíos demoran entre 2 a 5 días hábiles, dependiendo de tu ubicación. Ciudades principales reciben en 2-3 días."
        },
        {
          question: "¿Hacen envíos a todo el país?",
          answer: "Sí, realizamos envíos a todo Colombia. Trabajamos con las mejores empresas de logística para garantizar entregas seguras."
        },
        {
          question: "¿Puedo rastrear mi pedido?",
          answer: "Sí, una vez enviado tu pedido recibirás un número de guía para rastrearlo en tiempo real."
        }
      ]
    },
    {
      title: "Devoluciones y Garantías",
      icon: RefreshCw,
      color: "from-orange-500 to-orange-600",
      faqs: [
        {
          question: "¿Tienen garantía los productos?",
          answer: "Sí, todos nuestros productos tienen garantía de 30 días contra defectos de fabricación."
        },
        {
          question: "¿Puedo devolver un producto?",
          answer: "Sí, aceptamos devoluciones dentro de los primeros 30 días si el producto presenta defectos o no es lo que esperabas."
        },
        {
          question: "¿Cómo hago una devolución?",
          answer: "Contáctanos por WhatsApp con tu número de orden. Te daremos las instrucciones para procesar la devolución."
        },
        {
          question: "¿Cuándo recibo el reembolso?",
          answer: "Los reembolsos se procesan en 5-10 días hábiles una vez recibido y verificado el producto devuelto."
        }
      ]
    },
    {
      title: "Stock y Disponibilidad",
      icon: Package,
      color: "from-red-500 to-red-600",
      faqs: [
        {
          question: "¿Cómo sé si un producto está disponible?",
          answer: "Si ves el botón 'Comprar Ahora', el producto está disponible. Los productos agotados muestran 'No Disponible'."
        },
        {
          question: "¿Avisan cuando hay stock?",
          answer: "Sí, suscríbete a nuestro newsletter para recibir notificaciones cuando productos agotados vuelvan al stock."
        },
        {
          question: "¿Qué significa 'ÚLTIMAS UNIDADES'?",
          answer: "Significa que quedan 3 o menos unidades disponibles. ¡Aprovecha antes de que se agoten!"
        }
      ]
    }
  ];

  const toggleFAQ = (catIndex, faqIndex) => {
    const key = `${catIndex}-${faqIndex}`;
    setOpenIndex(openIndex === key ? null : key);
  };

  return (
    <>
      <Navbar categories={[]} />
      <Breadcrumbs items={[{ label: 'Preguntas Frecuentes' }]} />

      <div className="container py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Preguntas Frecuentes
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Encuentra respuestas a las preguntas más comunes. Si no encuentras lo que buscas, 
            contáctanos por WhatsApp.
          </p>
        </div>

        {/* FAQ Categories */}
        <div className="space-y-12">
          {categories.map((category, catIndex) => {
            const Icon = category.icon;
            
            return (
              <div key={catIndex} className="space-y-4">
                {/* Category Title */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`bg-gradient-to-r ${category.color} p-3 rounded-xl`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">{category.title}</h2>
                </div>

                {/* FAQs */}
                <div className="space-y-3">
                  {category.faqs.map((faq, faqIndex) => {
                    const isOpen = openIndex === `${catIndex}-${faqIndex}`;
                    
                    return (
                      <div
                        key={faqIndex}
                        className="bg-white rounded-xl border-2 border-gray-100 overflow-hidden hover:border-indigo-200 transition-colors"
                      >
                        {/* Question */}
                        <button
                          onClick={() => toggleFAQ(catIndex, faqIndex)}
                          className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                        >
                          <span className="font-semibold text-gray-900 pr-4">
                            {faq.question}
                          </span>
                          <div className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                            <ChevronDown className={`w-5 h-5 flex-shrink-0 ${isOpen ? 'text-indigo-600' : 'text-gray-400'}`} />
                          </div>
                        </button>

                        {/* Answer */}
                        {isOpen && (
                          <div className="animate-fade-in-down">
                            <div className="px-5 pb-5 text-gray-700 leading-relaxed border-t border-gray-100 pt-4">
                              {faq.answer}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-8 border-2 border-indigo-100">
          <h3 className="text-2xl font-bold mb-3">¿No encuentras tu respuesta?</h3>
          <p className="text-gray-700 mb-6">
            Estamos aquí para ayudarte. Contáctanos y resolveremos todas tus dudas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contacto"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-semibold transition-all hover:scale-105 active:scale-95"
            >
              <HelpCircle className="w-5 h-5" />
              Ir a Contacto
            </a>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_PHONE || ''}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-semibold transition-all hover:scale-105 active:scale-95"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
