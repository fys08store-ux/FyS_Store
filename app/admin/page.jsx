'use client';
import { useEffect, useState } from 'react';
import { supabaseClient } from '@/lib/supabaseClient';
import ImageUploader from '@/app/(components)/ImageUploader';
import { Image as ImageIcon, Edit, Trash2, X } from 'lucide-react';

export default function AdminPage(){
  const [user, setUser] = useState(null);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name:'', description:'', price_cents:'', currency:'COP', category_id:'', slug:'', stock:1 });
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showImageModal, setShowImageModal] = useState(false);
  const [productImages, setProductImages] = useState([]);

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

  async function openImageManager(product){
    setSelectedProduct(product);
    setShowImageModal(true);
    
    // Cargar imágenes del producto
    const { data, error } = await supabaseClient
      .from('product_images')
      .select('*')
      .eq('product_id', product.id)
      .order('sort_order', { ascending: true });
    
    if (!error) {
      setProductImages(data || []);
    }
  }

  async function deleteImage(imageId){
    if (!confirm('¿Eliminar esta imagen?')) return;
    
    try {
      const response = await fetch(`/api/admin/upload-images?id=${imageId}`, {
        method: 'DELETE'
      });
      
      const data = await response.json();
      
      if (response.ok) {
        // Recargar imágenes
        const { data: images } = await supabaseClient
          .from('product_images')
          .select('*')
          .eq('product_id', selectedProduct.id)
          .order('sort_order', { ascending: true });
        
        setProductImages(images || []);
        alert('Imagen eliminada');
      } else {
        alert(data.error || 'Error al eliminar imagen');
      }
    } catch (error) {
      alert('Error al eliminar imagen: ' + error.message);
    }
  }

  function handleImagesUploaded(images){
    alert(`${images.length} imagen(es) subidas correctamente`);
    // Recargar imágenes
    openImageManager(selectedProduct);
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
            <thead>
              <tr>
                <th className="th">Nombre</th>
                <th className="th">Precio</th>
                <th className="th">Stock</th>
                <th className="th">Estado</th>
                <th className="th">Categoría</th>
                <th className="th">Imágenes</th>
                <th className="th">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id} className="border-t">
                  <td className="td">{p.name}</td>
                  <td className="td">{(p.price_cents/100).toLocaleString('es-CO')} {p.currency}</td>
                  <td className="td">{p.stock}</td>
                  <td className="td">{p.status}</td>
                  <td className="td">{p.categories?.name}</td>
                  <td className="td">
                    <button 
                      onClick={() => openImageManager(p)} 
                      className="btn flex items-center gap-2"
                    >
                      <ImageIcon className="w-4 h-4" />
                      Gestionar
                    </button>
                  </td>
                  <td className="td">
                    <button 
                      onClick={() => deleteProduct(p.id)} 
                      className="btn flex items-center gap-2 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Modal de Gestión de Imágenes */}
      {showImageModal && selectedProduct && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setShowImageModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-zoom-in"
          >
              {/* Header */}
              <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Gestionar Imágenes</h2>
                  <p className="text-gray-600">{selectedProduct.name}</p>
                </div>
                <button
                  onClick={() => setShowImageModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {/* Imágenes Actuales */}
                {productImages.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-3">Imágenes Actuales ({productImages.length})</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {productImages.map((img, idx) => (
                        <div
                          key={img.id}
                          className="relative group aspect-square rounded-xl overflow-hidden bg-gray-100 animate-fade-in-up"
                          style={{animationDelay: `${idx * 0.05}s`}}
                        >
                          <img
                            src={img.url}
                            alt={img.alt || `Imagen ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                          {/* Orden */}
                          <div className="absolute top-2 left-2 bg-black/70 text-white px-2 py-1 rounded-full text-xs font-bold">
                            #{idx + 1}
                          </div>
                          {/* Botón Eliminar */}
                          <button
                            onClick={() => deleteImage(img.id)}
                            className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Upload Zone */}
                <div>
                  <h3 className="font-semibold mb-3">Subir Nuevas Imágenes</h3>
                  <ImageUploader
                    productId={selectedProduct.id}
                    maxImages={10}
                    onImagesUploaded={handleImagesUploaded}
                  />
                </div>

                {/* Instrucciones */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <h4 className="font-semibold text-blue-900 mb-2">💡 Consejos:</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• La primera imagen se mostrará en la lista de productos</li>
                    <li>• Usa imágenes de buena calidad (mínimo 800x800px)</li>
                    <li>• Formatos aceptados: JPG, PNG, GIF</li>
                    <li>• Tamaño máximo: 10MB por imagen</li>
                  </ul>
                </div>
              </div>
          </div>
        </div>
      )}
    </div>
  );
}
