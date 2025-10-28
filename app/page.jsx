import CategorySection from './(components)/CategorySection';
import FiltersBar from './(components)/FiltersBar';
import HeroSection from './(components)/HeroSection';
import Navbar from './(components)/Navbar';
import BenefitsSection from './(components)/BenefitsSection';

export const revalidate = 120;

async function fetchJSON(url, headers){
  const res = await fetch(url, { headers, next: { revalidate } });
  if(!res.ok) throw new Error('Fetch error');
  return res.json();
}

async function fetchCatalog(searchParams){
  const base = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1`;
  const headers = { apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY, Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}` };

  const categories = await fetchJSON(`${base}/categories?select=*&order=sort_order.asc`, headers);

  const q = searchParams?.q || '';
  const cat = searchParams?.cat || '';
  const min = searchParams?.min || '';
  const max = searchParams?.max || '';
  const sort = searchParams?.sort || 'recientes';

  const filters = ["status=neq.oculto"];
  if (cat) filters.push(`categories.slug=eq.${cat}`);
  if (q)  filters.push(`or=(name.ilike.*${decodeURIComponent(q)}*,description.ilike.*${decodeURIComponent(q)}*)`);
  if (min) filters.push(`price_cents=gte.${Number(min)*100}`);
  if (max) filters.push(`price_cents=lte.${Number(max)*100}`);

  const order = sort === 'price_asc' ? 'price_cents.asc' : sort === 'price_desc' ? 'price_cents.desc' : 'created_at.desc';
  const query = filters.join('&');

  const catWithProducts = [];
  for (const c of categories){
    if (cat && c.slug !== cat) { continue; }
    const url = `${base}/products?select=id,name,description,price_cents,currency,stock,status,product_images(*),categories!inner(slug,name)&${query}&categories.slug=eq.${c.slug}&order=featured.desc,${order}`;
    const productsRaw = await fetchJSON(url, headers);
    const products = productsRaw.map(p => ({
      id: p.id, name: p.name, description: p.description,
      price_cents: p.price_cents, currency: p.currency,
      stock: p.stock, status: p.status,
      images: (p.product_images || []).sort((a,b)=>a.sort_order-b.sort_order).map(img => ({
        url: img.url || `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${img.file_path}`,
        alt: img.alt || p.name,
      })),
    }));
    catWithProducts.push({ id: c.slug, title: c.name, products });
  }
  return { categories, sections: catWithProducts };
}

export default async function Page({ searchParams }){
  const data = await fetchCatalog(searchParams);
  return (
    <>
      <Navbar categories={data.categories} />
      <HeroSection />
      <BenefitsSection />
      <FiltersBar categories={data.categories} />
      <div id="productos" className="bg-gray-50">
        {data.sections.map((sec) => (
          <CategorySection key={sec.id} id={sec.id} title={sec.title} products={sec.products} />
        ))}
      </div>
    </>
  );
}
