'use client';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Search, Filter, X } from 'lucide-react';

export default function FiltersBar({ categories }){
  const router = useRouter();
  const params = useSearchParams();
  const [q, setQ] = useState(params.get('q')||'');
  const [cat, setCat] = useState(params.get('cat')||'');
  const [min, setMin] = useState(params.get('min')||'');
  const [max, setMax] = useState(params.get('max')||'');
  const [sort, setSort] = useState(params.get('sort')||'recientes');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(()=>{ setQ(params.get('q')||''); },[params]);

  function apply(){
    const sp = new URLSearchParams();
    if(q) sp.set('q', q);
    if(cat) sp.set('cat', cat);
    if(min) sp.set('min', min);
    if(max) sp.set('max', max);
    if(sort) sp.set('sort', sort);
    router.push(`/?${sp.toString()}`);
  }
  
  function clear(){ 
    setQ('');
    setCat('');
    setMin('');
    setMax('');
    setSort('recientes');
    router.push('/'); 
  }

  const hasFilters = q || cat || min || max || sort !== 'recientes';

  return (
    <div className="bg-white border-b sticky top-16 z-20 shadow-sm">
      <div className="container py-4">
        {/* Search Bar */}
        <div className="flex gap-3 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              value={q} 
              onChange={e=>setQ(e.target.value)}
              onKeyPress={e => e.key === 'Enter' && apply()}
              placeholder="Buscar productos..." 
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none transition-colors"
            />
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all hover:scale-105 active:scale-95 ${
              showFilters || hasFilters
                ? 'bg-indigo-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Filter className="w-5 h-5" />
            <span className="hidden sm:inline">Filtros</span>
            {hasFilters && (
              <span className="bg-white text-indigo-600 w-5 h-5 rounded-full text-xs flex items-center justify-center font-bold">
                !
              </span>
            )}
          </button>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Categoría
              </label>
              <select 
                value={cat} 
                onChange={e=>setCat(e.target.value)} 
                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none"
              >
                <option value="">Todas las categorías</option>
                {categories.map(c=> <option key={c.slug} value={c.slug}>{c.name}</option>)}
              </select>
            </div>

            {/* Price Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Precio Mínimo
              </label>
              <input 
                value={min} 
                onChange={e=>setMin(e.target.value)} 
                inputMode="numeric" 
                placeholder="$0" 
                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Precio Máximo
              </label>
              <input 
                value={max} 
                onChange={e=>setMax(e.target.value)} 
                inputMode="numeric" 
                placeholder="$999999" 
                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none"
              />
            </div>

            {/* Sort */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ordenar por
              </label>
              <select 
                value={sort} 
                onChange={e=>setSort(e.target.value)} 
                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none"
              >
                <option value="recientes">
                  Más recientes
                </option>
                <option value="price_asc">
                  Precio: Menor a Mayor
                </option>
                <option value="price_desc">
                  Precio: Mayor a Menor
                </option>
              </select>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-4 flex gap-3">
          <button
            onClick={apply}
            className="flex-1 sm:flex-none bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
          >
            Aplicar Filtros
          </button>

          {hasFilters && (
            <button
              onClick={clear}
              className="flex items-center gap-2 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <X className="w-4 h-4" />
              Limpiar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
