import { motion } from 'framer-motion';

// Inline Facebook SVG (lucide-react has no Facebook export)
const FbIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
import { MessageCircle, MapPin, Phone, Mail } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Branches', href: '#branches' },
  { label: 'Contact', href: '#contact' },
];

const handleNav = (e, href) => {
  e.preventDefault();
  const target = document.querySelector(href);
  if (target) target.scrollIntoView({ behavior: 'smooth' });
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: '#111111', color: 'white' }}>
      <div className="container-center pt-16 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo/arceologo.jpg" alt="Logo" className="w-16 h-16 rounded-full object-cover ring-2" style={{ ringColor: '#F7941D' }} />
              <div>
                <p className="text-xl font-black" style={{ fontFamily: 'var(--font-display)', color: '#F7941D' }}>ARCEO'S</p>
                <p className="text-xs font-bold tracking-widest uppercase" style={{ color: '#3CB043' }}>Sarap Lugaw House</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-6">
              Born in 2023, serving warm, hearty, and authentic Filipino lugaw and comfort food.
              <em className="text-gray-500"> Sarap na Sarap, Bawat Kutsara!</em>
            </p>
            {/* Social */}
            <div className="flex gap-3">
              <a href="https://facebook.com/arceosluqawhouse" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:scale-110"
                style={{ background: '#1877F2' }} aria-label="Facebook">
                <FbIcon size={18} />
              </a>
              <a href="https://m.me/arceosluqawhouse" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:scale-110"
                style={{ background: 'linear-gradient(135deg, #0084FF, #a033ff)' }} aria-label="Messenger">
                <MessageCircle size={18} className="text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-black text-white mb-4" style={{ fontFamily: 'var(--font-display)' }}>Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={(e) => handleNav(e, link.href)}
                    className="text-gray-400 text-sm hover:text-[#F7941D] transition-colors duration-200 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F7941D] opacity-60" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-black text-white mb-4" style={{ fontFamily: 'var(--font-display)' }}>Contact</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <MapPin size={15} className="mt-0.5 flex-shrink-0" style={{ color: '#F7941D' }} />
                <span>8 Fernandez, Quezon City, Philippines</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={15} className="flex-shrink-0" style={{ color: '#F7941D' }} />
                <span>+63 917 123 4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={15} className="flex-shrink-0" style={{ color: '#F7941D' }} />
                <span>hello@arceoslugaw.ph</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm">
            © {year} Arceo's Sarap Lugaw House. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Made with ❤️ in Bulacan, Philippines 🇵🇭
          </p>
        </div>
      </div>
    </footer>
  );
}
