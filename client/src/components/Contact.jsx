import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader2, CheckCircle, AlertCircle, MessageCircle } from 'lucide-react';

// Inline Facebook SVG (lucide-react has no Facebook export)
const FbIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
import axios from 'axios';

const initialForm = { name: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverMessage, setServerMessage] = useState('');

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required.';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Valid email required.';
    if (!form.message.trim()) errs.message = 'Message is required.';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setStatus('loading');
    try {
      const res = await axios.post('/api/contact', form);
      setServerMessage(res.data.message);
      setStatus('success');
      setForm(initialForm);
    } catch (err) {
      const msg = err.response?.data?.errors?.[0]?.msg || 'Something went wrong. Please try again.';
      setServerMessage(msg);
      setStatus('error');
    }
  };

  const inputStyle = (field) => ({
    width: '100%', padding: '12px 16px', borderRadius: '12px',
    border: `2px solid ${errors[field] ? '#ef4444' : '#e5e7eb'}`,
    background: 'white', fontFamily: 'var(--font-body)', fontSize: '15px',
    color: '#1A1A1A', outline: 'none',
  });

  return (
    <div className="section-padding" style={{ background: '#FDF6EC' }}>
      <div className="container-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
          <span className="block text-sm font-bold mb-4 uppercase tracking-widest" style={{ color: '#F7941D', fontFamily: 'var(--font-display)' }}>Get in Touch</span>
          <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ fontFamily: 'var(--font-display)', color: '#1A1A1A' }}>
            We'd Love to <span style={{ color: '#F7941D' }}>Hear From You!</span>
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">Questions, bulk orders, or just want to say hi? We're here!</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="bg-white p-8 rounded-3xl shadow-lg" style={{ border: '2px solid rgba(247,148,29,0.1)' }}>
              <h3 className="text-xl font-black mb-6" style={{ fontFamily: 'var(--font-display)' }}>Send us a Message 📩</h3>

              {status === 'success' && (
                <div className="flex items-center gap-3 p-4 rounded-xl mb-6 text-sm" style={{ background: 'rgba(60,176,67,0.1)', color: '#2d8a35', border: '1px solid rgba(60,176,67,0.3)' }}>
                  <CheckCircle size={18} /><span>{serverMessage}</span>
                </div>
              )}
              {status === 'error' && (
                <div className="flex items-center gap-3 p-4 rounded-xl mb-6 text-sm" style={{ background: 'rgba(239,68,68,0.1)', color: '#dc2626', border: '1px solid rgba(239,68,68,0.3)' }}>
                  <AlertCircle size={18} /><span>{serverMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">Your Name</label>
                  <input id="contact-name" name="name" type="text" value={form.name} onChange={handleChange} placeholder="Juan dela Cruz" style={inputStyle('name')} onFocus={(e) => (e.target.style.borderColor = '#F7941D')} onBlur={(e) => (e.target.style.borderColor = errors.name ? '#ef4444' : '#e5e7eb')} />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">Email Address</label>
                  <input id="contact-email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="juan@email.com" style={inputStyle('email')} onFocus={(e) => (e.target.style.borderColor = '#F7941D')} onBlur={(e) => (e.target.style.borderColor = errors.email ? '#ef4444' : '#e5e7eb')} />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">Message</label>
                  <textarea id="contact-message" name="message" rows={5} value={form.message} onChange={handleChange} placeholder="Gusto ko pong mag-order ng bulk..." style={{ ...inputStyle('message'), resize: 'vertical' }} onFocus={(e) => (e.target.style.borderColor = '#F7941D')} onBlur={(e) => (e.target.style.borderColor = errors.message ? '#ef4444' : '#e5e7eb')} />
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                </div>
                <motion.button type="submit" disabled={status === 'loading'} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-black text-lg"
                  style={{ background: 'linear-gradient(135deg, #F7941D, #d97b0e)', fontFamily: 'var(--font-display)', cursor: status === 'loading' ? 'not-allowed' : 'pointer' }}>
                  {status === 'loading' ? <><Loader2 size={18} className="animate-spin" /> Sending...</> : <><Send size={18} /> Send Message</>}
                </motion.button>
              </form>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="space-y-6">
            <div className="p-8 rounded-3xl" style={{ background: '#1A1A1A' }}>
              <h3 className="text-xl font-black text-white mb-2" style={{ fontFamily: 'var(--font-display)' }}>Order Directly 📦</h3>
              <p className="text-gray-400 text-sm mb-6">For faster orders and bulk reservations, reach us through:</p>
              <div className="space-y-3">
                <a href="https://facebook.com/arceosluqawhouse" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl hover:scale-[1.02] transition-transform" style={{ background: '#1877F2' }}>
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center"><FbIcon size={20} /></div>
                  <div><p className="text-white font-bold text-sm">Facebook Page</p><p className="text-blue-200 text-xs">@arceossaraplugawhouse</p></div>
                </a>
                <a href="https://m.me/arceosluqawhouse" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl hover:scale-[1.02] transition-transform" style={{ background: 'linear-gradient(135deg, #0084FF, #a033ff)' }}>
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center"><MessageCircle size={20} className="text-white" /></div>
                  <div><p className="text-white font-bold text-sm">Messenger</p><p className="text-blue-200 text-xs">Message us for quick orders!</p></div>
                </a>
                <div className="flex items-center gap-4 p-4 rounded-2xl" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background: 'rgba(247,148,29,0.2)' }}>💸</div>
                  <div><p className="text-white font-bold text-sm">GCash Payments</p><p className="text-gray-400 text-xs">We accept GCash for prepaid orders</p></div>
                </div>
              </div>
            </div>
            <div className="p-6 rounded-3xl" style={{ background: 'rgba(247,148,29,0.08)', border: '2px solid rgba(247,148,29,0.2)' }}>
              <h3 className="text-lg font-black mb-4" style={{ fontFamily: 'var(--font-display)', color: '#1A1A1A' }}>🕕 Business Hours</h3>
              <div className="space-y-2 text-sm">
                {[{ day: 'Monday – Friday', time: '6:00 AM – 9:00 PM' }, { day: 'Saturday – Sunday', time: '5:00 AM – 10:00 PM' }, { day: 'Holidays', time: '5:00 AM – 9:00 PM' }].map((h) => (
                  <div key={h.day} className="flex justify-between"><span className="text-gray-600">{h.day}</span><span className="font-bold" style={{ color: '#F7941D' }}>{h.time}</span></div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
