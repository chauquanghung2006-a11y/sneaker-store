import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Search, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, searchQuery, setSearchQuery }) => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full bg-black text-white shadow-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold tracking-tighter text-white hover:text-gray-300 transition-colors">
              Sneaker<span className="text-gray-400">Store</span>
            </Link>
          </div>
          
          <div className="hidden lg:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`text-sm font-bold transition-colors ${isActive('/') ? 'text-white border-b-2 border-white pb-1' : 'text-gray-400 hover:text-gray-200'}`}
            >
              Trang chủ
            </Link>
            <Link 
              to="/shop" 
              className={`text-sm font-bold transition-colors ${isActive('/shop') ? 'text-white border-b-2 border-white pb-1' : 'text-gray-400 hover:text-gray-200'}`}
            >
              Cửa hàng
            </Link>
            <Link 
              to="/collection" 
              className={`text-sm font-bold transition-colors ${isActive('/collection') ? 'text-white border-b-2 border-white pb-1' : 'text-gray-400 hover:text-gray-200'}`}
            >
              Bộ sưu tập
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative group hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-white transition-colors" size={18} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm kiếm sản phẩm..."
                className="pl-10 pr-4 py-2 bg-white/10 rounded-xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-white/20 text-sm w-48 lg:w-64 transition-all text-white placeholder:text-gray-500"
              />
            </div>
            <Link to="/login" className="p-2 text-gray-400 hover:text-white transition-colors group relative">
              <User size={20} />
              <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none font-bold">Tài khoản</span>
            </Link>
            <Link to="/admin" className="p-2 text-gray-400 hover:text-white transition-colors group relative">
              <ShieldCheck size={20} />
              <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none font-bold">Quản trị</span>
            </Link>
            <Link to="/cart" className="relative p-2 text-gray-400 hover:text-white transition-colors">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-black transform translate-x-1/2 -translate-y-1/2 bg-white rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
