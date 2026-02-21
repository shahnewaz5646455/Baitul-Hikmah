// components/Footer.tsx
import React from 'react';
import Link from 'next/link';
import { FaBookOpen, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import { FaTwitter, FaFacebookF, FaLinkedinIn, FaInstagram } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/aboutus' },
    { name: 'Articles', href: '/articles' },
    { name: 'Research Papers', href: '/research-papers' },
    { name: 'Events', href: '/events' },
    { name: 'Contact Us', href: '/contactus' },
  ];

  return (
    <footer className="bg-[#30364F] text-[#F0F0DB] pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
          
          {/* Column 1: Logo & Description */}
          <div className="md:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <FaBookOpen className="text-[#E1D9BC] text-3xl" />
              <div>
                <h3 className="font-serif font-bold text-2xl text-[#F0F0DB] tracking-tight">
                  Baitul Hikmah
                </h3>
                <p className="text-sm text-[#ACBAC4] mt-1">
                  House of Wisdom
                </p>
              </div>
            </Link>
            <p className="text-[#ACBAC4] text-sm leading-relaxed mb-6 max-w-md">
              A dedicated platform for scholarly research, knowledge sharing, and intellectual discourse inspired by the legacy of wisdom and learning.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-4">
              <a href="#" className="text-[#ACBAC4] hover:text-[#E1D9BC] transition-colors">
                <FaTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-[#ACBAC4] hover:text-[#E1D9BC] transition-colors">
                <FaFacebookF className="w-5 h-5" />
              </a>
              <a href="#" className="text-[#ACBAC4] hover:text-[#E1D9BC] transition-colors">
                <FaLinkedinIn className="w-5 h-5" />
              </a>
              <a href="#" className="text-[#ACBAC4] hover:text-[#E1D9BC] transition-colors">
                <FaInstagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-semibold text-[#F0F0DB] text-lg mb-5 border-b border-[#ACBAC4]/30 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[#ACBAC4] hover:text-[#E1D9BC] transition-colors duration-200 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E1D9BC]/60"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h4 className="font-semibold text-[#F0F0DB] text-lg mb-5 border-b border-[#ACBAC4]/30 pb-2">
              Contact Us
            </h4>
            <ul className="space-y-4 text-sm text-[#ACBAC4]">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-[#E1D9BC] mt-1 flex-shrink-0" />
                <span>Dhaka, Bangladesh</span>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-[#E1D9BC] flex-shrink-0" />
                <span>info@baitulhikmah.org</span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-[#E1D9BC] flex-shrink-0" />
                <span>+880 1234 567890</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#ACBAC4]/30 text-center md:text-left">
          <p className="text-sm text-[#ACBAC4]">
            © {currentYear} Baitul Hikmah. All rights reserved. 
            <span className="mx-2">|</span>
            <Link href="/privacy" className="hover:text-[#E1D9BC] transition-colors">
              Privacy Policy
            </Link>
            <span className="mx-2">|</span>
            <Link href="/terms" className="hover:text-[#E1D9BC] transition-colors">
              Terms of Use
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}