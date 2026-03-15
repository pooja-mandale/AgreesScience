import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Phone, Mail, MapPin, User, MessageCircle } from 'lucide-react';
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

const InquiryForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const message = `Hello, I want inquiry about NPK Fertilizer.\nName: ${formData.name}\nMobile: ${formData.mobile}\nEmail: ${formData.email}\nMessage: ${formData.message}`;
    const encMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber.replace('+', '')}?text=${encMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary-900 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          {/* Contact Info */}
          <div className="lg:w-2/5 p-12 lg:p-16 bg-primary-800 text-white">
            <h2 className="text-4xl font-extrabold mb-8">Get in Touch</h2>
            <p className="text-primary-100 mb-12 text-lg">
              Have questions about our products or need a consultation? Fill out the form and we'll get back to you as soon as possible.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-primary-700/50 p-3 rounded-2xl text-primary-300">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl">Office</h4>
                  <p className="text-primary-100">{COMPANY_INFO.address.line1}, {COMPANY_INFO.address.line2}</p>
                  <p className="text-primary-100">{COMPANY_INFO.address.state}, {COMPANY_INFO.address.pin}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary-700/50 p-3 rounded-2xl text-[#25D366]">
                  <WhatsAppSVG size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl">WhatsApp Inquiry</h4>
                  <p className="text-primary-100">{COMPANY_INFO.whatsappNumber}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary-700/50 p-3 rounded-2xl text-primary-300">
                  <User size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl">Director</h4>
                  <p className="text-primary-100">{COMPANY_INFO.owner}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:w-3/5 p-12 lg:p-16 bg-white">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="mobile" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Mobile Number</label>
                  <input
                    type="tel"
                    id="mobile"
                    name="mobile"
                    required
                    value={formData.mobile}
                    onChange={handleChange}
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all"
                    placeholder="+91 00000 00000"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all resize-none"
                  placeholder="Tell us about your requirements..."
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-5 bg-[#25D366] text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-[#20bd5a] transition-all shadow-xl shadow-green-100"
              >
                Send Inquiry via WhatsApp <WhatsAppSVG size={20} />
              </motion.button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

// Re-using User icon for Director if needed, or import from lucide-react
const UserIcon = ({ size }) => <User size={size} />;

export default InquiryForm;
