"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HiOutlineMail, 
  HiOutlineLocationMarker, 
  HiOutlinePhone,
  HiOutlineUser,
  HiOutlineChat,
  HiOutlineClock,
  HiOutlineGlobe,
  HiOutlineCheckCircle,
  HiOutlinePaperAirplane
} from 'react-icons/hi';
import { 
  FaTelegramPlane, 
  FaWhatsapp, 
  FaTwitter, 
  FaLinkedinIn,
  FaYoutube,
  FaMosque
} from 'react-icons/fa';
import { 
  GiPrayerBeads, 
  GiMoonOrbit, 
  GiOpenBook,
  GiWisdom,
  GiRose
} from 'react-icons/gi';
import { BsFillSendFill } from 'react-icons/bs';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [focusedField, setFocusedField] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  // Contact information
  const contactInfo = [
    {
      icon: HiOutlineMail,
      title: "Email Us",
      details: ["contact@baitulhikmah.com", "support@baitulhikmah.com"],
      action: "Send Message",
      color: "from-blue-600 to-indigo-600"
    },
    {
      icon: HiOutlinePhone,
      title: "Call Us",
      details: ["+966 12 345 6789", "+1 234 567 8900"],
      action: "Call Now",
      color: "from-green-600 to-emerald-600"
    },
    {
      icon: HiOutlineLocationMarker,
      title: "Visit Us",
      details: ["Knowledge City, Madinah", "Saudi Arabia, 42311"],
      action: "Get Directions",
      color: "from-amber-600 to-orange-600"
    },
    {
      icon: HiOutlineClock,
      title: "Working Hours",
      details: ["Sun - Thu: 9:00 AM - 6:00 PM", "Fri - Sat: Closed"],
      action: "Schedule Meeting",
      color: "from-purple-600 to-pink-600"
    }
  ];

  // Social media links
  const socialLinks = [
    { icon: FaTwitter, name: "Twitter", link: "#", color: "hover:bg-blue-400" },
    { icon: FaTelegramPlane, name: "Telegram", link: "#", color: "hover:bg-blue-500" },
    { icon: FaWhatsapp, name: "WhatsApp", link: "#", color: "hover:bg-green-500" },
    { icon: FaLinkedinIn, name: "LinkedIn", link: "#", color: "hover:bg-blue-700" },
    { icon: FaYoutube, name: "YouTube", link: "#", color: "hover:bg-red-600" },
  ];

  // FAQ data
  const faqs = [
    {
      question: "How can I contribute research papers?",
      answer: "You can submit your research papers through our online submission system. Create an account, navigate to 'Submit Research' and follow the guidelines. Our editorial team will review your submission within 2-3 weeks."
    },
    {
      question: "Do you offer online courses?",
      answer: "Yes, we offer various online courses in Islamic studies, Arabic language, and research methodologies. Visit our 'Courses' section to see upcoming sessions and registration details."
    },
    {
      question: "How can I collaborate with scholars?",
      answer: "We facilitate collaborations through our community platform. Join our network, participate in discussions, and connect with scholars who share your research interests."
    },
    {
      question: "Are there any membership fees?",
      answer: "Basic membership is free and provides access to our community features. Premium membership, which includes additional resources and events, is available at a nominal annual fee."
    }
  ];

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
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-[#F0F0DB] to-[#E1D9BC] py-16 md:py-24 overflow-hidden">
      {/* Islamic Pattern Background */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              repeating-linear-gradient(45deg, 
                #30364F 0px, #30364F 1px, 
                transparent 1px, transparent 12px
              )
            `,
            backgroundSize: '20px 20px'
          }}
        />
      </div>

      {/* Decorative Elements */}
      <motion.div
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="absolute -top-20 -right-20 w-96 h-96 border-8 border-[#30364F]/5 rounded-full"
      />
      <motion.div
        animate={{ 
          rotate: [360, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-20 -left-20 w-80 h-80 border-8 border-[#ACBAC4]/10 rounded-full"
      />

      {/* Floating Icons */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-40 left-10 text-[#30364F]/10 hidden lg:block"
      >
        <GiWisdom size={60} />
      </motion.div>
      <motion.div
        animate={{ y: [0, -30, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
        className="absolute bottom-40 right-10 text-[#30364F]/10 hidden lg:block"
      >
        <GiPrayerBeads size={50} />
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#30364F]/10 px-4 py-2 rounded-full mb-6">
            <HiOutlineChat className="w-5 h-5 text-[#30364F]" />
            <span className="text-sm font-medium text-[#30364F]">Get in Touch</span>
          </div>

          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-[#30364F] mb-4">
            Contact
            <span className="relative inline-block mx-3">
              Us
              <motion.span
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="absolute bottom-2 left-0 h-3 bg-[#E1D9BC]/60 -z-10"
              />
            </span>
          </h1>

          <p className="text-lg md:text-xl text-[#30364F]/70 max-w-2xl mx-auto">
            Have questions about our research, community, or events? We'd love to hear from you. 
            Reach out to us through any of the channels below.
          </p>
        </motion.div>

        {/* Contact Info Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {contactInfo.map((info, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group relative bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-[#ACBAC4]/20 overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${info.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-[#30364F] text-[#F0F0DB] rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  <info.icon className="w-6 h-6" />
                </div>
                
                <h3 className="font-serif text-lg font-bold text-[#30364F] mb-2">
                  {info.title}
                </h3>
                
                {info.details.map((detail, idx) => (
                  <p key={idx} className="text-sm text-[#30364F]/70 mb-1">
                    {detail}
                  </p>
                ))}
                
                <button className="mt-4 text-sm text-[#30364F] font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                  {info.action}
                  <HiOutlinePaperAirplane className="w-3 h-3 rotate-45" />
                </button>
              </div>

              {/* Decorative Corner */}
              <div className="absolute bottom-0 right-0 w-12 h-12 bg-[#30364F]/5 rounded-tl-3xl" />
            </motion.div>
          ))}
        </motion.div>

        {/* Main Contact Form & Map Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-6 md:p-8 border border-[#ACBAC4]/20"
          >
            <div className="flex items-center gap-3 mb-6">
              <FaMosque className="w-8 h-8 text-[#30364F]/20" />
              <h2 className="font-serif text-2xl font-bold text-[#30364F]">
                Send us a Message
              </h2>
            </div>

            <AnimatePresence mode="wait">
              {isSubmitted ? (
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
                    transition={{ type: "spring", stiffness: 200 }}
                    className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <HiOutlineCheckCircle className="w-10 h-10 text-green-600" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-[#30364F] mb-3">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-[#30364F]/70">
                    Thank you for reaching out. We'll get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  {/* Name Field */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[#30364F] mb-2">
                      Your Name
                    </label>
                    <div className="relative">
                      <HiOutlineUser className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#30364F]/40" />
                      <input
                        type="text"
                        id="name"
                        value={formData.name}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('name')}
                        onBlur={() => setFocusedField(null)}
                        required
                        className={`
                          w-full pl-12 pr-4 py-3.5 rounded-xl border-2 
                          transition-all duration-300 outline-none
                          ${focusedField === 'name' 
                            ? 'border-[#30364F] bg-white shadow-lg' 
                            : 'border-[#ACBAC4]/30 bg-white/50 hover:bg-white'
                          }
                          text-[#30364F] placeholder-[#30364F]/40
                        `}
                        placeholder="Enter your full name"
                      />
                    </div>
                  </div>

                  {/* Email Field */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#30364F] mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <HiOutlineMail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#30364F]/40" />
                      <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        required
                        className={`
                          w-full pl-12 pr-4 py-3.5 rounded-xl border-2 
                          transition-all duration-300 outline-none
                          ${focusedField === 'email' 
                            ? 'border-[#30364F] bg-white shadow-lg' 
                            : 'border-[#ACBAC4]/30 bg-white/50 hover:bg-white'
                          }
                          text-[#30364F] placeholder-[#30364F]/40
                        `}
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>

                  {/* Subject Field */}
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-[#30364F] mb-2">
                      Subject
                    </label>
                    <div className="relative">
                      <HiOutlineChat className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#30364F]/40" />
                      <input
                        type="text"
                        id="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('subject')}
                        onBlur={() => setFocusedField(null)}
                        required
                        className={`
                          w-full pl-12 pr-4 py-3.5 rounded-xl border-2 
                          transition-all duration-300 outline-none
                          ${focusedField === 'subject' 
                            ? 'border-[#30364F] bg-white shadow-lg' 
                            : 'border-[#ACBAC4]/30 bg-white/50 hover:bg-white'
                          }
                          text-[#30364F] placeholder-[#30364F]/40
                        `}
                        placeholder="What is this regarding?"
                      />
                    </div>
                  </div>

                  {/* Message Field */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-[#30364F] mb-2">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className={`
                        w-full px-4 py-3.5 rounded-xl border-2 
                        transition-all duration-300 outline-none resize-none
                        ${focusedField === 'message' 
                          ? 'border-[#30364F] bg-white shadow-lg' 
                          : 'border-[#ACBAC4]/30 bg-white/50 hover:bg-white'
                        }
                        text-[#30364F] placeholder-[#30364F]/40
                      `}
                      placeholder="Write your message here..."
                    />
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`
                      w-full relative overflow-hidden group
                      px-8 py-4 bg-[#30364F] text-[#F0F0DB] font-medium 
                      rounded-xl transition-all duration-300
                      ${isSubmitting ? 'opacity-80 cursor-not-allowed' : 'hover:shadow-xl hover:shadow-[#30364F]/20'}
                    `}
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {isSubmitting ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                          />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <BsFillSendFill className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                          <span>Send Message</span>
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
                </motion.form>
              )}
            </AnimatePresence>

            {/* Islamic Decoration */}
            <div className="flex justify-center gap-2 mt-6">
              <GiRose className="w-4 h-4 text-[#30364F]/20" />
              <GiRose className="w-4 h-4 text-[#30364F]/30" />
              <GiRose className="w-4 h-4 text-[#30364F]/40" />
            </div>
          </motion.div>

          {/* Map & Social Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Map Placeholder */}
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-6 border border-[#ACBAC4]/20 h-[300px] relative overflow-hidden">
              <div className="absolute inset-0 bg-[#30364F] opacity-5">
                <div className="w-full h-full" style={{
                  backgroundImage: `radial-gradient(circle at 20px 20px, #30364F 2px, transparent 2px)`,
                  backgroundSize: '40px 40px'
                }} />
              </div>
              
              <div className="relative z-10 h-full flex flex-col items-center justify-center">
                <FaMosque className="w-16 h-16 text-[#30364F]/20 mb-4" />
                <h3 className="font-serif text-xl font-bold text-[#30364F] mb-2">
                  Baitul Hikmah
                </h3>
                <p className="text-[#30364F]/60 text-center mb-4">
                  Knowledge City, Madinah<br />
                  Saudi Arabia, 42311
                </p>
                <button className="px-6 py-2 bg-[#30364F] text-[#F0F0DB] rounded-lg text-sm hover:bg-[#30364F]/90 transition-colors">
                  Get Directions
                </button>
              </div>

              {/* Map Grid Overlay */}
              <div className="absolute inset-0 opacity-10">
                <div className="w-full h-full" style={{
                  backgroundImage: `linear-gradient(to right, #30364F 1px, transparent 1px),
                                   linear-gradient(to bottom, #30364F 1px, transparent 1px)`,
                  backgroundSize: '30px 30px'
                }} />
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-6 border border-[#ACBAC4]/20">
              <h3 className="font-serif text-xl font-bold text-[#30364F] mb-4">
                Connect With Us
              </h3>
              
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.link}
                    whileHover={{ y: -5, scale: 1.1 }}
                    className={`
                      flex items-center justify-center w-12 h-12 rounded-xl
                      bg-[#30364F] text-[#F0F0DB] ${social.color}
                      transition-all duration-300
                    `}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>

              <p className="text-sm text-[#30364F]/60 mt-4">
                Follow us on social media for daily wisdom, event updates, and research highlights.
              </p>
            </div>

            {/* Quick Response */}
            <div className="bg-gradient-to-r from-[#30364F] to-[#1f2538] rounded-3xl shadow-xl p-6 text-[#F0F0DB]">
              <div className="flex items-start gap-4">
                <HiOutlineClock className="w-8 h-8 opacity-50" />
                <div>
                  <h4 className="font-semibold mb-1">Quick Response Guarantee</h4>
                  <p className="text-sm opacity-70">
                    We typically respond within 24 hours during working days. 
                    For urgent matters, please use the phone numbers provided.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="font-serif text-3xl font-bold text-[#30364F] text-center mb-8">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-[#ACBAC4]/20 overflow-hidden"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between group"
                >
                  <span className="font-medium text-[#30364F]">{faq.question}</span>
                  <motion.span
                    animate={{ rotate: activeFaq === index ? 180 : 0 }}
                    className="text-[#30364F]"
                  >
                    ▼
                  </motion.span>
                </button>
                
                <AnimatePresence>
                  {activeFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-4 text-[#30364F]/70"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Footer Decoration */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <GiMoonOrbit className="w-8 h-8 text-[#30364F]/20 mx-auto" />
          <p className="text-sm text-[#30364F]/40 mt-2">
            "And speak to people good words." - Quran 2:83
          </p>
        </motion.div>
      </div>
    </section>
  );
}