"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HiOutlineLocationMarker, 
  HiOutlineCalendar, 
  HiOutlineClock,
  HiOutlineUserGroup,
  HiOutlineVideoCamera,
  HiOutlineBookOpen,
  HiOutlineGlobe,
  HiOutlineSparkles
} from 'react-icons/hi';
import { MdOutlineDateRange } from 'react-icons/md';
import { BsCalendarPlus, BsFillMoonStarsFill } from 'react-icons/bs';
import { GiMoonOrbit, GiPrayerBeads } from 'react-icons/gi';
import { FaMosque, FaRegCalendarPlus } from 'react-icons/fa';

export default function Events() {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [view, setView] = useState('upcoming'); // 'upcoming' or 'calendar'

  // Islamic events data with Hijri dates
  const events = [
    {
      id: 1,
      title: "International Conference on Islamic Golden Age",
      type: "Conference",
      date: {
        gregorian: "March 15-17, 2024",
        hijri: "Ramadan 5-7, 1445",
        day: "15",
        month: "MAR",
        year: "2024"
      },
      time: "9:00 AM - 6:00 PM (GMT+3)",
      location: "Islamic University, Madinah",
      isOnline: false,
      speakers: ["Dr. Abdullah Al-Rashid", "Prof. Fatima Al-Zahra", "Dr. Yusuf Al-Qaradawi"],
      topics: ["Islamic Philosophy", "Scientific Heritage", "Modern Applications"],
      capacity: 300,
      registered: 245,
      category: "Conference",
      image: "/Images/event1.jpg" // You'll need to add these images
    },
    {
      id: 2,
      title: "Quranic Manuscripts: Preservation & Digitization",
      type: "Workshop",
      date: {
        gregorian: "March 28, 2024",
        hijri: "Ramadan 18, 1445",
        day: "28",
        month: "MAR",
        year: "2024"
      },
      time: "3:00 PM - 6:00 PM (GMT)",
      location: "Online via Zoom",
      isOnline: true,
      speakers: ["Dr. Layla bint Ahmed", "Sheikh Mohammed Al-Hassan"],
      topics: ["Manuscript Conservation", "Digital Archives", "Calligraphy"],
      capacity: 100,
      registered: 78,
      category: "Workshop",
      meetingLink: "https://zoom.us/..."
    },
    {
      id: 3,
      title: "Evening of Remembrance: Dhikr & Reflection",
      type: "Spiritual Gathering",
      date: {
        gregorian: "April 5, 2024",
        hijri: "Shawwal 25, 1445",
        day: "05",
        month: "APR",
        year: "2024"
      },
      time: "8:00 PM - 10:00 PM (Local Time)",
      location: "Al-Noor Mosque, London",
      isOnline: true,
      speakers: ["Imam Hassan Ali"],
      topics: ["Spiritual Development", "Quranic Reflection", "Community"],
      capacity: 150,
      registered: 112,
      category: "Spiritual"
    }
  ];

  // Calendar days for mini view
  const calendarDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const currentDate = new Date();
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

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

  const handleAddToCalendar = (event, e) => {
    e.stopPropagation();
    // Add to calendar logic here
    console.log('Adding to calendar:', event.title);
  };

  const handleRegister = (event, e) => {
    e.stopPropagation();
    // Registration logic here
    console.log('Registering for:', event.title);
  };

  return (
    <section className="relative py-16 md:py-24 bg-gradient-to-b from-[#F0F0DB] to-[#E1D9BC] overflow-hidden">
      {/* Islamic Pattern Background */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              repeating-linear-gradient(45deg, 
                #30364F 0px, #30364F 2px, 
                transparent 2px, transparent 8px
              )
            `,
            backgroundSize: '20px 20px'
          }}
        />
      </div>

      {/* Decorative Islamic Elements */}
      <div className="absolute top-0 left-0 w-full overflow-hidden">
        <motion.div
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute -top-20 -left-20 w-64 h-64 border-8 border-[#30364F]/5 rounded-full"
        />
        <motion.div
          animate={{ 
            rotate: [360, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-20 -right-20 w-96 h-96 border-8 border-[#ACBAC4]/10 rounded-full"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-[#30364F]/10 px-4 py-2 rounded-full mb-6">
            <GiPrayerBeads className="w-5 h-5 text-[#30364F]" />
            <span className="text-sm font-medium text-[#30364F]">Islamic Events & Gatherings</span>
          </div>

          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#30364F] mb-4">
            Upcoming
            <span className="relative inline-block mx-3">
              Events
              <motion.span
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="absolute bottom-2 left-0 h-3 bg-[#E1D9BC]/60 -z-10"
              />
            </span>
          </h2>

          <p className="text-lg text-[#30364F]/70 max-w-2xl mx-auto">
            Join our gatherings of knowledge, reflection, and community. 
            All events are open to seekers of knowledge worldwide.
          </p>

          {/* View Toggle */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => setView('upcoming')}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                view === 'upcoming'
                  ? 'bg-[#30364F] text-[#F0F0DB] shadow-lg'
                  : 'bg-white/50 text-[#30364F] hover:bg-white'
              }`}
            >
              Upcoming Events
            </button>
            <button
              onClick={() => setView('calendar')}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                view === 'calendar'
                  ? 'bg-[#30364F] text-[#F0F0DB] shadow-lg'
                  : 'bg-white/50 text-[#30364F] hover:bg-white'
              }`}
            >
              Calendar View
            </button>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {view === 'upcoming' ? (
            // Upcoming Events Cards
            <motion.div
              key="upcoming"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: 20 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
            >
              {events.map((event) => (
                <motion.div
                  key={event.id}
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  onHoverStart={() => setSelectedEvent(event.id)}
                  onHoverEnd={() => setSelectedEvent(null)}
                  className="group relative bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden border border-[#ACBAC4]/20"
                >
                  {/* Islamic Pattern Header */}
                  <div className="h-3 bg-gradient-to-r from-[#30364F] to-[#ACBAC4]" />
                  
                  {/* Date Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <div className="bg-[#30364F] text-[#F0F0DB] rounded-xl p-3 text-center min-w-[70px] shadow-lg">
                      <div className="text-2xl font-bold leading-none">{event.date.day}</div>
                      <div className="text-xs uppercase tracking-wider">{event.date.month}</div>
                      <div className="text-[10px] opacity-75 mt-1">{event.date.year}</div>
                    </div>
                    
                    {/* Hijri Date */}
                    <div className="mt-2 bg-[#E1D9BC] text-[#30364F] text-xs py-1 px-2 rounded-full text-center font-arabic">
                      {event.date.hijri}
                    </div>
                  </div>

                  {/* Event Type Badge */}
                  <div className="absolute top-4 right-4 z-10">
                    <span className="bg-[#E1D9BC] text-[#30364F] text-xs px-3 py-1.5 rounded-full font-medium">
                      {event.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-6 pt-28">
                    <h3 className="font-serif text-xl font-bold text-[#30364F] mb-3 line-clamp-2">
                      {event.title}
                    </h3>

                    {/* Event Details */}
                    <div className="space-y-3 mb-4">
                      <div className="flex items-start gap-3 text-sm">
                        <HiOutlineClock className="w-5 h-5 text-[#30364F]/60 mt-0.5 flex-shrink-0" />
                        <span className="text-[#30364F]/80">{event.time}</span>
                      </div>

                      <div className="flex items-start gap-3 text-sm">
                        {event.isOnline ? (
                          <HiOutlineVideoCamera className="w-5 h-5 text-[#30364F]/60 mt-0.5 flex-shrink-0" />
                        ) : (
                          <HiOutlineLocationMarker className="w-5 h-5 text-[#30364F]/60 mt-0.5 flex-shrink-0" />
                        )}
                        <span className="text-[#30364F]/80">
                          {event.location}
                          {event.isOnline && (
                            <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                              Online
                            </span>
                          )}
                        </span>
                      </div>

                      {/* Speakers */}
                      <div className="flex items-start gap-3 text-sm">
                        <HiOutlineUserGroup className="w-5 h-5 text-[#30364F]/60 mt-0.5 flex-shrink-0" />
                        <span className="text-[#30364F]/80">
                          {event.speakers.join(' • ')}
                        </span>
                      </div>

                      {/* Topics */}
                      <div className="flex flex-wrap gap-2 mt-3">
                        {event.topics.map((topic, idx) => (
                          <span
                            key={idx}
                            className="text-xs bg-[#F0F0DB] text-[#30364F] px-2 py-1 rounded-full"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Progress Bar for Capacity */}
                    <div className="mb-4">
                      <div className="flex justify-between text-xs text-[#30364F]/60 mb-1">
                        <span>Registered</span>
                        <span>{event.registered}/{event.capacity}</span>
                      </div>
                      <div className="w-full h-1.5 bg-[#E1D9BC] rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(event.registered / event.capacity) * 100}%` }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className="h-full bg-[#30364F] rounded-full"
                        />
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <button
                        onClick={(e) => handleAddToCalendar(event, e)}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 border-2 border-[#30364F] text-[#30364F] rounded-lg hover:bg-[#E1D9BC] transition-colors duration-300 text-sm font-medium"
                      >
                        <FaRegCalendarPlus className="w-4 h-4" />
                        Add to Calendar
                      </button>
                      <button
                        onClick={(e) => handleRegister(event, e)}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#30364F] text-[#F0F0DB] rounded-lg hover:bg-[#30364F]/90 transition-colors duration-300 text-sm font-medium"
                      >
                        Register Now
                      </button>
                    </div>

                    {/* Islamic Decoration */}
                    <div className="absolute bottom-0 right-0 opacity-5 pointer-events-none">
                      <FaMosque size={80} />
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* View All Link */}
              <motion.div
                variants={itemVariants}
                className="lg:col-span-3 text-center mt-8"
              >
                <button className="group inline-flex items-center gap-2 text-[#30364F] font-medium hover:gap-3 transition-all">
                  <span>View All Events</span>
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <HiOutlineBookOpen className="w-5 h-5" />
                  </motion.span>
                </button>
              </motion.div>
            </motion.div>
          ) : (
            // Calendar View
            <motion.div
              key="calendar"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="max-w-3xl mx-auto"
            >
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-6 md:p-8">
                {/* Calendar Header */}
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-serif text-2xl font-bold text-[#30364F]">
                    {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                  </h3>
                  <div className="flex gap-2">
                    <button className="p-2 rounded-lg hover:bg-[#E1D9BC] transition-colors">
                      <HiOutlineCalendar className="w-5 h-5 text-[#30364F]" />
                    </button>
                  </div>
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-2 mb-4">
                  {calendarDays.map((day, idx) => (
                    <div key={idx} className="text-center text-sm font-medium text-[#30364F]/60 py-2">
                      {day}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-2">
                  {Array.from({ length: 35 }).map((_, idx) => {
                    const dayNumber = idx + 1;
                    const hasEvent = events.some(e => parseInt(e.date.day) === dayNumber);
                    
                    return (
                      <motion.div
                        key={idx}
                        whileHover={{ scale: 1.05 }}
                        className={`
                          aspect-square rounded-xl flex items-center justify-center
                          ${hasEvent 
                            ? 'bg-[#30364F] text-[#F0F0DB] cursor-pointer hover:bg-[#30364F]/90' 
                            : 'hover:bg-[#E1D9BC]/50 cursor-default'
                          }
                          transition-colors duration-200
                        `}
                      >
                        <span className="text-sm font-medium">{dayNumber}</span>
                        {hasEvent && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute top-1 right-1 w-1.5 h-1.5 bg-[#F0F0DB] rounded-full"
                          />
                        )}
                      </motion.div>
                    );
                  })}
                </div>

                {/* Events on Selected Date */}
                <div className="mt-8 space-y-4">
                  <h4 className="font-semibold text-[#30364F] flex items-center gap-2">
                    <BsFillMoonStarsFill className="w-4 h-4" />
                    Events This Month
                  </h4>
                  {events.map((event) => (
                    <motion.div
                      key={event.id}
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-4 p-3 rounded-xl hover:bg-[#E1D9BC]/30 transition-colors cursor-pointer"
                    >
                      <div className="text-center min-w-[50px]">
                        <div className="text-xl font-bold text-[#30364F]">{event.date.day}</div>
                        <div className="text-xs text-[#30364F]/60">{event.date.month}</div>
                      </div>
                      <div className="flex-1">
                        <h5 className="font-medium text-[#30364F]">{event.title}</h5>
                        <p className="text-xs text-[#30364F]/60 flex items-center gap-1">
                          <HiOutlineClock className="w-3 h-3" />
                          {event.time}
                        </p>
                      </div>
                      <button className="text-[#30364F] hover:text-[#30364F]/70">
                        <HiOutlineSparkles className="w-5 h-5" />
                      </button>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}