"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useRef, useState, useEffect, useCallback } from "react";
import { useInView } from "framer-motion";

const images = [
  "/images/slides/1.jpg",
  "/images/slides/2.jpg",
  "/images/slides/3.jpg",
  "/images/slides/4.jpg",
];

const WhoWeAre = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000); // Change slide every 5 seconds
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section id="who-we-are" className="py-16 md:py-24 overflow-hidden relative bg-white">
      {/* Background decorative elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-[rgba(12,45,72,0.05)] rounded-full blur-[100px] -z-10 opacity-50"></div>
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-[rgba(244,128,77,0.05)] rounded-full blur-[100px] -z-10 opacity-40"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image side with torn paper effect */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative h-[400px] md:h-[500px] overflow-hidden rounded-2xl shadow-2xl">
              {/* Image Slider */}
              {images.map((image, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-1000 ${
                    index === currentSlide ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Image
                    src={image}
                    alt={`Slide ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority={index === 0}
                  />
                </div>
              ))}
              
              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-all z-20"
                aria-label="Previous slide"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-all z-20"
                aria-label="Next slide"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </button>

              {/* Slide Indicators */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentSlide
                        ? "w-6 bg-white"
                        : "bg-white/50 hover:bg-white/75"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
              
              {/* Torn paper effect overlays */}
              <div className="absolute top-0 right-0 bottom-0 w-8 bg-white z-10 
                [clip-path:polygon(0_0,100%_0,100%_100%,0_100%,40%_85%,30%_70%,40%_55%,20%_40%,40%_25%,30%_10%)]"></div>
              <div className="absolute top-0 left-0 bottom-0 w-8 bg-white z-10 
                [clip-path:polygon(0_0,100%_0,70%_15%,80%_30%,60%_45%,80%_60%,70%_75%,60%_90%,0_100%)]"></div>
            </div>
            
            {/* Decorative elements */}
            <motion.div 
              initial={{ opacity: 0, y: 20, scale: 0.8, rotate: -5 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1, rotate: -5 } : { opacity: 0, y: 20, scale: 0.8, rotate: -5 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="absolute -bottom-6 -left-6 w-32 h-32 bg-[rgb(12,45,72)] rounded-lg -z-10"
            />
            <motion.div 
              initial={{ opacity: 0, y: -20, scale: 0.8, rotate: 5 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1, rotate: 5 } : { opacity: 0, y: -20, scale: 0.8, rotate: 5 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="absolute -top-6 -right-6 w-32 h-32 bg-[#F4804D] rounded-lg -z-10"
            />
          </motion.div>

          {/* Text content side */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col"
          >
            <div className="mb-6">
              <motion.div 
                initial={{ width: 0 }}
                animate={isInView ? { width: "80px" } : { width: 0 }}
                transition={{ duration: 1, delay: 0.6 }}
                className="h-1 bg-[#F4804D] rounded mb-4"
              />
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-[rgb(12,45,72)] leading-tight">
                Who Are <span className="text-[#F4804D]">We?</span>
              </h1>
            </div>
            
            <div className="space-y-6 text-gray-700">
              <p className="text-lg leading-relaxed">
                We work with children from marginalized communities to bridge the gap between their actual learning levels and expected learning levels to ensure they do not drop out of school.
              </p>
              
              <p className="text-lg leading-relaxed">
                We provide holistic education that empowers them to be environmentally and socially conscious human beings in the future.
              </p>
              
              <div className="pt-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.9 }}
                  className="bg-white p-6 rounded-xl shadow-md border border-gray-100"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-full bg-[rgba(12,45,72,0.1)] flex items-center justify-center text-[rgb(12,45,72)]">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-[rgb(12,45,72)]">Our Mission</h3>
                  </div>
                  <p className="text-gray-600">
                    A government registered NGO, empowering children through quality education and creating brighter futures. Join us in our mission!
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre; 