import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, MessageCircle } from 'lucide-react';

// Single branch data as requested
const branchData = {
  name: "Arceo's Sarap Lugaw House",
  address: "8 Fernandez, Quezon City, Philippines",
  phone: "+63 917 123 4567",
  hours: [
    { day: "Monday – Friday", time: "6:00 AM – 9:00 PM" },
    { day: "Saturday – Sunday", time: "5:00 AM – 10:00 PM" },
  ],
  // Requested Map Embed link
  mapEmbed: "https://www.bing.com/maps/embed?h=400&w=500&cp=14.631815~121.039198&lvl=16&typ=d&sty=r&src=SHELL&FORM=MBEDV8",
  facebook: "https://facebook.com/arceosluqawhouse",
  messenger: "https://m.me/arceosluqawhouse",
};

// Inline Facebook SVG (lucide-react does not export a Facebook icon)
const FbIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export default function Branches() {
  return (
    <div className="section-padding" style={{ background: '#1A1A1A' }}>
      <div className="container-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span
            className="block text-sm font-bold mb-4 uppercase tracking-widest"
            style={{ color: '#F7941D', fontFamily: 'var(--font-display)' }}
          >
            Location
          </span>
          <h2
            className="text-4xl md:text-5xl font-black text-white mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Visit <span style={{ color: '#F7941D' }}>Us</span>
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            Drop by our store and taste the sarap for yourself!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 items-stretch">
          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 p-8 rounded-3xl flex flex-col justify-center"
            style={{ background: 'rgba(255,255,255,0.03)', border: '2px solid rgba(247,148,29,0.3)' }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg"
                style={{ background: 'linear-gradient(135deg, #F7941D, #d97b0e)' }}
              >
                <MapPin size={22} className="text-white" />
              </div>
              <h3
                className="font-black text-white text-2xl leading-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {branchData.name}
              </h3>
            </div>

            <div className="space-y-4 text-gray-300">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 flex-shrink-0" style={{ color: '#F7941D' }} />
                <p className="text-lg">{branchData.address}</p>
              </div>
              
              <div className="flex items-center gap-3">
                <Phone size={18} className="flex-shrink-0" style={{ color: '#F7941D' }} />
                <p className="text-lg">{branchData.phone}</p>
              </div>

              <div className="pt-4 border-t border-white/10 mt-4">
                <h4 className="font-bold text-white mb-3" style={{ fontFamily: 'var(--font-display)' }}>Operating Hours</h4>
                {branchData.hours.map((h) => (
                  <div key={h.day} className="flex justify-between items-center mb-2 text-sm md:text-base">
                    <span className="text-gray-400 flex items-center gap-2">
                      <Clock size={15} /> {h.day}
                    </span>
                    <span className="font-bold" style={{ color: '#F7941D' }}>{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Social buttons */}
            <div className="flex gap-3 mt-8 pt-6 border-t border-white/10">
              <a
                href={branchData.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex justify-center items-center gap-2 py-3 rounded-xl font-bold transition-all hover:scale-[1.02]"
                style={{ background: '#1877F2', color: 'white' }}
              >
                <FbIcon size={18} /> Facebook
              </a>
              <a
                href={branchData.messenger}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex justify-center items-center gap-2 py-3 rounded-xl font-bold transition-all hover:scale-[1.02]"
                style={{ background: '#0084FF', color: 'white' }}
              >
                <MessageCircle size={18} /> Message
              </a>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-3 rounded-3xl overflow-hidden shadow-2xl relative"
            style={{ minHeight: 400, border: '2px solid rgba(255,255,255,0.08)' }}
          >
            <iframe
              src={branchData.mapEmbed}
              width="100%"
              height="100%"
              style={{ border: 0, position: 'absolute', inset: 0 }}
              allowFullScreen
              loading="lazy"
              title="Location Map"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
