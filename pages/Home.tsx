import React, { useState } from 'react';
import { motion } from 'motion/react';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

interface HomeProps {
  products: Product[];
  addToCart: (product: Product) => void;
  searchQuery: string;
  favorites: string[];
  toggleFavorite: (productId: string) => void;
}

const Home: React.FC<HomeProps> = ({ products, addToCart, searchQuery, favorites, toggleFavorite }) => {
  const [categoryFilter, setCategoryFilter] = useState('Tất cả');

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'Tất cả' || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-[#ffffff] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="mb-16 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tighter text-slate-900 mb-4"
          >
            Bước vào <span className="text-slate-500">Phong cách</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            Khám phá bộ sưu tập giày sneaker cao cấp được tuyển chọn của chúng tôi, kết hợp thiết kế vượt thời gian với sự thoải mái hiện đại.
          </motion.p>
        </header>

        <section id="shop" className="scroll-mt-24 bg-[#f8f9fb] p-8 rounded-[2rem] border border-slate-100 shadow-sm">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900">Sản phẩm mới</h2>
              <p className="text-slate-500 mt-1">Những mẫu giày hot nhất vừa cập bến.</p>
            </div>
            <div className="flex flex-wrap p-1 bg-white rounded-2xl border border-slate-200 shadow-sm gap-1">
              {['Tất cả', 'Nike', 'Adidas', 'New Balance', 'Jordan', 'Converse', 'Vans'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                    categoryFilter === cat 
                      ? 'bg-black text-white shadow-lg' 
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={addToCart} 
                  isFavorite={favorites.includes(product.id)}
                  onToggleFavorite={() => toggleFavorite(product.id)}
                />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center bg-white rounded-3xl border border-slate-100">
              <p className="text-slate-500 font-medium italic">Không tìm thấy sản phẩm nào phù hợp với tìm kiếm của bạn.</p>
            </div>
          )}
        </section>

        <section id="collections" className="mt-24 py-20 bg-black rounded-[2rem] overflow-hidden relative text-white">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
          <div className="relative z-10 px-8 text-center">
            <h2 className="text-4xl font-bold mb-6">Tham gia Cộng đồng</h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">Đăng ký nhận bản tin của chúng tôi và nhận quyền truy cập sớm vào các đợt giảm giá mới và ưu đãi độc quyền.</p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Nhập email của bạn"
                className="flex-grow px-6 py-4 rounded-2xl bg-white/10 border border-white/10 focus:outline-none focus:ring-2 focus:ring-white/20 text-white placeholder:text-gray-500"
              />
              <button className="px-8 py-4 bg-white text-black rounded-2xl font-bold hover:bg-gray-200 transition-all">
                Đăng ký
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
