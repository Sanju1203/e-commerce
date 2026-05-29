import { Link } from 'react-router-dom';
import { Smartphone, CreditCard, Shield, Truck, RefreshCw, Globe, MessageCircle, Video, Camera } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  const links = {
    'About ShopZen': ['About Us', 'Careers', 'Press', 'Corporate Information'],
    'Help': ['Payments', 'Shipping', 'Cancellation & Returns', 'FAQ', 'Report Infringement'],
    'Policy': ['Return Policy', 'Terms Of Use', 'Security', 'Privacy', 'Sitemap', 'EPR Compliance'],
    'Social': ['Facebook', 'Twitter', 'YouTube', 'Instagram'],
  };

  const features = [
    { icon: Truck, title: 'Free Delivery', desc: 'On orders above ₹500' },
    { icon: RefreshCw, title: 'Easy Returns', desc: '7-day hassle-free returns' },
    { icon: Shield, title: 'Secure Payment', desc: '100% safe & protected' },
    { icon: CreditCard, title: 'No-Cost EMI', desc: 'On select products' },
  ];

  return (
    <footer style={{ background: 'var(--bg-dark)', color: 'rgba(255,255,255,0.75)', marginTop: 'auto' }}>
      {/* Feature Strip */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', background: 'var(--bg-darker)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', padding: '20px 16px', gap: 16 }}>
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ background: 'rgba(40,116,240,0.2)', borderRadius: 8, padding: 8, flexShrink: 0 }}>
                <Icon size={18} color="var(--primary-light)" />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'white' }}>{title}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Footer */}
      <div className="container" style={{ padding: '40px 16px 24px', display: 'grid', gridTemplateColumns: '1.5fr repeat(4, 1fr)', gap: 32 }}>
        {/* Brand */}
        <div>
          <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: 24, fontWeight: 800, color: 'white', marginBottom: 12 }}>
            Shop<span style={{ color: '#ffe500' }}>Zen</span>
          </div>
          <p style={{ fontSize: 13, lineHeight: 1.7, marginBottom: 16 }}>
            India's fastest growing e-commerce platform. Shop from millions of products with guaranteed quality and lightning-fast delivery.
          </p>
          <div style={{ display: 'flex', gap: 8 }}>
            {[Globe, MessageCircle, Camera, Video].map((Icon, i) => (
              <button key={i} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: 6, padding: 8, cursor: 'pointer', color: 'rgba(255,255,255,0.7)', transition: 'background 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(40,116,240,0.4)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
              >
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>

        {Object.entries(links).map(([heading, items]) => (
          <div key={heading}>
            <h4 style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, color: 'rgba(255,255,255,0.4)', marginBottom: 16 }}>
              {heading}
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {items.map(item => (
                <li key={item}>
                  <Link to="#" style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.color = 'white'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.65)'}
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: '16px 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>
            © {year} ShopZen Pvt. Ltd. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <Smartphone size={14} color="rgba(255,255,255,0.4)" />
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>App available on iOS & Android</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
