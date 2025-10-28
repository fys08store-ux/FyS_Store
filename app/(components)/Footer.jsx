'use client';
import { ShoppingBag, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { useState } from 'react';

export default function Footer() {
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || 'Remate';
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e) => {
    e.preventDefault();
    // Aquí iría la lógica de suscripción
    setSubscribed(true);
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white mt-20">
      <div className="container py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          
          {/* Brand & Description */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl blur-md opacity-75"></div>
                <div className="relative bg-gradient-to-r from-indigo-600 to-purple-600 p-2.5 rounded-xl">
                  <ShoppingBag className="w-6 h-6 text-white" />
                </div>
              </div>
              <span className="text-2xl font-bold">{siteName}</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Tu tienda de confianza para encontrar productos de calidad a precios increíbles. 
              Remates auténticos, ofertas exclusivas y la mejor atención al cliente.
            </p>
            
            {/* Newsletter */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
              <h4 className="font-semibold mb-2 text-sm">📧 Suscríbete al Newsletter</h4>
              <p className="text-gray-400 text-xs mb-3">Recibe ofertas exclusivas y novedades</p>
              {subscribed ? (
                <div className="text-green-400 text-sm font-medium">
                  ✅ ¡Gracias por suscribirte!
                </div>
              ) : (
                <form onSubmit={handleNewsletter} className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@email.com"
                    className="flex-1 bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 px-4 py-2 rounded-lg text-sm font-medium transition-all hover:scale-105 active:scale-95"
                  >
                    Enviar
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Comprar */}
          <div>
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-indigo-400" />
              Comprar
            </h3>
            <ul className="space-y-2.5">
              <li>
                <a href="/" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full group-hover:scale-150 transition-transform"></span>
                  Inicio
                </a>
              </li>
              <li>
                <a href="/#productos" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full group-hover:scale-150 transition-transform"></span>
                  Todos los Productos
                </a>
              </li>
              <li>
                <a href="/#ofertas" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full group-hover:scale-150 transition-transform"></span>
                  Ofertas Especiales
                </a>
              </li>
              <li>
                <a href="/#productos" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full group-hover:scale-150 transition-transform"></span>
                  Nuevos Productos
                </a>
              </li>
            </ul>
          </div>

          {/* Ayuda */}
          <div>
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <Phone className="w-5 h-5 text-green-400" />
              Ayuda
            </h3>
            <ul className="space-y-2.5">
              <li>
                <a href="/faq" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full group-hover:scale-150 transition-transform"></span>
                  Preguntas Frecuentes
                </a>
              </li>
              <li>
                <a href="/contacto" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full group-hover:scale-150 transition-transform"></span>
                  Contacto
                </a>
              </li>
              <li>
                <a href="/sobre-nosotros" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full group-hover:scale-150 transition-transform"></span>
                  Sobre Nosotros
                </a>
              </li>
              <li>
                <a 
                  href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_PHONE || ''}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full group-hover:scale-150 transition-transform"></span>
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <Mail className="w-5 h-5 text-purple-400" />
              Legal
            </h3>
            <ul className="space-y-2.5">
              <li>
                <a href="/terminos" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full group-hover:scale-150 transition-transform"></span>
                  Términos y Condiciones
                </a>
              </li>
              <li>
                <a href="/privacidad" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full group-hover:scale-150 transition-transform"></span>
                  Política de Privacidad
                </a>
              </li>
              <li>
                <a href="/terminos#devoluciones" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full group-hover:scale-150 transition-transform"></span>
                  Política de Devoluciones
                </a>
              </li>
              <li>
                <a href="/terminos#envios" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full group-hover:scale-150 transition-transform"></span>
                  Política de Envíos
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-8"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Copyright */}
          <div className="text-center md:text-left">
            <p className="text-gray-400 text-sm mb-1">
              © {new Date().getFullYear()} <span className="font-semibold text-white">{siteName}</span>. Todos los derechos reservados.
            </p>
            <p className="text-gray-500 text-xs">
              Hecho con <span className="text-red-500">❤️</span> para ofrecer los mejores precios
            </p>
          </div>

          {/* Social Media */}
          <div className="flex items-center gap-3">
            <span className="text-gray-400 text-sm mr-2">Síguenos:</span>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/5 hover:bg-blue-600 border border-white/10 rounded-lg flex items-center justify-center transition-all hover:scale-110 group"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/5 hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 border border-white/10 rounded-lg flex items-center justify-center transition-all hover:scale-110 group"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/5 hover:bg-blue-400 border border-white/10 rounded-lg flex items-center justify-center transition-all hover:scale-110 group"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/5 hover:bg-red-600 border border-white/10 rounded-lg flex items-center justify-center transition-all hover:scale-110 group"
              aria-label="YouTube"
            >
              <Youtube className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
            </a>
          </div>

          {/* Payment Methods */}
          <div className="flex items-center gap-3">
            <span className="text-gray-400 text-sm">Pagos:</span>
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-2">
              <span className="text-xs font-semibold text-blue-400">VISA</span>
              <span className="text-white/20">|</span>
              <span className="text-xs font-semibold text-orange-400">MC</span>
              <span className="text-white/20">|</span>
              <span className="text-xs font-semibold text-purple-400">STRIPE</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

