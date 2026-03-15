import React from 'react';
import { Leaf, MapPin, User, ChevronRight } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center">
              <Leaf className="h-8 w-8 text-primary-500 mr-2" />
              <span className="text-2xl font-bold">{COMPANY_INFO.name}</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Providing premium NPK fertilizers to help farmers achieve better growth and healthier crops across India.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-primary-500">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Products', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-gray-400 hover:text-white flex items-center gap-2 group transition-all">
                    <ChevronRight size={16} className="text-primary-700 group-hover:text-primary-500" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-primary-500">Contact Us</h4>
            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <MapPin className="text-primary-500 shrink-0 mt-1" size={20} />
                <span className="text-gray-400">
                  {COMPANY_INFO.address.line1}, {COMPANY_INFO.address.line2}<br />
                  {COMPANY_INFO.address.state} {COMPANY_INFO.address.pin}
                </span>
              </div>
              <div className="flex items-start gap-3">
                <User className="text-primary-500 shrink-0 mt-1" size={20} />
                <span className="text-gray-400">Owner: {COMPANY_INFO.owner}</span>
              </div>
            </div>
          </div>

          {/* Business Info */}
          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-primary-500">Business Hours</h4>
            <div className="space-y-2 text-gray-400">
              <p>Monday - Saturday</p>
              <p className="text-white font-bold">9:00 AM - 7:00 PM</p>
              <p className="pt-4 italic">Available for inquiry 24/7 via WhatsApp</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-12 pb-24 md:pb-0 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.</p>
          <div className="flex flex-col items-center md:items-end gap-1">
            <p>Developed and Designed by</p>
            <span className="text-primary-400 font-bold text-lg">Pooja Mandale</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
