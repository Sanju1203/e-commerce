import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, User, Lock, Mail, ShoppingBag, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const PageMotion = ({ children }) => (
  <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
    {children}
  </motion.div>
);

export default function LoginPage() {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const { login, register, loading } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (mode === 'register' && !form.name.trim()) e.name = 'Name is required';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Enter a valid email';
    if (form.password.length < 6) e.password = 'Password must be at least 6 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    let result;
    if (mode === 'login') {
      result = await login(form.email, form.password);
      if (result.success) {
        addToast('Welcome back! 👋', 'success');
        navigate('/');
      } else {
        addToast(result.error, 'error');
        setErrors({ email: ' ', password: result.error });
      }
    } else {
      result = await register(form.name, form.email, form.password);
      if (result.success) {
        addToast('Account created! Welcome to ShopZen 🎉', 'success');
        navigate('/');
      }
    }
  };

  const switchMode = () => {
    setMode(m => m === 'login' ? 'register' : 'login');
    setErrors({});
    setForm({ name: '', email: '', password: '' });
  };

  return (
    <PageMotion>
      <div style={{ minHeight: 'calc(100vh - 80px)', display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
        {/* Left panel */}
        <div style={{
          background: 'linear-gradient(135deg, #2874f0 0%, #1a5dc8 50%, #0f3460 100%)',
          display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center',
          padding: '60px 48px', color: 'white'
        }}>
          <motion.div initial={{ opacity: 0, x: -32 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <Link to="/" style={{ fontFamily: 'Poppins', fontSize: 28, fontWeight: 800, color: 'white', marginBottom: 40, display: 'block' }}>
              Shop<span style={{ color: '#ffe500' }}>Zen</span>
            </Link>
            <h2 style={{ fontFamily: 'Poppins', fontSize: 32, fontWeight: 800, lineHeight: 1.2, marginBottom: 16 }}>
              {mode === 'login' ? 'Welcome Back!' : 'Join ShopZen!'}
            </h2>
            <p style={{ fontSize: 16, opacity: 0.8, lineHeight: 1.7, marginBottom: 40, maxWidth: 340 }}>
              {mode === 'login'
                ? 'Sign in to access exclusive deals, track orders, and manage your wishlist.'
                : 'Create your account to unlock exclusive member deals and enjoy premium shopping experience.'}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {['50M+ products across 100+ categories', 'Express delivery in select cities', '100% secure payments guaranteed', 'Easy 7-day returns policy'].map(f => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, opacity: 0.85 }}>
                  <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ fontSize: 11 }}>✓</span>
                  </div>
                  <span style={{ fontSize: 14 }}>{f}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right panel — form */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 48px', background: 'var(--bg-base)' }}>
          <div style={{ width: '100%', maxWidth: 420 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, x: 32 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -32 }}
                transition={{ duration: 0.3 }}
              >
                <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', padding: '36px 32px', boxShadow: 'var(--shadow-lg)' }}>
                  <h3 style={{ fontFamily: 'Poppins', fontSize: 22, fontWeight: 700, marginBottom: 6 }}>
                    {mode === 'login' ? 'Sign In' : 'Create Account'}
                  </h3>
                  <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 24 }}>
                    {mode === 'login' ? 'Use demo@shopzen.in / demo123 to try' : 'Fill in your details to get started'}
                  </p>

                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {mode === 'register' && (
                      <div>
                        <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>Full Name</label>
                        <div style={{ position: 'relative' }}>
                          <User size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                          <input
                            value={form.name}
                            onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                            placeholder="Your full name"
                            className="input"
                            style={{ paddingLeft: 38, borderColor: errors.name ? 'var(--accent-red)' : undefined }}
                          />
                        </div>
                        {errors.name && <span style={{ fontSize: 12, color: 'var(--accent-red)', marginTop: 4, display: 'block' }}>{errors.name}</span>}
                      </div>
                    )}

                    <div>
                      <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>Email Address</label>
                      <div style={{ position: 'relative' }}>
                        <Mail size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                          type="email"
                          value={form.email}
                          onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                          placeholder="your@email.com"
                          className="input"
                          style={{ paddingLeft: 38, borderColor: errors.email && errors.email.trim() ? 'var(--accent-red)' : undefined }}
                        />
                      </div>
                      {errors.email && errors.email.trim() && <span style={{ fontSize: 12, color: 'var(--accent-red)', marginTop: 4, display: 'block' }}>{errors.email}</span>}
                    </div>

                    <div>
                      <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>Password</label>
                      <div style={{ position: 'relative' }}>
                        <Lock size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                          type={showPass ? 'text' : 'password'}
                          value={form.password}
                          onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                          placeholder="Min 6 characters"
                          className="input"
                          style={{ paddingLeft: 38, paddingRight: 44, borderColor: errors.password && errors.password.trim() ? 'var(--accent-red)' : undefined }}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPass(!showPass)}
                          style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex' }}
                        >
                          {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                      {errors.password && errors.password.trim() && <span style={{ fontSize: 12, color: 'var(--accent-red)', marginTop: 4, display: 'block' }}>{errors.password}</span>}
                    </div>

                    <motion.button
                      type="submit"
                      disabled={loading}
                      whileHover={{ scale: loading ? 1 : 1.02 }}
                      whileTap={{ scale: loading ? 1 : 0.98 }}
                      className="btn btn-primary btn-xl btn-block"
                      style={{ marginTop: 4, gap: 8 }}
                    >
                      {loading
                        ? <><span className="spinner" /> {mode === 'login' ? 'Signing in...' : 'Creating account...'}</>
                        : <>{mode === 'login' ? 'Sign In' : 'Create Account'} <ArrowRight size={18} /></>
                      }
                    </motion.button>
                  </form>

                  <div style={{ textAlign: 'center', marginTop: 20 }}>
                    <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                      {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
                    </span>
                    <button
                      onClick={switchMode}
                      style={{ fontSize: 13, fontWeight: 700, color: 'var(--primary)', background: 'none', border: 'none', cursor: 'pointer' }}
                    >
                      {mode === 'login' ? 'Register now' : 'Sign in'}
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </PageMotion>
  );
}
