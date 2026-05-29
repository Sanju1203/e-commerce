import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, ShoppingCart, Heart, User, Menu, X, ChevronDown,
  Package, LogOut, Settings, MapPin, Bell, Zap,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import { CATEGORIES } from '../../data/products';
import { searchProducts } from '../../data/products';

export default function Header() {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);
  const { count } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const searchRef = useRef();

  useEffect(() => {
    setMobileMenuOpen(false);
    setUserDropdown(false);
  }, [location.pathname]);

  useEffect(() => {
    if (query.trim().length > 1) {
      const results = searchProducts(query).slice(0, 6);
      setSuggestions(results);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [query]);

  useEffect(() => {
    function handleClick(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (product) => {
    navigate(`/product/${product.id}`);
    setShowSuggestions(false);
    setQuery('');
  };

  return (
    <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 'var(--z-header)', background: 'var(--bg-header)' }}>
      {/* Top strip */}
      <div style={{ background: 'var(--bg-dark)', padding: '4px 0', display: 'flex', justifyContent: 'center' }}>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Zap size={12} style={{ color: '#ffe500' }} />
          <span>Free delivery on orders over ₹500 · Use code <strong style={{ color: '#ffe500' }}>SHOPZEN50</strong> for ₹50 off!</span>
        </div>
      </div>

      {/* Main header */}
      <div style={{ padding: '10px 0', background: 'var(--bg-header)' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {/* Logo */}
          <Link to="/" style={{ textDecoration: 'none', flexShrink: 0 }}>
            <motion.div whileHover={{ scale: 1.03 }} style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
              <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: 22, fontWeight: 800, color: 'white', letterSpacing: -0.5 }}>
                Shop<span style={{ color: '#ffe500' }}>Zen</span>
              </span>
              <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.7)', fontStyle: 'italic' }}>
                <MapPin size={8} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 2 }} />
                Deliver to India
              </span>
            </motion.div>
          </Link>

          {/* Search Bar */}
          <div ref={searchRef} style={{ flex: 1, position: 'relative', maxWidth: 680 }}>
            <form onSubmit={handleSearch}>
              <div style={{ display: 'flex', background: 'white', borderRadius: 4, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>
                <input
                  id="header-search"
                  type="text"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  onFocus={() => query.length > 1 && setShowSuggestions(true)}
                  placeholder="Search for products, brands and more"
                  style={{
                    flex: 1, padding: '10px 16px', border: 'none', outline: 'none',
                    fontSize: 14, color: 'var(--text-primary)', background: 'white',
                  }}
                />
                <motion.button
                  type="submit"
                  whileHover={{ background: '#1a5dc8' }}
                  whileTap={{ scale: 0.97 }}
                  style={{ background: 'var(--primary)', border: 'none', padding: '0 20px', cursor: 'pointer', color: 'white', display: 'flex', alignItems: 'center' }}
                >
                  <Search size={18} />
                </motion.button>
              </div>
            </form>

            {/* Search Suggestions */}
            <AnimatePresence>
              {showSuggestions && suggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scaleY: 0.95 }}
                  animate={{ opacity: 1, y: 0, scaleY: 1 }}
                  exit={{ opacity: 0, y: -8, scaleY: 0.95 }}
                  transition={{ duration: 0.18 }}
                  style={{
                    position: 'absolute', top: 'calc(100% + 4px)', left: 0, right: 0,
                    background: 'white', borderRadius: 4, boxShadow: 'var(--shadow-lg)',
                    zIndex: 10, overflow: 'hidden', transformOrigin: 'top',
                  }}
                >
                  {suggestions.map(product => (
                    <motion.button
                      key={product.id}
                      onClick={() => handleSuggestionClick(product)}
                      whileHover={{ background: '#f8f9fa' }}
                      style={{
                        width: '100%', padding: '10px 16px', display: 'flex',
                        alignItems: 'center', gap: 12, border: 'none', background: 'white',
                        cursor: 'pointer', textAlign: 'left',
                        borderBottom: '1px solid var(--border)',
                      }}
                    >
                      <img src={product.image} alt="" style={{ width: 36, height: 36, objectFit: 'cover', borderRadius: 4 }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{product.name}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>₹{product.price.toLocaleString()}</div>
                      </div>
                      <Search size={14} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                    </motion.button>
                  ))}
                  <button
                    onClick={handleSearch}
                    style={{ width: '100%', padding: '10px 16px', textAlign: 'center', color: 'var(--primary)', fontSize: 13, fontWeight: 600, background: 'var(--bg-muted)', border: 'none', cursor: 'pointer' }}
                  >
                    See all results for "{query}"
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Nav Actions */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
            {/* User */}
            <div style={{ position: 'relative' }}>
              <motion.button
                id="user-menu-btn"
                onClick={() => setUserDropdown(!userDropdown)}
                whileHover={{ background: 'rgba(255,255,255,0.12)' }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '6px 12px', borderRadius: 4, color: 'white', background: 'transparent', border: 'none', cursor: 'pointer', gap: 2 }}
              >
                <User size={18} />
                <span style={{ fontSize: 11, display: 'flex', alignItems: 'center', gap: 2 }}>
                  {user ? user.name.split(' ')[0] : 'Login'} <ChevronDown size={10} />
                </span>
              </motion.button>

              <AnimatePresence>
                {userDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.95 }}
                    transition={{ duration: 0.18 }}
                    style={{
                      position: 'absolute', top: 'calc(100% + 8px)', right: 0,
                      background: 'white', borderRadius: 8, boxShadow: 'var(--shadow-xl)',
                      minWidth: 200, zIndex: 20, overflow: 'hidden', transformOrigin: 'top right',
                    }}
                  >
                    {!user ? (
                      <div style={{ padding: 16 }}>
                        <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 12 }}>Welcome to ShopZen!</p>
                        <Link to="/login">
                          <button className="btn btn-primary btn-block btn-sm">Login / Register</button>
                        </Link>
                      </div>
                    ) : (
                      <div style={{ padding: '8px 0' }}>
                        <div style={{ padding: '8px 16px 12px', borderBottom: '1px solid var(--border)' }}>
                          <div style={{ fontWeight: 600, fontSize: 14 }}>{user.name}</div>
                          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{user.email}</div>
                        </div>
                        {[
                          { icon: Package, label: 'My Orders', to: '/profile' },
                          { icon: Heart, label: 'Wishlist', to: '/profile?tab=wishlist' },
                          { icon: Settings, label: 'Account Settings', to: '/profile?tab=settings' },
                        ].map(({ icon: Icon, label, to }) => (
                          <Link key={label} to={to}>
                            <motion.button
                              whileHover={{ background: 'var(--bg-muted)' }}
                              style={{ width: '100%', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 10, border: 'none', background: 'transparent', cursor: 'pointer', fontSize: 13, color: 'var(--text-secondary)' }}
                            >
                              <Icon size={15} /> {label}
                            </motion.button>
                          </Link>
                        ))}
                        <div style={{ borderTop: '1px solid var(--border)', marginTop: 4 }}>
                          <motion.button
                            onClick={logout}
                            whileHover={{ background: 'rgba(255,61,0,0.05)' }}
                            style={{ width: '100%', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 10, border: 'none', background: 'transparent', cursor: 'pointer', fontSize: 13, color: 'var(--accent-red)' }}
                          >
                            <LogOut size={15} /> Logout
                          </motion.button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Wishlist */}
            <Link to="/profile?tab=wishlist">
              <motion.div
                whileHover={{ background: 'rgba(255,255,255,0.12)' }}
                style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '6px 12px', borderRadius: 4, color: 'white', gap: 2, cursor: 'pointer' }}
              >
                <Heart size={18} />
                <span style={{ fontSize: 11 }}>Wishlist</span>
                {wishlistItems.length > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    style={{ position: 'absolute', top: 2, right: 8, background: 'var(--accent-red)', color: 'white', borderRadius: '50%', width: 16, height: 16, fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    {wishlistItems.length}
                  </motion.span>
                )}
              </motion.div>
            </Link>

            {/* Cart */}
            <Link to="/cart" id="cart-nav-btn">
              <motion.div
                whileHover={{ background: 'rgba(255,255,255,0.12)' }}
                style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '6px 12px', borderRadius: 4, color: 'white', gap: 2, cursor: 'pointer' }}
              >
                <ShoppingCart size={18} />
                <span style={{ fontSize: 11 }}>Cart</span>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    style={{ position: 'absolute', top: 2, right: 6, background: 'var(--accent-orange)', color: 'white', borderRadius: '50%', minWidth: 16, height: 16, fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 3px' }}
                  >
                    {count}
                  </motion.span>
                )}
              </motion.div>
            </Link>
          </nav>
        </div>

        {/* Category Nav */}
        <div style={{ background: 'rgba(255,255,255,0.08)', marginTop: 6 }}>
          <div className="container" style={{ display: 'flex', gap: 0, overflowX: 'auto', scrollbarWidth: 'none' }}>
            {CATEGORIES.map(cat => (
              <Link key={cat.id} to={`/products?category=${cat.id}`}>
                <motion.div
                  whileHover={{ background: 'rgba(255,255,255,0.15)' }}
                  style={{
                    padding: '7px 14px', color: 'rgba(255,255,255,0.92)', fontSize: 13,
                    fontWeight: 500, whiteSpace: 'nowrap', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: 5,
                    borderRadius: 4, transition: 'background 0.2s',
                  }}
                >
                  <span style={{ fontSize: 14 }}>{cat.icon}</span> {cat.name}
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
