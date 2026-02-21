"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { HiMenu, HiX } from 'react-icons/hi';           // hamburger & close
import { FaBookOpen } from 'react-icons/fa';           // scholarly / wisdom icon

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about-us' },
    { name: 'Articles', href: '/articles' },
    { name: 'Research Papers', href: '/research-papers' },
    { name: 'Events', href: '/events' },
    { name: 'Contact Us', href: '/contact-us' },
  ];

  return (
    <header className="bg-[#F0F0DB] shadow-sm border-b border-[#ACBAC4]/30 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          
          {/* Logo + Title */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="text-[#30364F] text-2xl md:text-3xl transition-transform group-hover:scale-105">
              <FaBookOpen />
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-xl md:text-2xl text-[#30364F] tracking-tight">
                Baitul Hikmah
              </span>
              <span className="text-xs md:text-sm text-[#ACBAC4] font-medium -mt-1">
                House of Wisdom
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`
                  px-4 py-2 rounded-md text-[#30364F] font-medium
                  hover:bg-[#E1D9BC]/70 hover:text-[#30364F]
                  transition-colors duration-200
                `}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            className="md:hidden text-[#30364F] focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <HiX className="w-8 h-8" />
            ) : (
              <HiMenu className="w-8 h-8" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-[#F0F0DB] border-t border-[#ACBAC4]/30 shadow-lg">
          <nav className="flex flex-col py-4 px-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`
                  block px-4 py-3 rounded-lg text-[#30364F] font-medium
                  hover:bg-[#E1D9BC] transition-colors duration-200
                `}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}