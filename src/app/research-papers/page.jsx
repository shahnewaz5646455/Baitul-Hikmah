"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  HiOutlineDocumentText, 
  HiOutlineDownload, 
  HiOutlineEye,
  HiOutlineSearch,
  HiOutlineFilter,
  HiOutlineCalendar,
  HiOutlineUser,
  HiOutlineBookOpen,
  HiOutlineStar,
  HiOutlineAcademicCap,
  HiOutlineClock,
  HiOutlineTag,
  HiOutlineDocumentDuplicate
} from 'react-icons/hi';
import { 
  GiWisdom, 
  GiOpenBook, 
  GiPrayerBeads,
  GiMoonOrbit,
  GiRose,
  GiScrollQuill,
  GiAngelWings,
  GiAncientScroll
} from 'react-icons/gi';
import { 
  FaQuran, 
  FaMosque, 
  FaFeatherAlt,
  FaHandsHelping,
  FaBalanceScale,
  FaFilePdf,
  FaFileWord,
  FaFileAlt
} from 'react-icons/fa';
import { BsFillStarFill, BsFillBookmarkFill, BsDownload } from 'react-icons/bs';

export default function ResearchPapersPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [savedPapers, setSavedPapers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const papersPerPage = 9;

  // Research papers data
  const researchPapers = [
    {
      id: 1,
      title: "The Influence of Islamic Golden Age Scholars on European Renaissance",
      authors: ["Dr. Abdullah Al-Rashid", "Prof. Fatima Al-Zahra"],
      abstract: "This paper examines the transmission of knowledge from Islamic civilization to medieval Europe and its impact on the Renaissance period. It analyzes key texts, translation movements, and scholarly exchanges that shaped intellectual history.",
      category: "History",
      subcategory: "Islamic Golden Age",
      year: 2024,
      month: "March",
      journal: "Journal of Islamic Studies",
      volume: "45(2)",
      pages: "234-267",
      doi: "10.1234/jis.2024.001",
      downloads: 1243,
      views: 3456,
      citations: 45,
      rating: 4.8,
      tags: ["History", "Renaissance", "Translation Movement", "Scholars"],
      fileType: "PDF",
      fileSize: "2.4 MB",
      featured: true,
      openAccess: true
    },
    {
      id: 2,
      title: "Maqasid al-Shariah: Contemporary Applications in Islamic Finance",
      authors: ["Dr. Yusuf Hassan", "Sheikh Mohammed Ali"],
      abstract: "An exploration of how the higher objectives of Islamic law can be applied to modern financial systems. The paper proposes new frameworks for ethical banking and investment that align with both traditional principles and contemporary needs.",
      category: "Fiqh",
      subcategory: "Islamic Finance",
      year: 2023,
      month: "November",
      journal: "International Journal of Islamic Finance",
      volume: "12(4)",
      pages: "567-589",
      doi: "10.1234/ijif.2023.045",
      downloads: 2341,
      views: 5678,
      citations: 89,
      rating: 4.9,
      tags: ["Fiqh", "Finance", "Maqasid", "Banking"],
      fileType: "PDF",
      fileSize: "1.8 MB",
      featured: true,
      openAccess: true
    },
    {
      id: 3,
      title: "Hadith Authentication in the Digital Age: New Methodologies",
      authors: ["Prof. Ibrahim Khalil", "Dr. Ahmed Mustafa"],
      abstract: "This groundbreaking research proposes computational methods for hadith authentication, combining traditional isnad analysis with modern data science techniques. The paper presents a new framework for verifying chains of transmission.",
      category: "Hadith",
      subcategory: "Authentication",
      year: 2024,
      month: "January",
      journal: "Journal of Hadith Studies",
      volume: "28(1)",
      pages: "78-102",
      doi: "10.1234/jhs.2024.008",
      downloads: 3452,
      views: 7890,
      citations: 67,
      rating: 4.7,
      tags: ["Hadith", "Authentication", "Digital Humanities", "AI"],
      fileType: "PDF",
      fileSize: "3.2 MB",
      featured: false,
      openAccess: false
    },
    {
      id: 4,
      title: "Women Scholars in Early Islam: A Historical Analysis",
      authors: ["Dr. Layla Ahmed", "Prof. Aisha Rahman"],
      abstract: "Recovering the lost history of female scholars in classical Islamic civilization. This paper documents the contributions of women to hadith transmission, fiqh, and education from the 1st to 8th centuries AH.",
      category: "History",
      subcategory: "Women's Studies",
      year: 2023,
      month: "September",
      journal: "Islamic History Review",
      volume: "15(3)",
      pages: "345-378",
      doi: "10.1234/ihr.2023.023",
      downloads: 4567,
      views: 9876,
      citations: 123,
      rating: 5.0,
      tags: ["Women", "History", "Scholars", "Education"],
      fileType: "PDF",
      fileSize: "2.1 MB",
      featured: true,
      openAccess: true
    },
    {
      id: 5,
      title: "Quranic Semantics: A Computational Approach to Tafsir",
      authors: ["Dr. Omar Farooq", "Dr. Samira Hassan"],
      abstract: "Applying natural language processing and computational linguistics to analyze Quranic Arabic. The paper presents new tools for understanding semantic relationships and contextual meanings in the Quran.",
      category: "Quran",
      subcategory: "Computational Analysis",
      year: 2024,
      month: "February",
      journal: "Journal of Quranic Studies",
      volume: "32(1)",
      pages: "89-123",
      doi: "10.1234/jqs.2024.012",
      downloads: 2345,
      views: 5432,
      citations: 34,
      rating: 4.6,
      tags: ["Quran", "Tafsir", "Computational Linguistics", "Arabic"],
      fileType: "PDF",
      fileSize: "4.5 MB",
      featured: false,
      openAccess: false
    },
    {
      id: 6,
      title: "Islamic Philosophy and the Problem of Free Will",
      authors: ["Prof. Hassan Ali", "Dr. Khalid Ibrahim"],
      abstract: "A comprehensive examination of free will debates in Islamic philosophical traditions, from classical Mutazilite thought to contemporary discussions. The paper synthesizes theological and philosophical perspectives.",
      category: "Philosophy",
      subcategory: "Theology",
      year: 2023,
      month: "October",
      journal: "Islamic Philosophy Quarterly",
      volume: "41(4)",
      pages: "456-489",
      doi: "10.1234/ipq.2023.056",
      downloads: 1876,
      views: 4321,
      citations: 56,
      rating: 4.8,
      tags: ["Philosophy", "Free Will", "Theology", "Ethics"],
      fileType: "PDF",
      fileSize: "2.8 MB",
      featured: true,
      openAccess: true
    },
    {
      id: 7,
      title: "Preservation of Islamic Manuscripts: Challenges and Solutions",
      authors: ["Dr. Fatima Al-Zahra", "Sheikh Ahmed Hassan"],
      abstract: "This paper addresses the critical issues facing Islamic manuscript preservation in libraries worldwide. It proposes new conservation techniques and digital preservation strategies.",
      category: "Preservation",
      subcategory: "Manuscripts",
      year: 2023,
      month: "December",
      journal: "Journal of Islamic Heritage",
      volume: "19(2)",
      pages: "234-267",
      doi: "10.1234/jih.2023.034",
      downloads: 1567,
      views: 3456,
      citations: 28,
      rating: 4.5,
      tags: ["Manuscripts", "Preservation", "Digital Archives", "Heritage"],
      fileType: "PDF",
      fileSize: "3.6 MB",
      featured: false,
      openAccess: true
    },
    {
      id: 8,
      title: "Sufism and Psychology: A Comparative Study",
      authors: ["Dr. Layla bint Ahmed", "Prof. John Smith"],
      abstract: "Exploring the intersections between Sufi spiritual practices and modern psychological theories. The paper examines concepts of self-purification, meditation, and mental health from both traditions.",
      category: "Spirituality",
      subcategory: "Sufism",
      year: 2024,
      month: "March",
      journal: "Journal of Islamic Spirituality",
      volume: "22(1)",
      pages: "67-98",
      doi: "10.1234/jis.2024.007",
      downloads: 2890,
      views: 5678,
      citations: 42,
      rating: 4.7,
      tags: ["Sufism", "Psychology", "Spirituality", "Mental Health"],
      fileType: "PDF",
      fileSize: "2.2 MB",
      featured: true,
      openAccess: false
    },
    {
      id: 9,
      title: "Islamic Architecture: Symbolism and Sacred Geometry",
      authors: ["Dr. Samira Hassan", "Prof. Khalid Ahmed"],
      abstract: "An analysis of the symbolic meanings and geometric principles underlying Islamic architectural masterpieces. The paper reveals the spiritual and mathematical foundations of mosque design.",
      category: "Art & Architecture",
      subcategory: "Sacred Geometry",
      year: 2023,
      month: "August",
      journal: "Islamic Art Review",
      volume: "36(3)",
      pages: "178-209",
      doi: "10.1234/iar.2023.045",
      downloads: 3210,
      views: 6543,
      citations: 67,
      rating: 4.9,
      tags: ["Architecture", "Geometry", "Art", "Mosques"],
      fileType: "PDF",
      fileSize: "5.1 MB",
      featured: false,
      openAccess: true
    }
  ];

  // Categories for filtering
  const categories = [
    { id: 'all', name: 'All Papers', count: researchPapers.length },
    { id: 'Quran', name: 'Quranic Studies', count: researchPapers.filter(p => p.category === 'Quran').length },
    { id: 'Hadith', name: 'Hadith Sciences', count: researchPapers.filter(p => p.category === 'Hadith').length },
    { id: 'Fiqh', name: 'Fiqh & Law', count: researchPapers.filter(p => p.category === 'Fiqh').length },
    { id: 'History', name: 'Islamic History', count: researchPapers.filter(p => p.category === 'History').length },
    { id: 'Philosophy', name: 'Philosophy', count: researchPapers.filter(p => p.category === 'Philosophy').length },
    { id: 'Spirituality', name: 'Spirituality', count: researchPapers.filter(p => p.category === 'Spirituality').length },
    { id: 'Art & Architecture', name: 'Art & Architecture', count: researchPapers.filter(p => p.category === 'Art & Architecture').length },
    { id: 'Preservation', name: 'Preservation', count: researchPapers.filter(p => p.category === 'Preservation').length },
  ];

  // Years for filtering
  const years = ['all', 2024, 2023];

  // Filter papers
  const filteredPapers = researchPapers.filter(paper => {
    const matchesCategory = selectedCategory === 'all' || paper.category === selectedCategory;
    const matchesYear = selectedYear === 'all' || paper.year === parseInt(selectedYear);
    const matchesSearch = paper.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         paper.abstract.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         paper.authors.some(author => author.toLowerCase().includes(searchQuery.toLowerCase())) ||
                         paper.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesYear && matchesSearch;
  });

  // Sort papers
  const sortedPapers = [...filteredPapers].sort((a, b) => {
    if (sortBy === 'newest') return b.year - a.year || (b.month > a.month ? 1 : -1);
    if (sortBy === 'oldest') return a.year - b.year || (a.month > b.month ? 1 : -1);
    if (sortBy === 'downloads') return b.downloads - a.downloads;
    if (sortBy === 'citations') return b.citations - a.citations;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  // Pagination
  const indexOfLastPaper = currentPage * papersPerPage;
  const indexOfFirstPaper = indexOfLastPaper - papersPerPage;
  const currentPapers = sortedPapers.slice(indexOfFirstPaper, indexOfLastPaper);
  const totalPages = Math.ceil(sortedPapers.length / papersPerPage);

  const toggleSavePaper = (paperId) => {
    if (savedPapers.includes(paperId)) {
      setSavedPapers(savedPapers.filter(id => id !== paperId));
    } else {
      setSavedPapers([...savedPapers, paperId]);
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
        <GiScrollQuill size={70} />
      </motion.div>
      <motion.div
        animate={{ y: [0, -30, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
        className="absolute bottom-40 right-10 text-[#30364F]/10 hidden lg:block"
      >
        <GiOpenBook size={60} />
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
            <HiOutlineDocumentText className="w-5 h-5 text-[#30364F]" />
            <span className="text-sm font-medium text-[#30364F]">Scholarly Publications</span>
          </div>

          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-[#30364F] mb-4">
            Research
            <span className="relative inline-block mx-3">
              Papers
              <motion.span
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="absolute bottom-2 left-0 h-3 bg-[#E1D9BC]/60 -z-10"
              />
            </span>
          </h1>

          <p className="text-lg md:text-xl text-[#30364F]/70 max-w-2xl mx-auto">
            Explore our collection of peer-reviewed research papers, academic articles, 
            and scholarly publications from leading Islamic researchers worldwide.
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
                placeholder="Search papers by title, author, abstract, or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-[#ACBAC4]/30 bg-white/50 focus:border-[#30364F] focus:bg-white transition-all duration-300 outline-none text-[#30364F] placeholder-[#30364F]/40"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2">
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="px-4 py-3 rounded-xl border-2 border-[#ACBAC4]/30 bg-white/50 text-[#30364F] focus:border-[#30364F] focus:bg-white transition-all duration-300 outline-none"
              >
                <option value="all">All Years</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 rounded-xl border-2 border-[#ACBAC4]/30 bg-white/50 text-[#30364F] focus:border-[#30364F] focus:bg-white transition-all duration-300 outline-none"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="downloads">Most Downloaded</option>
                <option value="citations">Most Cited</option>
                <option value="rating">Highest Rated</option>
              </select>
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
              onClick={() => {
                setSelectedCategory(category.id);
                setCurrentPage(1);
              }}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300
                ${selectedCategory === category.id
                  ? 'bg-[#30364F] text-[#F0F0DB] shadow-lg'
                  : 'bg-white/50 text-[#30364F] hover:bg-white border border-[#ACBAC4]/20'
                }
              `}
            >
              <span>{category.name}</span>
              <span className="text-xs bg-[#30364F]/20 px-2 py-0.5 rounded-full">
                {category.count}
              </span>
            </button>
          ))}
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="flex justify-between items-center mb-6"
        >
          <p className="text-[#30364F]/60">
            Showing {indexOfFirstPaper + 1}-{Math.min(indexOfLastPaper, sortedPapers.length)} of {sortedPapers.length} papers
          </p>
          <p className="text-sm text-[#30364F]/40">
            Open Access: {sortedPapers.filter(p => p.openAccess).length} papers
          </p>
        </motion.div>

        {/* Papers Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {currentPapers.map((paper) => (
            <motion.article
              key={paper.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group relative bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden border border-[#ACBAC4]/20"
            >
              {/* Header Gradient */}
              <div className="h-2 bg-gradient-to-r from-[#30364F] to-[#ACBAC4]" />

              {/* Featured Badge */}
              {paper.featured && (
                <div className="absolute top-4 right-4 z-10">
                  <span className="bg-amber-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                    <BsFillStarFill className="w-3 h-3" />
                    Featured
                  </span>
                </div>
              )}

              {/* Open Access Badge */}
              {paper.openAccess && (
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                    Open Access
                  </span>
                </div>
              )}

              <div className="p-6">
                {/* Category and Year */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-[#30364F]/60 bg-[#E1D9BC] px-2 py-1 rounded-full">
                    {paper.category}
                  </span>
                  <span className="text-xs text-[#30364F]/40">{paper.year}</span>
                </div>

                {/* Title */}
                <h2 className="font-serif text-lg font-bold text-[#30364F] mb-2 line-clamp-2 group-hover:text-[#30364F]/80 transition-colors">
                  <Link href={`/research-papers/${paper.id}`}>
                    {paper.title}
                  </Link>
                </h2>

                {/* Authors */}
                <div className="flex items-center gap-1 mb-3">
                  <HiOutlineUser className="w-4 h-4 text-[#30364F]/40" />
                  <p className="text-xs text-[#30364F]/60 line-clamp-1">
                    {paper.authors.join(', ')}
                  </p>
                </div>

                {/* Abstract */}
                <p className="text-sm text-[#30364F]/70 mb-4 line-clamp-3">
                  {paper.abstract}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {paper.tags.slice(0, 3).map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] bg-[#F0F0DB] text-[#30364F] px-2 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                  {paper.tags.length > 3 && (
                    <span className="text-[10px] bg-[#F0F0DB] text-[#30364F] px-2 py-1 rounded-full">
                      +{paper.tags.length - 3}
                    </span>
                  )}
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-[#30364F]">
                      <HiOutlineEye className="w-4 h-4" />
                      <span className="text-sm font-bold">{(paper.views / 1000).toFixed(1)}K</span>
                    </div>
                    <p className="text-[10px] text-[#30364F]/40">Views</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-[#30364F]">
                      <BsDownload className="w-4 h-4" />
                      <span className="text-sm font-bold">{(paper.downloads / 1000).toFixed(1)}K</span>
                    </div>
                    <p className="text-[10px] text-[#30364F]/40">Downloads</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-[#30364F]">
                      <HiOutlineStar className="w-4 h-4" />
                      <span className="text-sm font-bold">{paper.citations}</span>
                    </div>
                    <p className="text-[10px] text-[#30364F]/40">Citations</p>
                  </div>
                </div>

                {/* Journal Info */}
                <div className="bg-[#F0F0DB] rounded-xl p-3 mb-4">
                  <p className="text-xs text-[#30364F] font-medium">{paper.journal}</p>
                  <p className="text-[10px] text-[#30364F]/60">{paper.volume} • {paper.pages}</p>
                  <p className="text-[10px] text-[#30364F]/40 mt-1">DOI: {paper.doi}</p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Link
                    href={`/research-papers/${paper.id}`}
                    className="flex-1 px-3 py-2 text-center border-2 border-[#30364F] text-[#30364F] rounded-lg hover:bg-[#E1D9BC] transition-colors duration-300 text-xs font-medium"
                  >
                    View Paper
                  </Link>
                  <button className="flex-1 px-3 py-2 bg-[#30364F] text-[#F0F0DB] rounded-lg hover:bg-[#30364F]/90 transition-colors duration-300 text-xs font-medium flex items-center justify-center gap-1">
                    <HiOutlineDownload className="w-4 h-4" />
                    Download
                  </button>
                  <button
                    onClick={() => toggleSavePaper(paper.id)}
                    className="px-3 py-2 border-2 border-[#30364F] text-[#30364F] rounded-lg hover:bg-[#E1D9BC] transition-colors duration-300"
                  >
                    <BsFillBookmarkFill className={`w-4 h-4 ${savedPapers.includes(paper.id) ? 'text-[#30364F]' : 'text-[#30364F]/30'}`} />
                  </button>
                </div>
              </div>

              {/* File Type Indicator */}
              <div className="absolute bottom-0 right-0 opacity-5">
                {paper.fileType === 'PDF' ? (
                  <FaFilePdf className="w-16 h-16" />
                ) : (
                  <FaFileAlt className="w-16 h-16" />
                )}
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* No Results */}
        {currentPapers.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <HiOutlineDocumentText className="w-20 h-20 text-[#30364F]/20 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-[#30364F] mb-2">No Papers Found</h3>
            <p className="text-[#30364F]/60">
              Try adjusting your search or filters to find research papers.
            </p>
          </motion.div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-center gap-2 mt-12"
          >
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 rounded-xl bg-white/50 text-[#30364F] border border-[#ACBAC4]/20 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
            >
              Previous
            </button>
            
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentPage(idx + 1)}
                className={`
                  w-10 h-10 rounded-xl font-medium transition-all duration-300
                  ${currentPage === idx + 1
                    ? 'bg-[#30364F] text-[#F0F0DB] shadow-lg'
                    : 'bg-white/50 text-[#30364F] hover:bg-white border border-[#ACBAC4]/20'
                  }
                `}
              >
                {idx + 1}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 rounded-xl bg-white/50 text-[#30364F] border border-[#ACBAC4]/20 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
            >
              Next
            </button>
          </motion.div>
        )}

        {/* Featured Journals */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-16 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-[#ACBAC4]/20"
        >
          <h2 className="font-serif text-2xl font-bold text-[#30364F] text-center mb-8">
            Featured Journals
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              "Journal of Islamic Studies",
              "Quranic Research Quarterly",
              "Hadith Sciences Review",
              "Islamic Philosophy Today",
              "Fiqh & Society",
              "Islamic Heritage Journal"
            ].map((journal, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="text-center p-4 bg-[#F0F0DB] rounded-xl cursor-pointer hover:shadow-md transition-all"
              >
                <GiOpenBook className="w-6 h-6 text-[#30364F] mx-auto mb-2" />
                <p className="text-xs font-medium text-[#30364F]">{journal}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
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
              <h3 className="font-serif text-2xl font-bold mb-2">Submit Your Research</h3>
              <p className="text-[#F0F0DB]/80">
                Share your scholarly work with our global community of researchers and academics.
              </p>
            </div>
            <Link
              href="/submit-research"
              className="px-8 py-4 bg-[#F0F0DB] text-[#30364F] rounded-xl font-medium hover:bg-[#E1D9BC] transition-colors whitespace-nowrap"
            >
              Submit Paper
            </Link>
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
          <p className="text-sm text-[#30364F]/40 italic">
            "The pursuit of knowledge is an obligation upon every Muslim."
          </p>
        </motion.div>
      </div>
    </section>
  );
}