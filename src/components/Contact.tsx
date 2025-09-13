"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiArrowRight } from "react-icons/fi";

const Contact = () => {
  const ref = useRef(null);
  const formRef = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const isFormInView = useInView(formRef, { once: true, amount: 0.4 });
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  
  const [activeField, setActiveField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      
      // Reset success message after 6 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 6000);
    }, 1800);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { 
        duration: 0.6, 
        ease: [0.22, 1, 0.36, 1] 
      }
    }
  };

  const contactMethodVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: (index: number) => ({
      x: 0,
      opacity: 1,
      transition: { 
        duration: 0.7, 
        delay: 0.3 + (index * 0.15),
        ease: "easeOut" 
      }
    })
  };
  
  const contactMethods = [
    {
      icon: <FiMapPin size={22} />,
      title: "Address",
      value: "House no. 3/900, Head Post office Road, Guna 473001, INDIA",
      color: "#4e73df"
    },
    {
      icon: <FiMail size={22} />,
      title: "Email",
      value: "info@mohallapaatshala.org",
      link: "mailto:info@mohallapaatshala.org",
      color: "#FF7846" 
    }
  ];
  
  return (
    <section 
      id="get-involved" 
      className="py-16 sm:py-24 md:py-32 relative overflow-hidden"
      ref={ref}
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-white to-[#f8faff]"></div>
      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#4e73df]/20 to-transparent"></div>
      <div className="absolute -top-64 -right-64 w-[500px] h-[500px] rounded-full bg-[#4e73df]/5 blur-3xl hidden md:block"></div>
      <div className="absolute -bottom-64 -left-64 w-[500px] h-[500px] rounded-full bg-[#FF7846]/5 blur-3xl hidden md:block"></div>
      
      {/* Abstract design element */}
      <div className="absolute top-0 left-0 opacity-20 hidden lg:block">
        <svg width="350" height="350" viewBox="0 0 350 350" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="125" cy="125" r="125" fill="#4e73df" fillOpacity="0.1" />
          <circle cx="125" cy="125" r="100" stroke="#4e73df" strokeOpacity="0.2" strokeWidth="2" />
          <circle cx="125" cy="125" r="75" stroke="#4e73df" strokeOpacity="0.2" strokeWidth="2" />
        </svg>
      </div>

      <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center mb-16 sm:mb-20"
        >
          {/* Decorative element */}
          <div className="inline-block mb-4">
            <div className="flex items-center justify-center space-x-2">
              <motion.div 
                initial={{ width: 0 }}
                animate={isInView ? { width: "2rem" } : { width: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="h-0.5 bg-[#4e73df]"
              />
              <motion.div 
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : { scale: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="w-2 h-2 rounded-full bg-[#FF7846]"
              />
              <motion.div 
                initial={{ width: 0 }}
                animate={isInView ? { width: "2rem" } : { width: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="h-0.5 bg-[#4e73df]"
              />
            </div>
          </div>

          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-[#0B2B4A]"
          >
            Contact <span className="text-[#4e73df] relative inline-block">
              Us
              <motion.span 
                initial={{ width: 0 }}
                animate={isInView ? { width: "100%" } : { width: 0 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#4e73df] to-[#FF7846] rounded-full"
              />
            </span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-lg sm:text-xl text-[#0B2B4A]/70 max-w-2xl mx-auto leading-relaxed"
          >
            Reach out to us to learn more about our programs or to contribute to our mission.
          </motion.p>
        </motion.div>
        
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Contact Info - 5 columns on large screens */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="lg:col-span-5 space-y-8"
          >
            <motion.div
              variants={itemVariants}
              className="bg-white p-8 sm:p-10 rounded-2xl shadow-lg border border-gray-100/80 relative overflow-hidden"
            >
              {/* Decorative corner flourish */}
              <div className="absolute -top-10 -right-10 w-32 h-32 opacity-10">
                <svg width="150" height="150" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M196.648 70.0393C207.682 95.5931 191.434 141.484 165.987 166.298C140.54 191.112 106.4 195.869 77.3832 186.108C48.2776 176.46 24.4518 152.511 12.8089 119.146C1.1659 85.781 1.4988 42.8999 24.8536 19.6989C48.0973 -3.502 94.2629 -7.04153 127.687 7.12531C161.222 21.1792 185.614 44.2626 196.648 70.0393Z" fill="#4e73df" />
                </svg>
            </div>
            
              <div className="relative">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-[#4e73df]/10 flex items-center justify-center text-[#4e73df]">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
                    </svg>
                </div>
                  <h3 className="text-2xl font-bold text-[#0B2B4A]">Get in Touch</h3>
                </div>
                
                <p className="text-[#0B2B4A]/70 mb-8 text-base md:text-lg">
                  Have questions about our work or how you can contribute? Reach out to us using any of the methods below or fill the form.
                </p>
              </div>
              
              <div className="space-y-6">
                {contactMethods.map((method, index) => (
                  <motion.div
                    key={index}
                    custom={index}
                    variants={contactMethodVariants}
                    whileHover={{ x: 5, transition: { duration: 0.2 } }}
                    className="flex items-start space-x-4 p-4 rounded-xl transition-colors hover:bg-gray-50"
                  >
                    <div 
                      className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center"
                      style={{ 
                        background: `${method.color}10`,
                        color: method.color
                      }}
                    >
                      {method.icon}
                </div>
                <div>
                      <h4 className="font-semibold text-[#0B2B4A] mb-1 text-base md:text-lg">{method.title}</h4>
                      {method.link ? (
                        <a 
                          href={method.link} 
                          className="text-[#0B2B4A]/70 hover:text-[#4e73df] transition-colors text-base"
                        >
                          {method.value}
                        </a>
                      ) : (
                        <p className="text-[#0B2B4A]/70 text-base">{method.value}</p>
                      )}
                </div>
                  </motion.div>
                ))}
              </div>
              
              <div className="mt-10 pt-8 border-t border-gray-100">
                <h4 className="font-semibold text-[#0B2B4A] mb-4">Connect With Us</h4>
                <div className="flex space-x-3">
                  {[
                    { 
                      icon: "instagram", 
                      href: "https://www.instagram.com/mohalla.paatshala/", 
                      color: "#E1306C",
                      title: "Instagram"
                    },
                    { 
                      icon: "linkedin", 
                      href: "https://www.linkedin.com/company/mohalla-paatshala-foundation/", 
                      color: "#0077B5",
                      title: "LinkedIn"
                    }
                  ].map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      title={social.title}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                      transition={{ 
                        duration: 0.4, 
                        delay: 0.8 + (index * 0.1),
                        type: "spring",
                        stiffness: 300
                      }}
                      whileHover={{ y: -4, transition: { duration: 0.2 } }}
                      className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
                      style={{ background: `${social.color}20` }}
                    >
                      <span className={`text-${social.icon} text-[${social.color}]`}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill={social.color} viewBox="0 0 24 24">
                          {social.icon === "instagram" && <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />}
                          {social.icon === "linkedin" && <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />}
                        </svg>
                      </span>
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Contact Form - 7 columns on large screens */}
          <div className="lg:col-span-7" ref={formRef}>
          <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isFormInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white rounded-2xl shadow-xl border border-gray-100/90 overflow-hidden relative"
            >
              {/* Decorative top border */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#4e73df] via-[#5a7fde] to-[#FF7846]"></div>
              
              <div className="p-8 sm:p-10">
                <h3 className="text-2xl md:text-3xl font-bold text-[#0B2B4A] mb-6">Send a Message</h3>
                
                <AnimatePresence mode="wait">
            {isSubmitted ? (
              <motion.div
                      key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ type: "spring", damping: 25, stiffness: 300 }}
                      className="flex flex-col items-center justify-center py-10 text-center"
                    >
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", damping: 15, stiffness: 200, delay: 0.2 }}
                        className="w-20 h-20 rounded-full bg-[#4e73df]/10 flex items-center justify-center mb-6"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="#4e73df" className="w-10 h-10">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>
                      </motion.div>
                      
                      <motion.h3 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-2xl font-bold text-[#0B2B4A] mb-3"
                      >
                        Message Sent!
                      </motion.h3>
                      
                      <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="text-[#0B2B4A]/70 max-w-md mb-8"
                      >
                        Thank you for reaching out to us. We have received your message and will get back to you soon.
                      </motion.p>
                      
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                      >
                        <button
                          onClick={() => setIsSubmitted(false)}
                          className="flex items-center text-[#4e73df] font-medium"
                        >
                          <span>Send another message</span>
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 ml-1">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 15l3-3m0 0l-3-3m3 3h-7.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </button>
                      </motion.div>
              </motion.div>
            ) : (
                    <motion.form 
                      key="form"
                      onSubmit={handleSubmit} 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-6"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                          <label 
                            htmlFor="name" 
                            className={`block text-sm font-medium mb-2 transition-colors ${
                              activeField === 'name' ? 'text-[#4e73df]' : 'text-[#0B2B4A]/70'
                            }`}
                          >
                            Your Name
                  </label>
                          <div className="relative">
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={formData.name}
                    onChange={handleChange}
                              onFocus={() => setActiveField('name')}
                              onBlur={() => setActiveField(null)}
                              placeholder="John Doe"
                    required
                            className={`w-full px-4 py-3 rounded-lg border-2 transition-all focus:outline-none text-base md:text-lg ${
                                activeField === 'name' 
                                  ? 'border-[#4e73df] bg-[#4e73df]/5' 
                                  : 'border-gray-200 hover:border-gray-300 focus:border-[#4e73df]/50'
                              }`}
                            />
                            {activeField === 'name' && (
                              <motion.span 
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#4e73df]"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                                </svg>
                              </motion.span>
                            )}
                          </div>
                </div>
                
                <div>
                          <label 
                            htmlFor="email" 
                            className={`block text-sm font-medium mb-2 transition-colors ${
                              activeField === 'email' ? 'text-[#4e73df]' : 'text-[#0B2B4A]/70'
                            }`}
                          >
                            Email Address
                  </label>
                          <div className="relative">
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    value={formData.email}
                    onChange={handleChange}
                              onFocus={() => setActiveField('email')}
                              onBlur={() => setActiveField(null)}
                              placeholder="your@email.com"
                              required
                            className={`w-full px-4 py-3 rounded-lg border-2 transition-all focus:outline-none text-base md:text-lg ${
                                activeField === 'email' 
                                  ? 'border-[#4e73df] bg-[#4e73df]/5' 
                                  : 'border-gray-200 hover:border-gray-300 focus:border-[#4e73df]/50'
                              }`}
                            />
                            {activeField === 'email' && (
                              <motion.span 
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#4e73df]"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                                </svg>
                              </motion.span>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <label 
                          htmlFor="subject" 
                          className={`block text-sm font-medium mb-2 transition-colors ${
                            activeField === 'subject' ? 'text-[#4e73df]' : 'text-[#0B2B4A]/70'
                          }`}
                        >
                          Subject
                        </label>
                        <div className="relative">
                          <input 
                            type="text" 
                            id="subject" 
                            name="subject" 
                            value={formData.subject}
                            onChange={handleChange}
                            onFocus={() => setActiveField('subject')}
                            onBlur={() => setActiveField(null)}
                            placeholder="How can we help you?"
                    required
                            className={`w-full px-4 py-3 rounded-lg border-2 transition-all focus:outline-none text-base md:text-lg ${
                              activeField === 'subject' 
                                ? 'border-[#4e73df] bg-[#4e73df]/5' 
                                : 'border-gray-200 hover:border-gray-300 focus:border-[#4e73df]/50'
                            }`}
                          />
                          {activeField === 'subject' && (
                            <motion.span 
                              initial={{ opacity: 0, scale: 0.5 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#4e73df]"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z" />
                              </svg>
                            </motion.span>
                          )}
                        </div>
                </div>
                
                <div>
                        <label 
                          htmlFor="message" 
                          className={`block text-sm font-medium mb-2 transition-colors ${
                            activeField === 'message' ? 'text-[#4e73df]' : 'text-[#0B2B4A]/70'
                          }`}
                        >
                    Message
                  </label>
                  <textarea 
                    id="message" 
                    name="message" 
                    value={formData.message}
                    onChange={handleChange}
                          onFocus={() => setActiveField('message')}
                          onBlur={() => setActiveField(null)}
                          placeholder="Tell us about your query or feedback"
                          rows={5}
                    required
                          className={`w-full px-4 py-3 rounded-lg border-2 transition-all focus:outline-none text-base md:text-lg ${
                            activeField === 'message' 
                              ? 'border-[#4e73df] bg-[#4e73df]/5' 
                              : 'border-gray-200 hover:border-gray-300 focus:border-[#4e73df]/50'
                          }`}
                  />
                </div>
                
                      <motion.button 
                  type="submit" 
                  disabled={isSubmitting}
                        whileHover={!isSubmitting ? { scale: 1.02 } : {}}
                        whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                        className={`flex items-center justify-center w-full sm:w-auto px-8 py-3.5 rounded-xl text-white font-medium transition-all ${
                          isSubmitting 
                            ? 'bg-[#4e73df]/70 cursor-not-allowed' 
                            : 'bg-gradient-to-r from-[#4e73df] to-[#3a5fc7] hover:shadow-lg hover:shadow-blue-200/50'
                        }`}
                >
                  {isSubmitting ? (
                    <>
                            <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                            Sending Message...
                          </>
                        ) : (
                          <>
                            Send Message
                            <FiArrowRight className="ml-2" size={18} />
                          </>
                        )}
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
          </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact; 