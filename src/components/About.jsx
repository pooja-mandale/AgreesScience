import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, User } from 'lucide-react';
import { COMPANY_INFO } from '../constants';
import aboutImg from '../assets/image- 9.jpeg';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src={aboutImg} 
                alt="Fertilizer Production" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Owner Info Float */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4 max-w-xs border border-gray-100">
              <div className="bg-primary-100 p-3 rounded-full">
                <User className="text-primary-600" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Owner</p>
                <p className="text-lg font-bold text-gray-900">{COMPANY_INFO.owner}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary-600 font-bold tracking-widest uppercase text-sm">About Us</span>
            <h2 className="mt-2 text-4xl font-extrabold text-gray-900 sm:text-5xl">
              High-Quality NPK Fertilizers for Sustainable Farming
            </h2>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              At <span className="font-bold text-primary-700">{COMPANY_INFO.name}</span>, we are dedicated to helping farmers achieve peak productivity. 
              Our premium NPK fertilizers are scientifically formulated to provide essential nutrients that crops need at every stage of their growth.
            </p>
            
            <div className="mt-10 space-y-4">
              {[
                "Enhanced Soil Health",
                "Optimized Nutrient Delivery",
                "Increased Crop Yield & Quality",
                "Reliable Supplier Network"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="text-primary-500" size={20} />
                  <span className="text-gray-800 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <p className="mt-8 text-gray-600 italic border-l-4 border-primary-500 pl-4 py-2">
              "Our mission is to empower rural agriculture with modern science and reliable products."
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
