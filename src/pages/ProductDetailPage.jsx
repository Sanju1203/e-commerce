import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Heart, Star, Truck, Shield, RefreshCw, ChevronRight, Minus, Plus, Zap, Store, Check } from 'lucide-react';
import { getProductById, PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import ProductCard from '../components/product/ProductCard';

const PageMotion = ({ children }) => (
  <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
    {children}
  </motion.div>
);

const MOCK_REVIEWS = [
  { id: 1, user: 'Rahul M.', rating: 5, title: 'Absolutely brilliant!', body: 'This product exceeded all my expectations. Build quality is top notch and performance is stellar.', date: '24 May 2025', helpful: 42 },
  { id: 2, user: 'Priya S.', rating: 4, title: 'Great value for money', body: 'Really happy with this purchase. Delivery was fast, packaging was good. Minor issue with the manual.', date: '18 May 2025', helpful: 28 },
  { id: 3, user: 'Amit K.', rating: 5, title: 'Highly recommend', body: 'Been using for 2 months now and zero issues. The quality speaks for itself.', date: '10 May 2025', helpful: 19 },
];

function StarBar({ rating, count }) {
  const bars = [
    { star: 5, pct: 52 }, { star: 4, pct: 27 }, { star: 3, pct: 12 },
    { star: 2, pct: 6 }, { star: 1, pct: 3 },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 200 }}>
      {bars.map(({ star, pct }) => (
        <div key={star} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 12, color: 'var(--text-muted)', minWidth: 14 }}>{star}</span>
          <Star size={11} fill="var(--accent-orange)" color="var(--accent-orange)" />
          <div style={{ flex: 1, height: 6, background: 'var(--border)', borderRadius: 3, overflow: 'hidden' }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ delay: star * 0.05, duration: 0.6, ease: 'easeOut' }}
              style={{ height: '100%', background: 'var(--accent-orange)', borderRadius: 3 }}
            />
          </div>
          <span style={{ fontSize: 11, color: 'var(--text-muted)', minWidth: 26 }}>{pct}%</span>
        </div>
      ))}
    </div>
  );
}

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = getProductById(id);
  const navigate = useNavigate();
  const { dispatch: cartDispatch } = useCart();
  const { dispatch: wishDispatch, isWishlisted } = useWishlist();
  const { addToast } = useToast();

  const [selectedImg, setSelectedImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [addedToCart, setAddedToCart] = useState(false);
  const wishlisted = product ? isWishlisted(product.id) : false;

  const related = product
    ? PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 5)
    : [];

  if (!product) {
    return (
      <PageMotion>
        <div className="container" style={{ padding: '60px 16px', textAlign: 'center' }}>
          <div style={{ fontSize: 64 }}>😕</div>
          <h2 style={{ marginTop: 16, marginBottom: 8 }}>Product not found</h2>
          <Link to="/products"><button className="btn btn-primary">Browse Products</button></Link>
        </div>
      </PageMotion>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) cartDispatch({ type: 'ADD', product });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
    addToast(`${product.name.slice(0, 30)}... added to cart!`, 'success');
  };

  const handleBuyNow = () => {
    cartDispatch({ type: 'ADD', product });
    navigate('/cart');
  };

  const handleWishlist = () => {
    wishDispatch({ type: 'TOGGLE', product });
    addToast(wishlisted ? 'Removed from wishlist' : 'Added to wishlist ❤️', wishlisted ? 'info' : 'success');
  };

  const imgs = product.images || [product.image];
  const savings = (product.mrp - product.price) * qty;

  return (
    <PageMotion>
      <div className="container" style={{ padding: '24px 16px' }}>
        {/* Breadcrumb */}
        <div className="breadcrumb" style={{ marginBottom: 16 }}>
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <Link to={`/products?category=${product.category}`}>{product.category}</Link>
          <ChevronRight size={14} />
          <span style={{ color: 'var(--text-primary)' }}>{product.name.slice(0, 40)}</span>
        </div>

        {/* Main product area */}
        <div style={{ display: 'grid', gridTemplateColumns: '480px 1fr', gap: 24, marginBottom: 32 }}>
          {/* Gallery */}
          <div style={{ position: 'sticky', top: 110, height: 'fit-content' }}>
            <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', overflow: 'hidden', marginBottom: 12 }}>
              <div style={{ position: 'relative', aspectRatio: '1', background: 'var(--bg-muted)', overflow: 'hidden' }}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedImg}
                    src={imgs[selectedImg]}
                    alt={product.name}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </AnimatePresence>
                {product.discount >= 20 && (
                  <div style={{ position: 'absolute', top: 16, left: 16, background: 'var(--accent-red)', color: 'white', padding: '4px 10px', borderRadius: 4, fontSize: 13, fontWeight: 700 }}>
                    {product.discount}% OFF
                  </div>
                )}
              </div>
              {/* Thumbnails */}
              <div style={{ display: 'flex', gap: 8, padding: '12px 16px', overflowX: 'auto' }}>
                {imgs.map((img, i) => (
                  <motion.div
                    key={i}
                    onClick={() => setSelectedImg(i)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{ width: 64, height: 64, flexShrink: 0, borderRadius: 8, overflow: 'hidden', cursor: 'pointer', border: `2px solid ${selectedImg === i ? 'var(--primary)' : 'var(--border)'}`, transition: 'border-color 0.2s' }}
                  >
                    <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: 12 }}>
              <motion.button
                onClick={handleAddToCart}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                animate={addedToCart ? { scale: [1, 1.06, 1] } : {}}
                className="btn btn-accent btn-xl"
                style={{ flex: 1, gap: 8 }}
              >
                {addedToCart
                  ? <><Check size={20} /> Added!</>
                  : <><ShoppingCart size={20} /> Add to Cart</>
                }
              </motion.button>
              <motion.button
                onClick={handleBuyNow}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn btn-primary btn-xl"
                style={{ flex: 1 }}
              >
                <Zap size={20} /> Buy Now
              </motion.button>
            </div>
            <motion.button
              onClick={handleWishlist}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.97 }}
              style={{ width: '100%', marginTop: 10, padding: '11px', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-md)', background: wishlisted ? 'rgba(255,61,0,0.06)' : 'white', color: wishlisted ? 'var(--accent-red)' : 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontFamily: 'inherit', fontSize: 14, fontWeight: 600, transition: 'all 0.2s' }}
            >
              <Heart size={18} fill={wishlisted ? 'var(--accent-red)' : 'none'} />
              {wishlisted ? 'Wishlisted ❤️' : 'Add to Wishlist'}
            </motion.button>
          </div>

          {/* Product Info */}
          <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', padding: 28 }}>
            <div style={{ marginBottom: 4, fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.5 }}>
              {product.brand}
            </div>
            <h1 style={{ fontFamily: 'Poppins', fontSize: 22, fontWeight: 700, lineHeight: 1.35, marginBottom: 14 }}>
              {product.name}
            </h1>

            {/* Rating */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, paddingBottom: 20, borderBottom: '1px solid var(--border)' }}>
              <span style={{ background: product.rating >= 4 ? 'var(--accent-green)' : 'var(--accent-orange)', color: 'white', padding: '4px 10px', borderRadius: 4, fontSize: 14, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
                {product.rating} <Star size={13} fill="white" />
              </span>
              <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>{product.reviews.toLocaleString()} Ratings & Reviews</span>
              <span style={{ color: 'var(--border)' }}>|</span>
              <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>Seller: <strong style={{ color: 'var(--primary)' }}>{product.seller}</strong></span>
            </div>

            {/* Price */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, flexWrap: 'wrap', marginBottom: 8 }}>
                <span style={{ fontFamily: 'Poppins', fontSize: 32, fontWeight: 800, color: 'var(--text-primary)' }}>
                  ₹{product.price.toLocaleString()}
                </span>
                <span style={{ fontSize: 18, color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                  ₹{product.mrp.toLocaleString()}
                </span>
                <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--accent-green)' }}>
                  {product.discount}% off
                </span>
              </div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(38,165,65,0.1)', padding: '4px 12px', borderRadius: 4 }}>
                <span style={{ fontSize: 13, color: 'var(--accent-green)', fontWeight: 600 }}>
                  ✓ You save ₹{(product.mrp - product.price).toLocaleString()}!
                </span>
              </div>
            </div>

            {/* Quantity */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 10 }}>QUANTITY</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div className="qty-control">
                  <button className="qty-btn" onClick={() => setQty(q => Math.max(1, q - 1))} style={{ padding: '0 12px', height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)', fontSize: 20 }}>
                    <Minus size={16} />
                  </button>
                  <span className="qty-display" style={{ padding: '0 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderLeft: '1px solid var(--border)', borderRight: '1px solid var(--border)', minWidth: 48, fontWeight: 700 }}>
                    {qty}
                  </span>
                  <button className="qty-btn" onClick={() => setQty(q => Math.min(10, q + 1))} style={{ padding: '0 12px', height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)', fontSize: 20 }}>
                    <Plus size={16} />
                  </button>
                </div>
                {qty > 1 && (
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    style={{ fontSize: 13, color: 'var(--accent-green)', fontWeight: 600 }}
                  >
                    Total: ₹{(product.price * qty).toLocaleString()} (save ₹{savings.toLocaleString()})
                  </motion.span>
                )}
              </div>
            </div>

            {/* Delivery info */}
            <div style={{ background: 'var(--bg-muted)', borderRadius: 'var(--radius-md)', padding: 16, marginBottom: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { icon: Truck, text: product.freeDelivery ? 'Free Delivery by Tomorrow' : '₹49 Delivery — Arrives in 2-3 days', color: 'var(--accent-green)' },
                { icon: RefreshCw, text: '7 Days Replacement Guarantee', color: 'var(--primary)' },
                { icon: Shield, text: '1 Year Manufacturer Warranty', color: 'var(--accent-orange)' },
                { icon: Store, text: `Sold by: ${product.seller}`, color: 'var(--text-muted)' },
              ].map(({ icon: Icon, text, color }) => (
                <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Icon size={15} color={color} style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{text}</span>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div>
              <div style={{ display: 'flex', gap: 0, borderBottom: '2px solid var(--border)', marginBottom: 20 }}>
                {['description', 'highlights', 'reviews'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    style={{
                      padding: '10px 20px', background: 'none', border: 'none', cursor: 'pointer',
                      fontSize: 14, fontWeight: 600, textTransform: 'capitalize',
                      color: activeTab === tab ? 'var(--primary)' : 'var(--text-muted)',
                      borderBottom: `2px solid ${activeTab === tab ? 'var(--primary)' : 'transparent'}`,
                      marginBottom: -2, transition: 'all 0.2s',
                    }}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  {activeTab === 'description' && (
                    <p style={{ fontSize: 14, lineHeight: 1.8, color: 'var(--text-secondary)' }}>{product.description}</p>
                  )}
                  {activeTab === 'highlights' && (
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {(Array.isArray(product.highlights) ? product.highlights.filter(h => typeof h === 'string') : []).map((h, i) => (
                        <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'var(--text-secondary)' }}>
                          <Check size={15} color="var(--accent-green)" style={{ flexShrink: 0 }} />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                  {activeTab === 'reviews' && (
                    <div>
                      <div style={{ display: 'flex', gap: 32, marginBottom: 24, paddingBottom: 24, borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}>
                        <div style={{ textAlign: 'center' }}>
                          <div style={{ fontFamily: 'Poppins', fontSize: 52, fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>{product.rating}</div>
                          <div style={{ display: 'flex', justifyContent: 'center', gap: 2, margin: '6px 0' }}>
                            {[1,2,3,4,5].map(s => <Star key={s} size={16} fill={s <= Math.round(product.rating) ? 'var(--accent-orange)' : 'var(--border)'} color={s <= Math.round(product.rating) ? 'var(--accent-orange)' : 'var(--border)'} />)}
                          </div>
                          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{product.reviews.toLocaleString()} reviews</div>
                        </div>
                        <StarBar rating={product.rating} count={product.reviews} />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                        {MOCK_REVIEWS.map(review => (
                          <motion.div
                            key={review.id}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            style={{ padding: 16, background: 'var(--bg-muted)', borderRadius: 'var(--radius-md)' }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                              <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
                                {review.user.slice(0, 2)}
                              </div>
                              <div>
                                <div style={{ fontSize: 14, fontWeight: 600 }}>{review.user}</div>
                                <div style={{ display: 'flex', gap: 2 }}>
                                  {[1,2,3,4,5].map(s => <Star key={s} size={12} fill={s <= review.rating ? 'var(--accent-orange)' : 'var(--border)'} color={s <= review.rating ? 'var(--accent-orange)' : 'var(--border)'} />)}
                                </div>
                              </div>
                              <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--text-muted)' }}>{review.date}</span>
                            </div>
                            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{review.title}</div>
                            <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{review.body}</p>
                            <div style={{ marginTop: 8, fontSize: 12, color: 'var(--text-muted)' }}>{review.helpful} people found this helpful</div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', padding: 24 }}>
            <h2 style={{ fontFamily: 'Poppins', fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Similar Products</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16 }}>
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </PageMotion>
  );
}
