'use client';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function FiltersBar({ categories }){
  const router = useRouter();
  const params = useSearchParams();
  const [q, setQ] = useState(params.get('q')||'');
  const [cat, setCat] = useState(params.get('cat')||'');
  const [min, setMin] = useState(params.get('min')||'');
  const [max, setMax] = useState(params.get('max')||'');
  const [sort, setSort] = useState(params.get('sort')||'recientes');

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
  function clear(){ router.push('/'); }

  return (
    <div className="container py-4 flex flex-col sm:flex-row gap-3">
      <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Buscar..." className="input flex-1" />
      <select value={cat} onChange={e=>setCat(e.target.value)} className="select">
        <option value="">Todas las categorías</option>
        {categories.map(c=> <option key={c.slug} value={c.slug}>{c.name}</option>)}
      </select>
      <input value={min} onChange={e=>setMin(e.target.value)} inputMode="numeric" placeholder="Min $" className="input w-28" />
      <input value={max} onChange={e=>setMax(e.target.value)} inputMode="numeric" placeholder="Max $" className="input w-28" />
      <select value={sort} onChange={e=>setSort(e.target.value)} className="select">
        <option value="recientes">Más recientes</option>
        <option value="price_asc">Precio ↑</option>
        <option value="price_desc">Precio ↓</option>
      </select>
      <button onClick={apply} className="btn-primary">Filtrar</button>
      <button onClick={clear} className="btn">Limpiar</button>
    </div>
  );
}
