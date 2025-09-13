"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { FiInstagram, FiLinkedin } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [emailFocus, setEmailFocus] = useState(false);
  const [emailValue, setEmailValue] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailValue) {
      setIsSubscribed(true);
      setEmailValue("");
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };
  
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };
  
  const logoVariants = {
    normal: { scale: 1 },
    hover: { 
      scale: 1.05, 
      transition: { 
        type: "spring", 
        stiffness: 300 
      } 
    }
  };
  
  const sections = [
    {
      title: "About",
      links: [
        { name: "Our Story", href: "/about" },
        { name: "Centers", href: "/centers" },
        { name: "Impact", href: "/impact" },
        { name: "Team", href: "/team" }
      ]
    },
    {
      title: "Support",
      links: [
        { name: "Donate", href: "/donate" },
        { name: "Volunteer", href: "/get-involved?type=volunteer" },
        { name: "Partner with Us", href: "/get-involved?type=partner" },
        { name: "Fundraise", href: "/fundraise" }
      ]
    }
  ];
  
  return (
    <footer className="bg-gray-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100/30 rounded-full blur-3xl -z-10 opacity-70"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-orange-100/30 rounded-full blur-3xl -z-10 opacity-70"></div>
      
      {/* Top wave divider */}
      <div className="relative h-16 overflow-hidden">
        <svg className="absolute bottom-0 w-full h-full" 
            viewBox="0 0 1200 120" 
            preserveAspectRatio="none"
            style={{ transform: 'rotate(180deg)' }}
        >
          <path 
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
            className="fill-white"
          ></path>
        </svg>
      </div>
      
      <div className="pt-8 pb-16">
        <motion.div 
          className="container-custom"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16">
            {/* Logo & Social - 4 columns */}
            <motion.div 
              variants={itemVariants}
              className="md:col-span-4"
            >
              <Link href="/" className="logo-container group flex items-center gap-3 mb-6">
                <motion.div 
                  variants={logoVariants}
                  initial="normal"
                  whileHover="hover"
                  className="relative w-16 h-16 md:w-18 md:h-18 logo-image transition-transform duration-300"
                >
                  <Image
                    src="/images/circle-logo.jpg"
                    alt="Mohalla Paatshala Logo"
                    fill
                    className="object-contain"
                    priority
                    sizes="(max-width: 768px) 48px, 56px"
                  />
                </motion.div>
                <div className="logo-text">
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="logo-title text-lg md:text-xl tracking-wide font-semibold text-[rgb(12,45,72)]"
                  >
                    Mohalla Paatshala
                  </motion.div>
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="logo-subtitle text-xs md:text-sm tracking-wide font-light text-gray-600"
                  >
                    Empowering through education
                  </motion.div>
                </div>
              </Link>
              
              <p className="text-gray-600 text-base leading-relaxed mb-6">
                A government registered NGO, empowering children through quality education and creating brighter futures. Join us in our mission!
              </p>
              
              <div className="flex items-center gap-4">
                <motion.a 
                  href="https://www.instagram.com/mohalla.paatshala/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-gray-600 hover:text-white hover:bg-[#E1306C] transition-colors"
                >
                  <FiInstagram size={18} />
                </motion.a>
                <motion.a 
                  href="https://www.linkedin.com/company/mohalla-paatshala-foundation/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-gray-600 hover:text-white hover:bg-[#0077B5] transition-colors"
                >
                  <FiLinkedin size={18} />
                </motion.a>
              </div>
              
              {/* Newsletter Subscription */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold mb-3 text-gray-800">Stay Updated</h3>
                <p className="text-sm text-gray-600 mb-4">Subscribe to our newsletter for updates</p>
                
                {isSubscribed ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-50 text-green-700 px-4 py-3 rounded-lg text-sm flex items-center"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Thank you for subscribing!
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="relative mb-2">
                      <input
                        type="email"
                        placeholder="Your email address"
                        className={`w-full px-4 py-3 rounded-lg border ${
                          emailFocus 
                            ? "border-[var(--primary)] ring-2 ring-blue-100" 
                            : "border-gray-200"
                        } focus:outline-none transition-all text-sm`}
                        value={emailValue}
                        onChange={(e) => setEmailValue(e.target.value)}
                        onFocus={() => setEmailFocus(true)}
                        onBlur={() => setEmailFocus(false)}
                        required
                      />
                      {emailFocus && (
                        <motion.span
                          initial={{ width: 0 }}
                          animate={{ width: "100%" }}
                          className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]"
                        />
                      )}
                    </div>
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] text-white py-3 rounded-lg font-medium shadow-md hover:shadow-lg transition-shadow text-sm"
                    >
                      Subscribe
                    </motion.button>
                  </form>
                )}
              </div>
            </motion.div>
            
            {/* Quick Links - 4 columns (2 sections of 2 columns each) */}
            <motion.div variants={itemVariants} className="md:col-span-4">
              <div className="grid grid-cols-2 gap-8">
                {sections.map((section, idx) => (
                  <div key={idx}>
                    <h3 className="text-lg font-semibold mb-4 text-gray-800 relative">
                      {section.title}
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: "2rem" }}
                        viewport={{ once: true }}
                        className="absolute -bottom-1 left-0 h-1 bg-[var(--secondary)] rounded-full"
                      />
                    </h3>
                    <ul className="space-y-3">
                      {section.links.map((link, linkIdx) => (
                        <li key={linkIdx}>
                          <Link 
                            href={link.href} 
                            className="text-gray-600 hover:text-[var(--primary)] transition-colors text-sm group flex items-center"
                            onMouseEnter={() => setHoveredLink(`${section.title}-${link.name}`)}
                            onMouseLeave={() => setHoveredLink(null)}
                          >
                            <motion.span 
                              animate={hoveredLink === `${section.title}-${link.name}` ? { x: 5 } : { x: 0 }}
                              className="inline-block"
                            >
                              <svg 
                                xmlns="http://www.w3.org/2000/svg" 
                                className={`h-3 w-3 mr-2 transition-colors ${
                                  hoveredLink === `${section.title}-${link.name}` 
                                    ? "text-[var(--primary)]" 
                                    : "text-gray-400"
                                }`} 
                                viewBox="0 0 20 20" 
                                fill="currentColor"
                              >
                                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                              </svg>
                            </motion.span>
                            {link.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
            
            {/* Contact Info - 4 columns */}
            <motion.div variants={itemVariants} className="md:col-span-4">
              <h3 className="text-lg font-semibold mb-4 text-gray-800 relative">
                Contact Us
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "2rem" }}
                  viewport={{ once: true }}
                  className="absolute -bottom-1 left-0 h-1 bg-[var(--secondary)] rounded-full"
                />
              </h3>
              
              <ul className="space-y-4">
                <li>
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="flex items-start gap-3 group"
                  >
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-white transition-colors flex-shrink-0 mt-1">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-800">Our Location</h4>
                      <p className="text-sm text-gray-600">House no. 3/900, Head Post office Road, Guna 473001, INDIA</p>
                    </div>
                  </motion.div>
                </li>
                
                <li>
                  <motion.a 
                    href="mailto:info@mohallapaatshala.org"
                    whileHover={{ scale: 1.02 }}
                    className="flex items-start gap-3 group"
                  >
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-white transition-colors flex-shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-800">Email Us</h4>
                      <p className="text-sm text-gray-600 group-hover:text-[var(--primary)] transition-colors">info@mohallapaatshala.org</p>
                    </div>
                  </motion.a>
                </li>
                
                <li>
                  <motion.a 
                    href="https://wa.me/message/VXVZXVQZXVZXV1"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    className="flex items-start gap-3 group"
                  >
                    <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors flex-shrink-0">
                      <FaWhatsapp className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-800">WhatsApp</h4>
                      <p className="text-sm text-gray-600 group-hover:text-green-600 transition-colors">Chat with us on WhatsApp</p>
                    </div>
                  </motion.a>
                </li>
              </ul>
            </motion.div>
          </div>
          
          {/* Bottom Footer */}
          <motion.div 
            variants={itemVariants}
            className="border-t border-gray-200 pt-8"
          >
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
              <p className="text-sm text-gray-500">
                © {currentYear} Mohalla Paatshala Foundation. All rights reserved.
              </p>
              
              <p className="text-xs text-gray-500 max-w-md">
                Mohalla Paatshala Foundation License under section 8 (1) of the Companies Act, 2013, CIN- U80902DL2021NPL381343.
              </p>
              
              <div className="flex space-x-6 text-sm">
                <Link href="/privacy" className="text-gray-500 hover:text-[var(--primary)] transition-colors">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="text-gray-500 hover:text-[var(--primary)] transition-colors">
                  Terms of Service
                </Link>
              </div>
            </div>
            
            <motion.p 
              className="text-xs text-gray-400 text-center mt-6"
              animate={{ 
                opacity: [0.6, 1, 0.6],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Designed and Developed by Team ADTS (algodream.in)
            </motion.p>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Bottom wave divider */}
      <div className="relative h-16">
        <svg className="absolute top-0 w-full h-full" 
            viewBox="0 0 1200 120" 
            preserveAspectRatio="none"
        >
          <path 
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
            className="fill-white"
          ></path>
        </svg>
      </div>
    </footer>
  );
};

export default Footer; 