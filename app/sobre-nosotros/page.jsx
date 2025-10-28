'use client';
import Navbar from '@/app/(components)/Navbar';
import Breadcrumbs from '@/app/(components)/Breadcrumbs';
import { Heart, Users, Target, Award, Shield, Zap } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: "Pasión por el Cliente",
      description: "Tu satisfacción es nuestra prioridad. Trabajamos cada día para ofrecerte la mejor experiencia de compra.",
      color: "from-red-500 to-pink-500"
    },
    {
      icon: Shield,
      title: "Confianza y Seguridad",
      description: "Garantizamos compras seguras y productos de calidad. Tu confianza es nuestro mayor valor.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Zap,
      title: "Rapidez y Eficiencia",
      description: "Procesamos y enviamos tu pedido lo más rápido posible. Tiempo es dinero, y lo respetamos.",
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: Award,
      title: "Calidad Garantizada",
      description: "Solo ofrecemos productos de calidad con garantía. Tu inversión está protegida con nosotros.",
      color: "from-purple-500 to-indigo-500"
    }
  ];

  const stats = [
    { number: "10,000+", label: "Clientes Satisfechos" },
    { number: "50,000+", label: "Productos Vendidos" },
    { number: "98%", label: "Calificación Positiva" },
    { number: "24/7", label: "Soporte al Cliente" }
  ];

  return (
    <>
      <Navbar categories={[]} />
      <Breadcrumbs items={[{ label: 'Sobre Nosotros' }]} />

      <div className="container py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Conoce Nuestra Historia
          </h1>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Somos más que una tienda online. Somos un equipo apasionado por ofrecer 
            los mejores productos a precios increíbles, siempre con la mejor atención al cliente.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-900">
              Nuestra Historia
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Comenzamos con una visión simple pero poderosa: <strong>hacer que productos de calidad 
                sean accesibles para todos.</strong> Sabíamos que existía una brecha entre lo que la gente 
                quería comprar y lo que podía permitirse.
              </p>
              <p>
                En <strong>{new Date().getFullYear()}</strong>, decidimos cambiar eso. Creamos una plataforma 
                donde pudieras encontrar productos auténticos a precios de remate, sin comprometer 
                la calidad ni el servicio al cliente.
              </p>
              <p>
                Hoy, miles de clientes confían en nosotros para sus compras. Cada producto que vendemos, 
                cada cliente que atendemos, refuerza nuestro compromiso con la excelencia.
              </p>
              <p className="text-indigo-600 font-semibold">
                Gracias por ser parte de nuestra historia. 💜
              </p>
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 rounded-3xl flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20"></div>
              <div className="relative text-center p-8">
                <Users className="w-32 h-32 text-indigo-600 mx-auto mb-4" />
                <p className="text-2xl font-bold text-gray-900">Equipo Dedicado</p>
                <p className="text-gray-600">Trabajando para ti 24/7</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 mb-20 text-white">
          <h2 className="text-3xl font-bold text-center mb-12">
            Números que Nos Respaldan
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  {stat.number}
                </div>
                <div className="text-indigo-100 text-sm md:text-base">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Nuestros Valores
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl border-2 border-gray-100 p-6 hover:border-indigo-200 transition-all hover:shadow-lg group"
                >
                  <div className={`bg-gradient-to-r ${value.color} p-4 rounded-2xl inline-block mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-lg mb-2 text-gray-900">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl border-2 border-indigo-100 p-8">
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-8 h-8 text-indigo-600" />
              <h3 className="text-2xl font-bold text-gray-900">Nuestra Misión</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Democratizar el acceso a productos de calidad mediante precios justos y accesibles, 
              ofreciendo una experiencia de compra excepcional que supere las expectativas de 
              nuestros clientes en cada interacción.
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border-2 border-purple-100 p-8">
            <div className="flex items-center gap-3 mb-4">
              <Zap className="w-8 h-8 text-purple-600" />
              <h3 className="text-2xl font-bold text-gray-900">Nuestra Visión</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Convertirnos en la plataforma de e-commerce líder en remates y ofertas especiales, 
              reconocida por la confianza de nuestros clientes, la calidad de nuestros productos 
              y la excelencia en nuestro servicio.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-white rounded-2xl border-2 border-gray-100 p-12">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">
            ¿Listo para Comprar con Confianza?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Explora nuestro catálogo de productos y descubre por qué miles de clientes 
            confían en nosotros para sus compras.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/#productos"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-semibold transition-all hover:scale-105 active:scale-95"
            >
              Ver Productos
            </a>
            <a
              href="/contacto"
              className="inline-flex items-center justify-center gap-2 bg-white border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 px-8 py-4 rounded-xl font-semibold transition-all hover:scale-105 active:scale-95"
            >
              Contáctanos
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

