"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineMail, HiOutlineUser, HiOutlineSparkles } from 'react-icons/hi';
import { IoMdPaperPlane } from 'react-icons/io';
import { BsBook, BsStars } from 'react-icons/bs';
import { FaRegEnvelope, FaFeatherAlt } from 'react-icons/fa';
import { GiWisdom } from 'react-icons/gi';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsLoading(false);
    setIsSubmitted(true);
    setEmail('');
    setName('');
    
    // Reset success message after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  };

  const floatingIconsVariants = {
    animate: (i) => ({
      y: [0, -15, 0],
      rotate: [0, i % 2 === 0 ? 5 : -5, 0],
      transition: {
        duration: 4 + i,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
      },
    }),
  };

  return (
    <section className="relative py-16 md:py-24 lg:py-32 bg-gradient-to-br from-[#F0F0DB] via-[#F0F0DB] to-[#E1D9BC] overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="absolute -top-20 -right-20 w-80 h-80 bg-[#30364F]/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#ACBAC4]/20 rounded-full blur-3xl"
        />

        {/* Floating Icons */}
        <motion.div
          custom={0}
          variants={floatingIconsVariants}
          animate="animate"
          className="absolute top-20 left-10 text-[#30364F]/10 hidden lg:block"
        >
          <GiWisdom size={60} />
        </motion.div>
        <motion.div
          custom={1}
          variants={floatingIconsVariants}
          animate="animate"
          className="absolute bottom-20 right-10 text-[#30364F]/10 hidden lg:block"
        >
          <FaFeatherAlt size={50} />
        </motion.div>
        <motion.div
          custom={2}
          variants={floatingIconsVariants}
          animate="animate"
          className="absolute top-40 right-40 text-[#30364F]/10 hidden lg:block"
        >
          <BsStars size={40} />
        </motion.div>

        {/* Pattern Overlay */}
        <div className="absolute inset-0 opacity-5">
          <div 
            className="absolute inset-0" 
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, #30364F 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }} 
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-4xl mx-auto"
        >
          {/* Header Section */}
          <motion.div variants={itemVariants} className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-[#30364F]/10 px-4 py-2 rounded-full mb-6">
              <HiOutlineSparkles className="w-5 h-5 text-[#30364F]" />
              <span className="text-sm font-medium text-[#30364F]">Stay Updated</span>
            </div>
            
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-[#30364F] mb-4">
              Join the Circle of
              <span className="relative inline-block ml-3">
                Wisdom
                <motion.span
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="absolute bottom-2 left-0 h-3 bg-[#E1D9BC]/50 -z-10"
                />
              </span>
            </h2>
            
            <p className="text-lg md:text-xl text-[#30364F]/70 max-w-2xl mx-auto">
              Subscribe to our newsletter and embark on a journey through articles, 
              research papers, and timeless wisdom delivered to your inbox.
            </p>
          </motion.div>

          {/* Newsletter Form Card */}
          <motion.div
            variants={itemVariants}
            className="relative bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-6 md:p-8 lg:p-10 border border-[#ACBAC4]/20"
          >
            {/* Decorative Corner Elements */}
            <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-[#30364F]/20 rounded-tl-3xl" />
            <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-[#30364F]/20 rounded-tr-3xl" />
            <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-[#30364F]/20 rounded-bl-3xl" />
            <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-[#30364F]/20 rounded-br-3xl" />

            <AnimatePresence mode="wait">
              {isSubmitted ? (
                // Success Message
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="text-center py-12"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <IoMdPaperPlane className="w-8 h-8 text-green-600" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-[#30364F] mb-3">
                    Welcome to the Circle!
                  </h3>
                  <p className="text-[#30364F]/70 text-lg mb-6">
                    Thank you for subscribing. Check your inbox for a special welcome message.
                  </p>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="inline-block"
                  >
                    <BsBook className="w-8 h-8 text-[#30364F]/30" />
                  </motion.div>
                </motion.div>
              ) : (
                // Form
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  {/* Name Input */}
                  <div className="relative">
                    <label 
                      htmlFor="name" 
                      className="block text-sm font-medium text-[#30364F] mb-2"
                    >
                      Your Name
                    </label>
                    <div className="relative">
                      <HiOutlineUser className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#30364F]/40" />
                      <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        onFocus={() => setFocusedField('name')}
                        onBlur={() => setFocusedField(null)}
                        required
                        className={`
                          w-full pl-12 pr-4 py-4 rounded-xl border-2 
                          transition-all duration-300 outline-none
                          ${focusedField === 'name' 
                            ? 'border-[#30364F] bg-white shadow-lg' 
                            : 'border-[#ACBAC4]/30 bg-white/50 hover:bg-white'
                          }
                          text-[#30364F] placeholder-[#30364F]/40
                        `}
                        placeholder="Enter your name"
                      />
                      <AnimatePresence>
                        {focusedField === 'name' && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0 }}
                            className="absolute right-4 top-1/2 -translate-y-1/2"
                          >
                            <HiOutlineSparkles className="w-5 h-5 text-[#30364F]" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Email Input */}
                  <div className="relative">
                    <label 
                      htmlFor="email" 
                      className="block text-sm font-medium text-[#30364F] mb-2"
                    >
                      Email Address
                    </label>
                    <div className="relative">
                      <FaRegEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#30364F]/40" />
                      <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        required
                        className={`
                          w-full pl-12 pr-4 py-4 rounded-xl border-2 
                          transition-all duration-300 outline-none
                          ${focusedField === 'email' 
                            ? 'border-[#30364F] bg-white shadow-lg' 
                            : 'border-[#ACBAC4]/30 bg-white/50 hover:bg-white'
                          }
                          text-[#30364F] placeholder-[#30364F]/40
                        `}
                        placeholder="Enter your email"
                      />
                      <AnimatePresence>
                        {focusedField === 'email' && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0 }}
                            className="absolute right-4 top-1/2 -translate-y-1/2"
                          >
                            <HiOutlineMail className="w-5 h-5 text-[#30364F]" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`
                      w-full relative overflow-hidden group
                      px-8 py-4 bg-[#30364F] text-[#F0F0DB] font-medium 
                      rounded-xl transition-all duration-300
                      ${isLoading ? 'opacity-80 cursor-not-allowed' : 'hover:shadow-xl hover:shadow-[#30364F]/20'}
                    `}
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {isLoading ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                          />
                          <span>Subscribing...</span>
                        </>
                      ) : (
                        <>
                          <IoMdPaperPlane className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                          <span>Join the Circle of Wisdom</span>
                        </>
                      )}
                    </span>
                    <motion.div
                      initial={{ x: '-100%' }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 bg-[#1f2538]"
                    />
                  </motion.button>

                  {/* Privacy Notice */}
                  <p className="text-xs text-center text-[#30364F]/50 mt-4">
                    By subscribing, you agree to receive wisdom-filled emails. 
                    We respect your privacy and will never share your information.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Benefits Section */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12"
          >
            {[
              {
                icon: <BsBook className="w-6 h-6" />,
                title: "Weekly Articles",
                description: "Curated wisdom from scholars worldwide"
              },
              {
                icon: <GiWisdom className="w-6 h-6" />,
                title: "Research Insights",
                description: "Exclusive previews of new research papers"
              },
              {
                icon: <FaFeatherAlt className="w-6 h-6" />,
                title: "Event Invitations",
                description: "Early access to scholarly events and discussions"
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="text-center p-6 rounded-2xl bg-white/30 backdrop-blur-sm border border-[#ACBAC4]/20"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-[#30364F]/10 rounded-full text-[#30364F] mb-4">
                  {benefit.icon}
                </div>
                <h3 className="font-semibold text-[#30364F] mb-2">{benefit.title}</h3>
                <p className="text-sm text-[#30364F]/60">{benefit.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}