import { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, LayoutGrid, List, X, Star, ChevronRight } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import { PRODUCTS, CATEGORIES } from '../data/products';

const PageMotion = ({ children }) => (
  <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
    {children}
  </motion.div>
);

const PRICE_RANGES = [
  { label: 'Under ₹500', min: 0, max: 500 },
  { label: '₹500 – ₹2,000', min: 500, max: 2000 },
  { label: '₹2,000 – ₹10,000', min: 2000, max: 10000 },
  { label: '₹10,000 – ₹30,000', min: 10000, max: 30000 },
  { label: 'Above ₹30,000', min: 30000, max: Infinity },
];

const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Customer Rating' },
  { value: 'new', label: 'Newest First' },
  { value: 'discount', label: 'Discount' },
];

function FilterSidebar({ filters, setFilters, products }) {
  const brands = useMemo(() => {
    const brandSet = new Set(products.map(p => p.brand));
    return [...brandSet].sort();
  }, [products]);

  const toggle = (key, val) => {
    setFilters(prev => {
      const arr = prev[key] || [];
      return { ...prev, [key]: arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val] };
    });
  };

  const activeCount = (filters.brands?.length || 0) + (filters.priceRange ? 1 : 0) + (filters.ratings?.length || 0);

  return (
    <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', padding: 20, height: 'fit-content', position: 'sticky', top: 110 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <SlidersHorizontal size={18} color="var(--primary)" />
          <span style={{ fontFamily: 'Poppins', fontSize: 16, fontWeight: 700 }}>Filters</span>
          {activeCount > 0 && <span style={{ background: 'var(--primary)', color: 'white', borderRadius: '50%', width: 18, height: 18, fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{activeCount}</span>}
        </div>
        {activeCount > 0 && (
          <button onClick={() => setFilters({})} style={{ fontSize: 12, color: 'var(--accent-red)', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>
            Clear All
          </button>
        )}
      </div>

      {/* Category */}
      <div style={{ marginBottom: 20 }}>
        <h4 style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, color: 'var(--text-muted)', marginBottom: 12 }}>Category</h4>
        {CATEGORIES.map(cat => (
          <label key={cat.id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 0', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={filters.categories?.includes(cat.id) || false}
              onChange={() => toggle('categories', cat.id)}
              style={{ width: 15, height: 15, accentColor: 'var(--primary)', cursor: 'pointer' }}
            />
            <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{cat.icon} {cat.name}</span>
          </label>
        ))}
      </div>

      <div style={{ height: 1, background: 'var(--border)', margin: '0 0 20px' }} />

      {/* Price Range */}
      <div style={{ marginBottom: 20 }}>
        <h4 style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, color: 'var(--text-muted)', marginBottom: 12 }}>Price Range</h4>
        {PRICE_RANGES.map(range => (
          <label key={range.label} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 0', cursor: 'pointer' }}>
            <input
              type="radio"
              name="price"
              checked={filters.priceRange?.label === range.label}
              onChange={() => setFilters(prev => ({ ...prev, priceRange: range }))}
              style={{ accentColor: 'var(--primary)', cursor: 'pointer' }}
            />
            <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{range.label}</span>
          </label>
        ))}
        {filters.priceRange && (
          <button onClick={() => setFilters(prev => ({ ...prev, priceRange: null }))} style={{ fontSize: 12, color: 'var(--accent-red)', background: 'none', border: 'none', cursor: 'pointer', marginTop: 4 }}>✕ Clear</button>
        )}
      </div>

      <div style={{ height: 1, background: 'var(--border)', margin: '0 0 20px' }} />

      {/* Customer Rating */}
      <div style={{ marginBottom: 20 }}>
        <h4 style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, color: 'var(--text-muted)', marginBottom: 12 }}>Customer Rating</h4>
        {[4, 3, 2].map(r => (
          <label key={r} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 0', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={filters.ratings?.includes(r) || false}
              onChange={() => toggle('ratings', r)}
              style={{ width: 15, height: 15, accentColor: 'var(--primary)', cursor: 'pointer' }}
            />
            <span style={{ fontSize: 13, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 4 }}>
              {r}+ <Star size={12} fill="var(--accent-orange)" color="var(--accent-orange)" /> & above
            </span>
          </label>
        ))}
      </div>

      <div style={{ height: 1, background: 'var(--border)', margin: '0 0 20px' }} />

      {/* Brand */}
      <div>
        <h4 style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, color: 'var(--text-muted)', marginBottom: 12 }}>Brand</h4>
        <div style={{ maxHeight: 180, overflowY: 'auto' }}>
          {brands.slice(0, 12).map(brand => (
            <label key={brand} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 0', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={filters.brands?.includes(brand) || false}
                onChange={() => toggle('brands', brand)}
                style={{ width: 15, height: 15, accentColor: 'var(--primary)', cursor: 'pointer' }}
              />
              <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{brand}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProductListPage() {
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category');
  const sort = searchParams.get('sort');

  const [filters, setFilters] = useState({ categories: category ? [category] : [] });
  const [sortBy, setSortBy] = useState(sort || 'relevance');
  const [view, setView] = useState('grid');
  const [page, setPage] = useState(1);
  const PER_PAGE = 12;

  const categoryName = category ? CATEGORIES.find(c => c.id === category)?.name : null;

  // Update filters when URL category changes
  useEffect(() => {
    if (category) setFilters(prev => ({ ...prev, categories: [category] }));
    else setFilters({});
    setPage(1);
  }, [category]);

  const filtered = useMemo(() => {
    let out = [...PRODUCTS];

    if (filters.categories?.length) {
      out = out.filter(p => filters.categories.includes(p.category));
    }
    if (filters.priceRange) {
      out = out.filter(p => p.price >= filters.priceRange.min && p.price <= filters.priceRange.max);
    }
    if (filters.ratings?.length) {
      const minRating = Math.min(...filters.ratings);
      out = out.filter(p => p.rating >= minRating);
    }
    if (filters.brands?.length) {
      out = out.filter(p => filters.brands.includes(p.brand));
    }

    switch (sortBy) {
      case 'price-asc': out.sort((a, b) => a.price - b.price); break;
      case 'price-desc': out.sort((a, b) => b.price - a.price); break;
      case 'rating': out.sort((a, b) => b.rating - a.rating); break;
      case 'new': out.sort((a, b) => b.isNew - a.isNew); break;
      case 'discount': out.sort((a, b) => b.discount - a.discount); break;
    }
    return out;
  }, [filters, sortBy]);

  const paginated = filtered.slice(0, page * PER_PAGE);
  const hasMore = paginated.length < filtered.length;

  const activeFilters = [
    ...(filters.categories || []).map(c => ({ label: CATEGORIES.find(cat => cat.id === c)?.name || c, key: 'categories', val: c })),
    ...(filters.priceRange ? [{ label: filters.priceRange.label, key: 'priceRange', val: null }] : []),
    ...(filters.brands || []).map(b => ({ label: b, key: 'brands', val: b })),
    ...(filters.ratings || []).map(r => ({ label: `${r}+ ★`, key: 'ratings', val: r })),
  ];

  return (
    <PageMotion>
      <div className="container" style={{ padding: '24px 16px' }}>
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/" style={{ color: 'var(--text-muted)' }}>Home</Link>
          <ChevronRight size={14} className="breadcrumb-sep" />
          <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{categoryName || 'All Products'}</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: 20 }}>
          {/* Sidebar */}
          <FilterSidebar filters={filters} setFilters={setFilters} products={PRODUCTS} />

          {/* Main Content */}
          <div>
            {/* Toolbar */}
            <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', padding: '14px 20px', marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 14, color: 'var(--text-secondary)', fontWeight: 500 }}>
                  {filtered.length.toLocaleString()} results {categoryName ? `for "${categoryName}"` : ''}
                </span>
                {activeFilters.map(f => (
                  <motion.span
                    key={`${f.key}-${f.val}`}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: 'var(--primary-ghost)', color: 'var(--primary)', borderRadius: 'var(--radius-full)', padding: '3px 10px', fontSize: 12, fontWeight: 500 }}
                  >
                    {f.label}
                    <button
                      onClick={() => {
                        if (f.key === 'priceRange') setFilters(prev => ({ ...prev, priceRange: null }));
                        else setFilters(prev => ({ ...prev, [f.key]: (prev[f.key] || []).filter(v => v !== f.val) }));
                      }}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)', display: 'flex', lineHeight: 1 }}
                    >
                      <X size={12} />
                    </button>
                  </motion.span>
                ))}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                {/* Sort */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 500 }}>Sort:</span>
                  <select
                    value={sortBy}
                    onChange={e => { setSortBy(e.target.value); setPage(1); }}
                    style={{ padding: '6px 12px', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-md)', fontSize: 13, outline: 'none', cursor: 'pointer', color: 'var(--text-primary)', fontFamily: 'inherit' }}
                  >
                    {SORT_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                  </select>
                </div>
                {/* View toggle */}
                <div style={{ display: 'flex', gap: 4 }}>
                  {[['grid', LayoutGrid], ['list', List]].map(([v, Icon]) => (
                    <motion.button
                      key={v}
                      onClick={() => setView(v)}
                      whileTap={{ scale: 0.9 }}
                      style={{ width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1.5px solid', borderColor: view === v ? 'var(--primary)' : 'var(--border)', borderRadius: 'var(--radius-md)', background: view === v ? 'var(--primary-ghost)' : 'transparent', color: view === v ? 'var(--primary)' : 'var(--text-muted)', cursor: 'pointer' }}
                    >
                      <Icon size={16} />
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>

            {/* Product Grid/List */}
            {filtered.length === 0 ? (
              <div className="empty-state card" style={{ padding: '60px 24px' }}>
                <div style={{ fontSize: 64, marginBottom: 16 }}>🔍</div>
                <h3>No products found</h3>
                <p>Try adjusting your filters or search terms</p>
                <button className="btn btn-primary" onClick={() => setFilters({})} style={{ marginTop: 16 }}>Clear Filters</button>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={view}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  style={view === 'grid'
                    ? { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }
                    : { display: 'flex', flexDirection: 'column', gap: 12 }
                  }
                >
                  {paginated.map((product, i) => (
                    <ProductCard key={product.id} product={product} view={view} />
                  ))}
                </motion.div>
              </AnimatePresence>
            )}

            {/* Load More */}
            {hasMore && (
              <div style={{ textAlign: 'center', marginTop: 32 }}>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setPage(p => p + 1)}
                  className="btn btn-outline btn-lg"
                >
                  Load More ({filtered.length - paginated.length} remaining)
                </motion.button>
              </div>
            )}
          </div>
        </div>
      </div>
    </PageMotion>
  );
}
