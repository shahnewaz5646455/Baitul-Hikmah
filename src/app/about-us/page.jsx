"use client";
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { 
  HiOutlineBookOpen, 
  HiOutlineUsers, 
  HiOutlineGlobe,
  HiOutlineHeart,
  HiOutlineSparkles,
  HiOutlineAcademicCap,
  HiOutlineClock,
  HiOutlineFlag
} from 'react-icons/hi';
import { 
  GiWisdom, 
  GiOpenBook, 
  GiPrayerBeads,
  GiMoonOrbit,
  GiRose,
  GiScrollQuill,
  GiAngelWings,
  GiAncientSword, // Using GiAncientSword instead of GiAncientScroll
  GiScrollUnfurled // Alternative scroll icon
} from 'react-icons/gi';
import { 
  FaQuran, 
  FaMosque, 
  FaFeatherAlt,
  FaHandsHelping,
  FaBalanceScale
} from 'react-icons/fa';
import { BsFillTreeFill, BsClockHistory } from 'react-icons/bs';

export default function AboutPage() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 100]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0.8]);

  // Timeline data
  const timeline = [
    {
      year: "2020",
      title: "Foundation",
      description: "Baitul Hikmah was established as a digital sanctuary for Islamic scholarship.",
      icon: GiScrollUnfurled // Using GiScrollUnfurled instead
    },
    {
      year: "2021",
      title: "Global Community",
      description: "Reached 1000+ members from 30+ countries, fostering international collaboration.",
      icon: HiOutlineGlobe
    },
    {
      year: "2022",
      title: "Research Launch",
      description: "Published our first peer-reviewed research papers and academic articles.",
      icon: HiOutlineAcademicCap
    },
    {
      year: "2023",
      title: "International Events",
      description: "Hosted our first international conference with scholars from 15 countries.",
      icon: HiOutlineUsers
    },
    {
      year: "2024",
      title: "Digital Expansion",
      description: "Launched online courses and expanded our digital library to 5000+ resources.",
      icon: HiOutlineBookOpen
    }
  ];

  // Values data
  const values = [
    {
      icon: FaBalanceScale,
      title: "Intellectual Integrity",
      description: "Commitment to academic rigor and honest scholarship in all our work.",
      color: "from-amber-500 to-orange-500"
    },
    {
      icon: GiWisdom,
      title: "Preservation of Knowledge",
      description: "Dedicated to preserving and transmitting classical Islamic knowledge.",
      color: "from-blue-500 to-indigo-500"
    },
    {
      icon: FaHandsHelping,
      title: "Community Service",
      description: "Serving the global Muslim community with accessible scholarship.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: GiOpenBook,
      title: "Open Access",
      description: "Making quality research freely available to all seekers of knowledge.",
      color: "from-purple-500 to-pink-500"
    }
  ];

  // Team data
  const team = [
    {
      name: "Dr. Abdullah Al-Rashid",
      role: "Founder & Director",
      bio: "PhD in Islamic Studies from Al-Azhar University. 25+ years of research experience.",
      image: "/images/community1.png",
      expertise: ["Islamic Philosophy", "Quranic Studies"]
    },
    {
      name: "Prof. Fatima Al-Zahra",
      role: "Head of Research",
      bio: "Former professor at Oxford University. Specializes in Islamic jurisprudence.",
      image: "/images/community2.png",
      expertise: ["Fiqh", "Women in Islam"]
    },
    {
      name: "Dr. Yusuf Hassan",
      role: "Senior Researcher",
      bio: "Expert in Hadith sciences with 15+ published papers on authentication methods.",
      image: "/images/community3.png",
      expertise: ["Hadith", "Methodology"]
    },
    {
      name: "Sheikh Mohammed Ali",
      role: "Community Director",
      bio: "Leading community engagement and educational programs worldwide.",
      image: "/images/community4.png",
      expertise: ["Community Building", "Education"]
    }
  ];

  // Milestones data
  const milestones = [
    { number: "10K+", label: "Global Members", icon: HiOutlineUsers },
    { number: "500+", label: "Research Papers", icon: HiOutlineAcademicCap },
    { number: "50+", label: "Partner Institutions", icon: HiOutlineGlobe },
    { number: "100+", label: "Annual Events", icon: HiOutlineSparkles }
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
    <section className="relative min-h-screen bg-gradient-to-b from-[#F0F0DB] to-[#E1D9BC] overflow-hidden">
      {/* Islamic Pattern Background */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              repeating-linear-gradient(45deg, 
                #30364F 0px, #30364F 1px, 
                transparent 1px, transparent 30px
              )
            `,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      {/* Decorative Elements */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 right-20 w-96 h-96 border border-[#30364F]/10 rounded-full"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-20 left-20 w-80 h-80 border border-[#30364F]/10 rounded-full"
      />

      {/* Floating Icons with Parallax */}
      <motion.div style={{ y: y1 }} className="absolute top-40 left-10 text-[#30364F]/10 hidden lg:block">
        <FaMosque size={80} />
      </motion.div>
      <motion.div style={{ y: y2 }} className="absolute bottom-40 right-10 text-[#30364F]/10 hidden lg:block">
        <GiWisdom size={70} />
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-flex items-center gap-2 bg-[#30364F]/10 px-4 py-2 rounded-full mb-6"
          >
            <GiPrayerBeads className="w-5 h-5 text-[#30364F]" />
            <span className="text-sm font-medium text-[#30364F]">Bismillah - In the Name of Allah</span>
          </motion.div>

          <motion.h1 
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-[#30364F] mb-6"
          >
            About
            <span className="relative inline-block mx-3">
              Us
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 0.8, duration: 1 }}
                className="absolute bottom-2 left-0 h-3 bg-[#E1D9BC]/60 -z-10"
              />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-[#30364F]/80 max-w-3xl mx-auto leading-relaxed"
          >
            Baitul Hikmah, meaning "House of Wisdom," is a digital sanctuary dedicated 
            to preserving, advancing, and sharing Islamic scholarship with the world.
          </motion.p>
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 mb-20 border border-[#ACBAC4]/20 overflow-hidden"
        >
          <div className="absolute inset-0 opacity-5">
            <div 
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle at 20px 20px, #30364F 2px, transparent 2px)`,
                backgroundSize: '40px 40px'
              }}
            />
          </div>

          <div className="relative z-10 text-center max-w-4xl mx-auto">
            <FaQuran className="w-12 h-12 text-[#30364F]/20 mx-auto mb-6" />
            
            <motion.h2 
              variants={itemVariants}
              className="font-serif text-3xl md:text-4xl font-bold text-[#30364F] mb-6"
            >
              Our Mission
            </motion.h2>

            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-[#30364F]/80 leading-relaxed mb-8"
            >
              To revive the legacy of the original Baitul Hikmah in Baghdad, creating a global 
              platform where traditional Islamic scholarship meets contemporary research, fostering 
              intellectual growth and spiritual development.
            </motion.p>

            <motion.div 
              variants={itemVariants}
              className="grid md:grid-cols-3 gap-6 mt-10"
            >
              {[
                "Preserve Classical Texts",
                "Advance Modern Research",
                "Build Global Community"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 justify-center">
                  <GiRose className="w-5 h-5 text-[#30364F]" />
                  <span className="text-[#30364F] font-medium">{item}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Decorative Corners */}
          <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-[#30364F]/20 rounded-tl-3xl" />
          <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-[#30364F]/20 rounded-tr-3xl" />
          <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-[#30364F]/20 rounded-bl-3xl" />
          <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-[#30364F]/20 rounded-br-3xl" />
        </motion.div>

        {/* Milestones */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {milestones.map((milestone, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 text-center border border-[#ACBAC4]/20"
            >
              <milestone.icon className="w-8 h-8 text-[#30364F] mx-auto mb-3" />
              <div className="text-3xl font-bold text-[#30364F] mb-1">{milestone.number}</div>
              <div className="text-sm text-[#30364F]/60">{milestone.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Our Story / Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#30364F] text-center mb-12">
            Our Journey
          </h2>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-[#30364F]/20" />

            {timeline.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className={`relative flex items-center mb-12 ${
                  idx % 2 === 0 ? 'justify-start' : 'justify-end'
                }`}
              >
                <div className={`w-full md:w-5/12 ${idx % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-[#ACBAC4]/20 hover:shadow-2xl transition-shadow">
                    <div className="flex items-center gap-3 mb-3">
                      <item.icon className="w-6 h-6 text-[#30364F]" />
                      <span className="text-sm font-bold text-[#30364F]/60">{item.year}</span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#30364F] mb-2">{item.title}</h3>
                    <p className="text-[#30364F]/70">{item.description}</p>
                  </div>
                </div>

                {/* Timeline Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#30364F] rounded-full border-4 border-[#E1D9BC]" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Values Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#30364F] text-center mb-12">
            Our Core Values
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="group relative bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-[#ACBAC4]/20 overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                
                <value.icon className="w-10 h-10 text-[#30364F] mb-4 group-hover:scale-110 transition-transform" />
                
                <h3 className="font-serif text-lg font-bold text-[#30364F] mb-2">
                  {value.title}
                </h3>
                
                <p className="text-sm text-[#30364F]/70">
                  {value.description}
                </p>

                <div className="absolute bottom-0 right-0 w-12 h-12 bg-[#30364F]/5 rounded-tl-3xl" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#30364F] text-center mb-4">
            Our Team
          </h2>
          <p className="text-center text-[#30364F]/70 mb-12 max-w-2xl mx-auto">
            Distinguished scholars and researchers dedicated to advancing Islamic knowledge
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="group relative bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden border border-[#ACBAC4]/20"
              >
                {/* Image Placeholder */}
                <div className="relative h-64 overflow-hidden bg-[#30364F]/5">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <HiOutlineUsers className="w-12 h-12 text-[#30364F]/20" />
                  </div>
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#30364F] to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
                  
                  {/* Name on Hover */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-white font-bold">{member.name}</p>
                    <p className="text-white/80 text-sm">{member.role}</p>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-bold text-[#30364F] mb-1">{member.name}</h3>
                  <p className="text-sm text-[#30364F]/60 mb-2">{member.role}</p>
                  
                  <p className="text-xs text-[#30364F]/70 mb-3 line-clamp-2">
                    {member.bio}
                  </p>

                  <div className="flex flex-wrap gap-1">
                    {member.expertise.map((exp, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] bg-[#E1D9BC] text-[#30364F] px-2 py-1 rounded-full"
                      >
                        {exp}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Partners Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 mb-20 border border-[#ACBAC4]/20"
        >
          <h2 className="font-serif text-2xl font-bold text-[#30364F] text-center mb-8">
            Our Partners & Collaborators
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <motion.div
                key={item}
                whileHover={{ scale: 1.05 }}
                className="aspect-square bg-[#30364F]/5 rounded-xl flex items-center justify-center"
              >
                <FaMosque className="w-8 h-8 text-[#30364F]/20" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-r from-[#30364F] to-[#1f2538] rounded-3xl shadow-2xl p-8 md:p-12 text-center text-[#F0F0DB] overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10">
            <div 
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle at 20px 20px, #F0F0DB 2px, transparent 2px)`,
                backgroundSize: '40px 40px'
              }}
            />
          </div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <GiAngelWings className="w-16 h-16 mx-auto mb-6 opacity-50" />
            
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Join Our Mission
            </h2>
            
            <p className="text-lg mb-8 text-[#F0F0DB]/80">
              Be part of a global community dedicated to preserving and advancing Islamic scholarship. 
              Whether you're a researcher, student, or seeker of knowledge, there's a place for you here.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/community"
                className="px-8 py-4 bg-[#F0F0DB] text-[#30364F] rounded-xl font-medium hover:bg-[#E1D9BC] transition-colors duration-300"
              >
                Join Our Community
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 border-2 border-[#F0F0DB] text-[#F0F0DB] rounded-xl font-medium hover:bg-[#F0F0DB]/10 transition-colors duration-300"
              >
                Partner With Us
              </Link>
            </div>
          </div>

          {/* Decorative Elements */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-10 -right-10 w-40 h-40 border border-[#F0F0DB]/20 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute -top-10 -left-10 w-32 h-32 border border-[#F0F0DB]/20 rounded-full"
          />
        </motion.div>

        {/* Footer Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <GiMoonOrbit className="w-8 h-8 text-[#30364F]/20 mx-auto mb-3" />
          <p className="text-lg text-[#30364F]/60 italic">
            "The ink of the scholar is more holy than the blood of the martyr."
          </p>
          <p className="text-sm text-[#30364F]/40 mt-2">- Prophet Muhammad (peace be upon him)</p>
        </motion.div>
      </div>
    </section>
  );
}