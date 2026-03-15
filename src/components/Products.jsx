import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, MessageCircle } from 'lucide-react';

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
import { PRODUCTS } from '../constants';

const Products = () => {
  return (
    <section id="products" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary-600 font-bold tracking-widest uppercase text-sm"
          >
            Our Catalog
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mt-2 text-4xl font-extrabold text-gray-900"
          >
            Premium NPK Products
          </motion.h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our range of high-performance fertilizers designed for diverse agricultural needs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col h-full"
            >
              <div className="relative h-64 overflow-hidden group">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary-900/10 group-hover:bg-transparent transition-all" />
              </div>
              
              <div className="p-8 flex flex-col grow">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{product.name}</h3>
                <p className="text-gray-600 mb-6 flex-grow">{product.description}</p>
                <a
                  href="#contact"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary-100 text-primary-700 rounded-xl font-bold hover:bg-primary-600 hover:text-white transition-all group"
                >
                  <WhatsAppSVG size={18} />
                  Inquiry Now
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
