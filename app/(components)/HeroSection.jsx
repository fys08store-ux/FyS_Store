'use client';
import { ShoppingBag, Zap, Shield, TrendingDown } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-gray-900 via-purple-900 to-violet-800 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container relative py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-white animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              <Zap className="w-4 h-4 text-yellow-400" />
              <span className="text-sm font-medium">Ofertas Exclusivas</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Los Mejores
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                Precios de Remate
              </span>
            </h1>

            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Encuentra productos de calidad a precios increíbles. 
              Liquidaciones, ofertas y descuentos en las mejores marcas.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <a
                href="#productos"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-600 px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all"
              >
                <ShoppingBag className="w-5 h-5" />
                Ver Productos
              </a>
              
              <a
                href="#ofertas"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border-2 border-white/20 px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/20 hover:scale-105 active:scale-95 transition-all"
              >
                Ver Ofertas
              </a>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-6">
              {[
                { icon: Shield, text: 'Compra Segura' },
                { icon: TrendingDown, text: 'Precios Bajos' },
                { icon: Zap, text: 'Envío Rápido' }
              ].map((feature, idx) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={idx}
                    className="flex flex-col items-center text-center animate-fade-in-up"
                    style={{animationDelay: `${0.4 + idx * 0.1}s`}}
                  >
                    <Icon className="w-8 h-8 mb-2 text-yellow-400" />
                    <span className="text-sm font-medium">{feature.text}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Hero Image/Product */}
          <div className="relative animate-fade-in">
            <div className="relative z-10 animate-float">
              {/* Placeholder for hero product */}
              <div className="bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <ShoppingBag className="w-32 h-32 text-white/50" />
                </div>
                
                {/* Product Badge */}
                <div className="mt-6 text-center">
                  <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-600 px-6 py-3 rounded-full">
                    <TrendingDown className="w-5 h-5" />
                    <span className="font-bold text-lg">Hasta 70% OFF</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute top-10 right-10 bg-yellow-400 text-black px-6 py-3 rounded-full font-bold shadow-lg animate-float-slow">
              ¡NUEVO!
            </div>

            <div className="absolute bottom-10 left-10 bg-green-400 text-black px-6 py-3 rounded-full font-bold shadow-lg animate-float-slower">
              -50%
            </div>
          </div>
        </div>
      </div>

      {/* Wave Separator */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full h-auto">
          <path 
            fill="white" 
            d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
          />
        </svg>
      </div>
    </section>
  );
}
