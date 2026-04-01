import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Plus, Heart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, isFavorite, onToggleFavorite }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.2 } }}
      className="glass-card rounded-3xl overflow-hidden group relative shadow-md hover:shadow-xl transition-shadow duration-300"
    >
      <button
        onClick={(e) => {
          e.preventDefault();
          onToggleFavorite();
        }}
        className={`absolute top-4 right-4 z-10 p-3 rounded-2xl glass transition-all active:scale-90 ${
          isFavorite ? 'text-pink-500 bg-pink-50/20' : 'text-slate-400 hover:text-slate-900'
        }`}
      >
        <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
      </button>

      <Link to={`/product/${product.id}`} className="block relative h-[250px] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
      </Link>
      
      <div className="p-6">
        <div className="flex flex-col gap-2 mb-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{product.category}</p>
          <h3 className="text-base font-bold text-slate-900 leading-tight group-hover:text-slate-700 transition-colors line-clamp-1">
            {product.name}
          </h3>
          <p className="text-lg font-extrabold text-slate-900">
            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
          </p>
        </div>
        
        <button
          onClick={(e) => {
            e.preventDefault();
            onAddToCart(product);
          }}
          className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:from-blue-700 hover:to-indigo-700 transition-all active:scale-95 shadow-lg shadow-blue-500/20 text-sm"
        >
          <Plus size={18} />
          Thêm vào giỏ hàng
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
