'use client';
import { useState } from 'react';
import Image from 'next/image';
import { ImageOff } from 'lucide-react';

export default function OptimizedImage({ 
  src, 
  alt, 
  className = '',
  fill = false,
  width,
  height,
  priority = false,
  objectFit = 'cover'
}) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Si no hay imagen, mostrar placeholder
  if (!src || error) {
    return (
      <div className={`bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center ${className}`}>
        <div className="text-center">
          <ImageOff className="w-12 h-12 text-gray-400 mx-auto mb-2" />
          <p className="text-xs text-gray-500">Sin imagen</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Blur Placeholder mientras carga */}
      {loading && (
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 animate-pulse">
          <div className="absolute inset-0 backdrop-blur-xl"></div>
        </div>
      )}

      {/* Imagen Real */}
      <div className={`w-full h-full transition-all duration-500 ${loading ? 'opacity-0 scale-110' : 'opacity-100 scale-100'}`}>
        <Image
          src={src}
          alt={alt || 'Imagen del producto'}
          fill={fill}
          width={!fill ? width : undefined}
          height={!fill ? height : undefined}
          className={`${fill ? 'object-cover' : ''}`}
          style={{ objectFit: fill ? objectFit : undefined }}
          priority={priority}
          quality={85}
          onLoad={() => setLoading(false)}
          onError={() => {
            setLoading(false);
            setError(true);
          }}
          loading={priority ? 'eager' : 'lazy'}
        />
      </div>

      {/* Loading Shimmer Effect */}
      {loading && (
        <div className="absolute inset-0 shimmer-effect"></div>
      )}
    </div>
  );
}
