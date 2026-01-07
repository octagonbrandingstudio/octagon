import { Link } from 'wouter';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white py-16">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">O</span>
              </div>
              <span className="font-bold text-xl">Octagon Media</span>
            </div>
            <p className="text-gray-400 text-sm">
              Premium digital marketing agency delivering results-driven solutions for your business growth.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <Link href="/">
                  <a className="hover:text-orange-600 transition-colors">Home</a>
                </Link>
              </li>
              <li>
                <Link href="/services">
                  <a className="hover:text-orange-600 transition-colors">Services</a>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <a className="hover:text-orange-600 transition-colors">About Us</a>
                </Link>
              </li>
              <li>
                <Link href="/blog">
                  <a className="hover:text-orange-600 transition-colors">Blog</a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <Link href="/services/seo">
                  <a className="hover:text-orange-600 transition-colors">SEO</a>
                </Link>
              </li>
              <li>
                <Link href="/services/social-media">
                  <a className="hover:text-orange-600 transition-colors">Social Media Marketing</a>
                </Link>
              </li>
              <li>
                <Link href="/services/ppc">
                  <a className="hover:text-orange-600 transition-colors">PPC Ads</a>
                </Link>
              </li>
              <li>
                <Link href="/services/video-editing">
                  <a className="hover:text-orange-600 transition-colors">Video Editing</a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-start gap-2">
                <Mail size={16} className="text-orange-600 mt-1 flex-shrink-0" />
                <a href="mailto:octagonbrandingstudio@gmail.com" className="hover:text-orange-600 transition-colors">
                  octagonbrandingstudio@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone size={16} className="text-orange-600 mt-1 flex-shrink-0" />
                <a href="tel:9327039289" className="hover:text-orange-600 transition-colors">
                  +91 93270 39289
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-orange-600 mt-1 flex-shrink-0" />
                <span>Ahmedabad, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2024 Octagon Media. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-gray-400 hover:text-orange-600 transition-colors">
              <Facebook size={20} />
            </a>
            <a href="#" className="text-gray-400 hover:text-orange-600 transition-colors">
              <Twitter size={20} />
            </a>
            <a href="#" className="text-gray-400 hover:text-orange-600 transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="#" className="text-gray-400 hover:text-orange-600 transition-colors">
              <Instagram size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
