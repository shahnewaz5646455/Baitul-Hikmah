"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  HiOutlineCalendar, 
  HiOutlineLocationMarker, 
  HiOutlineClock,
  HiOutlineUserGroup,
  HiOutlineVideoCamera,
  HiOutlineSearch,
  HiOutlineFilter,
  HiOutlineSparkles,
  HiOutlineMap,
  HiOutlineGlobe,
  HiOutlineBookOpen
} from 'react-icons/hi';
import { 
  GiPrayerBeads, 
  GiMoonOrbit, 
  GiWisdom,
  GiRose,
  GiOpenBook,
  GiScrollQuill,
  GiAngelWings
} from 'react-icons/gi';
import { 
  FaMosque, 
  FaRegCalendarAlt,
  FaRegCalendarCheck,
  FaRegCalendarPlus,
  FaUsers
} from 'react-icons/fa';
import { BsFillCalendarEventFill } from 'react-icons/bs';

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('all');
  const [selectedView, setSelectedView] = useState('grid'); // 'grid' or 'list'
  const [registeredEvents, setRegisteredEvents] = useState([]);

  // Events data
  const events = [
    {
      id: 1,
      title: "International Conference on Islamic Golden Age",
      type: "Conference",
      category: "Conference",
      date: {
        gregorian: "March 15-17, 2024",
        hijri: "Ramadan 5-7, 1445",
        day: "15",
        month: "March",
        year: "2024",
        startTime: "09:00",
        endTime: "18:00"
      },
      time: "9:00 AM - 6:00 PM (GMT+3)",
      location: "Islamic University, Madinah",
      venue: "Main Auditorium",
      isOnline: false,
      speakers: [
        { name: "Dr. Abdullah Al-Rashid", role: "Keynote Speaker" },
        { name: "Prof. Fatima Al-Zahra", role: "Panelist" },
        { name: "Dr. Yusuf Hassan", role: "Moderator" }
      ],
      topics: ["Islamic Philosophy", "Scientific Heritage", "Modern Applications"],
      capacity: 300,
      registered: 245,
      price: "Free",
      image: "/Images/event1.jpg",
      description: "Join us for a three-day conference exploring the rich legacy of Islamic scholarship and its contemporary relevance.",
      schedule: [
        { day: "Day 1", topics: ["Opening Ceremony", "Keynote: Legacy of Baitul Hikmah"] },
        { day: "Day 2", topics: ["Panel Discussions", "Research Presentations"] },
        { day: "Day 3", topics: ["Workshops", "Closing Ceremony"] }
      ]
    },
    {
      id: 2,
      title: "Quranic Manuscripts: Preservation & Digitization Workshop",
      type: "Workshop",
      category: "Workshop",
      date: {
        gregorian: "March 28, 2024",
        hijri: "Ramadan 18, 1445",
        day: "28",
        month: "March",
        year: "2024",
        startTime: "15:00",
        endTime: "18:00"
      },
      time: "3:00 PM - 6:00 PM (GMT)",
      location: "Online via Zoom",
      venue: "Virtual Room",
      isOnline: true,
      speakers: [
        { name: "Dr. Layla bint Ahmed", role: "Lead Instructor" },
        { name: "Sheikh Mohammed Al-Hassan", role: "Guest Speaker" }
      ],
      topics: ["Manuscript Conservation", "Digital Archives", "Calligraphy"],
      capacity: 100,
      registered: 78,
      price: "$25",
      description: "Learn about the preservation and digitization of ancient Quranic manuscripts from expert conservators.",
      meetingLink: "https://zoom.us/..."
    },
    {
      id: 3,
      title: "Evening of Remembrance: Dhikr & Reflection",
      type: "Spiritual Gathering",
      category: "Spiritual",
      date: {
        gregorian: "April 5, 2024",
        hijri: "Shawwal 25, 1445",
        day: "05",
        month: "April",
        year: "2024",
        startTime: "20:00",
        endTime: "22:00"
      },
      time: "8:00 PM - 10:00 PM (Local Time)",
      location: "Al-Noor Mosque, London",
      venue: "Prayer Hall",
      isOnline: true,
      speakers: [
        { name: "Imam Hassan Ali", role: "Lead" }
      ],
      topics: ["Spiritual Development", "Quranic Reflection", "Community"],
      capacity: 150,
      registered: 112,
      price: "Free",
      description: "A peaceful evening of collective dhikr, Quranic recitation, and spiritual reflection."
    },
    {
      id: 4,
      title: "Hadith Sciences: Authentication Methodology",
      type: "Seminar",
      category: "Academic",
      date: {
        gregorian: "April 12, 2024",
        hijri: "Shawwal 2, 1445",
        day: "12",
        month: "April",
        year: "2024",
        startTime: "10:00",
        endTime: "16:00"
      },
      time: "10:00 AM - 4:00 PM (GMT+1)",
      location: "Oxford Islamic Centre",
      venue: "Lecture Hall",
      isOnline: false,
      speakers: [
        { name: "Prof. Ibrahim Khalil", role: "Principal Speaker" },
        { name: "Dr. Ahmed Mustafa", role: "Discussant" }
      ],
      topics: ["Hadith Criticism", "Chain Analysis", "Textual Study"],
      capacity: 80,
      registered: 45,
      price: "$15",
      description: "An in-depth seminar on the methodologies used in authenticating prophetic traditions."
    },
    {
      id: 5,
      title: "Women in Islamic Scholarship: Online Symposium",
      type: "Symposium",
      category: "Academic",
      date: {
        gregorian: "April 20, 2024",
        hijri: "Shawwal 10, 1445",
        day: "20",
        month: "April",
        year: "2024",
        startTime: "14:00",
        endTime: "18:00"
      },
      time: "2:00 PM - 6:00 PM (GMT)",
      location: "Online",
      venue: "Virtual Platform",
      isOnline: true,
      speakers: [
        { name: "Dr. Layla Ahmed", role: "Organizer" },
        { name: "Prof. Fatima Al-Zahra", role: "Keynote" },
        { name: "Dr. Aisha Rahman", role: "Panelist" }
      ],
      topics: ["Women Scholars", "Historical Contributions", "Contemporary Roles"],
      capacity: 200,
      registered: 156,
      price: "Free",
      description: "Exploring the often-overlooked contributions of women to Islamic scholarship throughout history."
    },
    {
      id: 6,
      title: "Islamic Finance: Principles and Practice",
      type: "Workshop",
      category: "Workshop",
      date: {
        gregorian: "May 5, 2024",
        hijri: "Dhul Qadah 26, 1445",
        day: "05",
        month: "May",
        year: "2024",
        startTime: "09:30",
        endTime: "17:30"
      },
      time: "9:30 AM - 5:30 PM (GMT+4)",
      location: "Dubai Islamic Bank HQ",
      venue: "Conference Room",
      isOnline: false,
      speakers: [
        { name: "Dr. Omar Farooq", role: "Lead Instructor" },
        { name: "Sheikh Khalid Al-Rashid", role: "Industry Expert" }
      ],
      topics: ["Islamic Banking", "Sukuk", "Ethical Investment"],
      capacity: 50,
      registered: 32,
      price: "$50",
      description: "Comprehensive workshop on the principles and modern applications of Islamic finance."
    }
  ];

  // Categories for filtering
  const categories = [
    { id: 'all', name: 'All Events', count: events.length, icon: BsFillCalendarEventFill },
    { id: 'Conference', name: 'Conferences', count: events.filter(e => e.category === 'Conference').length, icon: HiOutlineUserGroup },
    { id: 'Workshop', name: 'Workshops', count: events.filter(e => e.category === 'Workshop').length, icon: HiOutlineBookOpen },
    { id: 'Academic', name: 'Academic', count: events.filter(e => e.category === 'Academic').length, icon: GiScrollQuill },
    { id: 'Spiritual', name: 'Spiritual', count: events.filter(e => e.category === 'Spiritual').length, icon: GiPrayerBeads },
  ];

  // Months for filtering
  const months = [
    { id: 'all', name: 'All Months' },
    { id: 'March', name: 'March 2024' },
    { id: 'April', name: 'April 2024' },
    { id: 'May', name: 'May 2024' },
  ];

  // Filter events
  const filteredEvents = events.filter(event => {
    const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;
    const matchesMonth = selectedMonth === 'all' || event.date.month === selectedMonth;
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesMonth && matchesSearch;
  });

  const handleRegister = (eventId) => {
    if (registeredEvents.includes(eventId)) {
      setRegisteredEvents(registeredEvents.filter(id => id !== eventId));
    } else {
      setRegisteredEvents([...registeredEvents, eventId]);
    }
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
                #30364F 0px, #30364F 2px, 
                transparent 2px, transparent 30px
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

      {/* Floating Icons */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-40 left-10 text-[#30364F]/10 hidden lg:block"
      >
        <FaMosque size={70} />
      </motion.div>
      <motion.div
        animate={{ y: [0, -30, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
        className="absolute bottom-40 right-10 text-[#30364F]/10 hidden lg:block"
      >
        <GiMoonOrbit size={60} />
      </motion.div>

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
            <HiOutlineCalendar className="w-5 h-5 text-[#30364F]" />
            <span className="text-sm font-medium text-[#30364F]">Gatherings of Knowledge</span>
          </div>

          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-[#30364F] mb-4">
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
          </h1>

          <p className="text-lg md:text-xl text-[#30364F]/70 max-w-2xl mx-auto">
            Join our conferences, workshops, and spiritual gatherings. Connect with scholars 
            and fellow seekers of knowledge from around the world.
          </p>
        </motion.div>

        {/* Search and Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-4 mb-8 border border-[#ACBAC4]/20"
        >
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <HiOutlineSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#30364F]/40" />
              <input
                type="text"
                placeholder="Search events by title, description, or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-[#ACBAC4]/30 bg-white/50 focus:border-[#30364F] focus:bg-white transition-all duration-300 outline-none text-[#30364F] placeholder-[#30364F]/40"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="px-4 py-3 rounded-xl border-2 border-[#ACBAC4]/30 bg-white/50 text-[#30364F] focus:border-[#30364F] focus:bg-white transition-all duration-300 outline-none"
              >
                {months.map(month => (
                  <option key={month.id} value={month.id}>{month.name}</option>
                ))}
              </select>

              <button
                onClick={() => setSelectedView(selectedView === 'grid' ? 'list' : 'grid')}
                className="px-4 py-3 rounded-xl border-2 border-[#ACBAC4]/30 bg-white/50 text-[#30364F] hover:bg-white transition-all duration-300"
              >
                {selectedView === 'grid' ? 'List View' : 'Grid View'}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Category Pills */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="flex flex-wrap gap-2 mb-8 justify-center"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300
                ${selectedCategory === category.id
                  ? 'bg-[#30364F] text-[#F0F0DB] shadow-lg'
                  : 'bg-white/50 text-[#30364F] hover:bg-white border border-[#ACBAC4]/20'
                }
              `}
            >
              <category.icon className="w-4 h-4" />
              <span>{category.name}</span>
              <span className="text-xs bg-[#30364F]/20 px-2 py-0.5 rounded-full">
                {category.count}
              </span>
            </button>
          ))}
        </motion.div>

        {/* Events Grid/List */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedView + selectedCategory}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0 }}
            className={`
              ${selectedView === 'grid' 
                ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-6' 
                : 'space-y-4'
              }
            `}
          >
            {filteredEvents.map((event) => (
              <motion.div
                key={event.id}
                variants={itemVariants}
                layout
                className={`
                  group relative bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl 
                  border border-[#ACBAC4]/20 overflow-hidden hover:shadow-2xl transition-shadow
                  ${selectedView === 'list' ? 'flex flex-col md:flex-row' : ''}
                `}
              >
                {/* Event Image/Placeholder */}
                <div className={`
                  relative bg-gradient-to-br from-[#30364F] to-[#1f2538] overflow-hidden
                  ${selectedView === 'grid' ? 'h-48' : 'md:w-48 h-32 md:h-auto'}
                `}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    {event.isOnline ? (
                      <HiOutlineVideoCamera className="w-12 h-12 text-[#F0F0DB]/20" />
                    ) : (
                      <FaMosque className="w-12 h-12 text-[#F0F0DB]/20" />
                    )}
                  </div>
                  
                  {/* Date Badge */}
                  <div className="absolute top-4 left-4">
                    <div className="bg-[#F0F0DB] text-[#30364F] rounded-xl p-2 text-center min-w-[60px]">
                      <div className="text-xl font-bold leading-none">{event.date.day}</div>
                      <div className="text-xs uppercase">{event.date.month.substring(0,3)}</div>
                    </div>
                  </div>

                  {/* Online Badge */}
                  {event.isOnline && (
                    <div className="absolute top-4 right-4">
                      <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                        Online
                      </span>
                    </div>
                  )}
                </div>

                {/* Event Details */}
                <div className="flex-1 p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <span className="text-xs font-medium text-[#30364F]/60 bg-[#E1D9BC] px-2 py-1 rounded-full">
                        {event.type}
                      </span>
                    </div>
                    <span className="text-sm font-bold text-[#30364F]">{event.price}</span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-[#30364F] mb-2 line-clamp-2">
                    {event.title}
                  </h3>

                  <p className="text-sm text-[#30364F]/70 mb-4 line-clamp-2">
                    {event.description}
                  </p>

                  {/* Event Meta */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-[#30364F]/70">
                      <HiOutlineCalendar className="w-4 h-4 flex-shrink-0" />
                      <span>{event.date.gregorian} | {event.date.hijri}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-[#30364F]/70">
                      <HiOutlineClock className="w-4 h-4 flex-shrink-0" />
                      <span>{event.time}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-[#30364F]/70">
                      {event.isOnline ? (
                        <HiOutlineVideoCamera className="w-4 h-4 flex-shrink-0" />
                      ) : (
                        <HiOutlineLocationMarker className="w-4 h-4 flex-shrink-0" />
                      )}
                      <span className="line-clamp-1">{event.location}</span>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-[#30364F]/70">
                      <HiOutlineUserGroup className="w-4 h-4 flex-shrink-0" />
                      <span className="line-clamp-1">
                        {event.speakers.map(s => s.name).join(', ')}
                      </span>
                    </div>
                  </div>

                  {/* Topics */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {event.topics.map((topic, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-[#F0F0DB] text-[#30364F] px-2 py-1 rounded-full"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>

                  {/* Capacity Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-xs text-[#30364F]/60 mb-1">
                      <span>Registered</span>
                      <span>{event.registered}/{event.capacity}</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#E1D9BC] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(event.registered / event.capacity) * 100}%` }}
                        transition={{ duration: 1 }}
                        className="h-full bg-[#30364F] rounded-full"
                      />
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Link
                      href={`/events/${event.id}`}
                      className="flex-1 px-4 py-2.5 text-center border-2 border-[#30364F] text-[#30364F] rounded-lg hover:bg-[#E1D9BC] transition-colors duration-300 text-sm font-medium"
                    >
                      View Details
                    </Link>
                    <button
                      onClick={() => handleRegister(event.id)}
                      className={`
                        flex-1 px-4 py-2.5 rounded-lg transition-colors duration-300 text-sm font-medium
                        ${registeredEvents.includes(event.id)
                          ? 'bg-green-600 text-white hover:bg-green-700'
                          : 'bg-[#30364F] text-[#F0F0DB] hover:bg-[#30364F]/90'
                        }
                      `}
                    >
                      {registeredEvents.includes(event.id) ? 'Registered' : 'Register Now'}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* No Results */}
        {filteredEvents.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <HiOutlineCalendar className="w-20 h-20 text-[#30364F]/20 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-[#30364F] mb-2">No Events Found</h3>
            <p className="text-[#30364F]/60">
              Try adjusting your search or filters to find upcoming events.
            </p>
          </motion.div>
        )}

        {/* Calendar Preview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-16 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-6 md:p-8 border border-[#ACBAC4]/20"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-2xl font-bold text-[#30364F]">Event Calendar</h2>
            <Link 
              href="/events/calendar"
              className="text-[#30364F] hover:text-[#30364F]/70 flex items-center gap-2"
            >
              <HiOutlineCalendar className="w-5 h-5" />
              <span>View Full Calendar</span>
            </Link>
          </div>

          {/* Mini Calendar Grid */}
          <div className="grid grid-cols-7 gap-2 mb-4">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, idx) => (
              <div key={idx} className="text-center text-sm font-medium text-[#30364F]/60 py-2">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 35 }).map((_, idx) => {
              const dayNumber = idx + 1;
              const hasEvent = events.some(e => parseInt(e.date.day) === dayNumber && e.date.month === 'March');
              
              return (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  className={`
                    aspect-square rounded-xl flex items-center justify-center relative
                    ${dayNumber <= 31 
                      ? hasEvent 
                        ? 'bg-[#30364F] text-[#F0F0DB] cursor-pointer' 
                        : 'hover:bg-[#E1D9BC]/50 cursor-default'
                      : 'opacity-25'
                    }
                    transition-colors duration-200
                  `}
                >
                  <span className="text-sm font-medium">
                    {dayNumber <= 31 ? dayNumber : dayNumber - 31}
                  </span>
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

          {/* Legend */}
          <div className="flex items-center gap-4 mt-4 text-sm text-[#30364F]/60">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-[#30364F] rounded-full" />
              <span>Event Scheduled</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-[#E1D9BC] rounded-full" />
              <span>Available</span>
            </div>
          </div>
        </motion.div>

        {/* Newsletter Subscription */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 bg-gradient-to-r from-[#30364F] to-[#1f2538] rounded-3xl shadow-xl p-8 text-[#F0F0DB] relative overflow-hidden"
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

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-2xl font-bold mb-2">Never Miss an Event</h3>
              <p className="text-[#F0F0DB]/80">
                Subscribe to receive notifications about upcoming events and gatherings.
              </p>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-64 px-4 py-3 rounded-xl bg-[#F0F0DB]/10 border border-[#F0F0DB]/20 text-[#F0F0DB] placeholder-[#F0F0DB]/50 focus:outline-none focus:border-[#F0F0DB] transition-colors"
              />
              <button className="px-6 py-3 bg-[#F0F0DB] text-[#30364F] rounded-xl font-medium hover:bg-[#E1D9BC] transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </motion.div>

        {/* Footer Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <GiAngelWings className="w-8 h-8 text-[#30364F]/20 mx-auto mb-3" />
          <p className="text-sm text-[#30364F]/40">
            "Seeking knowledge is a duty upon every Muslim."
          </p>
        </motion.div>
      </div>
    </section>
  );
}