import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight, Clock, Zap, Star, TrendingUp, Gift } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import { HERO_BANNERS, CATEGORIES, FLASH_SALE_PRODUCTS, FEATURED_PRODUCTS, NEW_ARRIVALS, PRODUCTS } from '../data/products';

// ── Page transition wrapper ──
const PageMotion = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -16 }}
    transition={{ duration: 0.3 }}
  >
    {children}
  </motion.div>
);

// ── Countdown Timer ──
function CountdownTimer({ endTime }) {
  const [time, setTime] = useState({ h: 0, m: 0, s: 0 });

  useEffect(() => {
    const calc = () => {
      const diff = Math.max(0, endTime - Date.now());
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setTime({ h, m, s });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [endTime]);

  const pad = n => String(n).padStart(2, '0');

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
      {[pad(time.h), pad(time.m), pad(time.s)].map((val, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <motion.div
            key={val}
            initial={{ rotateX: -90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            transition={{ duration: 0.2 }}
            style={{ background: 'var(--bg-dark)', color: 'white', borderRadius: 6, padding: '4px 8px', fontSize: 18, fontWeight: 800, fontFamily: 'Poppins, sans-serif', minWidth: 40, textAlign: 'center' }}
          >
            {val}
          </motion.div>
          {i < 2 && <span style={{ fontWeight: 800, fontSize: 18, color: 'var(--bg-dark)' }}>:</span>}
        </div>
      ))}
    </div>
  );
}

// ── Hero Carousel ──
function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const timerRef = useRef();
  const navigate = useNavigate();

  const go = (idx) => {
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
  };

  const next = () => go((current + 1) % HERO_BANNERS.length);
  const prev = () => go((current - 1 + HERO_BANNERS.length) % HERO_BANNERS.length);

  useEffect(() => {
    timerRef.current = setInterval(next, 5000);
    return () => clearInterval(timerRef.current);
  }, [current]);

  const banner = HERO_BANNERS[current];

  return (
    <div style={{ position: 'relative', height: 420, overflow: 'hidden', borderRadius: 'var(--radius-xl)', margin: '0 0 24px' }}>
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          variants={{
            enter: d => ({ x: d > 0 ? '100%' : '-100%', opacity: 0 }),
            center: { x: 0, opacity: 1 },
            exit: d => ({ x: d > 0 ? '-100%' : '100%', opacity: 0 }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{
            position: 'absolute', inset: 0,
            background: banner.gradient,
            display: 'grid', gridTemplateColumns: '1fr 1fr',
            alignItems: 'center', padding: '0 60px',
          }}
        >
          {/* Text side */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              style={{ display: 'inline-block', background: 'rgba(255,255,255,0.15)', color: 'white', padding: '4px 14px', borderRadius: 'var(--radius-full)', fontSize: 12, fontWeight: 700, letterSpacing: 1, marginBottom: 16, backdropFilter: 'blur(8px)' }}
            >
              {banner.tag}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              style={{ fontFamily: 'Poppins, sans-serif', fontSize: 48, fontWeight: 900, color: 'white', lineHeight: 1.1, marginBottom: 12 }}
            >
              {banner.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              style={{ fontSize: 18, color: 'rgba(255,255,255,0.85)', marginBottom: 28 }}
            >
              {banner.subtitle}
            </motion.p>
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, type: 'spring', stiffness: 300 }}
              whileHover={{ scale: 1.05, boxShadow: '0 8px 24px rgba(0,0,0,0.3)' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate(banner.link)}
              style={{ background: 'white', color: banner.accent, border: 'none', padding: '13px 32px', borderRadius: 6, fontFamily: 'Poppins', fontSize: 15, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}
            >
              {banner.cta} <ArrowRight size={17} />
            </motion.button>
          </div>

          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            style={{ display: 'flex', justifyContent: 'flex-end', height: '100%', alignItems: 'center' }}
          >
            <div style={{ width: 340, height: 340, borderRadius: '50%', overflow: 'hidden', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(4px)', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
              <img src={banner.image} alt={banner.title} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }} />
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Nav Arrows */}
      {[{ fn: prev, icon: ChevronLeft, side: 'left' }, { fn: next, icon: ChevronRight, side: 'right' }].map(({ fn, icon: Icon, side }) => (
        <motion.button
          key={side}
          onClick={fn}
          whileHover={{ scale: 1.1, background: 'rgba(255,255,255,0.95)' }}
          whileTap={{ scale: 0.9 }}
          style={{ position: 'absolute', top: '50%', [side]: 16, transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.8)', border: 'none', borderRadius: '50%', width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 2, backdropFilter: 'blur(8px)', boxShadow: 'var(--shadow-md)' }}
        >
          <Icon size={20} color="var(--text-primary)" />
        </motion.button>
      ))}

      {/* Dots */}
      <div style={{ position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 6 }}>
        {HERO_BANNERS.map((_, i) => (
          <motion.button
            key={i}
            onClick={() => go(i)}
            animate={{ width: i === current ? 24 : 8, background: i === current ? 'white' : 'rgba(255,255,255,0.4)' }}
            transition={{ duration: 0.3 }}
            style={{ height: 8, borderRadius: 4, border: 'none', cursor: 'pointer' }}
          />
        ))}
      </div>
    </div>
  );
}

// ── Category Grid ──
function CategoryGrid() {
  return (
    <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', padding: 24, marginBottom: 24 }}>
      <h2 style={{ fontFamily: 'Poppins', fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Shop by Category</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 12 }}>
        {CATEGORIES.map((cat, i) => (
          <Link key={cat.id} to={`/products?category=${cat.id}`}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, cursor: 'pointer' }}
            >
              <motion.div
                whileHover={{ scale: 1.1, boxShadow: `0 8px 24px ${cat.color}40` }}
                style={{ width: 72, height: 72, borderRadius: '50%', background: `${cat.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, border: `2px solid ${cat.color}30`, transition: 'box-shadow 0.3s' }}
              >
                {cat.icon}
              </motion.div>
              <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)', textAlign: 'center', lineHeight: 1.3 }}>{cat.name}</span>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}

// ── Flash Sale Section ──
function FlashSale() {
  const endTime = useRef(Date.now() + 4 * 3600000 + 23 * 60000 + 45000).current;
  const navigate = useNavigate();

  return (
    <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', padding: 24, marginBottom: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Zap size={24} fill="var(--accent-red)" color="var(--accent-red)" />
            <h2 style={{ fontFamily: 'Poppins', fontSize: 22, fontWeight: 800, color: 'var(--accent-red)' }}>Flash Sale</h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <Clock size={14} color="var(--text-muted)" />
              <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 500 }}>Ends in</span>
            </div>
            <CountdownTimer endTime={endTime} />
          </div>
        </div>
        <motion.button
          whileHover={{ x: 4 }}
          onClick={() => navigate('/products')}
          style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}
        >
          View All <ArrowRight size={15} />
        </motion.button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 12 }}>
        {FLASH_SALE_PRODUCTS.slice(0, 6).map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
          >
            <Link to={`/product/${product.id}`}>
              <motion.div
                whileHover={{ y: -4, boxShadow: 'var(--shadow-md)' }}
                style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border)', cursor: 'pointer', background: 'var(--bg-muted)' }}
              >
                <div style={{ position: 'relative', aspectRatio: '1', overflow: 'hidden' }}>
                  <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                  />
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)', padding: '20px 8px 8px' }}>
                    <span style={{ color: 'white', fontSize: 13, fontWeight: 800 }}>{product.discount}% OFF</span>
                  </div>
                </div>
                <div style={{ padding: '8px 10px' }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>₹{product.price.toLocaleString()}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', textDecoration: 'line-through' }}>₹{product.mrp.toLocaleString()}</div>
                </div>
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ── Product Row (horizontal scroll) ──
function ProductRow({ title, subtitle, products, icon: Icon, viewAllLink }) {
  const navigate = useNavigate();
  return (
    <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', padding: 24, marginBottom: 24 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {Icon && <Icon size={20} color="var(--primary)" />}
            <h2 style={{ fontFamily: 'Poppins', fontSize: 20, fontWeight: 700 }}>{title}</h2>
          </div>
          {subtitle && <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>{subtitle}</p>}
        </div>
        <motion.button
          whileHover={{ x: 4 }}
          onClick={() => navigate(viewAllLink || '/products')}
          style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}
        >
          View All <ArrowRight size={15} />
        </motion.button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16 }}>
        {products.slice(0, 5).map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ── Promo Banner Strip ──
function PromoBannerStrip() {
  const banners = [
    { icon: '🚚', title: 'Free Delivery', desc: 'On orders above ₹500', bg: 'linear-gradient(135deg, #e3f2fd, #bbdefb)' },
    { icon: '🔄', title: 'Easy Returns', desc: '7-day hassle-free return policy', bg: 'linear-gradient(135deg, #e8f5e9, #c8e6c9)' },
    { icon: '🛡️', title: '100% Secure', desc: 'Safe & protected payments', bg: 'linear-gradient(135deg, #fff3e0, #ffe0b2)' },
    { icon: '⚡', title: 'Express Delivery', desc: 'Get in 2 hours — select cities', bg: 'linear-gradient(135deg, #fce4ec, #f8bbd0)' },
  ];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
      {banners.map((b, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          whileHover={{ y: -3, boxShadow: 'var(--shadow-md)' }}
          style={{ background: b.bg, borderRadius: 'var(--radius-lg)', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer' }}
        >
          <span style={{ fontSize: 28 }}>{b.icon}</span>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>{b.title}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{b.desc}</div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// ── Main HomePage ──
export default function HomePage() {
  const topRated = PRODUCTS.filter(p => p.rating >= 4.3).sort((a, b) => b.rating - a.rating);

  return (
    <PageMotion>
      <div className="container" style={{ padding: '24px 16px' }}>
        <HeroCarousel />
        <PromoBannerStrip />
        <CategoryGrid />
        <FlashSale />
        <ProductRow
          title="Featured Products"
          subtitle="Handpicked just for you"
          products={FEATURED_PRODUCTS}
          icon={Star}
          viewAllLink="/products"
        />
        <ProductRow
          title="New Arrivals"
          subtitle="Fresh drops this week"
          products={NEW_ARRIVALS}
          icon={Gift}
          viewAllLink="/products?sort=new"
        />
        <ProductRow
          title="Top Rated"
          subtitle="Loved by millions"
          products={topRated}
          icon={TrendingUp}
          viewAllLink="/products?sort=rating"
        />
      </div>
    </PageMotion>
  );
}
