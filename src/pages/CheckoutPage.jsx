import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, CreditCard, CheckCircle, ChevronRight, Lock, Smartphone } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const PageMotion = ({ children }) => (
  <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
    {children}
  </motion.div>
);

const STEPS = ['Address', 'Payment', 'Confirmation'];

function StepIndicator({ current }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 32 }}>
      {STEPS.map((step, i) => (
        <div key={step} style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <motion.div
              animate={{
                background: i < current ? 'var(--accent-green)' : i === current ? 'var(--primary)' : 'var(--border)',
                scale: i === current ? 1.15 : 1,
              }}
              style={{ width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 14 }}
            >
              {i < current ? '✓' : i + 1}
            </motion.div>
            <span style={{ fontSize: 12, fontWeight: i === current ? 700 : 400, color: i === current ? 'var(--primary)' : i < current ? 'var(--accent-green)' : 'var(--text-muted)', whiteSpace: 'nowrap' }}>
              {step}
            </span>
          </div>
          {i < STEPS.length - 1 && (
            <div style={{ width: 100, height: 2, background: i < current ? 'var(--accent-green)' : 'var(--border)', margin: '0 8px', marginBottom: 24, transition: 'background 0.4s ease' }} />
          )}
        </div>
      ))}
    </div>
  );
}

function AddressStep({ onNext }) {
  const [form, setForm] = useState({ name: '', phone: '', address: '', city: '', state: '', pincode: '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.phone.match(/^\d{10}$/)) e.phone = 'Enter valid 10-digit mobile number';
    if (!form.address.trim()) e.address = 'Address is required';
    if (!form.city.trim()) e.city = 'City is required';
    if (!form.pincode.match(/^\d{6}$/)) e.pincode = 'Enter valid 6-digit pincode';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) onNext();
  };

  const Field = ({ name, label, placeholder, type = 'text', half }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, ...(half ? { flex: 1 } : {}) }}>
      <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>{label}</label>
      <input
        type={type}
        value={form[name]}
        onChange={e => { setForm(prev => ({ ...prev, [name]: e.target.value })); if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' })); }}
        placeholder={placeholder}
        className="input"
        style={{ borderColor: errors[name] ? 'var(--accent-red)' : undefined }}
      />
      {errors[name] && <span style={{ fontSize: 12, color: 'var(--accent-red)' }}>{errors[name]}</span>}
    </div>
  );

  return (
    <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
        <MapPin size={20} color="var(--primary)" />
        <h3 style={{ fontFamily: 'Poppins', fontSize: 18, fontWeight: 700 }}>Delivery Address</h3>
      </div>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Field name="name" label="Full Name" placeholder="Enter your full name" />
        <Field name="phone" label="Mobile Number" placeholder="10-digit mobile number" type="tel" />
        <Field name="address" label="Address (House No, Street, Locality)" placeholder="Enter complete address" />
        <div style={{ display: 'flex', gap: 12 }}>
          <Field name="city" label="City" placeholder="City" half />
          <Field name="state" label="State" placeholder="State" half />
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <Field name="pincode" label="Pincode" placeholder="6-digit pincode" half />
          <div style={{ flex: 1 }} />
        </div>
        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn btn-primary btn-xl"
          style={{ marginTop: 8, gap: 8 }}
        >
          Continue to Payment <ChevronRight size={18} />
        </motion.button>
      </form>
    </motion.div>
  );
}

function PaymentStep({ onNext, onBack }) {
  const [method, setMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();

  const METHODS = [
    { id: 'upi', label: 'UPI', desc: 'Pay with any UPI app', icon: Smartphone },
    { id: 'card', label: 'Credit / Debit Card', desc: 'Visa, Mastercard, RuPay', icon: CreditCard },
    { id: 'cod', label: 'Cash on Delivery', desc: 'Pay when you receive', icon: MapPin },
  ];

  const handlePay = async () => {
    if (method === 'upi' && !upiId.includes('@')) {
      addToast('Please enter a valid UPI ID (e.g., name@upi)', 'error');
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1800));
    setLoading(false);
    onNext();
  };

  return (
    <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
        <CreditCard size={20} color="var(--primary)" />
        <h3 style={{ fontFamily: 'Poppins', fontSize: 18, fontWeight: 700 }}>Payment Method</h3>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
        {METHODS.map(({ id, label, desc, icon: Icon }) => (
          <motion.label
            key={id}
            whileHover={{ borderColor: 'var(--primary)' }}
            style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 16, border: `2px solid ${method === id ? 'var(--primary)' : 'var(--border)'}`, borderRadius: 'var(--radius-md)', cursor: 'pointer', background: method === id ? 'var(--primary-ghost)' : 'white', transition: 'all 0.2s' }}
          >
            <input type="radio" name="payment" value={id} checked={method === id} onChange={() => setMethod(id)} style={{ accentColor: 'var(--primary)', width: 18, height: 18 }} />
            <div style={{ background: method === id ? 'var(--primary)' : 'var(--bg-muted)', borderRadius: 8, padding: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon size={18} color={method === id ? 'white' : 'var(--text-muted)'} />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{label}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{desc}</div>
            </div>
          </motion.label>
        ))}
      </div>

      {method === 'upi' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          style={{ marginBottom: 20 }}
        >
          <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>UPI ID</label>
          <input
            value={upiId}
            onChange={e => setUpiId(e.target.value)}
            placeholder="yourname@upi"
            className="input"
          />
        </motion.div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', fontSize: 12, marginBottom: 20 }}>
        <Lock size={13} /> All transactions are secured and encrypted
      </div>

      <div style={{ display: 'flex', gap: 12 }}>
        <button onClick={onBack} className="btn btn-ghost" style={{ flex: 0.4 }}>← Back</button>
        <motion.button
          onClick={handlePay}
          disabled={loading}
          whileHover={{ scale: loading ? 1 : 1.02 }}
          whileTap={{ scale: loading ? 1 : 0.98 }}
          className="btn btn-primary btn-xl"
          style={{ flex: 1, gap: 8 }}
        >
          {loading
            ? <><span className="spinner" /> Processing...</>
            : <>Pay Now <ChevronRight size={18} /></>
          }
        </motion.button>
      </div>
    </motion.div>
  );
}

function ConfirmationStep() {
  const navigate = useNavigate();
  const { dispatch } = useCart();
  const orderId = `SZ${Date.now().toString().slice(-8)}`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      style={{ textAlign: 'center', padding: '20px 0' }}
    >
      <motion.div
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
        style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(38,165,65,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}
      >
        <CheckCircle size={48} color="var(--accent-green)" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        style={{ fontFamily: 'Poppins', fontSize: 28, fontWeight: 800, color: 'var(--accent-green)', marginBottom: 8 }}
      >
        Order Placed! 🎉
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        style={{ fontSize: 15, color: 'var(--text-secondary)', marginBottom: 24 }}
      >
        Thank you for shopping with ShopZen!
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        style={{ background: 'var(--bg-muted)', borderRadius: 'var(--radius-lg)', padding: 20, marginBottom: 28, display: 'inline-block' }}
      >
        <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 4 }}>Order ID</div>
        <div style={{ fontSize: 20, fontWeight: 800, fontFamily: 'Poppins', color: 'var(--text-primary)' }}>#{orderId}</div>
        <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 8 }}>Estimated delivery: 2–4 business days</div>
      </motion.div>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
        <button
          onClick={() => { dispatch({ type: 'CLEAR' }); navigate('/'); }}
          className="btn btn-primary btn-lg"
        >
          Continue Shopping
        </button>
        <button onClick={() => { dispatch({ type: 'CLEAR' }); navigate('/profile'); }} className="btn btn-outline btn-lg">
          View Orders
        </button>
      </div>
    </motion.div>
  );
}

export default function CheckoutPage() {
  const [step, setStep] = useState(0);
  const { items, total } = useCart();
  const navigate = useNavigate();

  if (items.length === 0 && step < 2) {
    navigate('/cart');
    return null;
  }

  return (
    <PageMotion>
      <div className="container" style={{ padding: '24px 16px', maxWidth: 900, margin: '0 auto' }}>
        <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', padding: '32px 40px' }}>
          <h1 style={{ fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, textAlign: 'center', marginBottom: 32 }}>Secure Checkout</h1>

          <StepIndicator current={step} />

          <div style={{ display: 'grid', gridTemplateColumns: step < 2 ? '1fr 320px' : '1fr', gap: 32 }}>
            <div>
              <AnimatePresence mode="wait">
                {step === 0 && <AddressStep key="address" onNext={() => setStep(1)} />}
                {step === 1 && <PaymentStep key="payment" onNext={() => setStep(2)} onBack={() => setStep(0)} />}
                {step === 2 && <ConfirmationStep key="confirm" />}
              </AnimatePresence>
            </div>

            {step < 2 && (
              <div>
                <div style={{ background: 'var(--bg-muted)', borderRadius: 'var(--radius-xl)', padding: 20 }}>
                  <h4 style={{ fontFamily: 'Poppins', fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Order Summary ({items.length} items)</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16, maxHeight: 220, overflowY: 'auto' }}>
                    {items.map(item => (
                      <div key={item.id} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                        <img src={item.image} alt="" style={{ width: 44, height: 44, borderRadius: 6, objectFit: 'cover', flexShrink: 0 }} />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 12, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</div>
                          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Qty: {item.qty}</div>
                        </div>
                        <span style={{ fontSize: 13, fontWeight: 700 }}>₹{(item.price * item.qty).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ height: 1, background: 'var(--border)', margin: '0 0 12px' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'Poppins', fontWeight: 800, fontSize: 16 }}>
                    <span>Total</span>
                    <span>₹{total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </PageMotion>
  );
}
