import type { Product } from '../types/product';

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const inStock = product.stock > 0;

    return (
        <article
          tabIndex={0}
          className= "flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md focus:outline-none focus-within:ring-2 focus-within:ring-blue-500">
            <div>
                <div className= "flex items-center justify-between gap-2">
                    <span className= "rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                        {product.category}
                    </span>

                    {inStock ? (
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                             พร้อมขาย
                        </span>
                    ) : (
                        <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700">
                            สินค้าหมด
                        </span>
                    )}
                  </div>

                  <h3 className= "mt-3 text-lg font-bold text-slate-900">
                      {product.name}
                  </h3>
                </div>

                <div className= "mt-5 flex items-baseline justify-between border-t border-slate-100 pt-3">
                    <span className= "text-xl font-bold text-blue-600">
                        ${product.price.toFixed(2)}
                    </span>
                    <span className= "text-xs text-slate-500">
                        คงเหลือ: {product.stock} ชิ้น
                    </span>
                </div>
            </article>
        );
}

export default ProductCard;