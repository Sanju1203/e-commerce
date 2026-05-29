import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingCart, Star, Eye, Zap } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';

export default function ProductCard({ product, view = 'grid' }) {
  const { dispatch: cartDispatch } = useCart();
  const { dispatch: wishDispatch, isWishlisted } = useWishlist();
  const { addToast } = useToast();
  const [addedAnim, setAddedAnim] = useState(false);
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    cartDispatch({ type: 'ADD', product });
    setAddedAnim(true);
    setTimeout(() => setAddedAnim(false), 600);
    addToast(`${product.name.slice(0, 30)}... added to cart!`, 'success');
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    wishDispatch({ type: 'TOGGLE', product });
    addToast(
      wishlisted ? 'Removed from wishlist' : 'Added to wishlist ❤️',
      wishlisted ? 'info' : 'success'
    );
  };

  if (view === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ boxShadow: 'var(--shadow-lg)' }}
        style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: 16, display: 'flex', gap: 16, position: 'relative' }}
      >
        <Link to={`/product/${product.id}`} style={{ display: 'contents' }}>
          <div style={{ width: 160, height: 160, flexShrink: 0, borderRadius: 'var(--radius-md)', overflow: 'hidden', background: 'var(--bg-muted)' }}>
            <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.06)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            />
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8, paddingRight: 40 }}>
            <div>
              <span style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>{product.brand}</span>
              <h3 style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-primary)', marginTop: 2 }}>{product.name}</h3>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ background: product.rating >= 4 ? 'var(--accent-green)' : 'var(--accent-orange)', color: 'white', padding: '2px 8px', borderRadius: 4, fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 3 }}>
                {product.rating} <Star size={11} fill="white" />
              </span>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>({product.reviews.toLocaleString()})</span>
            </div>
            <div className="price-block">
              <span className="price">₹{product.price.toLocaleString()}</span>
              <span className="price-original">₹{product.mrp.toLocaleString()}</span>
              <span className="price-discount">{product.discount}% off</span>
            </div>
            {product.freeDelivery && <span style={{ fontSize: 12, color: 'var(--accent-green)', fontWeight: 500 }}>✓ Free Delivery</span>}
            <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6 }}>{product.description.slice(0, 100)}...</p>
          </div>
        </Link>
        {/* Wishlist */}
        <motion.button
          onClick={handleWishlist}
          whileTap={{ scale: 0.85 }}
          style={{ position: 'absolute', top: 16, right: 16, background: 'white', border: '1.5px solid var(--border)', borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: 'var(--shadow-sm)' }}
        >
          <Heart size={16} fill={wishlisted ? '#ff3d00' : 'none'} color={wishlisted ? '#ff3d00' : 'var(--text-muted)'} />
        </motion.button>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, justifyContent: 'center' }}>
          <motion.button
            onClick={handleAddToCart}
            whileTap={{ scale: 0.95 }}
            animate={addedAnim ? { scale: [1, 1.15, 1] } : {}}
            className="btn btn-primary btn-sm"
          >
            <ShoppingCart size={14} /> Add to Cart
          </motion.button>
          <Link to={`/product/${product.id}`}>
            <button className="btn btn-outline btn-sm btn-block">View Details</button>
          </Link>
        </div>
      </motion.div>
    );
  }

  // Grid view (default)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, boxShadow: 'var(--shadow-lg)' }}
      transition={{ duration: 0.25 }}
      style={{ background: 'white', borderRadius: 'var(--radius-lg)', overflow: 'hidden', position: 'relative', cursor: 'pointer' }}
    >
      <Link to={`/product/${product.id}`} style={{ display: 'block' }}>
        {/* Image */}
        <div className="img-zoom-wrap" style={{ position: 'relative', aspectRatio: '1', background: 'var(--bg-muted)', overflow: 'hidden' }}>
          <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />

          {/* Tags */}
          <div style={{ position: 'absolute', top: 10, left: 10, display: 'flex', flexDirection: 'column', gap: 4 }}>
            {product.discount >= 30 && <span className="tag tag-sale">{product.discount}% OFF</span>}
            {product.isNew && <span className="tag tag-new">NEW</span>}
          </div>

          {/* Hover overlay with quick actions */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
          >
            <motion.button
              onClick={handleAddToCart}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              animate={addedAnim ? { scale: [1, 1.3, 1] } : {}}
              style={{ background: 'white', border: 'none', borderRadius: '50%', width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: 'var(--shadow-md)' }}
            >
              <ShoppingCart size={17} color="var(--primary)" />
            </motion.button>
            <Link to={`/product/${product.id}`} onClick={e => e.stopPropagation()}>
              <motion.div
                whileHover={{ scale: 1.1 }}
                style={{ background: 'white', borderRadius: '50%', width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-md)' }}
              >
                <Eye size={17} color="var(--text-secondary)" />
              </motion.div>
            </Link>
          </motion.div>
        </div>

        {/* Info */}
        <div style={{ padding: '12px 14px 14px' }}>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 4 }}>{product.brand}</div>
          <h3 style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-primary)', lineHeight: 1.4, marginBottom: 8, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
            {product.name}
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
            <span style={{ background: product.rating >= 4 ? 'var(--accent-green)' : 'var(--accent-orange)', color: 'white', padding: '1px 6px', borderRadius: 3, fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 2 }}>
              {product.rating} <Star size={9} fill="white" />
            </span>
            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>({product.reviews.toLocaleString()})</span>
          </div>
          <div className="price-block" style={{ marginBottom: 6 }}>
            <span style={{ fontSize: 16, fontWeight: 700 }}>₹{product.price.toLocaleString()}</span>
            <span className="price-original" style={{ fontSize: 12 }}>₹{product.mrp.toLocaleString()}</span>
            <span className="price-discount" style={{ fontSize: 12 }}>{product.discount}% off</span>
          </div>
          {product.freeDelivery && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <Zap size={11} color="var(--accent-green)" />
              <span style={{ fontSize: 11, color: 'var(--accent-green)', fontWeight: 500 }}>Free Delivery</span>
            </div>
          )}
        </div>
      </Link>

      {/* Wishlist button */}
      <motion.button
        onClick={handleWishlist}
        whileTap={{ scale: 0.8 }}
        animate={wishlisted ? { scale: [1, 1.3, 1] } : {}}
        style={{
          position: 'absolute', top: 10, right: 10,
          background: 'white', border: 'none', borderRadius: '50%',
          width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', boxShadow: 'var(--shadow-md)', zIndex: 2,
        }}
      >
        <Heart size={14} fill={wishlisted ? '#ff3d00' : 'none'} color={wishlisted ? '#ff3d00' : 'var(--text-muted)'} />
      </motion.button>

      {!product.inStock && (
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 'inherit' }}>
          <span style={{ fontWeight: 700, color: 'var(--accent-red)', fontSize: 16 }}>OUT OF STOCK</span>
        </div>
      )}
    </motion.div>
  );
}
