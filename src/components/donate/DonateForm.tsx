"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Script from "next/script";
import Image from "next/image";
import { API_BASE_URL, testApiConnection, processPayment } from "../../utils/api";

declare global {
  interface Window {
    Razorpay: any;
  }
}

const DonateForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    amount: "",
    address: "",
    taxDeduction: "yes",
    panNumber: "",
    aadhaarNumber: "",
    documentType: "pan"
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAadhaarPan, setShowAadhaarPan] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState({
    orderId: "",
    amount: ""
  });

  const [razorpayLoaded, setRazorpayLoaded] = useState(false);

  // Check if amount is greater than 2000 to show PAN and Aadhaar fields
  useEffect(() => {
    const amountValue = parseInt(formData.amount, 10);
    if (!isNaN(amountValue) && amountValue > 2000) {
      setShowAadhaarPan(true);
    } else {
      setShowAadhaarPan(formData.taxDeduction === "yes");
    }
  }, [formData.amount, formData.taxDeduction]);

  useEffect(() => {
    const checkRazorpayLoading = () => {
      if (window.Razorpay) {
        console.log("Razorpay is available in window object");
        setRazorpayLoaded(true);
        return true;
      }
      return false;
    };

    // Check immediately
    if (checkRazorpayLoading()) return;

    // Set up interval to check periodically
    const intervalId = setInterval(() => {
      if (checkRazorpayLoading()) {
        clearInterval(intervalId);
      }
    }, 1000);

    // Clean up interval
    return () => clearInterval(intervalId);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Clear error when user types
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    // Name validation - mandatory with stricter rules
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.length < 3) {
      newErrors.name = "Name must be at least 3 characters long";
    } else if (!/^[a-zA-Z\s]+$/.test(formData.name.trim())) {
      newErrors.name = "Name should only contain letters and spaces";
    }
    
    // Email validation - mandatory with stricter format
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    // Amount validation
    if (!formData.amount.trim()) {
      newErrors.amount = "Amount is required";
    } else if (isNaN(Number(formData.amount)) || Number(formData.amount) <= 0) {
      newErrors.amount = "Please enter a valid amount";
    }
    
    // Address validation
    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }
    
    const amountValue = parseInt(formData.amount, 10);
    if (!isNaN(amountValue) && amountValue >= 2000) {
      // For amounts >= 2000, either PAN or Aadhaar is required
      if (formData.documentType === "pan") {
        if (!formData.panNumber.trim()) {
          newErrors.panNumber = "PAN Number is required for donations of ₹2000 or more";
        } else if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(formData.panNumber)) {
          newErrors.panNumber = "Please enter a valid PAN Number (e.g., ABCDE1234F)";
        }
      } else {
        if (!formData.aadhaarNumber.trim()) {
          newErrors.aadhaarNumber = "Aadhaar Number is required for donations of ₹2000 or more";
        } else if (!/^\d{12}$/.test(formData.aadhaarNumber)) {
          newErrors.aadhaarNumber = "Please enter a valid 12-digit Aadhaar Number";
        }
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      setIsSubmitting(true);
      
      try {
        // Prepare form data
        const formValues = {
          name: formData.name,
          email: formData.email,
          amount: formData.amount,
          address: formData.address,
          pan: formData.documentType === "pan" ? formData.panNumber : "",
          aadhaar: formData.documentType === "aadhaar" ? formData.aadhaarNumber : "",
          tax_deduction: formData.taxDeduction as "yes" | "no"
        };
        
        // First test API connectivity using our utility function
        try {
          console.log('Testing API connection...');
          const testResult = await testApiConnection();
          console.log('API connection test result:', testResult);
          
          if (testResult.status === 'success') {
            console.log('API connection successful, proceeding with payment');
            
            // Now proceed with payment process
            const paymentResult = await processPayment(formValues);
            console.log('Payment process result:', paymentResult);
            
            // Check if paymentResult indicates success
            if (paymentResult === 'success') {
              try {
                // Try to ensure Razorpay is loaded
                if (!window.Razorpay) {
                  console.warn("Trying to load Razorpay dynamically...");
                  
                  // Add a short delay to wait for any pending script loads
                  await new Promise(resolve => setTimeout(resolve, 1500));
                  
                  // Check again after delay
                  if (!window.Razorpay) {
                    console.error("Razorpay is still not available after waiting");
                    alert("Payment gateway is not ready. Please refresh the page and try again.");
                    setIsSubmitting(false);
                    return;
                  }
                }
                
                console.log("Creating Razorpay instance...");
                
                // Create Razorpay options object
                const options = {
                  key: "rzp_live_DbvUAjEWa4CsZc",
                  amount: parseFloat(formData.amount) * 100,
                  currency: "INR",
                  name: "Mohalla Paatshala Foundation",
                  description: "Donation for Children's Education",
                  image: "/images/logo.png",
                  handler: async function(response: any) {
                    // Handle payment success by sending payment ID to server
                    try {
                      console.log("Payment processed by Razorpay:", response);
                      
                      // Process payment confirmation with our utility
                      const confirmData = {
                        payment_id: response.razorpay_payment_id,
                        name: formData.name,
                        email: formData.email,
                        amount: formData.amount,
                        address: formData.address,
                        aadhaar: formData.documentType === "aadhaar" ? formData.aadhaarNumber : "",
                        pan: formData.documentType === "pan" ? formData.panNumber : "",
                        tax_deduction: formData.taxDeduction as "yes" | "no"
                      };
                      
                      const confirmResult = await processPayment(confirmData);
                      console.log("Payment confirmation result:", confirmResult);
                      
                      // Always set isSubmitting to false here
                      setIsSubmitting(false);
                      
                      // Parse the confirmation result - should be in format "paymentId,200,amount"
                      const resultData = typeof confirmResult === 'string' ? confirmResult.split(',') : [];
                      
                      // Explicitly log each part for debugging
                      console.log("Confirmation result parts:", {
                        paymentId: resultData[0],
                        status: resultData[1],
                        amount: resultData[2]
                      });
                      
                      // Check if the response contains the expected successful status code
                      if (resultData.length >= 2 && (resultData[1] === "200" || resultData[1] === "success")) {
                        console.log("Setting payment success to true");
                        
                        // Force update state to ensure the UI changes
                        setPaymentSuccess(true);
                        setPaymentDetails({
                          orderId: resultData[0] || response.razorpay_payment_id,
                          amount: resultData[2] || formData.amount
                        });
                        
                        // Reset form
                        setFormData({
                          name: "",
                          email: "",
                          amount: "",
                          address: "",
                          taxDeduction: "yes",
                          panNumber: "",
                          aadhaarNumber: "",
                          documentType: "pan"
                        });
                      } else {
                        console.error("Unexpected response format:", confirmResult);
                        alert("Payment was processed but the server response was unexpected. Please contact support with your payment ID: " + response.razorpay_payment_id);
                      }
                    } catch (error: any) {
                      console.error("Payment confirmation error:", error);
                      alert(`Error confirming payment: ${error.message}. Your payment may have been processed, please note your payment ID: ${response.razorpay_payment_id}`);
                      setIsSubmitting(false);
                    }
                  },
                  prefill: {
                    name: formData.name,
                    email: formData.email
                  },
                  notes: {
                    address: formData.address
                  },
                  theme: {
                    color: "#0B2B4A"
                  }
                };
                
                // Open Razorpay payment window with better error handling
                try {
                  const paymentObject = new window.Razorpay(options);
                  paymentObject.open();
                } catch (rzpError) {
                  console.error("Error creating Razorpay instance:", rzpError);
                  alert("Unable to initialize payment gateway. Please try again later.");
                  setIsSubmitting(false);
                }
              } catch (error) {
                console.error("Error in payment process:", error);
                alert("Payment initialization failed. Please try again later.");
                setIsSubmitting(false);
              }
            } else {
              setIsSubmitting(false);
              console.error("Unexpected payment result:", paymentResult);
              alert("Error processing your request. The server returned an unexpected response. Please try again.");
            }
          } else {
            setIsSubmitting(false);
            console.error("API connection failed:", testResult);
            alert(`Error connecting to server: ${testResult.message}. Please try again.`);
          }
        } catch (error: any) {
          console.error("API connection failed:", error);
          alert(`Error connecting to server: ${error.message}. Please try again.`);
          setIsSubmitting(false);
        }
      } catch (error: any) {
        setIsSubmitting(false);
        console.error("Error:", error);
        alert(`Something went wrong: ${error.message}`);
      }
    }
  };

  return (
    <>
      {/* Include Razorpay script with proper strategy */}
      <Script 
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="lazyOnload"
        onLoad={() => {
          console.log("Razorpay script loaded successfully");
          setRazorpayLoaded(true);
        }}
        onError={() => {
          console.error("Failed to load Razorpay script");
        }}
      />
      <Script 
        src="https://code.jquery.com/jquery-3.7.1.min.js"
        strategy="lazyOnload"
      />
      
      <div id="donate-now" className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-50 py-12">
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-10 text-center"
          >
            <h1 className="text-3xl sm:text-5xl font-bold text-[#0B2B4A] mb-4">Make a Donation</h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Your contribution helps us provide quality education to underprivileged children. 
              All donations are eligible for tax benefits under Section 80G.
            </p>
          </motion.div>
          
          <AnimatePresence mode="wait">
            {paymentSuccess ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-green-50 border border-green-100 rounded-2xl p-8 text-center mb-10 shadow-lg max-w-3xl mx-auto"
              >
                <div className="text-green-600 text-6xl mb-6">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ 
                      type: "spring",
                      stiffness: 260,
                      damping: 20,
                      delay: 0.2
                    }}
                    className="w-24 h-24 rounded-full bg-green-100 mx-auto flex items-center justify-center"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-14 h-14">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </motion.div>
                </div>
                <h2 className="text-3xl font-bold text-green-700 mb-6">Thank You for Your Donation!</h2>
                <div className="bg-white rounded-xl p-6 mb-8 shadow-sm">
                  <p className="text-gray-700 text-lg mb-4">Thank you for your generous donation! Your contribution will help us empower children through education.</p>
                  <div className="flex justify-between items-center border-b border-gray-100 py-3">
                    <span className="text-gray-500">Donation ID:</span>
                    <span className="font-medium text-gray-800">#{paymentDetails.orderId}</span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-gray-500">Donation Amount:</span>
                    <span className="font-bold text-2xl text-green-600">₹{paymentDetails.amount}</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-4">
                    A confirmation email has been sent to your registered email address with the donation receipt.
                    {parseInt(paymentDetails.amount) >= 2000 && " Your tax exemption certificate will be sent separately."}
                  </p>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setPaymentSuccess(false)}
                  className="bg-[#16a34a] hover:bg-[#15803d] text-white font-medium py-3 px-8 rounded-lg transition-colors duration-300 flex items-center mx-auto"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Make Another Donation
                </motion.button>
              </motion.div>
            ) : (
              <motion.div 
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden relative">
                  {/* Top decoration bar */}
                  <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
                  
                  <div className="p-6 md:p-8">
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
                      <div className="col-span-1">
                        <h2 className="flex items-center font-bold text-xl text-[#0B2B4A] uppercase mb-6">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm2 5V6a2 2 0 10-4 0v1h4zm-6 3a1 1 0 112 0 1 1 0 01-2 0zm7-1a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" />
                          </svg>
                          Billing Address
                        </h2>
                        
                        <div className="mb-4">
                          <label htmlFor="name" className="block text-gray-700 font-medium mb-1">
                            Name<span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <input
                              type="text"
                              id="name"
                              name="name"
                              value={formData.name}
                              onChange={handleInputChange}
                              placeholder="Enter your Name"
                              className={`w-full pl-10 py-3 border ${errors.name ? 'border-red-500 bg-red-50' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                            />
                          </div>
                          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                        </div>
                        
                        <div className="mb-4">
                          <label htmlFor="amount" className="block text-gray-700 font-medium mb-1">
                            Amount<span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-600">₹</div>
                            <input
                              type="text"
                              id="amount"
                              name="amount"
                              value={formData.amount}
                              onChange={handleInputChange}
                              placeholder="Enter donation amount"
                              className={`w-full pl-8 py-3 border ${errors.amount ? 'border-red-500 bg-red-50' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                            />
                          </div>
                          {errors.amount && <p className="text-red-500 text-sm mt-1">{errors.amount}</p>}
                          
                          {/* Quick amount buttons */}
                          <div className="mt-2 flex flex-wrap gap-2">
                            {[100, 500, 1000, 5000].map((amount) => (
                              <button
                                key={amount}
                                type="button"
                                onClick={() => setFormData({...formData, amount: amount.toString()})}
                                className="px-3 py-1 text-sm bg-gray-100 hover:bg-blue-50 text-gray-700 hover:text-blue-600 rounded transition-colors"
                              >
                                ₹{amount}
                              </button>
                            ))}
                          </div>
                        </div>
                        
                        <div className="mb-4">
                          <label htmlFor="address" className="block text-gray-700 font-medium mb-1">
                            Address<span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <input
                              type="text"
                              id="address"
                              name="address"
                              value={formData.address}
                              onChange={handleInputChange}
                              placeholder="Room - Street - Locality"
                              className={`w-full pl-10 py-3 border ${errors.address ? 'border-red-500 bg-red-50' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                            />
                          </div>
                          {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
                        </div>
                      </div>
                      
                      <div className="col-span-1">
                        <h2 className="flex items-center font-bold text-xl text-[#0B2B4A] uppercase mb-6">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                            <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
                          </svg>
                          Payment
                        </h2>
                        
                        <div className="mb-4">
                          <label htmlFor="email" className="block text-gray-700 font-medium mb-1">
                            Email address<span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                              </svg>
                            </div>
                            <input
                              type="email"
                              id="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              placeholder="example@example.com"
                              className={`w-full pl-10 py-3 border ${errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                            />
                          </div>
                          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                        </div>
                        
                        <div className="mb-4">
                          <label className="block text-gray-700 font-medium mb-2">
                            Tax deduction required:
                          </label>
                          <div className="flex items-center space-x-6">
                            <div className="flex items-center">
                              <input
                                type="radio"
                                id="taxYes"
                                name="taxDeduction"
                                value="yes"
                                checked={formData.taxDeduction === "yes"}
                                onChange={handleInputChange}
                                className="h-5 w-5 text-blue-600 focus:ring-blue-500"
                              />
                              <label htmlFor="taxYes" className="ml-2 text-gray-700">
                                Yes
                              </label>
                            </div>
                            <div className="flex items-center">
                              <input
                                type="radio"
                                id="taxNo"
                                name="taxDeduction"
                                value="no"
                                checked={formData.taxDeduction === "no"}
                                onChange={handleInputChange}
                                className="h-5 w-5 text-blue-600 focus:ring-blue-500"
                              />
                              <label htmlFor="taxNo" className="ml-2 text-gray-700">
                                No
                              </label>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mb-4">
                          <label className="block text-gray-700 font-medium mb-2">
                            Choose document type for verification:
                          </label>
                          <div className="flex items-center space-x-6">
                            <div className="flex items-center">
                              <input
                                type="radio"
                                id="docPan"
                                name="documentType"
                                value="pan"
                                checked={formData.documentType === "pan"}
                                onChange={handleInputChange}
                                className="h-5 w-5 text-blue-600 focus:ring-blue-500"
                              />
                              <label htmlFor="docPan" className="ml-2 text-gray-700">
                                PAN Card
                              </label>
                            </div>
                            <div className="flex items-center">
                              <input
                                type="radio"
                                id="docAadhaar"
                                name="documentType"
                                value="aadhaar"
                                checked={formData.documentType === "aadhaar"}
                                onChange={handleInputChange}
                                className="h-5 w-5 text-blue-600 focus:ring-blue-500"
                              />
                              <label htmlFor="docAadhaar" className="ml-2 text-gray-700">
                                Aadhaar Card
                              </label>
                            </div>
                          </div>
                        </div>
                        
                        {parseInt(formData.amount, 10) >= 2000 && (
                          <>
                            {formData.documentType === "pan" ? (
                              <motion.div 
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                className="mb-4"
                              >
                                <label htmlFor="panNumber" className="block text-gray-700 font-medium mb-1">
                                  PAN No.<span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                      <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                                    </svg>
                                  </div>
                                  <input
                                    type="text"
                                    id="panNumber"
                                    name="panNumber"
                                    value={formData.panNumber}
                                    onChange={handleInputChange}
                                    placeholder="Enter PAN number"
                                    className={`w-full pl-10 py-3 border uppercase ${errors.panNumber ? 'border-red-500 bg-red-50' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                                  />
                                </div>
                                {errors.panNumber && <p className="text-red-500 text-sm mt-1">{errors.panNumber}</p>}
                              </motion.div>
                            ) : (
                              <motion.div 
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                className="mb-4"
                              >
                                <label htmlFor="aadhaarNumber" className="block text-gray-700 font-medium mb-1">
                                  Aadhaar No.<span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                      <path fillRule="evenodd" d="M10 2a1 1 0 00-1 1v1a1 1 0 002 0V3a1 1 0 00-1-1zM4 4h3a3 3 0 006 0h3a2 2 0 012 2v9a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zm2.5 7a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm2.45 4a2.5 2.5 0 10-4.9 0h4.9zM12 9a1 1 0 100 2h3a1 1 0 100-2h-3zm-1 4a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1z" clipRule="evenodd" />
                                    </svg>
                                  </div>
                                  <input
                                    type="text"
                                    id="aadhaarNumber"
                                    name="aadhaarNumber"
                                    value={formData.aadhaarNumber}
                                    onChange={handleInputChange}
                                    placeholder="Enter 12-digit Aadhaar number"
                                    className={`w-full pl-10 py-3 border ${errors.aadhaarNumber ? 'border-red-500 bg-red-50' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                                  />
                                </div>
                                {errors.aadhaarNumber && <p className="text-red-500 text-sm mt-1">{errors.aadhaarNumber}</p>}
                              </motion.div>
                            )}

                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="mb-6 p-4 bg-amber-50 border border-amber-100 rounded-lg"
                            >
                              <div className="flex">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-400 mt-0.5 mr-2 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                                </svg>
                                <p className="text-sm text-amber-800">
                                  For donations of ₹2,000 or more, please provide either your PAN or Aadhaar number for verification.
                                </p>
                              </div>
                            </motion.div>
                          </>
                        )}
                      </div>
                      
                      <div className="col-span-1 md:col-span-2 mt-6 border-t border-gray-100 pt-6">
                        <div className="flex flex-col-reverse sm:flex-row sm:justify-between sm:items-center">
                          <div className="mt-4 sm:mt-0 flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                            </svg>
                            <span className="ml-2 text-sm text-gray-600">Secure payment</span>
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full sm:w-auto sm:min-w-[200px] sm:ml-auto bg-[#16a34a] hover:bg-[#15803d] text-white font-medium py-3 px-8 rounded-lg transition-colors duration-300 flex items-center justify-center"
                          >
                            {isSubmitting ? (
                              <>
                                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Processing...
                              </>
                            ) : (
                              <>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                                Make a Donation
                              </>
                            )}
                          </motion.button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
          <div className="mt-16 max-w-5xl mx-auto">
            {/* Our Commitment Section - Redesigned */}
            <div className="relative overflow-hidden">
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-100 opacity-20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-purple-100 opacity-30 rounded-full blur-3xl"></div>
              
              <div className="relative z-10 bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
                
                <div className="p-8 md:p-10">
                  <div className="text-center mb-8">
                    <div className="inline-block mb-3">
                      <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600 mb-4 mx-auto">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </span>
                      <h3 className="text-2xl font-bold text-[#0B2B4A]">Our Commitment</h3>
                    </div>
                    <div className="h-1 w-24 bg-gradient-to-r from-blue-400 to-purple-400 rounded mx-auto mb-6"></div>
                  </div>
                  
                  <div className="max-w-3xl mx-auto">
                    <div className="text-center md:text-left">
                      <p className="text-gray-700 text-lg leading-relaxed">
                        Every rupee you donate goes directly to supporting our educational programs. 
                        We ensure <span className="font-semibold text-blue-600">complete transparency</span> in how your contributions are utilized. 
                        For donations above ₹2,000, we'll send you a tax exemption certificate.
                      </p>
                      <div className="mt-6 flex flex-wrap gap-4 justify-center md:justify-start">
                        <div className="flex items-center bg-blue-50 px-4 py-2 rounded-lg">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600 mr-2" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span className="text-sm font-medium text-gray-700">Registered NGO</span>
                        </div>
                        <div className="flex items-center bg-green-50 px-4 py-2 rounded-lg">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600 mr-2" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span className="text-sm font-medium text-gray-700">Tax Benefits</span>
                        </div>
                        <div className="flex items-center bg-amber-50 px-4 py-2 rounded-lg">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-600 mr-2" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span className="text-sm font-medium text-gray-700">100% Fund Utilization</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DonateForm; 