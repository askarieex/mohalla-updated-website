"use client";

import { useState, useRef } from "react";
import { useInView } from "framer-motion";
import Image from "next/image";

type FormType = "collaboration" | "jobs" | "volunteer" | null;

const GetInvolvedSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [activeForm, setActiveForm] = useState<FormType>(null);

  const handleOpenForm = (type: FormType) => {
    setActiveForm(type);
  };

  const closeForm = () => setActiveForm(null);

  const cards = [
    {
      type: "collaboration" as FormType,
      title: "Collaboration",
      description: "Collaborate to strengthen, scale and sustain impact across India",
      icon: "/images/collaboration-icon.svg",
      bgColor: "bg-gradient-to-br from-[#FDF7E2] to-[#F4D03F]/20",
      buttonColor: "bg-[#F4D03F]",
      buttonHoverColor: "hover:bg-[#D4B31A]",
      textColor: "text-gray-900",
      borderColor: "border-[#F4D03F]/20",
      iconBg: "bg-[#FDF7E2]"
    },
    {
      type: "jobs" as FormType,
      title: "Jobs / Internship",
      description: "Join a team of people committed to creating lasting impact",
      icon: "/images/jobs-icon.svg",
      bgColor: "bg-gradient-to-br from-[#E2F5FD] to-[#0D99FF]/20",
      buttonColor: "bg-[#0D99FF]",
      buttonHoverColor: "hover:bg-[#0A7CCC]",
      textColor: "text-white",
      borderColor: "border-[#0D99FF]/20",
      iconBg: "bg-[#E2F5FD]"
    },
    {
      type: "volunteer" as FormType,
      title: "Volunteer",
      description: "Explore the development sector and cultivate professional skills",
      icon: "/images/volunteer-icon.svg",
      bgColor: "bg-gradient-to-br from-[#FDE6E2] to-[#F4804D]/20",
      buttonColor: "bg-[#F4804D]",
      buttonHoverColor: "hover:bg-[#E5703E]",
      textColor: "text-white",
      borderColor: "border-[#F4804D]/20",
      iconBg: "bg-[#FDE6E2]"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden" ref={ref}>
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_-20%,rgba(12,45,72,0.03),rgba(255,255,255,0))]"></div>
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-[rgba(12,45,72,0.03)] rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-40 left-0 w-[300px] h-[300px] bg-[rgba(244,128,77,0.03)] rounded-full blur-[100px] -z-10"></div>

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-6 py-2 bg-[rgba(244,128,77,0.1)] text-[#F4804D] text-sm font-medium rounded-full mb-6 shadow-sm">
            Join Our Mission
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-[rgb(12,45,72)]">
            Get <span className="text-[#F4804D] relative">
              Involved
              <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#F4804D]/50 to-[#F4804D]/10 rounded-full"></span>
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Join us in our mission to empower children through education. There are many ways you can contribute to creating a brighter future.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {cards.map((card) => (
            <div 
              key={card.type} 
              className={`group relative rounded-2xl shadow-lg transition-all duration-500 hover:shadow-2xl border ${card.borderColor} backdrop-blur-sm ${card.bgColor} overflow-hidden`}
            >
              <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="p-8 relative">
                <div className={`w-20 h-20 ${card.iconBg} rounded-2xl mx-auto mb-6 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                  <Image
                    src={card.icon}
                    alt={card.title}
                    width={40}
                    height={40}
                    className="object-contain"
                  />
                </div>
                
                <h3 className="text-2xl font-bold text-[rgb(12,45,72)] mb-4">{card.title}</h3>
                <p className="text-gray-600 mb-8 leading-relaxed">{card.description}</p>
                
                <button
                  onClick={() => handleOpenForm(card.type)}
                  className={`w-full ${card.buttonColor} ${card.buttonHoverColor} ${card.textColor} rounded-xl py-4 px-6 font-semibold transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-${card.buttonColor} group relative overflow-hidden`}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {card.title}
                    <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Forms */}
        {activeForm && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-all duration-300">
            <div 
              className="bg-white rounded-2xl w-full max-w-lg relative transform transition-all duration-500 scale-100 opacity-100 overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header with Gradient */}
              <div className={`p-6 ${cards.find(c => c.type === activeForm)?.bgColor} relative`}>
                <button
                  onClick={closeForm}
                  className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition-colors duration-200"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                
                <div className={`w-16 h-16 ${cards.find(c => c.type === activeForm)?.iconBg} rounded-2xl mb-4 flex items-center justify-center shadow-lg mx-auto`}>
                  <Image
                    src={cards.find(c => c.type === activeForm)?.icon || ""}
                    alt={activeForm}
                    width={32}
                    height={32}
                    className="object-contain"
                  />
                </div>
                
                <h2 className="text-2xl font-bold text-center text-[rgb(12,45,72)]">
                  {activeForm.charAt(0).toUpperCase() + activeForm.slice(1)} Form
                </h2>
              </div>

              {/* Form Content */}
              <div className="p-8">
                <form onSubmit={(e) => {
                  e.preventDefault();
                  alert("Form submitted successfully!");
                  closeForm();
                }}>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 outline-none"
                        placeholder="Enter your full name"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 outline-none"
                        placeholder="Enter your email address"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Attachment (optional)
                      </label>
                      <input
                        type="file"
                        className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 outline-none"
                        accept=".pdf,.doc,.docx,.jpg,.png"
                      />
                      <p className="text-xs text-gray-500 mt-1">Attach your CV/portfolio (PDF/DOC, max 5MB)</p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Message
                      </label>
                      <textarea
                        required
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 outline-none resize-none"
                        placeholder="Tell us how you would like to get involved..."
                      ></textarea>
                    </div>
                    
                    <button
                      type="submit"
                      className={`w-full ${cards.find(c => c.type === activeForm)?.buttonColor} ${cards.find(c => c.type === activeForm)?.buttonHoverColor} ${cards.find(c => c.type === activeForm)?.textColor} rounded-xl py-4 px-6 font-semibold transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2`}
                    >
                      Submit Application
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default GetInvolvedSection;