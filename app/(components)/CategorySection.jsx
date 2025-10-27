import ProductCard from './ProductCard';
export default function CategorySection({ id, title, products }){
  if (!products?.length) return null;
  return (
    <section id={id} className="py-10">
      <div className="container">
        <h2 className="text-xl sm:text-2xl font-bold mb-4">{title}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((p) => (<ProductCard key={p.id} product={p} />))}
        </div>
      </div>
    </section>
  );
}
