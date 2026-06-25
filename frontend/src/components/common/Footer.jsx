import React from 'react';
import { Link } from 'react-router-dom';
import { MdStorefront } from 'react-icons/md';
import { FiMail, FiPhone, FiMapPin, FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <MdStorefront className="text-blue-400 text-2xl" />
              <span className="font-bold text-xl text-white">Prodigy<span className="text-blue-400">Store</span></span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Your trusted local e-commerce destination. Quality products, fast delivery, exceptional service.
            </p>
            <div className="flex gap-3">
              {[FiFacebook, FiTwitter, FiInstagram].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'Products', to: '/products' },
                { label: 'My Orders', to: '/orders' },
                { label: 'My Profile', to: '/profile' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-white transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <FiMail size={14} /><span>support@prodigystore.com</span>
              </li>
              <li className="flex items-center gap-2">
                <FiPhone size={14} /><span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2">
                <FiMapPin size={14} /><span>Mumbai, Maharashtra, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
          <p>© {new Date().getFullYear()} Prodigy InfoTech. All rights reserved.</p>
          <p>Built for Prodigy InfoTech Internship — Task 03</p>
        </div>
      </div>
    </footer>
  );
}
