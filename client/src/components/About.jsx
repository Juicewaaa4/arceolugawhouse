import { motion } from 'framer-motion';
import { Heart, Users, Star } from 'lucide-react';

export default function About() {
  return (
    <div className="section-padding" style={{ background: '#1A1A1A' }}>
      <div className="container-center">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span
              className="block text-sm font-bold mb-4 uppercase tracking-widest"
              style={{ color: '#F7941D', fontFamily: 'var(--font-display)' }}
            >
              Our Story
            </span>
            
            <h2
              className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              A New Tradition Born in <span style={{ color: '#F7941D' }}>2023</span>
            </h2>
            
            <p className="text-gray-300 text-lg mb-6 leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
              What started as a simple passion project in 2023 has quickly grown into Quezon City's favorite comfort food destination. We realized that in our fast-paced world, people were craving the genuine, home-cooked warmth of authentic Filipino lugaw.
            </p>
            
            <p className="text-gray-300 text-lg mb-8 leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
              At <strong>Arceo's Sarap Lugaw House</strong>, we don't take shortcuts. Every bowl is crafted with patience, using traditional techniques and the freshest ingredients, serving up memories in every spoonful.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mt-10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(60,176,67,0.15)' }}>
                  <Heart size={24} style={{ color: '#3CB043' }} />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1" style={{ fontFamily: 'var(--font-display)' }}>Cooked with Love</h4>
                  <p className="text-sm text-gray-400">Authentic recipes made fresh every single day.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(247,148,29,0.15)' }}>
                  <Users size={24} style={{ color: '#F7941D' }} />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1" style={{ fontFamily: 'var(--font-display)' }}>Community First</h4>
                  <p className="text-sm text-gray-400">Bringing the neighborhood together, one bowl at a time.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Visual Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Background decorative blob */}
            <div 
              className="absolute inset-0 blur-3xl opacity-20 rounded-full"
              style={{ background: 'linear-gradient(135deg, #F7941D, #3CB043)', transform: 'scale(0.9)' }}
            />
            
            <div className="relative rounded-3xl overflow-hidden shadow-2xl" style={{ border: '2px solid rgba(255,255,255,0.05)' }}>
              <img 
                src="https://images.unsplash.com/photo-1548943487-a2e4f43b4851?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Hot bowl of Lugaw" 
                className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] to-transparent opacity-80" />
              
              {/* Overlay Badge */}
              <div 
                className="absolute bottom-8 left-8 right-8 p-6 rounded-2xl backdrop-blur-md"
                style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)' }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center p-2 shadow-lg">
                    <img src="/logo/arceologo.jpg" alt="Logo" className="w-full h-full object-cover rounded-full" />
                  </div>
                  <div>
                    <div className="flex gap-1 mb-1">
                      {[1,2,3,4,5].map(i => <Star key={i} size={14} style={{ color: '#F7941D' }} fill="#F7941D" />)}
                    </div>
                    <p className="text-white font-bold" style={{ fontFamily: 'var(--font-display)' }}>"The best lugaw in town!"</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
