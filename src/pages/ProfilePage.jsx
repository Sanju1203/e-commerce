import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Package, Heart, Settings, LogOut, ShoppingBag, ChevronRight, MapPin, Edit2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import ProductCard from '../components/product/ProductCard';

const PageMotion = ({ children }) => (
  <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
    {children}
  </motion.div>
);

const MOCK_ORDERS = [
  { id: 'SZ00123456', date: '24 May 2025', items: 3, total: 4299, status: 'Delivered', color: '#26a541' },
  { id: 'SZ00098712', date: '10 May 2025', items: 1, total: 12999, status: 'Shipped', color: '#2874f0' },
  { id: 'SZ00067890', date: '28 Apr 2025', items: 2, total: 1598, status: 'Delivered', color: '#26a541' },
  { id: 'SZ00054321', date: '15 Apr 2025', items: 1, total: 699, status: 'Cancelled', color: '#ff3d00' },
];

const TABS = [
  { id: 'orders', label: 'My Orders', icon: Package },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'settings', label: 'Account', icon: Settings },
];

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const { items: wishlistItems, dispatch: wishDispatch } = useWishlist();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders');

  if (!user) {
    return (
      <PageMotion>
        <div className="container" style={{ padding: '60px 16px', textAlign: 'center' }}>
          <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', padding: '60px 24px', maxWidth: 440, margin: '0 auto' }}>
            <User size={64} color="var(--border)" style={{ margin: '0 auto 20px' }} />
            <h2 style={{ fontFamily: 'Poppins', fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Sign in to view your profile</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>Access orders, wishlist and account settings</p>
            <Link to="/login"><button className="btn btn-primary btn-lg">Login / Register</button></Link>
          </div>
        </div>
      </PageMotion>
    );
  }

  const handleLogout = () => {
    logout();
    addToast('You have been logged out', 'info');
    navigate('/');
  };

  return (
    <PageMotion>
      <div className="container" style={{ padding: '24px 16px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 20, alignItems: 'start' }}>
          {/* Sidebar */}
          <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', overflow: 'hidden', position: 'sticky', top: 110 }}>
            {/* User info */}
            <div style={{ background: 'linear-gradient(135deg, #2874f0, #1a5dc8)', padding: 24, color: 'white' }}>
              <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 700, marginBottom: 12 }}>
                {user.avatar}
              </div>
              <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 2 }}>{user.name}</div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>{user.email}</div>
            </div>

            {/* Nav */}
            <div style={{ padding: '8px 0' }}>
              {TABS.map(({ id, label, icon: Icon }) => (
                <motion.button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  whileHover={{ background: 'var(--bg-muted)' }}
                  style={{
                    width: '100%', padding: '13px 20px', display: 'flex', alignItems: 'center', gap: 12,
                    border: 'none', background: activeTab === id ? 'var(--primary-ghost)' : 'transparent',
                    cursor: 'pointer', fontSize: 14, fontWeight: activeTab === id ? 700 : 500,
                    color: activeTab === id ? 'var(--primary)' : 'var(--text-secondary)',
                    borderLeft: `3px solid ${activeTab === id ? 'var(--primary)' : 'transparent'}`,
                    transition: 'all 0.2s', textAlign: 'left',
                  }}
                >
                  <Icon size={18} /> {label}
                  <ChevronRight size={14} style={{ marginLeft: 'auto' }} />
                </motion.button>
              ))}
              <div style={{ height: 1, background: 'var(--border)', margin: '8px 0' }} />
              <motion.button
                onClick={handleLogout}
                whileHover={{ background: 'rgba(255,61,0,0.05)' }}
                style={{ width: '100%', padding: '13px 20px', display: 'flex', alignItems: 'center', gap: 12, border: 'none', background: 'transparent', cursor: 'pointer', fontSize: 14, fontWeight: 500, color: 'var(--accent-red)', textAlign: 'left' }}
              >
                <LogOut size={18} /> Logout
              </motion.button>
            </div>
          </div>

          {/* Main content */}
          <div>
            <AnimatePresence mode="wait">
              {activeTab === 'orders' && (
                <motion.div key="orders" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
                  <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }}>
                    <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Package size={18} color="var(--primary)" />
                      <h2 style={{ fontFamily: 'Poppins', fontSize: 18, fontWeight: 700 }}>My Orders</h2>
                    </div>
                    {MOCK_ORDERS.map((order, i) => (
                      <motion.div
                        key={order.id}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.07 }}
                        whileHover={{ background: 'var(--bg-muted)' }}
                        style={{ padding: '18px 20px', borderBottom: i < MOCK_ORDERS.length - 1 ? '1px solid var(--border)' : 'none', cursor: 'pointer', transition: 'background 0.2s' }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                          <div>
                            <div style={{ fontFamily: 'Poppins', fontSize: 14, fontWeight: 700 }}>Order #{order.id}</div>
                            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>Placed on {order.date} · {order.items} item{order.items > 1 ? 's' : ''}</div>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: 16, fontWeight: 700 }}>₹{order.total.toLocaleString()}</div>
                            <span style={{ background: `${order.color}18`, color: order.color, padding: '3px 10px', borderRadius: 'var(--radius-full)', fontSize: 12, fontWeight: 700 }}>
                              {order.status}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                    <div style={{ padding: '16px 20px', background: 'var(--bg-muted)', textAlign: 'center' }}>
                      <Link to="/products">
                        <button className="btn btn-outline btn-sm" style={{ gap: 6 }}>
                          <ShoppingBag size={14} /> Continue Shopping
                        </button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'wishlist' && (
                <motion.div key="wishlist" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
                  <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', padding: '20px', marginBottom: 16 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                      <Heart size={18} color="var(--accent-red)" />
                      <h2 style={{ fontFamily: 'Poppins', fontSize: 18, fontWeight: 700 }}>My Wishlist ({wishlistItems.length})</h2>
                    </div>
                    {wishlistItems.length === 0 ? (
                      <div style={{ textAlign: 'center', padding: '40px 24px' }}>
                        <Heart size={64} color="var(--border)" style={{ margin: '0 auto 16px' }} />
                        <h3 style={{ marginBottom: 8 }}>Your wishlist is empty</h3>
                        <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>Browse products and add your favorites!</p>
                        <Link to="/products"><button className="btn btn-primary">Explore Products</button></Link>
                      </div>
                    ) : (
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
                        {wishlistItems.map(p => <ProductCard key={p.id} product={p} />)}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {activeTab === 'settings' && (
                <motion.div key="settings" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
                  <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }}>
                    <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
                      <h2 style={{ fontFamily: 'Poppins', fontSize: 18, fontWeight: 700 }}>Account Settings</h2>
                    </div>
                    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
                      {/* Profile section */}
                      <div>
                        <h4 style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, color: 'var(--text-muted)', marginBottom: 14 }}>Personal Info</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                          {[
                            { label: 'Full Name', value: user.name, icon: User },
                            { label: 'Email', value: user.email, icon: User },
                          ].map(({ label, value, icon: Icon }) => (
                            <div key={label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', background: 'var(--bg-muted)', borderRadius: 'var(--radius-md)' }}>
                              <div>
                                <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 2 }}>{label}</div>
                                <div style={{ fontSize: 15, fontWeight: 500 }}>{value}</div>
                              </div>
                              <button className="btn btn-ghost btn-sm" style={{ color: 'var(--primary)', gap: 4 }}>
                                <Edit2 size={13} /> Edit
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Addresses */}
                      <div>
                        <h4 style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, color: 'var(--text-muted)', marginBottom: 14 }}>Saved Addresses</h4>
                        <div style={{ padding: '14px 16px', border: '1.5px dashed var(--border)', borderRadius: 'var(--radius-md)', textAlign: 'center', cursor: 'pointer', color: 'var(--primary)', fontSize: 14, fontWeight: 600 }}
                          onMouseEnter={e => e.currentTarget.style.background = 'var(--primary-ghost)'}
                          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                        >
                          <MapPin size={16} style={{ display: 'inline', marginRight: 6 }} />
                          + Add New Address
                        </div>
                      </div>

                      {/* Logout */}
                      <button onClick={handleLogout} className="btn btn-outline" style={{ alignSelf: 'flex-start', color: 'var(--accent-red)', borderColor: 'var(--accent-red)', gap: 6 }}>
                        <LogOut size={16} /> Logout of ShopZen
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </PageMotion>
  );
}
