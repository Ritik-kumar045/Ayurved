import React from 'react';
import { Facebook, Instagram, Youtube, Twitter, Linkedin, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-green-100 to-blue-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Get in touch */}
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-6">Get in touch</h3>
            <div className="space-y-4">
              <p className="text-gray-600">support@amrutam.global</p>
              <div className="space-y-2">
                <p className="font-medium text-gray-800">Amrutam Pharmaceuticals Pvt Ltd.,</p>
                <p className="text-gray-600">
                  chitragupt ganj, Nai Sadak, Lashkar,<br />
                  Gwalior - 474001
                </p>
              </div>
              <p className="text-gray-600">+91 9713171999</p>
            </div>
          </div>

          {/* Information */}
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-6">Information</h3>
            <div className="space-y-3">
              <a href="#" className="block text-gray-600 hover:text-green-600 transition-colors">About Us</a>
              <a href="#" className="block text-gray-600 hover:text-green-600 transition-colors">Terms and Conditions</a>
              <a href="#" className="block text-gray-600 hover:text-green-600 transition-colors">Privacy Policy</a>
              <a href="#" className="block text-gray-600 hover:text-green-600 transition-colors">Privacy Policy for Mobile Apps</a>
              <a href="#" className="block text-gray-600 hover:text-green-600 transition-colors">Shipping and Returns Policy</a>
              <a href="#" className="block text-gray-600 hover:text-green-600 transition-colors">International Delivery</a>
              <a href="#" className="block text-gray-600 hover:text-green-600 transition-colors">For Businesses, Hotels and Resorts</a>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-6">Subscribe to our Newsletter and join Amrutam Family today!</h3>
            <div className="flex gap-2 mb-6">
              <input 
                type="email" 
                placeholder="Your Email Address"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors font-medium">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-4 pt-8 border-t border-gray-200">
          <a href="#" className="w-10 h-10 bg-green-600 hover:bg-green-700 text-white rounded-full flex items-center justify-center transition-colors">
            <Facebook className="w-5 h-5" />
          </a>
          <a href="#" className="w-10 h-10 bg-green-600 hover:bg-green-700 text-white rounded-full flex items-center justify-center transition-colors">
            <Instagram className="w-5 h-5" />
          </a>
          <a href="#" className="w-10 h-10 bg-green-600 hover:bg-green-700 text-white rounded-full flex items-center justify-center transition-colors">
            <Youtube className="w-5 h-5" />
          </a>
          <a href="#" className="w-10 h-10 bg-green-600 hover:bg-green-700 text-white rounded-full flex items-center justify-center transition-colors">
            <Twitter className="w-5 h-5" />
          </a>
          <a href="#" className="w-10 h-10 bg-green-600 hover:bg-green-700 text-white rounded-full flex items-center justify-center transition-colors">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="#" className="w-10 h-10 bg-green-600 hover:bg-green-700 text-white rounded-full flex items-center justify-center transition-colors">
            <MapPin className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;