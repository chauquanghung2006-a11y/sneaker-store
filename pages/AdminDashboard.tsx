import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, ShoppingBag, TrendingUp, Package, MoreVertical, Search, Plus, Trash2, Edit2, X, CheckCircle2 } from 'lucide-react';
import { Product } from '../types';

interface AdminDashboardProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ products, setProducts }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [searchOrderQuery, setSearchOrderQuery] = useState('');
  const [showAllOrders, setShowAllOrders] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    image: '',
    category: 'Nike',
    description: ''
  });

  const stats = [
    { label: 'Tổng người dùng', value: '1,284', icon: Users, color: 'bg-blue-500/10 text-blue-600' },
    { label: 'Tổng đơn hàng', value: '456', icon: ShoppingBag, color: 'bg-emerald-500/10 text-emerald-600' },
    { label: 'Doanh thu', value: '128.5M', icon: TrendingUp, color: 'bg-amber-500/10 text-amber-600' },
    { label: 'Kho hàng', value: products.length.toString(), icon: Package, color: 'bg-purple-500/10 text-purple-600' },
  ];

  const initialOrders = [
    { id: '#ORD-7281', user: 'Nguyễn Văn A', items: 'Nike Air Force 1', total: '1.500.000đ', status: 'Đã giao', date: '28 thg 3, 2026' },
    { id: '#ORD-7282', user: 'Trần Thị B', items: 'Adidas Samba OG', total: '1.800.000đ', status: 'Đang giao', date: '29 thg 3, 2026' },
    { id: '#ORD-7283', user: 'Lê Văn C', items: 'New Balance 550', total: '2.200.000đ', status: 'Chờ xử lý', date: '30 thg 3, 2026' },
    { id: '#ORD-7284', user: 'Phạm Thị D', items: 'Jordan 1 Retro', total: '3.500.000đ', status: 'Đang xử lý', date: '31 thg 3, 2026' },
    { id: '#ORD-7285', user: 'Hoàng Văn E', items: 'Nike Dunk Low', total: '2.800.000đ', status: 'Đã giao', date: '01 thg 4, 2026' },
  ];

  const filteredOrders = initialOrders.filter(order => 
    order.id.toLowerCase().includes(searchOrderQuery.toLowerCase()) ||
    order.user.toLowerCase().includes(searchOrderQuery.toLowerCase())
  );

  const displayOrders = showAllOrders ? filteredOrders : filteredOrders.slice(0, 4);

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const newProduct: Product = {
      id: editingProduct ? editingProduct.id : `prod-${Date.now()}`,
      name: formData.name,
      price: parseInt(formData.price),
      image: formData.image,
      category: formData.category,
      description: formData.description || 'Mô tả sản phẩm mới.'
    };

    if (editingProduct) {
      setProducts(prev => prev.map(p => p.id === editingProduct.id ? newProduct : p));
    } else {
      setProducts(prev => [newProduct, ...prev]);
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({ name: '', price: '', image: '', category: 'Nike', description: '' });
    setEditingProduct(null);
    setShowAddModal(false);
  };

  const startEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price.toString(),
      image: product.image,
      category: product.category,
      description: product.description || ''
    });
    setShowAddModal(true);
  };

  const deleteProduct = (id: string) => {
    const confirmed = window.confirm("Bạn có chắc muốn xoá sản phẩm?");
    if (!confirmed) return;

    const newProducts = products.filter(p => p.id !== id);
    setProducts(newProducts);
    localStorage.setItem("sneaker_products", JSON.stringify(newProducts));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tighter text-slate-900 mb-2">Bảng điều khiển</h1>
          <p className="text-slate-500">Chào mừng trở lại, Admin. Quản lý sản phẩm và đơn hàng của bạn.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="px-8 py-4 glass-dark text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-slate-900 transition-all active:scale-95 shadow-xl shadow-slate-900/20"
        >
          <Plus size={20} /> Thêm sản phẩm
        </button>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass p-6 rounded-3xl border-white/40"
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <p className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-1">{stat.label}</p>
            <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Management */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass rounded-3xl border-white/40 overflow-hidden h-fit"
        >
          <div className="p-8 border-b border-white/20">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Quản lý sản phẩm</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-white/10 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                <tr>
                  <th className="px-6 py-4">Sản phẩm</th>
                  <th className="px-6 py-4">Giá</th>
                  <th className="px-6 py-4">Loại</th>
                  <th className="px-6 py-4 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={product.image} alt="" className="w-10 h-10 rounded-lg object-cover" referrerPolicy="no-referrer" />
                        <span className="font-bold text-slate-900 text-sm line-clamp-1">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-600">
                      {new Intl.NumberFormat('vi-VN').format(product.price)}đ
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded-lg text-[10px] font-bold uppercase">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => startEdit(product)} className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                          <Edit2 size={16} />
                        </button>
                        <button onClick={() => deleteProduct(product.id)} className="p-2 text-slate-400 hover:text-red-600 transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Order Management */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass rounded-3xl border-white/40 overflow-hidden h-fit"
        >
          <div className="p-8 border-b border-white/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Đơn hàng</h2>
            <div className="relative w-full sm:w-48">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input
                type="text"
                value={searchOrderQuery}
                onChange={(e) => setSearchOrderQuery(e.target.value)}
                placeholder="Tìm đơn hàng..."
                className="w-full pl-10 pr-4 py-2 glass rounded-xl border-white/20 focus:outline-none focus:ring-2 focus:ring-slate-900/10 text-xs transition-all"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-white/10 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                <tr>
                  <th className="px-6 py-4">Mã đơn</th>
                  <th className="px-6 py-4">Khách hàng</th>
                  <th className="px-6 py-4">Tổng</th>
                  <th className="px-6 py-4">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {displayOrders.map((order, i) => (
                  <tr key={i} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-900 text-sm">{order.id}</td>
                    <td className="px-6 py-4 text-slate-600 text-sm">{order.user}</td>
                    <td className="px-6 py-4 font-bold text-slate-900 text-sm">{order.total}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase ${
                        order.status === 'Đã giao' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-amber-500/10 text-amber-600'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-6 bg-white/5 text-center">
            <button 
              onClick={() => setShowAllOrders(!showAllOrders)}
              className="text-xs font-bold text-slate-900 hover:underline"
            >
              {showAllOrders ? 'Thu gọn' : 'Xem tất cả đơn hàng'}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Add/Edit Product Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={resetForm}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg glass rounded-[2.5rem] p-8 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {editingProduct ? 'Sửa sản phẩm' : 'Thêm sản phẩm mới'}
                </h2>
                <button onClick={resetForm} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleAddProduct} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Tên sản phẩm</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="VD: Nike Air Force 1"
                    className="w-full px-6 py-4 glass rounded-2xl border-white/40 focus:outline-none focus:ring-2 focus:ring-slate-900/20 transition-all"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Giá (VND)</label>
                    <input
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: e.target.value})}
                      placeholder="VD: 1500000"
                      className="w-full px-6 py-4 glass rounded-2xl border-white/40 focus:outline-none focus:ring-2 focus:ring-slate-900/20 transition-all"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Loại</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                      className="w-full px-6 py-4 glass rounded-2xl border-white/40 focus:outline-none focus:ring-2 focus:ring-slate-900/20 transition-all"
                    >
                      <option value="Nike">Nike</option>
                      <option value="Adidas">Adidas</option>
                      <option value="New Balance">New Balance</option>
                      <option value="Jordan">Jordan</option>
                      <option value="Converse">Converse</option>
                      <option value="Vans">Vans</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Link ảnh</label>
                  <input
                    type="url"
                    value={formData.image}
                    onChange={(e) => setFormData({...formData, image: e.target.value})}
                    placeholder="https://..."
                    className="w-full px-6 py-4 glass rounded-2xl border-white/40 focus:outline-none focus:ring-2 focus:ring-slate-900/20 transition-all"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Mô tả sản phẩm</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    placeholder="Nhập mô tả sản phẩm..."
                    rows={4}
                    className="w-full px-6 py-4 glass rounded-2xl border-white/40 focus:outline-none focus:ring-2 focus:ring-slate-900/20 transition-all resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-black transition-all active:scale-95 shadow-xl shadow-slate-900/20 flex items-center justify-center gap-2"
                >
                  {editingProduct ? <CheckCircle2 size={20} /> : <Plus size={20} />}
                  {editingProduct ? 'Lưu thay đổi' : 'Thêm sản phẩm'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;
