import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Trash2, Plus, Minus, Tag, ArrowRight, ShoppingBag, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useState } from 'react';

const PageMotion = ({ children }) => (
  <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
    {children}
  </motion.div>
);

const COUPONS = { SHOPZEN50: 50, SAVE100: 100, FIRST200: 200 };

export default function CartPage() {
  const { items, total, savings, count, dispatch } = useCart();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');

  const delivery = total > 500 || total === 0 ? 0 : 49;
  const discount = appliedCoupon ? COUPONS[appliedCoupon] : 0;
  const finalTotal = total + delivery - discount;

  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (COUPONS[code]) {
      setAppliedCoupon(code);
      setCouponError('');
      addToast(`Coupon "${code}" applied! You save ₹${COUPONS[code]}`, 'success');
    } else {
      setCouponError('Invalid coupon code. Try SHOPZEN50, SAVE100, or FIRST200');
      setAppliedCoupon(null);
    }
  };

  if (items.length === 0) {
    return (
      <PageMotion>
        <div className="container" style={{ padding: '60px 16px' }}>
          <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', padding: '60px 24px', textAlign: 'center', maxWidth: 480, margin: '0 auto' }}>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            >
              <ShoppingCart size={80} color="var(--border)" style={{ margin: '0 auto 24px' }} />
            </motion.div>
            <h2 style={{ fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Your cart is empty</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 28, fontSize: 15 }}>Looks like you haven't added anything yet. Start exploring!</p>
            <Link to="/products">
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="btn btn-primary btn-lg">
                <ShoppingBag size={18} /> Start Shopping
              </motion.button>
            </Link>
          </div>
        </div>
      </PageMotion>
    );
  }

  return (
    <PageMotion>
      <div className="container" style={{ padding: '24px 16px' }}>
        {/* Breadcrumb */}
        <div className="breadcrumb" style={{ marginBottom: 16 }}>
          <Link to="/">Home</Link> <ChevronRight size={14} />
          <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Shopping Cart</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 20, alignItems: 'start' }}>
          {/* Cart Items */}
          <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <ShoppingCart size={18} color="var(--primary)" />
              <h2 style={{ fontFamily: 'Poppins', fontSize: 18, fontWeight: 700 }}>My Cart ({count} items)</h2>
            </div>

            <AnimatePresence>
              {items.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  style={{ borderBottom: i < items.length - 1 ? '1px solid var(--border)' : 'none' }}
                >
                  <div style={{ padding: '20px', display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                    <Link to={`/product/${item.id}`}>
                      <motion.div
                        whileHover={{ scale: 1.04 }}
                        style={{ width: 100, height: 100, borderRadius: 'var(--radius-md)', overflow: 'hidden', flexShrink: 0, background: 'var(--bg-muted)', cursor: 'pointer' }}
                      >
                        <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </motion.div>
                    </Link>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 2 }}>{item.brand}</div>
                      <Link to={`/product/${item.id}`}>
                        <h3 style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.4, marginBottom: 8, color: 'var(--text-primary)' }}>{item.name}</h3>
                      </Link>
                      <div className="price-block" style={{ marginBottom: 12 }}>
                        <span style={{ fontSize: 18, fontWeight: 700 }}>₹{item.price.toLocaleString()}</span>
                        <span className="price-original" style={{ fontSize: 13 }}>₹{item.mrp.toLocaleString()}</span>
                        <span className="price-discount" style={{ fontSize: 13 }}>{item.discount}% off</span>
                      </div>
                      {item.freeDelivery && <span style={{ fontSize: 12, color: 'var(--accent-green)', fontWeight: 500 }}>✓ Free Delivery</span>}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 12, flexShrink: 0 }}>
                      {/* Qty control */}
                      <div style={{ display: 'flex', alignItems: 'center', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                        <motion.button
                          whileTap={{ scale: 0.85 }}
                          onClick={() => dispatch({ type: 'UPDATE_QTY', id: item.id, qty: item.qty - 1 })}
                          style={{ width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)' }}
                        >
                          <Minus size={14} />
                        </motion.button>
                        <span style={{ width: 36, textAlign: 'center', fontWeight: 700, fontSize: 15, borderLeft: '1px solid var(--border)', borderRight: '1px solid var(--border)', lineHeight: '34px' }}>
                          {item.qty}
                        </span>
                        <motion.button
                          whileTap={{ scale: 0.85 }}
                          onClick={() => dispatch({ type: 'UPDATE_QTY', id: item.id, qty: item.qty + 1 })}
                          style={{ width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)' }}
                        >
                          <Plus size={14} />
                        </motion.button>
                      </div>

                      <motion.button
                        onClick={() => {
                          dispatch({ type: 'REMOVE', id: item.id });
                          addToast('Item removed from cart', 'info');
                        }}
                        whileHover={{ scale: 1.08, color: 'var(--accent-red)' }}
                        whileTap={{ scale: 0.9 }}
                        style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 500 }}
                      >
                        <Trash2 size={14} /> Remove
                      </motion.button>

                      <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-primary)' }}>
                        ₹{(item.price * item.qty).toLocaleString()}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Coupon */}
            <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border)', background: 'var(--bg-muted)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <Tag size={16} color="var(--primary)" />
                <span style={{ fontSize: 14, fontWeight: 600 }}>Apply Coupon</span>
                {appliedCoupon && (
                  <span style={{ background: 'var(--accent-green)', color: 'white', padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 700 }}>
                    APPLIED ✓
                  </span>
                )}
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  value={couponInput}
                  onChange={e => { setCouponInput(e.target.value); setCouponError(''); }}
                  onKeyDown={e => e.key === 'Enter' && applyCoupon()}
                  placeholder="Enter coupon code"
                  className="input"
                  style={{ flex: 1, textTransform: 'uppercase' }}
                />
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={applyCoupon}
                  className="btn btn-outline"
                >
                  Apply
                </motion.button>
              </div>
              {couponError && <p style={{ fontSize: 12, color: 'var(--accent-red)', marginTop: 6 }}>{couponError}</p>}
              {!couponError && <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6 }}>Try: SHOPZEN50, SAVE100, FIRST200</p>}
            </div>
          </div>

          {/* Price Summary */}
          <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', overflow: 'hidden', position: 'sticky', top: 110 }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
              <h2 style={{ fontFamily: 'Poppins', fontSize: 14, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, color: 'var(--text-muted)' }}>
                Price Details
              </h2>
            </div>
            <div style={{ padding: 20 }}>
              {[
                { label: `Price (${count} items)`, value: `₹${total.toLocaleString()}` },
                { label: 'Discount', value: `-₹${savings.toLocaleString()}`, color: 'var(--accent-green)' },
                { label: 'Delivery Charges', value: delivery === 0 ? 'FREE' : `₹${delivery}`, color: delivery === 0 ? 'var(--accent-green)' : undefined },
                ...(appliedCoupon ? [{ label: `Coupon (${appliedCoupon})`, value: `-₹${discount}`, color: 'var(--accent-green)' }] : []),
              ].map(({ label, value, color }) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14, fontSize: 14 }}>
                  <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
                  <span style={{ fontWeight: 600, color: color || 'var(--text-primary)' }}>{value}</span>
                </div>
              ))}
              <div style={{ height: 1, background: 'var(--border)', margin: '4px 0 16px' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                <span style={{ fontFamily: 'Poppins', fontSize: 16, fontWeight: 700 }}>Total Amount</span>
                <span style={{ fontFamily: 'Poppins', fontSize: 18, fontWeight: 800 }}>₹{finalTotal.toLocaleString()}</span>
              </div>

              {savings + discount > 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{ background: 'rgba(38,165,65,0.1)', border: '1px solid rgba(38,165,65,0.2)', borderRadius: 'var(--radius-md)', padding: '10px 14px', marginBottom: 16, textAlign: 'center' }}
                >
                  <span style={{ fontSize: 14, color: 'var(--accent-green)', fontWeight: 600 }}>
                    🎉 You're saving ₹{(savings + discount).toLocaleString()} on this order!
                  </span>
                </motion.div>
              )}

              <motion.button
                onClick={() => navigate('/checkout')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn btn-primary btn-xl btn-block"
                style={{ gap: 8 }}
              >
                Proceed to Checkout <ArrowRight size={18} />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </PageMotion>
  );
}
