"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { useInView } from "framer-motion";

const Timeline = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const timelineData = [
    {
      date: "Jan 2018",
      title: "Idea",
      description: "Salabh and Tusdeeq crossed paths, fueled by a shared passion to make a difference in their homeland, India. Recognizing the power of their common purpose, they united their efforts and founded this non-profit organization.",
      color: "#FF9C67", // orange color
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
        </svg>
      ),
    },
    {
      date: "Sep 2019",
      title: "Research",
      description: "The research methodology primarily relied on online sources, journals, publications, and reports to understand how entities in India responded to challenges within the education sector.",
      color: "#4e73df", // blue color
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
        </svg>
      ),
    },
    {
      date: "Sep 2020",
      title: "Plan",
      description: "Inspired by the Right to Education Act of 2009, a comprehensive questionnaire was developed, engaging with 26 primary school teachers to reveal unnoticed issues.",
      color: "#8CC63F", // green color
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z" />
        </svg>
      ),
    },
    {
      date: "Nov 2020",
      title: "Center 1 Noornagar Delhi",
      description: "We celebrated a significant milestone as we inaugurated our inaugural center in Noornagar, Delhi.",
      color: "#FF9C67", // orange color
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Z" />
        </svg>
      ),
    },
    {
      date: "Dec 2020",
      title: "Center 2 Dhondayi (M.P)",
      description: "Just a month later, we extended our reach even further by establishing our second center in Dhondayi, Kolaras, Madhya Pradesh.",
      color: "#4e73df", // blue color
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Z" />
        </svg>
      ),
    },
    {
      date: "Feb 2021",
      title: "Collab with Pratham",
      description: "We partnered with Pratham, enhancing our educational impact through teacher training initiatives to improve education quality in India.",
      color: "#8CC63F", // green color
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
        </svg>
      ),
    },
    {
      date: "March 2022",
      title: "Learning Milestones",
      description: "We achieved significant learning milestones across our centers, demonstrating the effectiveness of our educational approach.",
      color: "#FF9C67", // orange color
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 0 1-.982-3.172M9.497 14.25a7.454 7.454 0 0 0 .981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 0 0 7.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 0 0 2.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 0 1 2.916.52 6.003 6.003 0 0 1-5.395 4.972m0 0a6.726 6.726 0 0 1-2.749 1.35m0 0a6.772 6.772 0 0 1-3.044 0" />
        </svg>
      ),
    },
    {
      date: "June 2022",
      title: "Centre 3 Okhla Vihar",
      description: "Our journey continued to unfold with the opening of our third center in Okhla Vihar.",
      color: "#4e73df", // blue color
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Z" />
        </svg>
      ),
      special: true
    },
    {
      date: "Feb 2023",
      title: "Collab with PARI",
      description: "We formed a collaboration with PARI to further extend our educational impact and reach.",
      color: "#8CC63F", // green color
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
        </svg>
      ),
    },
    {
      date: "Sep 2023",
      title: "Journey continues",
      description: "Our journey of empowering children through education continues, with new milestones and achievements on the horizon.",
      color: "#FF9C67", // orange color
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5m-9-6h.008v.008H12v-.008ZM12 15h.008v.008H12V15Zm0 2.25h.008v.008H12v-.008ZM9.75 15h.008v.008H9.75V15Zm0 2.25h.008v.008H9.75v-.008ZM7.5 15h.008v.008H7.5V15Zm0 2.25h.008v.008H7.5v-.008Zm6.75-4.5h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V15Zm0 2.25h.008v.008h-.008v-.008Zm2.25-4.5h.008v.008H16.5v-.008Zm0 2.25h.008v.008H16.5V15Z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="timeline" className="py-16 md:py-24 bg-white relative z-30 overflow-hidden">
      {/* Enhanced background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.1),rgba(255,255,255,0))]"></div>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.4, 0.2, 0.4] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute -top-40 -right-40 w-96 h-96 bg-blue-100 rounded-full blur-[100px] -z-10"
      />
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.3, 0.15, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        className="absolute -bottom-40 -left-40 w-96 h-96 bg-orange-100 rounded-full blur-[100px] -z-10"
      />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative">
        {/* Enhanced Header Section */}
        <motion.div 
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <motion.div 
            initial={{ scale: 0, rotate: -180 }}
            animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 200 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 text-white mb-8 shadow-xl transform hover:rotate-12 transition-transform"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-800">
              Our Journey
            </h2>
            <div className="flex items-center justify-center gap-6 mb-8">
              <motion.div 
                initial={{ width: 0 }}
                animate={isInView ? { width: "60px" } : { width: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="h-1.5 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"
              />
              <span className="text-xl text-gray-600 font-medium">Since 2018</span>
              <motion.div 
                initial={{ width: 0 }}
                animate={isInView ? { width: "60px" } : { width: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="h-1.5 bg-gradient-to-r from-orange-400 to-orange-500 rounded-full"
              />
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Follow our growth and impact from inception to the present day
            </p>
          </motion.div>
        </motion.div>

        {/* Desktop Timeline */}
        <div className="hidden lg:block relative">
          <div className="relative mx-auto max-w-6xl">
            {/* Animated timeline line */}
            <motion.div 
              initial={{ height: 0 }}
              animate={isInView ? { height: "100%" } : { height: 0 }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-blue-500 via-orange-400 to-green-400"
            >
              <motion.div
                animate={{ 
                  y: ["0%", "100%"],
                  opacity: [0, 1, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-transparent via-white to-transparent"
              />
            </motion.div>

            {/* Timeline Events */}
            {timelineData.map((item, index) => {
              const isLeft = index % 2 === 0;
                  
                  return (
                    <motion.div
                      key={index}
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isLeft ? -50 : 50 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className={`relative flex items-center justify-between mb-24 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  {/* Content Card */}
                  <div className={`w-5/12 ${isLeft ? 'pr-8' : 'pl-8'}`}>
                    <motion.div
                      whileHover={{ scale: 1.02, y: -5 }}
                      onHoverStart={() => setHoveredIndex(index)}
                      onHoverEnd={() => setHoveredIndex(null)}
                      className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 relative group"
                    >
                      {/* Animated gradient border on hover */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                        className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/20 to-orange-500/20 -z-10 blur-sm"
                      />

                      {/* Date Badge */}
                      <motion.div 
                        className="absolute top-0 transform -translate-y-1/2 px-6 py-2 rounded-full text-sm font-semibold shadow-lg backdrop-blur-sm"
                        style={{ 
                          backgroundColor: `${item.color}20`,
                          color: item.color,
                          [isLeft ? 'right' : 'left']: '20px',
                          borderWidth: '2px',
                          borderColor: item.color
                        }}
                        whileHover={{ scale: 1.1, y: "-60%" }}
                      >
                        {item.date}
                      </motion.div>

                      {/* Icon with animated background */}
                      <motion.div 
                        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 relative overflow-hidden"
                        style={{ backgroundColor: `${item.color}15` }}
                        whileHover={{ scale: 1.1 }}
                      >
                          <motion.div 
                            animate={{ 
                            background: [
                              `linear-gradient(0deg, ${item.color}10 0%, transparent 100%)`,
                              `linear-gradient(180deg, ${item.color}10 0%, transparent 100%)`,
                              `linear-gradient(360deg, ${item.color}10 0%, transparent 100%)`
                            ]
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="absolute inset-0"
                        />
                        <div className="relative z-10" style={{ color: item.color }}>
                          {item.icon}
                        </div>
                      </motion.div>
                      
                      {/* Content */}
                      <motion.h3 
                        className="text-2xl font-bold mb-4" 
                        style={{ color: item.color }}
                      >
                        {item.title}
                      </motion.h3>
                      <p className="text-gray-600 leading-relaxed">{item.description}</p>

                      {/* Animated arrow */}
                      <div 
                        className={`absolute top-1/2 transform -translate-y-1/2 w-6 h-6 rotate-45 bg-white border group-hover:scale-125 transition-transform ${
                          isLeft ? '-right-3 border-r border-t' : '-left-3 border-l border-b'
                        }`}
                        style={{ borderColor: 'rgb(243 244 246)' }}
                      />
                    </motion.div>
                  </div>

                  {/* Timeline Node */}
                  <motion.div 
                    className="absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center"
                    whileHover={{ scale: 1.3 }}
                  >
                    <motion.div
                      className="w-6 h-6 rounded-full bg-white border-4 relative z-10"
                      style={{ borderColor: item.color }}
                    >
                      <motion.div
                        animate={{ 
                          scale: [1, 1.5, 1],
                          opacity: [0.5, 1, 0.5]
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                        className="absolute inset-0 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                    </motion.div>
                    {/* Connecting lines with animation */}
                              <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5 }}
                      className={`absolute w-12 h-0.5 ${isLeft ? 'right-6' : 'left-6'}`}
                      style={{ backgroundColor: item.color }}
                        />
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

        {/* Mobile Timeline */}
        <div className="lg:hidden space-y-12">
                {timelineData.map((item, index) => (
                  <motion.div
                    key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative pl-10 border-l-2 pb-12 last:pb-0"
              style={{ borderColor: item.color }}
            >
              {/* Timeline Node */}
              <motion.div 
                className="absolute left-0 top-0 transform -translate-x-1/2"
                whileHover={{ scale: 1.2 }}
              >
                <motion.div
                  className="w-5 h-5 rounded-full bg-white border-4 relative"
                      style={{ borderColor: item.color }}
                    >
                      <motion.div 
                        animate={{ 
                          scale: [1, 1.5, 1],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                </motion.div>
              </motion.div>

              {/* Content Card */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 relative"
              >
                {/* Date Badge */}
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4 shadow-sm"
                      style={{ 
                    backgroundColor: `${item.color}15`,
                    color: item.color
                      }}
                    >
                      {item.date}
                </motion.div>

                {/* Icon and Title */}
                <div className="flex items-center gap-4 mb-4">
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                            style={{ backgroundColor: `${item.color}15` }}
                          >
                    <div style={{ color: item.color }}>{item.icon}</div>
                            </motion.div>
                  <h3 className="text-xl font-bold" style={{ color: item.color }}>
                            {item.title}
                          </h3>
                        </div>
                        
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
                          </motion.div>
                  </motion.div>
                ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline; 