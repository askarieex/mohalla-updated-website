"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";

const Donate = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [selectedAmount, setSelectedAmount] = useState<string | null>(null);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [showCustomModal, setShowCustomModal] = useState(false);

  const donationOptions = [
    { 
      amount: "₹500", 
      description: "Provide educational materials for one child",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
        </svg>
      ),
    },
    { 
      amount: "₹1,000", 
      description: "Support a child's education for one month",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
        </svg>
      ),
    },
    { 
      amount: "₹5,000", 
      description: "Fund teacher training programs",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z" />
        </svg>
      ),
    },
    { 
      amount: "₹10,000", 
      description: "Sponsor a child's education for a year",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        </svg>
      ),
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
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

  const benefitVariants = {
    hidden: { x: -10, opacity: 0 },
    visible: (index: number) => ({
      x: 0,
      opacity: 1,
      transition: { 
        duration: 0.5, 
        delay: 0.3 + (index * 0.1),
        ease: "easeOut" 
      }
    })
  };

  const buttonVariants = {
    initial: { scale: 1 },
    hover: { 
      scale: 1.03,
      boxShadow: "0 10px 25px -10px rgba(78, 115, 223, 0.5)",
      transition: { duration: 0.2 }
    },
    tap: { scale: 0.98 }
  };

  const benefits = [
    "Provide quality education to children who otherwise wouldn't have access",
    "Train and support dedicated teachers from local communities",
    "Develop educational resources tailored to each child's needs",
    "Create safe and nurturing learning environments"
  ];

  const handleCustomAmountSubmit = () => {
    if (customAmount) {
      setSelectedAmount(`₹${customAmount}`);
      setShowCustomModal(false);
    }
  };

  return (
    <section 
      id="donate" 
      className="py-16 sm:py-24 md:py-32 relative overflow-hidden"
      ref={ref}
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#f8faff] to-white"></div>
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#4e73df]/20 to-transparent"></div>
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#4e73df]/5 blur-3xl hidden md:block"></div>
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#FF7846]/5 blur-3xl hidden md:block"></div>
      
      {/* Wave pattern - subtle pattern for visual interest */}
      <svg 
        className="absolute top-0 left-0 w-full text-[#4e73df]/3 hidden lg:block" 
        height="20" 
        viewBox="0 0 1440 120" 
        preserveAspectRatio="none"
      >
        <path 
          d="M0,0 C240,40 480,80 720,80 C960,80 1200,40 1440,0 L1440,120 L0,120 Z" 
          fill="currentColor"
        />
      </svg>
      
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
            Support <span className="text-[#4e73df] relative inline-block">
              Our Mission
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
            className="text-lg sm:text-xl text-[#0B2B4A]/80 max-w-2xl mx-auto leading-relaxed"
          >
            Your contribution makes a significant difference in the lives of children and teachers from underprivileged societies.
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-3 text-base font-medium text-[#4e73df]"
          >
            Tax Deduction 80G available on your contribution
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-12 gap-8 xl:gap-12 items-start">
          {/* Why Donate Section - 5 columns on large screens */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="md:col-span-5 bg-white p-8 sm:p-10 rounded-2xl shadow-lg border border-gray-100/80 relative overflow-hidden"
          >
            {/* Decorative corner flourish */}
            <div className="absolute top-0 right-0 w-24 h-24">
              <svg width="96" height="96" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute top-0 right-0 text-[#4e73df]/10">
                <path d="M0 96C0 42.98 42.98 0 96 0v96H0z" fill="currentColor"/>
              </svg>
            </div>
            
            <motion.div
              variants={itemVariants}
              className="relative"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#4e73df]/10 flex items-center justify-center text-[#4e73df]">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[#0B2B4A]">Why Donate?</h3>
              </div>
            </motion.div>
            
            <motion.p
              variants={itemVariants}
              className="text-[#0B2B4A]/70 mb-8"
            >
              When you donate to Mohalla Paatshala Foundation, you're investing in the future of underprivileged children. Your support helps us:
            </motion.p>
            
            <motion.ul className="space-y-5">
              {benefits.map((benefit, index) => (
                  <motion.li
                    key={index}
                  custom={index}
                  variants={benefitVariants}
                  className="flex items-start"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#4e73df]/10 flex items-center justify-center text-[#4e73df] mt-0.5 mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                  </div>
                  <p className="text-[#0B2B4A]/80">{benefit}</p>
                  </motion.li>
                ))}
            </motion.ul>
          </motion.div>

          {/* Donation Options Section - 7 columns on large screens */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="md:col-span-7"
          >
            <div className="bg-white rounded-2xl shadow-xl border border-[#4e73df]/10 overflow-hidden">
              {/* Header with gradient */}
              <div className="bg-gradient-to-r from-[#4e73df] to-[#3a5fc7] px-8 py-6 text-white">
                <h3 className="text-xl sm:text-2xl font-bold">Make a Donation</h3>
                <p className="text-white/80 mt-1">Choose an amount to contribute</p>
              </div>
              
              {/* Donation options */}
              <div className="p-6 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {donationOptions.map((option, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                      transition={{ duration: 0.5, delay: 0.4 + (index * 0.1) }}
                      whileHover={{ 
                        y: -4,
                        boxShadow: "0 12px 24px -8px rgba(0, 0, 0, 0.1)",
                        transition: { duration: 0.2 }
                      }}
                      className={`relative cursor-pointer rounded-xl border-2 p-5 transition-all ${
                        selectedAmount === option.amount 
                          ? "border-[#4e73df] bg-[#4e73df]/5" 
                          : "border-gray-100 hover:border-[#4e73df]/40"
                      }`}
                      onClick={() => setSelectedAmount(option.amount)}
                    >
                      {/* Selected indicator */}
                      {selectedAmount === option.amount && (
                        <motion.div 
                          initial={{ scale: 0 }} 
                          animate={{ scale: 1 }} 
                          className="absolute top-3 right-3 w-5 h-5 bg-[#4e73df] rounded-full flex items-center justify-center"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3 h-3 text-white">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                          </svg>
                        </motion.div>
                      )}
                      
                      <div className="flex items-start space-x-4">
                        <div className="mt-1 flex-shrink-0 w-10 h-10 rounded-lg bg-[#4e73df]/10 flex items-center justify-center text-[#4e73df]">
                          {option.icon}
                        </div>
                        <div>
                          <p className="text-xl sm:text-2xl font-bold text-[#0B2B4A]">{option.amount}</p>
                          <p className="text-sm mt-1 text-[#0B2B4A]/70">{option.description}</p>
                        </div>
                      </div>
                </motion.div>
              ))}
            </div>
            
                <div className="space-y-4">
              <motion.div
                    variants={buttonVariants}
                    initial="initial"
                    whileHover="hover"
                    whileTap="tap"
                    animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
              >
                <Link 
                      href="/donate" 
                      className="flex items-center justify-center w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#4e73df] to-[#3a5fc7] text-white font-medium text-lg transition-all"
                >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 mr-2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                  </svg>
                  Donate Now
                </Link>
              </motion.div>
              
              <motion.div
                    variants={buttonVariants}
                    initial="initial"
                    whileHover="hover"
                    whileTap="tap"
                    animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
                    transition={{ duration: 0.5, delay: 0.9 }}
                    onClick={() => setShowCustomModal(true)}
                  >
                    <button 
                      className="w-full flex items-center justify-center py-3.5 px-6 rounded-xl bg-white border-2 border-[#4e73df]/20 text-[#4e73df] font-medium text-lg transition-all hover:border-[#4e73df]/40"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
                      </svg>
                  Enter Custom Amount
                    </button>
              </motion.div>
            </div>
            
                <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.5, delay: 1 }}
                  className="mt-6 text-center"
            >
                  <div className="flex items-center justify-center text-[#0B2B4A]/60 text-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                    </svg>
              Secure payment processing. All donations are tax-deductible.
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Custom Amount Modal */}
      <AnimatePresence>
        {showCustomModal && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowCustomModal(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-[#0B2B4A]">Custom Amount</h3>
                <button 
                  onClick={() => setShowCustomModal(false)}
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 text-gray-500 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="mb-6">
                <label className="block text-[#0B2B4A]/70 font-medium mb-2">Enter donation amount (₹)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#0B2B4A]/70 text-xl font-medium">₹</span>
                  <input 
                    type="number" 
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    placeholder="Enter amount" 
                    min="1" 
                    className="w-full pl-10 py-3 px-4 border-2 border-gray-200 rounded-xl text-xl focus:outline-none focus:border-[#4e73df] transition-colors"
                  />
                </div>
                <p className="text-sm text-[#0B2B4A]/60 mt-2">Please enter your desired donation amount</p>
              </div>

              <div className="flex space-x-4">
                <button 
                  onClick={() => setShowCustomModal(false)} 
                  className="flex-1 py-3 px-4 border-2 border-gray-200 rounded-xl font-medium text-[#0B2B4A]/70 hover:border-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleCustomAmountSubmit}
                  disabled={!customAmount}
                  className={`flex-1 py-3 px-4 rounded-xl font-medium text-white transition-all ${
                    customAmount 
                      ? "bg-gradient-to-r from-[#4e73df] to-[#3a5fc7] hover:shadow-lg hover:shadow-blue-200" 
                      : "bg-gray-300 cursor-not-allowed"
                  }`}
                >
                  Confirm
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Donate; 