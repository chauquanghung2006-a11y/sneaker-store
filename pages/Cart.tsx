import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag, X, CheckCircle2, QrCode, CreditCard } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  cart: CartItem[];
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, delta: number) => void;
}

const Cart: React.FC<CartProps> = ({ cart, removeFromCart, updateQuantity }) => {
  const [showPayment, setShowPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'qr' | 'bank'>('qr');
  const [isSuccess, setIsSuccess] = useState(false);
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
      setShowPayment(false);
      setIsSuccess(false);
      // In a real app, we would clear the cart here
    }, 3000);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 glass rounded-3xl mb-6 text-slate-300">
          <ShoppingBag size={40} />
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tighter">Giỏ hàng trống</h2>
        <p className="text-slate-500 mb-8 max-w-md mx-auto">Có vẻ như bạn chưa thêm sản phẩm nào vào giỏ hàng của mình.</p>
        <Link to="/" className="inline-flex items-center gap-2 px-8 py-4 glass-dark text-white rounded-2xl font-bold hover:bg-slate-900 transition-all active:scale-95">
          <ArrowLeft size={20} /> Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-extrabold tracking-tighter text-slate-900 mb-12">Giỏ hàng của bạn</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass p-6 rounded-3xl flex flex-col sm:flex-row items-center gap-6 border-white/40"
            >
              <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              
              <div className="flex-grow text-center sm:text-left">
                <h3 className="text-lg font-bold text-slate-900 mb-1">{item.name}</h3>
                <p className="text-sm font-medium text-slate-500 mb-2">{item.category}</p>
                <p className="text-lg font-bold text-slate-900">
                  {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price)}
                </p>
              </div>

              <div className="flex items-center gap-4 glass rounded-2xl p-1">
                <button
                  onClick={() => updateQuantity(item.id, -1)}
                  className="p-2 hover:bg-white/20 rounded-xl transition-colors text-slate-600"
                >
                  <Minus size={16} />
                </button>
                <span className="w-8 text-center font-bold text-slate-900">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, 1)}
                  className="p-2 hover:bg-white/20 rounded-xl transition-colors text-slate-600"
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50/10 rounded-2xl transition-all"
              >
                <Trash2 size={20} />
              </button>
            </motion.div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="glass p-8 rounded-3xl border-white/40 sticky top-24">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 tracking-tight">Tổng kết đơn hàng</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-slate-600">
                <span>Tạm tính</span>
                <span className="font-medium">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(total)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Phí vận chuyển</span>
                <span className="font-medium text-emerald-600">Miễn phí</span>
              </div>
              <div className="pt-4 border-t border-white/20 flex justify-between items-end">
                <span className="text-lg font-bold text-slate-900">Tổng cộng</span>
                <span className="text-2xl font-extrabold text-slate-900">
                  {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(total)}
                </span>
              </div>
            </div>

            <button 
              onClick={() => setShowPayment(true)}
              className="w-full py-4 bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-2xl font-bold hover:from-slate-900 hover:to-black transition-all active:scale-95 shadow-xl shadow-slate-900/10"
            >
              Thanh toán ngay
            </button>
            
            <p className="mt-4 text-center text-xs text-slate-400">
              Bằng cách nhấn thanh toán, bạn đồng ý với các điều khoản dịch vụ của chúng tôi.
            </p>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <AnimatePresence>
        {showPayment && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isSuccess && setShowPayment(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg glass rounded-[2.5rem] p-8 shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-indigo-600" />
              
              {isSuccess ? (
                <div className="py-12 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 12 }}
                    className="w-24 h-24 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-emerald-500/20"
                  >
                    <CheckCircle2 size={48} />
                  </motion.div>
                  <h2 className="text-3xl font-extrabold text-slate-900 mb-2 tracking-tight">Thanh toán thành công!</h2>
                  <p className="text-slate-500">Cảm ơn bạn đã mua sắm tại SneakerStore. Đơn hàng của bạn đang được xử lý.</p>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Phương thức thanh toán</h2>
                    <button onClick={() => setShowPayment(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                      <X size={20} />
                    </button>
                  </div>

                  <div className="flex p-1 glass rounded-2xl mb-8">
                    <button
                      onClick={() => setPaymentMethod('qr')}
                      className={`flex-1 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                        paymentMethod === 'qr' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      <QrCode size={18} /> QR Code
                    </button>
                    <button
                      onClick={() => setPaymentMethod('bank')}
                      className={`flex-1 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                        paymentMethod === 'bank' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      <CreditCard size={18} /> Ngân hàng
                    </button>
                  </div>

                  <form onSubmit={handlePayment} className="space-y-6">
                    {paymentMethod === 'qr' ? (
                      <div className="text-center py-4">
                        <div className="w-48 h-48 glass rounded-3xl mx-auto mb-4 flex items-center justify-center p-4">
                          <img 
                            src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=SneakerStorePayment" 
                            alt="Payment QR" 
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <p className="text-sm text-slate-500">Quét mã QR để thanh toán nhanh chóng</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Tên chủ thẻ</label>
                          <input
                            type="text"
                            placeholder="NGUYEN VAN A"
                            className="w-full px-6 py-4 glass rounded-2xl border-white/40 focus:outline-none focus:ring-2 focus:ring-slate-900/20 transition-all uppercase"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Số tài khoản</label>
                          <input
                            type="text"
                            placeholder="0000 0000 0000 0000"
                            className="w-full px-6 py-4 glass rounded-2xl border-white/40 focus:outline-none focus:ring-2 focus:ring-slate-900/20 transition-all"
                            required
                          />
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-bold hover:from-blue-700 hover:to-indigo-700 transition-all active:scale-95 shadow-xl shadow-blue-500/20"
                    >
                      Xác nhận thanh toán
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Cart;
