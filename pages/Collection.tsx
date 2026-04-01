import React from 'react';
import { motion } from 'motion/react';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';

interface CollectionProps {
  products: Product[];
  addToCart: (product: Product) => void;
  favorites: string[];
  toggleFavorite: (productId: string) => void;
  searchQuery: string;
}

const Collection: React.FC<CollectionProps> = ({ products, addToCart, favorites, toggleFavorite, searchQuery }) => {
  const categories = ['Nike', 'Adidas', 'New Balance', 'Jordan', 'Converse', 'Vans'];

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-[#ffffff] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="mb-16">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-slate-900 mb-2"
          >
            Bộ sưu tập
          </motion.h1>
          <p className="text-slate-500">Khám phá các bộ sưu tập giày sneaker theo thương hiệu.</p>
        </header>

        {categories.map((category) => {
          const categoryProducts = filteredProducts.filter(p => p.category === category);
          if (categoryProducts.length === 0) return null;

          return (
            <section key={category} className="mb-20 last:mb-0 bg-[#f8f9fb] p-8 rounded-3xl border border-slate-100">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold text-slate-900">{category}</h2>
                <div className="h-1 flex-grow mx-8 bg-slate-200 rounded-full opacity-50" />
                <span className="text-slate-400 font-medium">{categoryProducts.length} sản phẩm</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {categoryProducts.map((product) => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onAddToCart={addToCart} 
                    isFavorite={favorites.includes(product.id)}
                    onToggleFavorite={() => toggleFavorite(product.id)}
                  />
                ))}
              </div>
            </section>
          );
        })}

        {filteredProducts.length === 0 && (
          <div className="text-center py-20 bg-[#f8f9fb] rounded-3xl border border-slate-100">
            <p className="text-slate-400">Không tìm thấy sản phẩm nào.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Collection;
