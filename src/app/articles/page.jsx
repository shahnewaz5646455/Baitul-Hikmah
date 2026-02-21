"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { 
  HiOutlineClock, 
  HiOutlineUser, 
  HiOutlineBookOpen,
  HiOutlineSearch,
  HiOutlineFilter,
  HiOutlineHeart,
  HiOutlineChat,
  HiOutlineShare,
  HiOutlineEye,
  HiOutlineTag
} from 'react-icons/hi';
import { 
  GiOpenBook, 
  GiPrayerBeads, 
  GiWisdom,
  GiRose,
  GiMoonOrbit,
  GiScrollQuill
} from 'react-icons/gi';
import { FaQuran, FaMosque, FaFeatherAlt } from 'react-icons/fa';
import { BsFillStarFill, BsFillBookmarkFill } from 'react-icons/bs';

export default function ArticlesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [savedArticles, setSavedArticles] = useState([]);
  const articlesPerPage = 6;

  // Dummy articles data
  const articles = [
    {
      id: 1,
      title: "The Golden Age of Islamic Scholarship: A Legacy of Knowledge",
      excerpt: "Explore how Islamic scholars preserved and advanced human knowledge during the medieval period, laying foundations for modern science.",
      content: "Full article content here...",
      author: {
        name: "Dr. Abdullah Al-Rashid",
        avatar: "/images/community1.png",
        role: "Senior Scholar"
      },
      category: "History",
      tags: ["Islamic History", "Golden Age", "Scholars"],
      image: "/images/article1.jpg",
      readTime: "8 min read",
      views: 15420,
      likes: 1243,
      comments: 89,
      shares: 234,
      date: "March 15, 2024",
      featured: true,
      trending: true
    },
    {
      id: 2,
      title: "Understanding Maqasid al-Shariah: The Higher Objectives of Islamic Law",
      excerpt: "An in-depth analysis of the objectives and purposes behind Islamic legal rulings and their contemporary applications.",
      content: "Full article content here...",
      author: {
        name: "Prof. Fatima Al-Zahra",
        avatar: "/images/community2.png",
        role: "Islamic Jurisprudence"
      },
      category: "Fiqh",
      tags: ["Shariah", "Islamic Law", "Maqasid"],
      image: "/images/article2.jpg",
      readTime: "12 min read",
      views: 8920,
      likes: 856,
      comments: 67,
      shares: 156,
      date: "March 12, 2024",
      featured: false,
      trending: true
    },
    {
      id: 3,
      title: "The Art of Quranic Recitation: Tajweed and Its Spiritual Impact",
      excerpt: "Discover the science of Tajweed and how proper recitation enhances spiritual connection with the Quran.",
      content: "Full article content here...",
      author: {
        name: "Sheikh Mohammed Ali",
        avatar: "/images/community3.png",
        role: "Quranic Studies"
      },
      category: "Quran",
      tags: ["Tajweed", "Quran", "Recitation"],
      image: "/images/article3.jpg",
      readTime: "10 min read",
      views: 12450,
      likes: 2134,
      comments: 145,
      shares: 432,
      date: "March 10, 2024",
      featured: true,
      trending: true
    },
    {
      id: 4,
      title: "Islamic Philosophy: Bridging Faith and Reason",
      excerpt: "An exploration of how Islamic philosophers harmonized religious beliefs with rational thought.",
      content: "Full article content here...",
      author: {
        name: "Dr. Yusuf Hassan",
        avatar: "/images/community4.png",
        role: "Islamic Philosophy"
      },
      category: "Philosophy",
      tags: ["Philosophy", "Reason", "Faith"],
      image: "/images/article4.jpg",
      readTime: "15 min read",
      views: 6780,
      likes: 567,
      comments: 43,
      shares: 123,
      date: "March 8, 2024",
      featured: false,
      trending: false
    },
    {
      id: 5,
      title: "Women in Islamic Scholarship: Hidden Histories",
      excerpt: "Uncovering the contributions of female scholars throughout Islamic history and their impact on knowledge transmission.",
      content: "Full article content here...",
      author: {
        name: "Dr. Layla Ahmed",
        avatar: "/images/community5.png",
        role: "Islamic History"
      },
      category: "History",
      tags: ["Women", "Scholars", "History"],
      image: "/images/article5.jpg",
      readTime: "11 min read",
      views: 9870,
      likes: 1543,
      comments: 98,
      shares: 287,
      date: "March 5, 2024",
      featured: true,
      trending: true
    },
    {
      id: 6,
      title: "The Science of Hadith Authentication: Methodology and Principles",
      excerpt: "A comprehensive guide to how scholars verified and classified prophetic traditions.",
      content: "Full article content here...",
      author: {
        name: "Prof. Ibrahim Khalil",
        avatar: "/images/community1.png",
        role: "Hadith Studies"
      },
      category: "Hadith",
      tags: ["Hadith", "Authentication", "Methodology"],
      image: "/images/article6.jpg",
      readTime: "14 min read",
      views: 11230,
      likes: 1876,
      comments: 134,
      shares: 345,
      date: "March 3, 2024",
      featured: false,
      trending: true
    },
    {
      id: 7,
      title: "Islamic Architecture: Symbolism and Spirituality",
      excerpt: "How mosque architecture reflects Islamic spiritual concepts and creates sacred spaces.",
      content: "Full article content here...",
      author: {
        name: "Dr. Samira Hassan",
        avatar: "/images/community2.png",
        role: "Islamic Art"
      },
      category: "Art & Culture",
      tags: ["Architecture", "Mosques", "Art"],
      image: "/images/article7.jpg",
      readTime: "9 min read",
      views: 7650,
      likes: 876,
      comments: 54,
      shares: 198,
      date: "March 1, 2024",
      featured: false,
      trending: false
    },
    {
      id: 8,
      title: "Contemporary Islamic Finance: Principles and Innovations",
      excerpt: "Modern applications of Islamic financial principles in banking and investment.",
      content: "Full article content here...",
      author: {
        name: "Dr. Omar Farooq",
        avatar: "/images/community3.png",
        role: "Islamic Finance"
      },
      category: "Finance",
      tags: ["Finance", "Banking", "Economics"],
      image: "/images/article8.jpg",
      readTime: "13 min read",
      views: 5430,
      likes: 654,
      comments: 43,
      shares: 167,
      date: "February 28, 2024",
      featured: true,
      trending: false
    },
    {
      id: 9,
      title: "Sufism: The Inner Dimensions of Islamic Spirituality",
      excerpt: "Understanding the mystical traditions of Islam and their focus on spiritual purification.",
      content: "Full article content here...",
      author: {
        name: "Sheikh Hassan Ali",
        avatar: "/images/community4.png",
        role: "Spiritual Studies"
      },
      category: "Spirituality",
      tags: ["Sufism", "Tasawwuf", "Spirituality"],
      image: "/images/article9.jpg",
      readTime: "16 min read",
      views: 15670,
      likes: 2345,
      comments: 167,
      shares: 432,
      date: "February 25, 2024",
      featured: true,
      trending: true
    }
  ];

  // Categories for filtering
  const categories = [
    { id: 'all', name: 'All Articles', count: articles.length },
    { id: 'Quran', name: 'Quran', count: articles.filter(a => a.category === 'Quran').length },
    { id: 'Hadith', name: 'Hadith', count: articles.filter(a => a.category === 'Hadith').length },
    { id: 'Fiqh', name: 'Fiqh', count: articles.filter(a => a.category === 'Fiqh').length },
    { id: 'History', name: 'History', count: articles.filter(a => a.category === 'History').length },
    { id: 'Philosophy', name: 'Philosophy', count: articles.filter(a => a.category === 'Philosophy').length },
    { id: 'Spirituality', name: 'Spirituality', count: articles.filter(a => a.category === 'Spirituality').length },
  ];

  // Filter articles based on category and search
  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.author.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Pagination
  const indexOfLastArticle = currentPage * articlesPerPage;
  const indexOfFirstArticle = indexOfLastArticle - articlesPerPage;
  const currentArticles = filteredArticles.slice(indexOfFirstArticle, indexOfLastArticle);
  const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);

  const toggleSaveArticle = (articleId) => {
    if (savedArticles.includes(articleId)) {
      setSavedArticles(savedArticles.filter(id => id !== articleId));
    } else {
      setSavedArticles([...savedArticles, articleId]);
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
                #30364F 0px, #30364F 1px, 
                transparent 1px, transparent 20px
              )
            `,
            backgroundSize: '30px 30px'
          }}
        />
      </div>

      {/* Decorative Elements */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 right-20 w-72 h-72 border border-[#30364F]/10 rounded-full"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-20 left-20 w-96 h-96 border border-[#30364F]/10 rounded-full"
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
        <FaQuran size={60} />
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
            <GiOpenBook className="w-5 h-5 text-[#30364F]" />
            <span className="text-sm font-medium text-[#30364F]">Knowledge Repository</span>
          </div>

          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-[#30364F] mb-4">
            Articles &
            <span className="relative inline-block mx-3">
              Research
              <motion.span
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="absolute bottom-2 left-0 h-3 bg-[#E1D9BC]/60 -z-10"
              />
            </span>
          </h1>

          <p className="text-lg md:text-xl text-[#30364F]/70 max-w-2xl mx-auto">
            Explore our collection of scholarly articles, research papers, and insights 
            from leading Islamic scholars around the world.
          </p>
        </motion.div>

        {/* Search and Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-4 mb-8 border border-[#ACBAC4]/20"
        >
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <HiOutlineSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#30364F]/40" />
              <input
                type="text"
                placeholder="Search articles, authors, topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-[#ACBAC4]/30 bg-white/50 focus:border-[#30364F] focus:bg-white transition-all duration-300 outline-none text-[#30364F] placeholder-[#30364F]/40"
              />
            </div>

            {/* Filter */}
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => {
                    setSelectedCategory(category.id);
                    setCurrentPage(1);
                  }}
                  className={`
                    px-4 py-2 rounded-xl whitespace-nowrap transition-all duration-300
                    ${selectedCategory === category.id
                      ? 'bg-[#30364F] text-[#F0F0DB] shadow-lg'
                      : 'bg-white/50 text-[#30364F] hover:bg-white border border-[#ACBAC4]/20'
                    }
                  `}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Featured Articles Section */}
        {selectedCategory === 'all' && searchQuery === '' && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mb-12"
          >
            <div className="flex items-center gap-2 mb-6">
              <BsFillStarFill className="w-5 h-5 text-[#30364F]" />
              <h2 className="font-serif text-2xl font-bold text-[#30364F]">Featured Articles</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {articles.filter(a => a.featured).slice(0, 2).map((article) => (
                <motion.div
                  key={article.id}
                  whileHover={{ y: -5 }}
                  className="group relative bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden border border-[#ACBAC4]/20"
                >
                  <div className="relative h-48 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#30364F] to-transparent opacity-60 z-10" />
                    <div className="relative w-full h-full">
                      <div className="absolute inset-0 bg-[#30364F] flex items-center justify-center">
                        <FaMosque className="w-12 h-12 text-[#F0F0DB]/30" />
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4 z-20">
                      <span className="bg-[#E1D9BC] text-[#30364F] text-xs px-2 py-1 rounded-full">
                        Featured
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-[#30364F]/60 mb-2">
                      <span>{article.category}</span>
                      <span>•</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="font-serif text-xl font-bold text-[#30364F] mb-2 line-clamp-2">
                      {article.title}
                    </h3>

                    <p className="text-sm text-[#30364F]/70 mb-4 line-clamp-2">
                      {article.excerpt}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-[#30364F] rounded-full flex items-center justify-center">
                          <span className="text-[#F0F0DB] text-xs font-bold">
                            {article.author.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-[#30364F]">{article.author.name}</p>
                          <p className="text-xs text-[#30364F]/50">{article.author.role}</p>
                        </div>
                      </div>

                      <button 
                        onClick={() => toggleSaveArticle(article.id)}
                        className="text-[#30364F] hover:text-[#30364F]/70"
                      >
                        <BsFillBookmarkFill className={`w-5 h-5 ${savedArticles.includes(article.id) ? 'text-[#30364F]' : 'text-[#30364F]/30'}`} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Articles Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {currentArticles.map((article) => (
            <motion.article
              key={article.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group relative bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden border border-[#ACBAC4]/20"
            >
              {/* Article Image Placeholder */}
              <div className="relative h-48 overflow-hidden bg-[#30364F]/5">
                <div className="absolute inset-0 flex items-center justify-center">
                  <GiOpenBook className="w-12 h-12 text-[#30364F]/20" />
                </div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-[#E1D9BC] text-[#30364F] text-xs px-2 py-1 rounded-full">
                    {article.category}
                  </span>
                </div>

                {/* Trending Badge */}
                {article.trending && (
                  <div className="absolute top-4 right-4 z-10">
                    <span className="bg-[#30364F] text-[#F0F0DB] text-xs px-2 py-1 rounded-full flex items-center gap-1">
                      <HiOutlineEye className="w-3 h-3" />
                      Trending
                    </span>
                  </div>
                )}
              </div>

              {/* Article Content */}
              <div className="p-6">
                {/* Meta Info */}
                <div className="flex items-center gap-3 text-xs text-[#30364F]/50 mb-3">
                  <span className="flex items-center gap-1">
                    <HiOutlineClock className="w-3 h-3" />
                    {article.readTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <HiOutlineEye className="w-3 h-3" />
                    {(article.views / 1000).toFixed(1)}K
                  </span>
                  <span className="flex items-center gap-1">
                    <HiOutlineHeart className="w-3 h-3" />
                    {article.likes}
                  </span>
                </div>

                {/* Title */}
                <h2 className="font-serif text-lg font-bold text-[#30364F] mb-2 line-clamp-2 group-hover:text-[#30364F]/80 transition-colors">
                  <Link href={`/articles/${article.id}`}>
                    {article.title}
                  </Link>
                </h2>

                {/* Excerpt */}
                <p className="text-sm text-[#30364F]/70 mb-4 line-clamp-2">
                  {article.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {article.tags.slice(0, 2).map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-[#F0F0DB] text-[#30364F] px-2 py-1 rounded-full flex items-center gap-1"
                    >
                      <HiOutlineTag className="w-3 h-3" />
                      {tag}
                    </span>
                  ))}
                  {article.tags.length > 2 && (
                    <span className="text-xs bg-[#F0F0DB] text-[#30364F] px-2 py-1 rounded-full">
                      +{article.tags.length - 2}
                    </span>
                  )}
                </div>

                {/* Author and Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-[#ACBAC4]/20">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-[#30364F] rounded-full flex items-center justify-center">
                      <span className="text-[#F0F0DB] text-xs font-bold">
                        {article.author.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#30364F]">{article.author.name}</p>
                      <p className="text-xs text-[#30364F]/50">{article.date}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-[#E1D9BC] rounded-lg transition-colors">
                      <HiOutlineShare className="w-4 h-4 text-[#30364F]" />
                    </button>
                    <button 
                      onClick={() => toggleSaveArticle(article.id)}
                      className="p-2 hover:bg-[#E1D9BC] rounded-lg transition-colors"
                    >
                      <BsFillBookmarkFill className={`w-4 h-4 ${savedArticles.includes(article.id) ? 'text-[#30364F]' : 'text-[#30364F]/30'}`} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Decorative Element */}
              <div className="absolute bottom-0 right-0 w-16 h-16 opacity-5">
                <GiWisdom className="w-full h-full" />
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* No Results */}
        {currentArticles.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <GiOpenBook className="w-20 h-20 text-[#30364F]/20 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-[#30364F] mb-2">No Articles Found</h3>
            <p className="text-[#30364F]/60">
              Try adjusting your search or filter to find what you're looking for.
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

        {/* Newsletter Subscription */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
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
              <h3 className="font-serif text-2xl font-bold mb-2">Never Miss an Article</h3>
              <p className="text-[#F0F0DB]/80">
                Subscribe to receive new articles and research directly in your inbox.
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
      </div>
    </section>
  );
}