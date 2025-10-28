'use client';
import { Truck, ShieldCheck, CreditCard, Headphones, Clock, Award } from 'lucide-react';

export default function BenefitsSection() {
  const benefits = [
    {
      icon: Truck,
      title: "Envío Gratis",
      description: "En compras mayores a $100.000",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: ShieldCheck,
      title: "Compra Segura",
      description: "Protección de datos garantizada",
      color: "from-green-500 to-green-600"
    },
    {
      icon: CreditCard,
      title: "Pago Fácil",
      description: "Múltiples métodos de pago",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Headphones,
      title: "Soporte 24/7",
      description: "Atención personalizada siempre",
      color: "from-orange-500 to-orange-600"
    },
    {
      icon: Clock,
      title: "Entrega Rápida",
      description: "Recibe en 2-5 días hábiles",
      color: "from-red-500 to-red-600"
    },
    {
      icon: Award,
      title: "Garantía",
      description: "30 días de garantía total",
      color: "from-indigo-500 to-indigo-600"
    }
  ];

  return (
    <section className="py-16 bg-white border-y border-gray-100">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center group cursor-default"
              >
                {/* Icon Container */}
                <div className="relative mb-4">
                  {/* Glow effect */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${benefit.color} rounded-2xl blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300`}></div>
                  
                  {/* Icon */}
                  <div className={`relative bg-gradient-to-r ${benefit.color} p-4 rounded-2xl transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                </div>

                {/* Text */}
                <h3 className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                  {benefit.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-tight">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

