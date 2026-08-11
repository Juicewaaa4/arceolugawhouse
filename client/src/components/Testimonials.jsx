import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Maria Santos',
    location: 'Pulilan, Bulacan',
    avatar: '👩',
    rating: 5,
    text: "Best lugaw in all of Bulacan! Every morning I start my day with Arceo's arroz caldo. Hindi ko na talaga mapalitan — walang tatalo sa sarap nila!",
  },
  {
    id: 2,
    name: 'Juan dela Cruz',
    location: 'Malolos, Bulacan',
    avatar: '👨',
    rating: 5,
    text: "Napakasarap ng goto nila! The portions are generous and the price is super sulit. You can really taste that it's home-cooked and made with love. 10/10!",
  },
  {
    id: 3,
    name: 'Ana Reyes',
    location: 'Calumpit, Bulacan',
    avatar: '👩‍🦱',
    rating: 5,
    text: "Dumating kami nang maaga at worth it ang bakasyon sa branch. Masaya ang staff, malinis ang lugar, at masarap ang pagkain. Babalik kami ulit!",
  },
  {
    id: 4,
    name: 'Roberto Lim',
    location: 'Meycauayan, Bulacan',
    avatar: '👨‍🦳',
    rating: 5,
    text: "I bring my whole family here every Sunday morning. The tokwa't baboy is incredible — crispy outside, soft inside, perfect vinegar ratio. Solid kaagad!",
  },
  {
    id: 5,
    name: 'Joanna Cruz',
    location: 'San Miguel, Bulacan',
    avatar: '👩‍💼',
    rating: 5,
    text: "When I'm sick, the first thing I think of is Arceo's lugaw. It genuinely feels like a warm hug from nanay. Truly comfort food at its finest. ❤️",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  const t = testimonials[current];

  return (
    <div
      className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #FDF6EC 0%, #fde8c2 100%)' }}
    >
      {/* Decorative */}
      <div
        className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: '#F7941D', transform: 'translate(30%, -30%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-60 h-60 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: '#3CB043', transform: 'translate(-30%, 30%)' }}
      />

      <div className="container-center-sm relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span
            className="block text-sm font-bold mb-4 uppercase tracking-widest"
            style={{ color: '#F7941D', fontFamily: 'var(--font-display)' }}
          >
            What Our Suki Say
          </span>
          <h2
            className="text-4xl md:text-5xl font-black mb-4"
            style={{ fontFamily: 'var(--font-display)', color: '#1A1A1A' }}
          >
            Loved by the{' '}
            <span style={{ color: '#F7941D' }}>Community</span>
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            Real stories from our real suki — the people who keep us going every day.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-3xl p-8 md:p-12 shadow-xl text-center relative"
              style={{ border: '2px solid rgba(247,148,29,0.15)' }}
            >
              {/* Quote icon */}
              <div
                className="absolute top-6 left-8 w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(247,148,29,0.1)' }}
              >
                <Quote size={18} style={{ color: '#F7941D' }} />
              </div>

              {/* Avatar */}
              <div className="text-6xl mb-4 mt-4">{t.avatar}</div>

              {/* Stars */}
              <div className="flex justify-center gap-1 mb-5">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="#F7941D" style={{ color: '#F7941D' }} />
                ))}
              </div>

              {/* Review text */}
              <p className="text-gray-600 text-lg md:text-xl leading-relaxed mb-6 italic">
                "{t.text}"
              </p>

              {/* Reviewer info */}
              <div>
                <p
                  className="font-black text-lg"
                  style={{ fontFamily: 'var(--font-display)', color: '#1A1A1A' }}
                >
                  {t.name}
                </p>
                <p className="text-sm text-gray-400 flex items-center justify-center gap-1 mt-1">
                  <span style={{ color: '#3CB043' }}>📍</span>
                  {t.location}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-12 h-12 rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-all"
              style={{ background: 'white', border: '2px solid rgba(247,148,29,0.3)', color: '#F7941D' }}
            >
              <ChevronLeft size={22} />
            </motion.button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Go to review ${i + 1}`}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === current ? '24px' : '10px',
                    height: '10px',
                    background: i === current ? '#F7941D' : '#e5e7eb',
                  }}
                />
              ))}
            </div>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={next}
              aria-label="Next testimonial"
              className="w-12 h-12 rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-all"
              style={{ background: '#F7941D', color: 'white' }}
            >
              <ChevronRight size={22} />
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}
