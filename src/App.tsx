import { Navbar } from "./components/Navbar";
import { ProductCard } from "./components/ProductCard";
import { StatCard } from "./components/StatCard";
import { products } from "./data/products";

export function App() {
  const totalProducts = products.length;

  const lowStockCount = products.filter((product) => product.stock > 0 && product.stock < 5).length;

  const totalCategories = new Set(products.map((product) => product.category)).size;

  return (
    <div className= "min-h-screen bg-slate-50">
      <Navbar />

     <main className= "mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <section className= "grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard title="จำนวนสินค้าทั้วหมด" value={totalProducts} color="blue" />
        <StatCard title="สินค้าใกล้หมด" value={lowStockCount} color="amber" />
        <StatCard title="หมวดหมู่ทั้งหมด" value={totalCategories} color="emerald" />
      </section>

      <section className= "mt-10">
        <h2 className= "mb-4 text-xl font-bold text-slate-900">รายการสินค้า</h2>
        <div className= "grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
     </main>
    </div>
  );
}

export default App;