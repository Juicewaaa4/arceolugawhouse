import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Loader2, AlertCircle } from 'lucide-react';
import axios from 'axios';

// Fallback menu data if API is unavailable
const FALLBACK_MENU = {
  items: [
    { id: 1, category: 'Lugaw Varieties', name: 'Plain Lugaw', price: 35, description: 'Classic Filipino rice porridge cooked to creamy perfection.', badge: 'Best Seller' },
    { id: 2, category: 'Lugaw Varieties', name: 'Arroz Caldo', price: 60, description: 'Chicken ginger congee topped with crispy garlic and a boiled egg.', badge: 'Fan Favorite' },
    { id: 3, category: 'Lugaw Varieties', name: 'Goto', price: 75, description: 'Savory beef tripe rice porridge with toasted garlic and calamansi.', badge: null },
    { id: 4, category: 'Lugaw Varieties', name: 'Batchoy Lugaw', price: 80, description: 'Lugaw topped with pork innards, noodles, and crushed chicharon.', badge: 'New' },
    { id: 5, category: 'Lugaw Varieties', name: 'Seafood Lugaw', price: 90, description: 'Rich porridge loaded with shrimp, squid, and fish flakes.', badge: null },
    { id: 6, category: 'Toppings & Add-ons', name: 'Soft-Boiled Egg', price: 15, description: 'Perfectly soft-boiled egg to complement your lugaw.', badge: null },
    { id: 7, category: 'Toppings & Add-ons', name: "Tokwa't Baboy", price: 45, description: 'Crispy tofu and pork belly in savory vinegar-soy sauce.', badge: 'Best Seller' },
    { id: 8, category: 'Toppings & Add-ons', name: 'Extra Chicharon', price: 20, description: 'Crispy pork cracklings for that perfect crunch.', badge: null },
    { id: 9, category: 'Merienda', name: 'Puto Bumbong', price: 30, description: 'Steamed purple rice cake with coconut and muscovado sugar.', badge: null },
    { id: 10, category: 'Merienda', name: 'Bibingka', price: 35, description: 'Rice cake baked in banana leaves, with salted egg.', badge: null },
    { id: 11, category: 'Drinks', name: 'Calamansi Juice', price: 30, description: 'Freshly squeezed Filipino lime juice, sweetened to taste.', badge: null },
    { id: 12, category: 'Drinks', name: 'Ginger Tea', price: 25, description: 'Warm, soothing ginger tea — the perfect lugaw companion.', badge: 'House Special' },
  ],
};

const CATEGORY_ICONS = {
  'Lugaw Varieties': '🍲',
  'Toppings & Add-ons': '🍳',
  'Merienda': '🍡',
  'Drinks': '🧃',
};

const BADGE_STYLES = {
  'Best Seller': { bg: '#F7941D', color: 'white' },
  'Fan Favorite': { bg: '#3CB043', color: 'white' },
  'New': { bg: '#e53e3e', color: 'white' },
  'House Special': { bg: '#805ad5', color: 'white' },
};

function MenuCard({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.06, duration: 0.5 }}
      whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(247,148,29,0.15)' }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-md transition-all duration-300 border border-orange-50"
    >
      {/* Image placeholder with gradient */}
      <div
        className="h-44 flex items-center justify-center text-6xl relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #FDF6EC, #fde8c2)' }}
      >
        <span className="transition-transform duration-300 group-hover:scale-110">
          {CATEGORY_ICONS[item.category] || '🍽️'}
        </span>
        {/* Badge */}
        {item.badge && (
          <span
            className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-xs font-bold shadow"
            style={BADGE_STYLES[item.badge] || { bg: '#F7941D', color: 'white' }}
          >
            {item.badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3
            className="font-black text-lg leading-tight"
            style={{ fontFamily: 'var(--font-display)', color: '#1A1A1A' }}
          >
            {item.name}
          </h3>
          <span
            className="text-xl font-black flex-shrink-0"
            style={{ fontFamily: 'var(--font-display)', color: '#F7941D' }}
          >
            ₱{item.price}
          </span>
        </div>
        <p className="text-gray-500 text-sm leading-relaxed mb-4">{item.description}</p>
        <button
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 hover:shadow-md"
          style={{ background: '#FDF6EC', color: '#F7941D', border: '1.5px solid #F7941D' }}
          onMouseEnter={(e) => { e.currentTarget.style.background = '#F7941D'; e.currentTarget.style.color = 'white'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = '#FDF6EC'; e.currentTarget.style.color = '#F7941D'; }}
        >
          <ShoppingBag size={15} /> Add to Order
        </button>
      </div>
    </motion.div>
  );
}

export default function Menu() {
  const [menuData, setMenuData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await axios.get('/api/menu', { timeout: 5000 });
        setMenuData(res.data.data);
      } catch (err) {
        console.warn('API unavailable, using fallback menu data.');
        setMenuData(FALLBACK_MENU);
        setError('Could not reach the server. Showing sample menu.');
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, []);

  const categories = menuData
    ? ['All', ...new Set(menuData.items.map((i) => i.category))]
    : [];

  const filtered =
    activeCategory === 'All'
      ? menuData?.items || []
      : menuData?.items.filter((i) => i.category === activeCategory) || [];

  return (
    <div className="section-padding" style={{ background: '#FDF6EC' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span
            className="inline-block px-4 py-1 rounded-full text-sm font-bold mb-4"
            style={{ background: 'rgba(247,148,29,0.12)', color: '#F7941D', fontFamily: 'var(--font-display)' }}
          >
            Our Menu
          </span>
          <h2
            className="text-4xl md:text-5xl font-black mb-4"
            style={{ fontFamily: 'var(--font-display)', color: '#1A1A1A' }}
          >
            What's <span style={{ color: '#F7941D' }}>Cooking?</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            From our signature lugaw to sweet merienda — everything made fresh, served hot.
          </p>
        </motion.div>

        {/* API Error Banner */}
        {error && (
          <div className="flex items-center gap-3 p-4 rounded-xl mb-8 text-sm"
            style={{ background: 'rgba(247,148,29,0.1)', color: '#d97b0e', border: '1px solid rgba(247,148,29,0.3)' }}>
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center py-24">
            <Loader2 size={40} className="animate-spin" style={{ color: '#F7941D' }} />
          </div>
        )}

        {/* Category Tabs */}
        {!loading && (
          <>
            <div className="flex flex-wrap gap-2 justify-center mb-10">
              {categories.map((cat) => (
                <motion.button
                  key={cat}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveCategory(cat)}
                  className="px-5 py-2 rounded-full text-sm font-bold transition-all duration-200"
                  style={
                    activeCategory === cat
                      ? { background: '#F7941D', color: 'white', boxShadow: '0 4px 15px rgba(247,148,29,0.4)' }
                      : { background: 'white', color: '#1A1A1A', border: '1.5px solid #e5e7eb' }
                  }
                >
                  {CATEGORY_ICONS[cat] || '🍽️'} {cat}
                </motion.button>
              ))}
            </div>

            {/* Menu Grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                {filtered.map((item, i) => (
                  <MenuCard key={item.id} item={item} index={i} />
                ))}
              </motion.div>
            </AnimatePresence>
          </>
        )}
      </div>
    </div>
  );
}
