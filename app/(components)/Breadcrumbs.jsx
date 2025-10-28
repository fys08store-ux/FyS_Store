'use client';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs({ items = [] }) {
  return (
    <nav className="bg-white border-b border-gray-100">
      <div className="container py-3">
        <ol className="flex items-center gap-2 text-sm overflow-x-auto scrollbar-hide">
          {/* Home */}
          <li>
            <a 
              href="/" 
              className="flex items-center gap-1.5 text-gray-600 hover:text-indigo-600 transition-colors group"
            >
              <Home className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline">Inicio</span>
            </a>
          </li>

          {/* Breadcrumb Items */}
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            
            return (
              <li key={index} className="flex items-center gap-2">
                <ChevronRight className="w-4 h-4 text-gray-400" />
                {isLast ? (
                  <span className="text-gray-900 font-medium truncate max-w-[200px] sm:max-w-none">
                    {item.label}
                  </span>
                ) : (
                  <a
                    href={item.href}
                    className="text-gray-600 hover:text-indigo-600 transition-colors truncate max-w-[150px] sm:max-w-none"
                  >
                    {item.label}
                  </a>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}

