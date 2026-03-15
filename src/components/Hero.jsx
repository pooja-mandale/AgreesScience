import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, MessageCircle } from 'lucide-react';
import heroBg from '../assets/image-8.jpeg';

const WhatsAppSVG = ({ size = 24, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-4.821 4.754a8.117 8.117 0 01-3.848-.971l-.276-.164-2.858.75.761-2.787-.181-.288a8.103 8.103 0 01-1.242-4.28c0-4.48 3.645-8.125 8.126-8.125 2.17 0 4.21.844 5.744 2.379 1.533 1.535 2.378 3.575 2.378 5.746 0 4.481-3.645 8.126-8.126 8.126M12.003 21c2.43 0 4.715-.947 6.433-2.665A9.066 9.066 0 0021 11.9a9.123 9.123 0 00-2.667-6.433A9.123 9.123 0 0011.9 2.667 9.117 9.117 0 002.665 11.9c0 2.178.61 4.305 1.764 6.148L2.667 21l3.074-.806A9.037 9.037 0 0012.003 21" />
  </svg>
);

const Hero = () => {
  return (
    <section id="home" className="relative h-screen bg-primary-900 overflow-hidden">
      {/* Background Image / Gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900 via-primary-900/80 to-transparent z-10" />
        <img 
          src={heroBg} 
          alt="Agriculture" 
          className="w-full h-full object-cover opacity-60"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
            Premium <span className="text-primary-400">NPK Fertilizer</span> for Better Crop Growth
          </h1>
          <p className="mt-6 text-xl text-gray-200">
            Empowering farmers with high-quality nutrients for healthier soil and bountiful harvests. 
            Agrees Science Pvt Ltd - Your trusted partner in modern agriculture.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#products"
              className="px-8 py-4 bg-primary-500 text-white rounded-full font-bold flex items-center justify-center gap-2 hover:bg-primary-600 transition-all shadow-xl shadow-primary-900/20"
            >
              View Products <ArrowRight size={20} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="px-8 py-4 bg-white text-primary-900 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-gray-100 transition-all shadow-lg"
            >
              <WhatsAppSVG size={20} className="text-[#25D366]" />
              Contact Us
            </motion.a>
          </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white flex flex-col items-center cursor-pointer"
        onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-sm font-medium mb-2 uppercase tracking-widest opacity-70">Scroll Down</span>
        <ChevronDown size={24} className="text-primary-400" />
      </motion.div>
    </section>
  );
};

export default Hero;
