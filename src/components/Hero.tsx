"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const Hero = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.error("Video autoplay failed:", error);
      });
    }
    
    // Set visible after small delay for entrance animations
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  const handleVideoError = () => {
    console.error("Video loading error");
    setVideoError(true);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        when: "beforeChildren",
        staggerChildren: 0.2,
        duration: 0.5
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const floatingVariants = {
    initial: { y: 0 },
    animate: { 
      y: [0, -10, 0], 
      transition: { 
        repeat: Infinity, 
        repeatType: "mirror" as "mirror", 
        duration: 3,
        ease: "easeInOut" 
      } 
    }
  };

  return (
    <section id="home" className="pt-16 min-h-screen hero-light-bg overflow-hidden relative">
      {/* Animated background elements */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-orange-50/30 pointer-events-none"
      ></motion.div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.05 }}
        transition={{ duration: 1.5, delay: 0.5 }}
        className="absolute inset-0 bg-[url('/images/pattern.svg')] pointer-events-none"
      ></motion.div>
      
      {/* Animated floating circles */}
      <motion.div
        variants={floatingVariants}
        initial="initial"
        animate="animate"
        className="absolute top-20 right-20 w-32 h-32 rounded-full bg-blue-100/30 blur-3xl pointer-events-none"
      ></motion.div>
      
      <motion.div
        variants={floatingVariants}
        initial="initial"
        animate="animate"
        transition={{ delay: 1.5 }}
        className="absolute bottom-20 left-20 w-40 h-40 rounded-full bg-orange-100/30 blur-3xl pointer-events-none"
      ></motion.div>
      
      <div className="container-custom py-8 md:py-16 relative z-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-8 md:gap-16 items-center"
        >
          {/* Text Content on the Left */}
          <div className="flex flex-col gap-5">
            {/* Tag line design */}
            <motion.div 
              variants={itemVariants}
              className="relative group w-fit"
            >
              {/* Main tag line container */}
              <div className="relative flex items-center">
                {/* Background with gradient border */}
                <div className="relative bg-white/90 backdrop-blur-sm rounded-lg p-[1px] overflow-hidden">
                  <motion.div 
                    animate={{ 
                      background: ["linear-gradient(to right, var(--primary), var(--secondary), var(--primary))", 
                                  "linear-gradient(to right, var(--secondary), var(--primary), var(--secondary))"],
                    }}
                    transition={{ duration: 5, repeat: Infinity, repeatType: "reverse" }}
                    className="absolute inset-0 opacity-20"
                  ></motion.div>
                  
                  {/* Content container */}
                  <div className="relative flex items-center px-5 py-2 bg-white/95 rounded-lg">
                    {/* Text content */}
                    <div className="flex items-center gap-3">
                      {/* Pulsing dot indicator */}
                    <motion.div
                        animate={{ 
                          scale: [1, 1.5, 1],
                          opacity: [0.7, 1, 0.7] 
                        }}
                        transition={{ 
                          duration: 2, 
                          repeat: Infinity,
                          repeatType: "loop"  
                        }}
                        className="relative w-1.5 h-1.5"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] rounded-full"></div>
                      </motion.div>
                      
                      {/* Tag line text */}
                      <motion.span 
                        animate={{ 
                          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] 
                        }}
                        transition={{ 
                          duration: 5, 
                          repeat: Infinity,
                          repeatType: "loop" 
                        }}
                        className="text-sm font-medium tracking-wide bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] bg-clip-text text-transparent bg-size-200"
                      >
                        Empowering through education
                      </motion.span>
                    </div>
                  </div>
                </div>

                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              </div>
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="relative"
            >
              <motion.span 
                className="text-[var(--primary)] text-6xl md:text-7xl font-bold block leading-tight"
                animate={{ 
                  textShadow: ["0 0 0px rgba(0,0,0,0)", "0 0 5px rgba(0,0,0,0.2)", "0 0 0px rgba(0,0,0,0)"]
                }}
                transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
              >
                MOHALLA<br />PAATSHALA
              </motion.span>
              <motion.span 
                className="text-4xl md:text-5xl block mt-2 font-bold text-[var(--secondary)] drop-shadow-sm"
                animate={{ 
                  textShadow: ["0 0 0px rgba(0,0,0,0)", "0 0 5px rgba(0,0,0,0.2)", "0 0 0px rgba(0,0,0,0)"]
                }}
                transition={{ duration: 3, delay: 1.5, repeat: Infinity, repeatType: "reverse" }}
              >
                FOUNDATION
              </motion.span>
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.7, 0.5]
                }}
                transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
                className="absolute -left-4 -top-4 w-12 h-12 bg-blue-100/50 rounded-full blur-xl"
              ></motion.div>
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.7, 0.5]
                }}
                transition={{ duration: 4, delay: 2, repeat: Infinity, repeatType: "reverse" }}
                className="absolute -right-4 -bottom-4 w-12 h-12 bg-orange-100/50 rounded-full blur-xl"
              ></motion.div>
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-700 mb-4 leading-relaxed"
            >
              A government registered NGO, dedicated to empowering children through quality education and creating brighter futures.
            </motion.p>

            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-5"
            >
              <Link 
                href="/donate" 
                className="relative overflow-hidden bg-[var(--secondary)] text-white flex items-center justify-center text-lg py-3 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:bg-[var(--secondary-dark)]"
              >
                <motion.span
                  animate={{
                    x: ["-100%", "100%"],
                  }}
                  transition={{
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 2,
                    ease: "easeInOut"
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full pointer-events-none"
                ></motion.span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                </svg>
                <span className="relative z-10">Donate Now</span>
              </Link>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="mt-8"
            >
              <div className="flex items-center gap-4">
                <div className="flex -space-x-4">
                  <motion.div 
                    whileHover={{ scale: 1.15, y: -5 }}
                    className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-[var(--primary)] flex items-center justify-center text-white font-bold"
                  ></motion.div>
                  <motion.div 
                    whileHover={{ scale: 1.15, y: -5 }}
                    className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-[var(--primary-light)] flex items-center justify-center text-white font-bold"
                  ></motion.div>
                  <motion.div 
                    whileHover={{ scale: 1.15, y: -5 }}
                    className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-[var(--secondary)] flex items-center justify-center text-white font-bold"
                  ></motion.div>
                  <motion.div 
                    whileHover={{ scale: 1.15, y: -5 }}
                    className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-gray-200 flex items-center justify-center text-gray-600 font-bold"
                  >
                    +
                  </motion.div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Join <span className="text-[var(--primary)] font-bold">230+</span> people supporting our cause</p>
                  <p className="text-xs text-gray-500">Tax Deduction 80G on your contribution</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Video/Image on the Right */}
          <motion.div 
            variants={itemVariants}
            className="relative"
          >
            <motion.div 
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative h-[350px] md:h-[400px] w-full overflow-hidden rounded-3xl shadow-xl transform hover:shadow-2xl border border-white/50"
            >
              {!videoError ? (
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls={false}
                  poster="/images/video-poster.jpg"
                  onError={handleVideoError}
                >
                  <source src="/videos/video-1.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              ) : (
                <Image
                  src="/images/children-playing.jpg"
                  alt="Children at Mohalla Paatshala"
                  fill
                  className="object-cover"
                />
              )}
              
              {/* Enhanced overlay with gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>
              
              {/* Enhanced caption overlay */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute bottom-4 left-4 right-4 text-white p-4 bg-black/30 backdrop-blur-md rounded-xl border border-white/10"
              >
                <h3 className="text-lg md:text-xl font-bold text-shadow">Making a difference in children's lives</h3>
                <p className="text-xs md:text-sm opacity-90 mt-1">Watch our impact story</p>
              </motion.div>
            </motion.div>
            
            {/* Enhanced floating elements */}
            <motion.div 
              variants={floatingVariants}
              initial="initial"
              animate="animate"
              className="absolute -top-6 -left-6 rounded-xl bg-white/90 backdrop-blur-md p-3 shadow-xl border border-white/50 hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              <div className="flex gap-3 items-center">
                <motion.div
                  animate={{ 
                    rotate: [0, 10, 0, -10, 0],
                  }}
                  transition={{ duration: 5, repeat: Infinity }}
                  className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-[var(--primary)] shadow-inner"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
                  </svg>
                </motion.div>
                <div>
                  <motion.p 
                    animate={{ color: ["#003366", "#0066cc", "#003366"] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="font-bold text-[var(--primary)]"
                  >
                    3 centers
                  </motion.p>
                  <p className="text-xs text-gray-600">and growing</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              variants={floatingVariants}
              initial="initial"
              animate="animate"
              transition={{ delay: 0.5 }}
              className="absolute -bottom-6 -right-6 rounded-xl bg-white/90 backdrop-blur-md p-3 shadow-xl border border-white/50 hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              <div className="flex gap-3 items-center">
                <motion.div
                  animate={{ 
                    rotate: [0, -10, 0, 10, 0],
                  }}
                  transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
                  className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-[var(--secondary)] shadow-inner"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  </svg>
                </motion.div>
                <div>
                  <motion.p 
                    animate={{ color: ["#e65c00", "#ff8533", "#e65c00"] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="font-bold text-[var(--secondary)]"
                  >
                    230+ children
                  </motion.p>
                  <p className="text-xs text-gray-600">impacted</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

// Add this CSS to globals.css
/* 
@keyframes float {
  0% {
    transform: translateY(0px) rotate(6deg);
  }
  50% {
    transform: translateY(-10px) rotate(6deg);
  }
  100% {
    transform: translateY(0px) rotate(6deg);
  }
}

.animate-float {
  animation: float 5s ease-in-out infinite;
}

.bg-size-200 {
  background-size: 200% 200%;
}
*/ 