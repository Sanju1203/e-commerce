import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronRight } from 'lucide-react';
import { searchProducts } from '../data/products';
import ProductCard from '../components/product/ProductCard';

const PageMotion = ({ children }) => (
  <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
    {children}
  </motion.div>
);

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const q = searchParams.get('q') || '';
  const [results, setResults] = useState([]);
  const [sortBy, setSortBy] = useState('relevance');
  const [view, setView] = useState('grid');

  useEffect(() => {
    if (q.trim()) {
      let res = searchProducts(q);
      switch (sortBy) {
        case 'price-asc': res.sort((a, b) => a.price - b.price); break;
        case 'price-desc': res.sort((a, b) => b.price - a.price); break;
        case 'rating': res.sort((a, b) => b.rating - a.rating); break;
        case 'discount': res.sort((a, b) => b.discount - a.discount); break;
      }
      setResults(res);
    } else {
      setResults([]);
    }
  }, [q, sortBy]);

  return (
    <PageMotion>
      <div className="container" style={{ padding: '24px 16px' }}>
        {/* Breadcrumb */}
        <div className="breadcrumb" style={{ marginBottom: 16 }}>
          <Link to="/">Home</Link> <ChevronRight size={14} />
          <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Search: "{q}"</span>
        </div>

        {/* Header */}
        <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', padding: '16px 20px', marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Search size={20} color="var(--primary)" />
            <div>
              <h1 style={{ fontFamily: 'Poppins', fontSize: 18, fontWeight: 700 }}>
                {results.length > 0 ? `${results.length} results for "${q}"` : `No results for "${q}"`}
              </h1>
              {results.length > 0 && <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Showing all matching products</p>}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              style={{ padding: '7px 12px', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-md)', fontSize: 13, outline: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
            >
              <option value="relevance">Most Relevant</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="discount">Best Discount</option>
            </select>
          </div>
        </div>

        {/* Results */}
        {!q.trim() ? (
          <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', padding: '60px 24px', textAlign: 'center' }}>
            <Search size={64} color="var(--border)" style={{ margin: '0 auto 16px' }} />
            <h2 style={{ fontFamily: 'Poppins', fontSize: 20, fontWeight: 700, marginBottom: 8 }}>What are you looking for?</h2>
            <p style={{ color: 'var(--text-muted)' }}>Use the search bar above to find products</p>
          </div>
        ) : results.length === 0 ? (
          <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', padding: '60px 24px', textAlign: 'center' }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>😕</div>
            <h2 style={{ fontFamily: 'Poppins', fontSize: 22, fontWeight: 700, marginBottom: 8 }}>No products found</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>We couldn't find anything for "{q}".<br />Try different keywords or browse by category.</p>
            <Link to="/products"><button className="btn btn-primary">Browse All Products</button></Link>
          </div>
        ) : (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}
            >
              {results.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </PageMotion>
  );
}
