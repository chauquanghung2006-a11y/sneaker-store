import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ShoppingCart, Star, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

interface ProductDetailProps {
  products: Product[];
  addToCart: (product: Product) => void;
  favorites: string[];
  toggleFavorite: (productId: string) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ products, addToCart, favorites, toggleFavorite }) => {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === id);
  const isFavorite = product ? favorites.includes(product.id) : false;

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Không tìm thấy sản phẩm</h2>
        <Link to="/" className="text-slate-600 hover:text-slate-900 flex items-center justify-center gap-2">
          <ArrowLeft size={20} /> Quay lại Trang chủ
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors mb-8">
        <ArrowLeft size={16} /> Quay lại Bộ sưu tập
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="glass rounded-3xl overflow-hidden aspect-square relative"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <button
            onClick={() => toggleFavorite(product.id)}
            className={`absolute top-6 right-6 p-4 rounded-2xl glass transition-all active:scale-90 shadow-xl ${
              isFavorite ? 'text-pink-500 bg-pink-50/20' : 'text-slate-400 hover:text-slate-900'
            }`}
          >
            <Star size={24} fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col justify-center"
        >
          <div className="mb-8">
            <p className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-2">{product.category}</p>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-slate-900 mb-4">{product.name}</h1>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <span className="text-sm font-medium text-slate-500">(128 đánh giá)</span>
            </div>
            <p className="text-3xl font-bold text-slate-900">
              {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
            </p>
          </div>

          <p className="text-lg text-slate-600 leading-relaxed mb-10">
            {product.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button
              onClick={() => addToCart(product)}
              className="flex-grow py-4 px-8 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:from-blue-700 hover:to-indigo-700 transition-all active:scale-95 shadow-xl shadow-blue-500/20"
            >
              <ShoppingCart size={20} />
              Thêm vào giỏ hàng
            </button>
            <button 
              onClick={() => toggleFavorite(product.id)}
              className={`py-4 px-8 glass rounded-2xl font-bold transition-all active:scale-95 ${
                isFavorite ? 'text-pink-600 border-pink-200 bg-pink-50/30' : 'text-slate-900'
              }`}
            >
              {isFavorite ? 'Đã yêu thích' : 'Yêu thích'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-slate-200">
            <div className="flex items-center gap-3 text-slate-600">
              <Truck size={20} className="text-slate-400" />
              <span className="text-xs font-semibold">Giao hàng miễn phí</span>
            </div>
            <div className="flex items-center gap-3 text-slate-600">
              <ShieldCheck size={20} className="text-slate-400" />
              <span className="text-xs font-semibold">Bảo hành 2 năm</span>
            </div>
            <div className="flex items-center gap-3 text-slate-600">
              <RefreshCcw size={20} className="text-slate-400" />
              <span className="text-xs font-semibold">Đổi trả trong 30 ngày</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductDetail;
