"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { useInView } from "framer-motion";

// Define team member data structure
interface TeamMember {
  name: string;
  role: string;
  center?: string;
  color?: 'cream' | 'mint' | 'blue' | 'purple' | 'yellow';
}

interface TeamCategory {
  title: string;
  color: string;
  positions: TeamMember[];
}

const colorClasses: Record<string, string> = {
  cream: 'bg-[#FFF5E9] border-[#FFE0B2]',
  mint: 'bg-[#E8F5E9] border-[#C8E6C9]',
  blue: 'bg-[#E3F2FD] border-[#BBDEFB]',
  purple: 'bg-[#F3E5F5] border-[#E1BEE7]',
  yellow: 'bg-[#FFFDE7] border-[#FFF9C4]',
};

const TeamMembers = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [activeTab, setActiveTab] = useState<number>(0);

  // Team data organized by categories with positions
  const teamCategories: TeamCategory[] = [
    {
      title: "LEADERSHIP",
      color: "#0EA5E9",
      positions: [
        { name: "Salabh Gupta", role: "Director / Founder · Remote", color: "blue" },
        { name: "Vinod Gupta", role: "Director · Guna", color: "blue" },
        { name: "Tusdeeq Sofi", role: "Co‑Founder · Remote", color: "blue" },
      ],
    },
    {
      title: "TEACHING & PROGRAMS",
      color: "#4B6BFB",
      positions: [
        { name: "Bharat Parihar", role: "Teacher & Project Manager · Dhondayi", color: "cream" },
        { name: "Suresh Parihar", role: "Teacher · Dhondayi", color: "cream" },
        { name: "Bharti Parihar", role: "Assistant Teacher · Dhondayi", color: "mint" },
      ],
    },
    {
      title: "FINANCE & TRANSVERSAL",
      color: "#F59E0B",
      positions: [
        { name: "Suraj K George", role: "Finance & Transversal Head · Remote", color: "mint" },
      ],
    },
    {
      title: "VOLUNTEER",
      color: "#10B981",
      positions: [
        { name: "Aditya Gupta", role: "Volunteer · Remote" },
      ],
    },
    {
      title: "INTERNS",
      color: "#EC4899",
      positions: [
        { name: "Asmi Goel", role: "Intern · Remote" },
      ],
    },
  ];

  return (
    <section ref={ref} className="py-16 md:py-24 overflow-hidden relative bg-[#FAFAFA]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Simple Clean Heading */}
        <div className="text-center mb-12">
          <span className="text-blue-600 font-medium mb-4 block">
            Our Team
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Meet The Team
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Dedicated professionals working together to make a difference in education
          </p>
        </div>

        {/* Modern Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex flex-wrap justify-center gap-2 bg-white rounded-full p-2 shadow-sm">
            {teamCategories.map((category, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`
                  px-6 py-2 rounded-full text-sm font-medium transition-all duration-200
                  ${activeTab === index 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-600 hover:bg-gray-50'}
                `}
              >
                {category.title}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Position Cards Grid */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm">
          {teamCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0 }}
              animate={activeTab === categoryIndex ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={`${activeTab === categoryIndex ? 'block' : 'hidden'}`}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-6">
                {category.positions.map((position, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <div 
                      className={`
                        group relative flex items-center gap-4 p-6 rounded-2xl border transition-all duration-200
                        ${position.color ? colorClasses[position.color] : 'bg-gray-50 border-gray-200'}
                        hover:shadow-md hover:-translate-y-0.5
                      `}
                    >
                      <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm border border-gray-100">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-600">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                          {position.name}
                        </h3>
                        <p className="text-sm text-gray-600 mt-0.5">
                          {position.role}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamMembers; 