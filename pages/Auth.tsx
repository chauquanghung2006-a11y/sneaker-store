import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, Mail, ArrowRight, LogIn, ShieldCheck } from 'lucide-react';

const Auth: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Determine initial tab based on path
  const [isAdmin, setIsAdmin] = useState(location.pathname === '/admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    setIsAdmin(location.pathname === '/admin');
  }, [location.pathname]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (isAdmin) {
      // Mock admin login
      if (email === 'admin@sneakerstore.com' && password === 'admin123') {
        navigate('/dashboard');
      } else {
        alert('Thông tin đăng nhập Admin không hợp lệ (thử admin@sneakerstore.com / admin123)');
      }
    } else {
      // Mock user login
      console.log('User logging in with:', email, password);
      navigate('/');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md glass rounded-3xl p-10 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-slate-900 to-slate-400" />
        
        {/* Tab Switcher */}
        <div className="flex p-1 glass rounded-2xl mb-10 relative">
          <motion.div
            className="absolute inset-y-1 bg-slate-900 rounded-xl shadow-lg"
            initial={false}
            animate={{
              x: isAdmin ? '100%' : '0%',
              width: '50%',
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          />
          <button
            onClick={() => {
              setIsAdmin(false);
              navigate('/login');
            }}
            className={`flex-1 py-3 text-sm font-bold relative z-10 transition-colors duration-300 ${!isAdmin ? 'text-white' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Người dùng
          </button>
          <button
            onClick={() => {
              setIsAdmin(true);
              navigate('/admin');
            }}
            className={`flex-1 py-3 text-sm font-bold relative z-10 transition-colors duration-300 ${isAdmin ? 'text-white' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Quản trị
          </button>
        </div>

        <div className="text-center mb-10">
          <motion.div
            key={isAdmin ? 'admin-icon' : 'user-icon'}
            initial={{ scale: 0.5, opacity: 0, rotate: -20 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            className="inline-flex items-center justify-center w-16 h-16 glass-dark rounded-2xl mb-6 text-white"
          >
            {isAdmin ? <ShieldCheck size={32} /> : <LogIn size={32} />}
          </motion.div>
          <h1 className="text-3xl font-extrabold tracking-tighter text-slate-900 mb-2">
            {isAdmin ? 'Đăng nhập Admin' : 'Đăng nhập'}
          </h1>
          <p className="text-slate-500 text-sm">
            {isAdmin ? 'Truy cập bảng điều khiển quản trị' : 'Chào mừng bạn quay trở lại với SneakerStore'}
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Địa chỉ Email</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-slate-900 transition-colors" size={20} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isAdmin ? "admin@sneakerstore.com" : "your@email.com"}
                className="w-full pl-12 pr-6 py-4 glass rounded-2xl border-white/40 focus:outline-none focus:ring-2 focus:ring-slate-900/20 transition-all"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Mật khẩu</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-slate-900 transition-colors" size={20} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-12 pr-6 py-4 glass rounded-2xl border-white/40 focus:outline-none focus:ring-2 focus:ring-slate-900/20 transition-all"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 glass-dark text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-900 transition-all active:scale-95 group mt-4"
          >
            Đăng nhập
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default Auth;
