"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { 
  HiOutlineUserGroup, 
  HiOutlineGlobe, 
  HiOutlineChat,
  HiOutlineHeart,
  HiOutlineBookOpen,
  HiOutlineAcademicCap,
  HiOutlineUsers,
  HiOutlineStar,
  HiOutlineMap,
  HiOutlineMail
} from 'react-icons/hi';
import { 
  GiMoonOrbit, 
  GiPrayerBeads, 
  GiOpenBook,
  GiWisdom,
  GiAngelWings,
  GiRose
} from 'react-icons/gi';
import { FaMosque, FaQuran, FaHandsHelping } from 'react-icons/fa';
import { BsFillChatQuoteFill } from 'react-icons/bs';

export default function Community() {
  const [activeMember, setActiveMember] = useState(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  // Community members data
  const members = [
    {
      id: 1,
      name: "Dr. Abdullah Al-Rashid",
      role: "Senior Scholar",
      expertise: "Islamic Philosophy",
      location: "Madinah, KSA",
      image: "/images/community1.png",
      bio: "Specializing in classical Islamic philosophy and its modern applications. Author of 15+ books on Islamic thought.",
      contributions: "50+ Research Papers • 20+ Books • 100+ Lectures",
      social: {
        twitter: "#",
        linkedin: "#",
        email: "#"
      },
      color: "from-amber-600 to-orange-600"
    },
    {
      id: 2,
      name: "Prof. Fatima Al-Zahra",
      role: "Quranic Studies",
      expertise: "Tafsir & Tajweed",
      location: "Cairo, Egypt",
      image: "/images/community2.png",
      bio: "Leading expert in Quranic sciences with 25 years of teaching experience at Al-Azhar University.",
      contributions: "30+ Research Papers • 500+ Students • 10+ Books",
      social: {
        twitter: "#",
        linkedin: "#",
        email: "#"
      },
      color: "from-emerald-600 to-teal-600"
    },
    {
      id: 3,
      name: "Dr. Yusuf Hassan",
      role: "Hadith Specialist",
      expertise: "Hadith Sciences",
      location: "Istanbul, Turkey",
      image: "/images/community3.png",
      bio: "Renowned hadith scholar focusing on authentication methodologies and contemporary applications.",
      contributions: "40+ Research Papers • 8 Books • International Speaker",
      social: {
        twitter: "#",
        linkedin: "#",
        email: "#"
      },
      color: "from-blue-600 to-indigo-600"
    },
    {
      id: 4,
      name: "Sheikh Mohammed Ali",
      role: "Community Leader",
      expertise: "Islamic Jurisprudence",
      location: "London, UK",
      image: "/images/community4.jpeg",
      bio: "Dedicated to bridging traditional Islamic scholarship with Western academic discourse.",
      contributions: "25+ Research Papers • Community Programs • Youth Mentor",
      social: {
        twitter: "#",
        linkedin: "#",
        email: "#"
      },
      color: "from-purple-600 to-pink-600"
    }
  ];

  // Community testimonials
  const testimonials = [
    {
      id: 1,
      text: "This community has transformed my understanding of Islamic scholarship. The wisdom shared here is invaluable.",
      author: "Ahmed Khan",
      role: "Researcher",
      location: "Malaysia",
      image: "/images/community5.png"
    },
    {
      id: 2,
      text: "A beacon of knowledge in the digital age. Grateful for the opportunity to learn from such distinguished scholars.",
      author: "Aisha Rahman",
      role: "PhD Candidate",
      location: "USA",
      image: "/images/community5.png"
    },
    {
      id: 3,
      text: "The discussions and research shared here have been instrumental in my academic journey. Jazakumullah khair.",
      author: "Omar Farooq",
      role: "Islamic Studies Student",
      location: "UAE",
      image: "/images/community5.png"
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

  const floatingVariants = {
    animate: (i) => ({
      y: [0, -10, 0],
      transition: {
        duration: 3 + i,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
      },
    }),
  };

  return (
    <section className="relative py-16 md:py-24 bg-gradient-to-b from-[#F0F0DB] to-[#E1D9BC] overflow-hidden">
      {/* Islamic Pattern Background */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20px 20px, #30364F 2px, transparent 2px),
              repeating-linear-gradient(45deg, transparent 0px, transparent 10px, #30364F10 10px, #30364F10 20px)
            `,
            backgroundSize: '40px 40px, 28px 28px'
          }}
        />
      </div>

      {/* Decorative Elements */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 right-20 w-64 h-64 border border-[#30364F]/10 rounded-full"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-20 left-20 w-48 h-48 border border-[#30364F]/10 rounded-full"
      />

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
            <HiOutlineUsers className="w-5 h-5 text-[#30364F]" />
            <span className="text-sm font-medium text-[#30364F]">Our Global Community</span>
          </div>

          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-[#30364F] mb-4">
            Join Our Circle of
            <span className="relative inline-block mx-3">
              Scholars
              <motion.span
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="absolute bottom-2 left-0 h-3 bg-[#E1D9BC]/60 -z-10"
              />
            </span>
          </h2>

          <p className="text-lg md:text-xl text-[#30364F]/70 max-w-3xl mx-auto">
            Connect with distinguished scholars, researchers, and seekers of knowledge 
            from around the world. Together, we preserve and advance Islamic scholarship.
          </p>

          {/* Community Stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-10">
            {[
              { icon: HiOutlineUsers, value: "10K+", label: "Global Members" },
              { icon: HiOutlineAcademicCap, value: "50+", label: "Scholars" },
              { icon: HiOutlineBookOpen, value: "500+", label: "Publications" },
              { icon: HiOutlineGlobe, value: "30+", label: "Countries" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-[#30364F] text-[#F0F0DB] rounded-full mb-2">
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="text-2xl font-bold text-[#30364F]">{stat.value}</div>
                <div className="text-sm text-[#30364F]/60">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Featured Scholars Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-20"
        >
          <h3 className="font-serif text-3xl font-bold text-[#30364F] text-center mb-10">
            Featured Scholars
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {members.map((member, index) => (
              <motion.div
                key={member.id}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                onHoverStart={() => setActiveMember(member.id)}
                onHoverEnd={() => setActiveMember(null)}
                className="relative group"
              >
                <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl overflow-hidden border border-[#ACBAC4]/20">
                  {/* Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${member.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                  {/* Image Container */}
                  <div className="relative h-64 overflow-hidden">
                    <motion.div
                      animate={floatingVariants.animate}
                      custom={index}
                      className="relative w-full h-full"
                    >
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </motion.div>
                    
                    {/* Islamic Pattern Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#30364F]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Name on Hover */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: activeMember === member.id ? 1 : 0, y: activeMember === member.id ? 0 : 20 }}
                      className="absolute bottom-4 left-4 right-4 text-white"
                    >
                      <h4 className="font-bold text-lg">{member.name}</h4>
                      <p className="text-sm opacity-90">{member.role}</p>
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h4 className="font-bold text-[#30364F] mb-1">{member.name}</h4>
                    <p className="text-sm text-[#30364F]/60 mb-2">{member.role}</p>
                    
                    {/* Expertise Tag */}
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="text-xs bg-[#E1D9BC] text-[#30364F] px-2 py-1 rounded-full">
                        {member.expertise}
                      </span>
                      <span className="text-xs bg-[#30364F]/10 text-[#30364F] px-2 py-1 rounded-full">
                        {member.location}
                      </span>
                    </div>

                    {/* Bio */}
                    <p className="text-sm text-[#30364F]/70 mb-3 line-clamp-2">
                      {member.bio}
                    </p>

                    {/* Contributions */}
                    <p className="text-xs text-[#30364F]/50 mb-4">
                      {member.contributions}
                    </p>

                    {/* Connect Button */}
                    <button className="w-full py-2 bg-[#30364F] text-[#F0F0DB] rounded-lg hover:bg-[#30364F]/90 transition-colors duration-300 text-sm font-medium flex items-center justify-center gap-2">
                      <HiOutlineChat className="w-4 h-4" />
                      Connect
                    </button>
                  </div>

                  {/* Decorative Element */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-[#30364F]/5 rounded-bl-3xl" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Community Engagement Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {/* Testimonials Carousel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-[#ACBAC4]/20"
          >
            <div className="flex items-center gap-2 mb-6">
              <BsFillChatQuoteFill className="w-8 h-8 text-[#30364F]/20" />
              <h3 className="font-serif text-2xl font-bold text-[#30364F]">
                Community Voices
              </h3>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={testimonialIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                    <Image
                      src={testimonials[testimonialIndex].image}
                      alt={testimonials[testimonialIndex].author}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-lg text-[#30364F] italic mb-2">
                      "{testimonials[testimonialIndex].text}"
                    </p>
                    <div>
                      <p className="font-semibold text-[#30364F]">
                        {testimonials[testimonialIndex].author}
                      </p>
                      <p className="text-sm text-[#30364F]/60">
                        {testimonials[testimonialIndex].role} • {testimonials[testimonialIndex].location}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Navigation Dots */}
                <div className="flex justify-center gap-2">
                  {testimonials.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setTestimonialIndex(idx)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        idx === testimonialIndex 
                          ? 'w-8 bg-[#30364F]' 
                          : 'bg-[#30364F]/30 hover:bg-[#30364F]/50'
                      }`}
                    />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Join Community CTA */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#30364F] to-[#1f2538] rounded-3xl shadow-xl p-8 text-[#F0F0DB] relative overflow-hidden"
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div 
                className="absolute inset-0"
                style={{
                  backgroundImage: `radial-gradient(circle at 20px 20px, #F0F0DB 2px, transparent 2px)`,
                  backgroundSize: '40px 40px'
                }}
              />
            </div>

            {/* Content */}
            <div className="relative z-10">
              <FaMosque className="w-12 h-12 mb-4 opacity-50" />
              
              <h3 className="font-serif text-3xl font-bold mb-4">
                Become a Member
              </h3>
              
              <p className="text-[#F0F0DB]/80 mb-6">
                Join our global community of scholars and researchers. Access exclusive content, 
                participate in discussions, and contribute to Islamic scholarship.
              </p>

              <ul className="space-y-3 mb-8">
                {[
                  "Access to research papers",
                  "Join study circles",
                  "Connect with scholars",
                  "Weekly newsletters"
                ].map((item, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center gap-2"
                  >
                    <GiRose className="w-4 h-4 text-[#E1D9BC]" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>

              <div className="flex gap-4">
                <button className="flex-1 px-6 py-3 bg-[#F0F0DB] text-[#30364F] rounded-xl font-medium hover:bg-[#E1D9BC] transition-colors duration-300 flex items-center justify-center gap-2">
                  <HiOutlineMail className="w-5 h-5" />
                  Join Now
                </button>
                <button className="px-6 py-3 border-2 border-[#F0F0DB] text-[#F0F0DB] rounded-xl font-medium hover:bg-[#F0F0DB]/10 transition-colors duration-300">
                  Learn More
                </button>
              </div>
            </div>

            {/* Floating Icons */}
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute bottom-4 right-4 opacity-10"
            >
              <GiAngelWings size={60} />
            </motion.div>
          </motion.div>
        </div>

        {/* Community Activities */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { icon: HiOutlineBookOpen, label: "Study Circles", count: "12 weekly" },
            { icon: HiOutlineChat, label: "Discussions", count: "500+ active" },
            { icon: HiOutlineHeart, label: "Community Support", count: "24/7" },
            { icon: HiOutlineMap, label: "Local Chapters", count: "15 cities" },
          ].map((activity, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="bg-white/50 backdrop-blur-sm rounded-xl p-4 text-center border border-[#ACBAC4]/20"
            >
              <activity.icon className="w-6 h-6 text-[#30364F] mx-auto mb-2" />
              <p className="text-sm font-medium text-[#30364F]">{activity.label}</p>
              <p className="text-xs text-[#30364F]/60">{activity.count}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}