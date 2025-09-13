"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

const Center = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const centers = [
    {
      id: 1,
      name: "Guna Center",
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=1632&auto=format&fit=crop",
      description: "Our flagship center in Guna focuses on primary education for children aged 6-14 years.",
      statistics: "75 children enrolled"
    },
    {
      id: 2,
      name: "Shivpuri Center",
      image: "https://images.unsplash.com/photo-1569076879075-2de3220301f4?q=80&w=1470&auto=format&fit=crop",
      description: "This center specializes in early childhood education and development programs.",
      statistics: "85 children enrolled"
    },
    {
      id: 3,
      name: "Ashok Nagar Center",
      image: "https://images.unsplash.com/photo-1612531385446-f7e6d131e1d0?q=80&w=1470&auto=format&fit=crop",
      description: "Our newest center focuses on technology education and digital literacy.",
      statistics: "70 children enrolled"
    }
  ];

  return (
    <section id="center" className="section-padding bg-white">
      <div className="container-custom" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[var(--text-dark)]">
            Our <span className="text-[var(--primary)]">Centers</span>
          </h2>
          <div className="w-24 h-1 bg-[var(--primary)] mx-auto mb-8"></div>
          <p className="text-lg text-gray-700">
            We operate multiple centers across different regions to bring quality education directly to communities in need.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {centers.map((center, index) => (
            <motion.div
              key={center.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: 0.3 + (index * 0.1) }}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-gray-100 group"
            >
              <div className="relative h-60 w-full overflow-hidden">
                <Image
                  src={center.image}
                  alt={center.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="text-xl font-bold text-white">{center.name}</h3>
                  <p className="text-sm text-white/80">{center.statistics}</p>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-gray-600 mb-4">{center.description}</p>
                <Link
                  href={`#center-${center.id}`}
                  className="text-[var(--primary)] font-medium inline-flex items-center group"
                >
                  Learn more
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="w-5 h-5 ml-1 transform transition-transform group-hover:translate-x-1" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <Link href="#contact" className="btn-outline inline-flex items-center">
            Visit a Center
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 ml-2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Center; 