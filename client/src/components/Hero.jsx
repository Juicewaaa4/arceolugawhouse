import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const handleNav = (href) => {
  const target = document.querySelector(href);
  if (target) target.scrollIntoView({ behavior: 'smooth' });
};

export default function Hero() {
  return (
    <div
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #FDF6EC 0%, #fde8c2 50%, #FDF6EC 100%)' }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: '#F7941D', transform: 'translate(30%, -30%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-15 blur-3xl pointer-events-none"
        style={{ background: '#3CB043', transform: 'translate(-30%, 30%)' }}
      />

      {/* Floating food emoji decorations */}
      {['🍲', '🥄', '🍚', '🫙', '🌿', '🍳'].map((emoji, i) => (
        <motion.span
          key={i}
          className="absolute text-3xl md:text-5xl select-none pointer-events-none"
          style={{
            top: `${[15, 25, 70, 80, 12, 65][i]}%`,
            left: `${[8, 88, 5, 90, 50, 50][i]}%`,
            opacity: 0.18,
          }}
          animate={{ y: [0, -18, 0], rotate: [0, 6, -6, 0] }}
          transition={{ duration: 4 + i * 0.7, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
        >
          {emoji}
        </motion.span>
      ))}

      {/* Main Content */}
      <div className="relative z-10 container-center pt-28 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold mb-6 shadow-sm"
              style={{ background: '#3CB043', color: 'white', fontFamily: 'var(--font-display)' }}
            >
              🌿 Authentic Filipino Comfort Food
            </motion.div>

            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-4"
              style={{ fontFamily: 'var(--font-display)', color: '#1A1A1A' }}
            >
              Sarap na{' '}
              <span style={{ color: '#F7941D' }}>Sarap,</span>
              <br />
              Bawat{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #F7941D, #3CB043)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Kutsara!
              </span>
            </h1>

            <p
              className="text-lg md:text-xl text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Warm, hearty, and lovingly prepared — Arceo's lugaw is the taste of home in
              every bowl. Made fresh daily, served with all the sarap.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleNav('#contact')}
                className="px-8 py-4 rounded-full text-white text-lg font-black shadow-xl hover:shadow-2xl transition-all"
                style={{
                  background: 'linear-gradient(135deg, #F7941D, #d97b0e)',
                  fontFamily: 'var(--font-display)',
                }}
              >
                📦 Order Now
              </motion.button>
            </div>


          </motion.div>

          {/* Logo / Visual Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut', delay: 0.1 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Glowing ring */}
              <motion.div
                animate={{ scale: [1, 1.06, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 rounded-full blur-2xl"
                style={{ background: 'radial-gradient(circle, #F7941D 0%, transparent 70%)', zIndex: 0 }}
              />
              <motion.img
                src="/logo/arceologo.jpg"
                alt="Arceo's Sarap Lugaw House"
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full object-cover shadow-2xl ring-8 ring-white"
                style={{ zIndex: 1 }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => handleNav('#about')}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-400 hover:text-[#F7941D] transition-colors"
        aria-label="Scroll down"
      >
        <span className="text-xs font-semibold tracking-widest uppercase">Scroll</span>
        <ChevronDown size={20} />
      </motion.button>
    </div>
  );
}
