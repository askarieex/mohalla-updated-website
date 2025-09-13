"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import CenterSlides from "./CenterSlides";

interface MapLocation {
  lat: number;
  lng: number;
  name: string;
  dates: string;
  isActive: boolean;
  children?: number;
  description?: string;
}

const CentersSection = () => {
  const ref = useRef(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [selectedCenter, setSelectedCenter] = useState<string | null>(null);
  const [mapUrl, setMapUrl] = useState<string>("https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14486.124591965154!2d77.58003934366192!3d25.116312248428924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3971faa5db719ef5%3A0x1dc161a188c7c7b9!2sDhondyai%2C%20Madhya%20Pradesh%20473101%2C%20India!5e0!3m2!1sen!2sus!4v1714756537808!5m2!1sen!2sus");
  
  const centerLocations: MapLocation[] = [
    {
      name: "Noornagar",
      lat: 28.555433085010026,
      lng: 77.28775699575263,
      dates: "Jan 2021 to June 2022",
      isActive: false,
      children: 85,
      description: "Our Noornagar center served as an educational hub for children from the local community, providing basic education and developmental activities."
    },
    {
      name: "Okhla Vihar",
      lat: 28.555433085010026, 
      lng: 77.28775699575263,
      dates: "June 2022 to October 2023",
      isActive: false,
      children: 95,
      description: "The Okhla Vihar center focused on providing quality education to underprivileged children with a special emphasis on technology skills."
    },
    {
      name: "Dhondayi",
      lat: 25.117406318066422,
      lng: 77.58729043950173,
      dates: "Since Jan 2021",
      isActive: true,
      children: 80,
      description: "Our currently active center in Dhondayi continues to empower local children through holistic education programs and community engagement."
    }
  ];
  
  const handleCenterSelect = (centerName: string) => {
    setSelectedCenter(centerName);
    
    // Find the center data
    const center = centerLocations.find(c => c.name === centerName);
    if (!center) return;
    
    // Update the map URL based on selected center
    // In a real implementation, you'd use a proper maps API
    const newMapUrl = center.name === "Dhondayi" 
      ? "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14486.124591965154!2d77.58003934366192!3d25.116312248428924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3971faa5db719ef5%3A0x1dc161a188c7c7b9!2sDhondyai%2C%20Madhya%20Pradesh%20473101%2C%20India!5e0!3m2!1sen!2sus!4v1714756537808!5m2!1sen!2sus"
      : "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.0099492481074!2d77.28516747640134!3d28.555433082447433!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce623ea4cbe11%3A0xea6670831e45888c!2sOkhla%20Vihar%2C%20Jamia%20Nagar%2C%20Okhla%2C%20New%20Delhi%2C%20Delhi%20110025!5e0!3m2!1sen!2sin!4v1714812495463!5m2!1sen!2sin";
    
    setMapUrl(newMapUrl);
  };
  
  useEffect(() => {
    // Set the default center on first render
    if (centerLocations.length > 0) {
      const activeCenter = centerLocations.find(c => c.isActive);
      if (activeCenter) {
        setSelectedCenter(activeCenter.name);
      }
    }
  }, []);
  
  return (
    <section id="centers" className="py-16 md:py-24 relative overflow-hidden bg-white" ref={ref}>
      {/* Background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_-20%,rgba(12,45,72,0.03),rgba(255,255,255,0))]"></div>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.3, 0.15, 0.3] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-[rgba(12,45,72,0.03)] rounded-full blur-[120px] -z-10"
      />
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.2, 0.1, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        className="absolute bottom-40 right-0 w-[300px] h-[300px] bg-[rgba(244,128,77,0.03)] rounded-full blur-[100px] -z-10"
      />
      
      <motion.div 
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        transition={{duration: 1}}
        className="absolute top-0 right-0 w-40 h-40 md:w-72 md:h-72"
      >
        <Image
          src="/images/pattern-dots.png" 
          alt="Decorative Pattern"
          width={300}
          height={300}
          className="opacity-10"
        />
      </motion.div>
      
      <motion.div 
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        transition={{duration: 1}}
        className="absolute bottom-0 left-0 w-40 h-40 md:w-72 md:h-72"
      >
        <Image
          src="/images/pattern-circles.png" 
          alt="Decorative Pattern"
          width={300}
          height={300}
          className="opacity-10"
        />
      </motion.div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header with enhanced animations */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <div className="inline-flex items-center justify-center mb-4">
            <motion.span 
              initial={{ scale: 0 }} 
              animate={isInView ? { scale: 1 } : { scale: 0 }}
              transition={{ duration: 0.4, type: "spring" }}
              className="px-4 py-1.5 bg-[rgba(244,128,77,0.1)] text-[#F4804D] text-sm font-medium rounded-full"
            >
              Explore Our Locations
            </motion.span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-[rgb(12,45,72)]">
            Our <span className="text-[#F4804D] relative inline-block">
              Centers
              <motion.span 
                initial={{ width: 0 }}
                animate={isInView ? { width: "100%" } : { width: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#F4804D]/50 to-[#F4804D]/10 rounded-full"
              />
            </span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-2xl mx-auto"
          >
            We are dedicated to bringing quality education to communities in need.
            Explore our current and past center locations across India.
          </motion.p>
        </motion.div>
        
        {/* Centers and Map Section with enhanced layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Centers Information */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 order-2 lg:order-1"
          >
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-gray-100 mb-8 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-[rgba(12,45,72,0.02)] rounded-full blur-sm"></div>
              <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-[rgba(244,128,77,0.02)] rounded-full blur-sm"></div>
              
              <div className="relative">
                <h2 className="text-2xl md:text-3xl font-bold text-[rgb(12,45,72)] mb-4 flex items-center">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[rgba(12,45,72,0.1)] mr-3 flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-[rgb(12,45,72)]">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                    </svg>
                  </span>
                  Center Information
                </h2>
                
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="text-gray-700 mb-8 leading-relaxed text-lg"
                >
                  We currently have one active center in Dhondayi, and two past centers in Noornagar and Okhla Vihar.
                  Click on a center to see its location on the map.
                </motion.p>
                
                <div className="space-y-5">
                  {centerLocations.map((center, index) => (
                    <motion.div
                      key={center.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                      transition={{ duration: 0.6, delay: 0.4 + (index * 0.1) }}
                      onClick={() => handleCenterSelect(center.name)}
                      className={`
                        rounded-xl p-5 cursor-pointer transition-all duration-300 relative overflow-hidden
                        ${selectedCenter === center.name 
                          ? 'shadow-lg bg-gradient-to-br from-white to-[rgba(244,128,77,0.08)] border-[#F4804D]' 
                          : 'bg-white hover:shadow-md border border-gray-200 hover:border-[#F4804D]'}
                      `}
                      whileHover={{ y: -3, boxShadow: "0 10px 30px rgba(244,128,77,0.1)" }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {/* Status indicator */}
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl md:text-2xl font-bold text-[rgb(12,45,72)] group-hover:text-[#F4804D] transition-colors">
                          {center.name}
                        </h3>
                        {center.isActive ? (
                          <span className="bg-green-100 text-green-800 text-xs md:text-sm px-3 py-1 rounded-full flex items-center">
                            <span className="w-2 h-2 bg-green-500 rounded-full mr-1.5 animate-pulse"></span>
                            Active
                          </span>
                        ) : (
                          <span className="bg-gray-100 text-gray-600 text-xs md:text-sm px-3 py-1 rounded-full flex items-center">
                            <span className="w-2 h-2 bg-gray-400 rounded-full mr-1.5"></span>
                            Past
                          </span>
                        )}
                      </div>
                      
                      <p className="text-sm md:text-base text-gray-600 mb-3">{center.dates}</p>
                      
                      {center.description && (
                        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{center.description}</p>
                      )}
                      
                      <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-100">
                        <div className="flex items-center text-[#F4804D]">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-1.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                          </svg>
                          <span className="text-sm font-medium">View on map</span>
                        </div>
                        
                        <div className="flex items-center text-gray-600">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-1.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489" />
                          </svg>
                          <span className="text-sm">{center.children}+ children</span>
                        </div>
                      </div>
                      
                      {/* Decorative elements */}
                      <div className={`absolute top-0 right-0 h-full w-1 ${selectedCenter === center.name ? 'bg-[#F4804D]' : 'bg-transparent'} transition-all duration-300`}></div>
                      
                      {/* Decorative corner elements */}
                      <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-[rgba(244,128,77,0.1)] rounded-full blur-md -z-10 opacity-60"></div>
                    </motion.div>
                  ))}
                </div>
                
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="mt-8 text-center"
                >
                  <a href="#contact" className="inline-flex items-center justify-center px-8 py-3 bg-[#F4804D] text-white font-medium rounded-full shadow-lg hover:shadow-xl hover:bg-[#e4714a] transition-all duration-300 group">
                    <span>Contact Us</span>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                  </a>
                </motion.div>
              </div>
            </div>
            
            {/* Center Impact Stats */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="grid grid-cols-3 gap-4 md:gap-6"
            >
              <motion.div 
                className="bg-white p-4 md:p-6 rounded-xl shadow-lg border border-gray-100 text-center hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="text-3xl md:text-4xl font-bold text-[#F4804D]">230+</div>
                <p className="text-sm text-gray-600">Children Educated</p>
              </motion.div>
              <motion.div 
                className="bg-white p-4 md:p-6 rounded-xl shadow-lg border border-gray-100 text-center hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="text-3xl md:text-4xl font-bold text-[#F4804D]">3</div>
                <p className="text-sm text-gray-600">Centers</p>
              </motion.div>
              <motion.div 
                className="bg-white p-4 md:p-6 rounded-xl shadow-lg border border-gray-100 text-center hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="text-3xl md:text-4xl font-bold text-[#F4804D]">5+</div>
                <p className="text-sm text-gray-600">Years Active</p>
              </motion.div>
            </motion.div>
          </motion.div>
          
          {/* Map Section */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="lg:col-span-7 order-1 lg:order-2"
            ref={mapRef}
          >
            <div className="bg-white p-4 rounded-2xl shadow-xl border border-gray-100">
              <div className="relative h-[400px] md:h-[550px] rounded-xl overflow-hidden">
                {/* Map with smooth transition between different locations */}
                <AnimatePresence mode="wait">
                  <motion.iframe 
                    key={mapUrl}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    src={mapUrl}
                    className="w-full h-full border-0"
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Mohalla Paatshala Centers Map"
                  ></motion.iframe>
                </AnimatePresence>
                
                {/* Map overlay with center information */}
                {selectedCenter && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm p-4 md:p-6 border-t border-gray-100"
                  >
                    {(() => {
                      const center = centerLocations.find(c => c.name === selectedCenter);
                      return center ? (
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-lg md:text-xl font-bold text-[rgb(12,45,72)] mb-1">{center.name}</h3>
                            <p className="text-xs md:text-sm text-gray-600">{center.dates}</p>
                          </div>
                          <div className="flex items-center">
                            {center.isActive ? (
                              <span className="bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full flex items-center">
                                <span className="w-2 h-2 bg-green-500 rounded-full mr-1.5 animate-pulse"></span>
                                Active
                              </span>
                            ) : (
                              <span className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full flex items-center">
                                <span className="w-2 h-2 bg-gray-400 rounded-full mr-1.5"></span>
                                Past
                              </span>
                            )}
                          </div>
                        </div>
                      ) : null;
                    })()}
                  </motion.div>
                )}
                
                {/* Map controls overlay */}
                <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-2 z-10">
                  <div className="flex flex-col space-y-2">
                    <button className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-gray-100 transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                      </svg>
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-gray-100 transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
                      </svg>
                    </button>
                  </div>
                </div>
                
                {/* Map attribution overlay */}
                <div className="absolute bottom-20 right-2 bg-white/80 backdrop-blur-sm text-xs text-gray-600 py-1 px-2 rounded-md">
                  Map data © Google Maps
                </div>
                
                {/* Selected location indicator animation */}
                {selectedCenter && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20"
                  >
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 bg-[#F4804D] rounded-full border-2 border-white shadow-lg relative flex items-center justify-center">
                        {/* Ripple effect */}
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F4804D] opacity-75"></span>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-white relative z-10">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                        </svg>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
              
              {/* Additional map info */}
              <div className="mt-4 text-center text-sm text-gray-600">
                <p className="flex items-center justify-center gap-2 bg-[rgba(12,45,72,0.03)] py-2 px-4 rounded-full inline-flex">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-[#F4804D]">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
                  </svg>
                  Click on a center to view its exact location on the map
                </p>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Additional Content: Journey Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-20 md:mt-32 text-center"
        >
          <div className="max-w-3xl mx-auto mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[rgb(12,45,72)]">
              Join Our <span className="text-[#F4804D]">Journey</span>
            </h2>
            <p className="text-lg text-gray-700">
              Together, we can create brighter futures through education. Help us open more centers and reach more children.
            </p>
          </div>
          
          <motion.div
            whileHover={{ scale: 1.02, y: -5 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <a 
              href="#donate" 
              className="inline-flex items-center justify-center px-8 py-4 bg-[rgb(12,45,72)] text-white font-medium rounded-full shadow-xl hover:shadow-2xl hover:bg-[rgba(12,45,72,0.9)] transition-all duration-300 group"
            >
              <span className="mr-3">Support Our Mission</span>
              <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </span>
            </a>
          </motion.div>
        </motion.div>

        {/* Slide-based reports for centers (two slides each) */}
        <CenterSlides />
      </div>
    </section>
  );
};

export default CentersSection;
