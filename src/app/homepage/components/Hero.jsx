"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  const images = [
    {
      src: "/Images/heroImg1.jpg",
      alt: "Ancient library with towering shelves of knowledge",
    },
    {
      src: "/Images/heroImg2.jpg",
      alt: "Illuminated manuscript with golden details",
    },
    {
      src: "/Images/heroImg3.jpg",
      alt: "Scholars engaged in deep discussion",
    },
  ];

  // Simple floating animation variants
  const floatVariants = {
    float1: {
      y: [0, -20, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
      },
    },
    float2: {
      y: [0, -25, 0],
      transition: {
        duration: 7,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
      },
    },
    float3: {
      y: [0, -15, 0],
      transition: {
        duration: 5,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
      },
    },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  };

  return (
    <section className="relative min-h-screen bg-[#F0F0DB]  overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #30364F 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Main content container */}
      <div className="relative max-w-7xl mx-auto px-4  sm:px-6 lg:px-8 min-h-screen flex items-center">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center  py-8 md:py-10 lg:py-16 w-full"
        >
          {/* Left: Text Content */}
          <div className="text-center lg:text-left order-1 md:order-2  lg:order-1">
            {/* Decorative element */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 bg-[#30364F]/10 px-4 py-2 rounded-full mb-8"
            >
              <span className="w-2 h-2 bg-[#30364F] rounded-full animate-pulse" />
              <span className="text-sm font-medium text-[#30364F]">Since 2024 • Digital House of Wisdom</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-[#30364F] leading-tight tracking-tight"
            >
              Baitul
              <br />
              <span className="relative inline-block mt-2">
                Hikmah
                <motion.span 
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ delay: 1.5, duration: 1 }}
                  className="absolute bottom-2 left-0 h-3 bg-[#E1D9BC]/50 -z-10"
                />
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-6 text-xl md:text-2xl text-[#30364F]/80 font-medium italic"
            >
              "House of Wisdom"
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="mt-8 text-base sm:text-lg md:text-xl text-[#30364F]/70 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              A sanctuary for scholars, researchers, and seekers of knowledge. 
              Where ancient wisdom meets modern innovation, and every page turns 
              into a journey of discovery.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link
                href="/articles"
                className="group relative px-8 py-4 bg-[#30364F] text-[#F0F0DB] font-medium rounded-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-[#30364F]/20"
              >
                <span className="relative z-10">Explore Articles</span>
                <motion.div 
                  initial={{ x: '-100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-[#1f2538]"
                />
              </Link>
              
              <Link
                href="/research-papers"
                className="group relative px-8 py-4 border-2 border-[#30364F] text-[#30364F] font-medium rounded-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-[#30364F]/10"
              >
                <span className="relative z-10">View Research Papers</span>
                <motion.div 
                  initial={{ y: '100%' }}
                  whileHover={{ y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-[#E1D9BC]"
                />
              </Link>
            </motion.div>

            {/* Stats section */}
            <motion.div
              variants={itemVariants}
              className="mt-12 flex flex-wrap gap-8 justify-center lg:justify-start"
            >
              {[
                { number: '10K+', label: 'Articles' },
                { number: '500+', label: 'Research Papers' },
                { number: '50+', label: 'Events' },
              ].map((stat, index) => (
                <div key={index} className="text-center lg:text-left">
                  <div className="text-2xl font-bold text-[#30364F]">{stat.number}</div>
                  <div className="text-sm text-[#30364F]/60">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Simple Floating Images */}
          <div className="relative h-[500px] sm:h-[600px] lg:h-[700px] order-2 md:order-1 lg:order-2">
            {/* Mobile/Tablet Image Grid */}
            <div className="lg:hidden grid grid-cols-2 gap-4 h-full">
              {images.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className={`relative rounded-2xl overflow-hidden shadow-xl ${
                    index === 2 ? 'col-span-2 h-64' : 'h-48'
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover"
                    priority={index === 0}
                  />
                </motion.div>
              ))}
            </div>

            {/* Desktop - Three Simple Floating Images */}
            <div className="hidden lg:block relative w-full h-full">
              {/* Image 1 - Left */}
              <motion.div
                variants={floatVariants}
                animate="float1"
                className="absolute top-12 left-0 w-[280px] h-[350px] rounded-2xl overflow-hidden shadow-2xl"
                style={{ zIndex: 1 }}
              >
                <Image
                  src={images[0].src}
                  alt={images[0].alt}
                  fill
                  className="object-cover"
                  priority
                />
              </motion.div>

              {/* Image 2 - Right */}
              <motion.div
                variants={floatVariants}
                animate="float2"
                className="absolute top-0 right-0 w-[260px] h-[320px] rounded-2xl overflow-hidden shadow-2xl"
                style={{ zIndex: 2 }}
              >
                <Image
                  src={images[1].src}
                  alt={images[1].alt}
                  fill
                  className="object-cover"
                  priority
                />
              </motion.div>

              {/* Image 3 - Bottom Center */}
              <motion.div
                variants={floatVariants}
                animate="float3"
                className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-2xl"
                style={{ zIndex: 3 }}
              >
                <Image
                  src={images[2].src}
                  alt={images[2].alt}
                  fill
                  className="object-cover"
                  priority
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Gradient fade at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#F0F0DB] to-transparent pointer-events-none" />
    </section>
  );
}