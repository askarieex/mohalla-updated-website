"use client";

import Image from "next/image";
import { motion, useAnimation, Variants, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });
  const controls = useAnimation();
  const [activeFeature, setActiveFeature] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  // Auto-cycle through features
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.6,
        delay: i * 0.1
      }
    }),
    hover: {
      y: -10,
      scale: 1.05,
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      transition: { type: "spring", stiffness: 300, damping: 20 }
    }
  };

  const slideVariants: Variants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, x: 50, transition: { duration: 0.3 } }
  };

  const features = [
    { 
      title: "Teachers", 
      description: "Our dedicated teachers provide structured education with innovative methods that make learning both effective and enjoyable.", 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
        </svg>
      ),
      image: "/images/teachers.jpg"
    },
    { 
      title: "Counselor", 
      description: "Our counselors help children navigate challenges, understand their emotions, and develop crucial social and psychological skills.", 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
        </svg>
      ),
      image: "/images/counselor.jpg"
    },
    { 
      title: "Community", 
      description: "We involve the local community in our education process, ensuring cultural relevance and creating a supportive ecosystem.", 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
        </svg>
      ),
      image: "/images/community.jpg"
    },
    { 
      title: "Advisor", 
      description: "Our advisors bridge the gap between children and wider opportunities, providing guidance on education and career paths.", 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
        </svg>
      ),
      image: "/images/advisor.jpg"
    },
    { 
      title: "Health", 
      description: "We prioritize physical well-being with regular health check-ups and nutritional guidance for holistic development.", 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
        </svg>
      ),
      image: "/images/health.jpg"
    },
  ];

  return (
    <section id="about" className="section-padding relative overflow-hidden bg-white">
      {/* Decorative elements */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.4, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute top-20 left-10 w-64 h-64 bg-blue-100 rounded-full blur-[100px] -z-10"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.4, scale: 1 }}
        transition={{ duration: 1.5, delay: 0.3 }}
        className="absolute bottom-20 right-10 w-64 h-64 bg-orange-100 rounded-full blur-[100px] -z-10"
      />
      
      {/* Background pattern */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.05 }}
        transition={{ duration: 1 }}
        className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgdmlld0JveD0iMCAwIDYwIDYwIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAiIGZpbGwtb3BhY2l0eT0iLjAyIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIgMS44LTQgNC00czQgMS44IDQgNCAxLjggNCA0IDQgNC0xLjggNC00LTEuOC00LTQtNC00IDEuOC00IDQgMS44IDQgNCA0IDQtMS44IDQtNC0xLjgtNC00LTQtNCAxLjgtNCA0IDEuOCA0IDQgNC00LTEuOC00LTQiLz48cGF0aCBkPSJNMSA0NGMwLTIuMiAxLjgtNCA0LTRzNCAxLjggNCA0IDEuOCA0IDQgNCA0LTEuOCA0LTQtMS44LTQtNC00LTQgMS44LTQgNCAxLjggNCA0IDQgNC0xLjggNC00LTEuOC00LTQtNC00IDEuOC00IDQgMS44IDQgNCA0LTQtMS44LTQtNCIvPjwvZz48L2c+PC9zdmc+')] -z-10" 
      />

      <div className="container-custom">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="max-w-4xl mx-auto text-center mb-16"
        >
          <motion.div variants={itemVariants} className="flex justify-center mb-4">
            <span className="inline-flex items-center rounded-full bg-blue-100 px-4 py-1 text-sm font-medium text-blue-800">
              <span className="relative flex h-2 w-2 mr-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--primary)] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--primary)]"></span>
              </span>
            About Us
            </span>
          </motion.div>
          
          <motion.h2 
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold mb-6 text-[var(--text-dark)] tracking-tight"
          >
            About <span className="bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] bg-clip-text text-transparent">Mohalla Paatshala</span>
          </motion.h2>
          
          <motion.div 
            variants={itemVariants} 
            className="relative w-24 h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] mx-auto mb-8 rounded-full overflow-hidden"
          >
            <motion.div 
              className="absolute inset-0 bg-white opacity-30"
              animate={{ x: ["0%", "100%", "0%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
          
          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed"
          >
            MOHALLA PAATSHALA FOUNDATION is a government registered NGO, empowering 
            the kids through education. We are dedicated to creating a brighter 
            future for underprivileged communities across India.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30, scale: 0.95 }}
            animate={isInView ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: -30, scale: 0.95 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="rounded-3xl overflow-hidden shadow-2xl relative group"
          >
            <div className="relative h-[400px] md:h-[500px] w-full">
              <Image 
                src="/images/children-playing.jpg"
                alt="Children learning at Mohalla Paatshala" 
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            
            {/* Glass overlay with quote */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex flex-col justify-end p-8"
            >
              <blockquote className="text-white backdrop-blur-sm bg-black/10 p-6 rounded-2xl border border-white/10">
                <svg aria-hidden="true" className="w-10 h-10 text-white/30 mb-2" viewBox="0 0 24 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14.017 18L14.017 10.609C14.017 4.905 17.748 1.039 23 0L23.995 2.151C21.563 3.068 20 5.789 20 8H24V18H14.017ZM0 18V10.609C0 4.905 3.748 1.038 9 0L9.996 2.151C7.563 3.068 6 5.789 6 8H9.983L9.983 18L0 18Z" fill="currentColor"/>
                </svg>
                <motion.p 
                  className="text-xl font-medium mb-4"
                  animate={{ opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  Wish to contribute to a child&apos;s better future?
                </motion.p>
                <footer className="text-sm flex items-center">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-5 h-5 rounded-full bg-[var(--secondary)] mr-2 flex items-center justify-center text-white"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
                      <path fillRule="evenodd" d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z" clipRule="evenodd" />
                    </svg>
                  </motion.div>
                  Tax Deduction 80G on your contribution
                </footer>
              </blockquote>
            </motion.div>
            
            {/* Decorative elements */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.6 }}
              animate={isInView ? { opacity: 0.8, scale: 1, rotate: 6 } : { opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br from-[var(--secondary)] to-orange-500 rounded-lg -z-10 shadow-lg"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.6 }}
              animate={isInView ? { opacity: 0.8, scale: 1, rotate: -6 } : { opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-br from-[var(--primary)] to-blue-400 rounded-lg -z-10 shadow-lg"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div className="glass-card p-8 rounded-2xl bg-white/80 backdrop-blur-sm shadow-xl border border-white">
              <h3 className="text-2xl md:text-3xl font-bold text-[var(--text-dark)] mb-6 flex items-center">
                <motion.span 
                  animate={{ 
                    rotate: [0, 10, 0, -10, 0],
                  }}
                  transition={{ duration: 5, repeat: Infinity }}
                  className="inline-block mr-3"
                >
                  ⭐
                </motion.span>
                Our Methodology
              </h3>
              
              <p className="text-gray-700 mb-6">
                We believe in a holistic approach to education where a child is connected to 5 different institutions to 
                bring about global development:
              </p>

              {/* Features tabs */}
              <div className="flex flex-wrap justify-center gap-2 mb-8">
                {features.map((feature, index) => (
                  <motion.button
                    key={index}
                    custom={index}
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    whileHover="hover"
                    onClick={() => setActiveFeature(index)}
                    className={`px-4 py-2 rounded-full flex items-center gap-2 transition-colors ${
                      activeFeature === index 
                        ? "bg-[var(--primary)] text-white" 
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    <span className="text-current">{feature.icon}</span>
                    <span>{feature.title}</span>
                  </motion.button>
                ))}
                  </div>
                
              {/* Feature content */}
              <div className="relative h-[200px] overflow-hidden rounded-xl bg-gray-50 p-6 border border-gray-100">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFeature}
                    variants={slideVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="h-full flex flex-col justify-center"
                  >
                    <h4 className="text-xl font-bold text-[var(--primary)] mb-3 flex items-center">
                      <span className="mr-2">{features[activeFeature].icon}</span>
                      {features[activeFeature].title}
                    </h4>
                    <p className="text-gray-600">{features[activeFeature].description}</p>
                  </motion.div>
                </AnimatePresence>
                
                {/* Progress indicator */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-200">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: `${(activeFeature + 1) / features.length * 100}%` }}
                    transition={{ duration: 0.5 }}
                    className="h-full bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Feature cards */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={cardVariants}
              whileHover="hover"
              onHoverStart={() => setHoveredCard(index)}
              onHoverEnd={() => setHoveredCard(null)}
              className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 transition-all relative overflow-hidden group"
            >
              <motion.div
                animate={hoveredCard === index ? { y: -80, opacity: 0 } : { y: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-[var(--primary)] mb-4 group-hover:bg-[var(--primary)] group-hover:text-white transition-colors duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600 line-clamp-3">{feature.description}</p>
              </motion.div>
              
              <motion.div
                className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-[var(--primary)] to-[var(--primary-light)] text-white rounded-2xl"
                initial={{ y: 80, opacity: 0 }}
                animate={hoveredCard === index ? { y: 0, opacity: 1 } : { y: 80, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-sm mb-3">{feature.description}</p>
                <div className="flex justify-end">
                  <motion.div 
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About; 