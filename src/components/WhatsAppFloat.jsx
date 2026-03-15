import React from 'react';
import { motion } from 'framer-motion';
import { COMPANY_INFO } from '../constants';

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

const WhatsAppFloat = () => {
  return (
    <motion.a
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      href={`https://wa.me/${COMPANY_INFO.whatsappNumber.replace('+', '')}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 bg-[#25D366] text-white p-3 md:p-4 rounded-full shadow-2xl flex items-center justify-center group"
    >
      <WhatsAppSVG size={28} className="md:w-8 md:h-8" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-bold whitespace-nowrap ml-0 group-hover:ml-2">
        Chat with us
      </span>
    </motion.a>
  );
};

export default WhatsAppFloat;
