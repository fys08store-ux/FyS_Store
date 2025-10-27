'use client';
import { useEffect, useState } from 'react';
import { supabaseClient } from '@/lib/supabaseClient';

export default function AdminPage(){
  const [user, setUser] = useState(null);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name:'', description:'', price_cents:'', currency:'COP', category_id:'', slug:'', stock:1 });

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabaseClient.auth.getUser();
      setUser(user);
      if (!user) return;
      const { data: cats } = await supabaseClient.from('categories').select('*').order('sort_order', { ascending: true });
      setCategories(cats||[]);
      const { data: prods } = await supabaseClient.from('products').select('*, categories(*)').order('created_at', { ascending:false });
      setProducts(prods||[]);
    })();
  }, []);

  if (!user) {
    return (
      <div className="container py-12">
        <h1 className="text-2xl font-bold mb-2">Admin</h1>
        <p>Necesitas iniciar sesión. <a className="underline" href="/login">Ir a login</a></p>
      </div>
    );
  }

  async function createProduct(){
    const payload = { ...form, price_cents: Number(form.price_cents||0) };
    const { error } = await supabaseClient.from('products').insert([payload]);
    if (error) alert(error.message);
    else location.reload();
  }
  async function deleteProduct(id){
    if (!confirm('¿Eliminar producto?')) return;
    const { error } = await supabaseClient.from('products').delete().eq('id', id);
    if (error) alert(error.message);
    else location.reload();
  }

  return (
    <div className="container py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Admin</h1>
        <div className="flex gap-2">
          <a className="btn" href="/admin/orders">Órdenes</a>
          <button className="btn" onClick={async()=>{ await supabaseClient.auth.signOut(); location.href='/'; }}>Salir</button>
        </div>
      </div>

      <section className="mt-6">
        <h2 className="font-semibold mb-3">Nuevo producto</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <input className="input" placeholder="Slug (único)" value={form.slug} onChange={e=>setForm({...form, slug:e.target.value})} />
          <input className="input" placeholder="Nombre" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
          <input className="input" placeholder="Precio (centavos)" value={form.price_cents} onChange={e=>setForm({...form, price_cents:e.target.value})} />
          <input className="input" placeholder="Stock" value={form.stock} onChange={e=>setForm({...form, stock:e.target.value})} />
          <input className="input" placeholder="Moneda (COP)" value={form.currency} onChange={e=>setForm({...form, currency:e.target.value})} />
          <select className="select" value={form.category_id} onChange={e=>setForm({...form, category_id:e.target.value})}>
            <option value="">Categoría</option>
            {categories.map(c=> <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <textarea className="input" placeholder="Descripción" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
        </div>
        <div className="mt-3">
          <button onClick={createProduct} className="btn-primary">Crear</button>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="font-semibold mb-3">Productos</h2>
        <div className="overflow-auto">
          <table className="table">
            <thead><tr><th className="th">Nombre</th><th className="th">Precio</th><th className="th">Stock</th><th className="th">Estado</th><th className="th">Categoría</th><th className="th"></th></tr></thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id} className="border-t">
                  <td className="td">{p.name}</td>
                  <td className="td">{(p.price_cents/100).toLocaleString('es-CO')} {p.currency}</td>
                  <td className="td">{p.stock}</td>
                  <td className="td">{p.status}</td>
                  <td className="td">{p.categories?.name}</td>
                  <td className="td"><button onClick={()=>deleteProduct(p.id)} className="btn">Eliminar</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
