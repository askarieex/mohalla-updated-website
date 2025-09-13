"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Slide = {
  title: string;
  bullets: string[];
  notes?: string[];
};

type CenterSlidesData = {
  centerName: string;
  location?: string;
  strength?: string;
  slides: Slide[];
};

const centersData: CenterSlidesData[] = [
  {
    centerName: "Noornagar",
    location: "Delhi",
    strength: "57",
    slides: [
      {
        title: "Noornagar – Highlights",
        bullets: [
          "A sharp increase in learning level observed; correlates with improved attendance",
          "Pandemic made the task difficult – many kids forgot what they had learned",
          "Counselling sessions increased attendance and concentration in class",
          "Activity‑based learning proved effective with continuous counselling",
          "Small events like drawing, story reading and drama made the environment welcoming",
        ],
      },
      {
        title: "Noornagar – SDG progress (summary)",
        bullets: [
          "Reading proficiency (Grade 2/3 benchmark): strong improvement by Jul ’22",
          "Mathematics proficiency (Grade 2/3 benchmark): consistent gains to Jul ’22",
        ],
        notes: [
          "SDG stats compared for age groups 6–8 (national 6–14 in 2016 where referenced)",
          "Reading SDG reference does not specify language; assumed English/Regional",
        ],
      },
    ],
  },
  {
    centerName: "Okhla Vihar",
    location: "Delhi",
    strength: "60",
    slides: [
      {
        title: "Okhla Vihar – Overview",
        bullets: [
          "New center serving largely daily‑wage families living in temporary shelters",
          "Parents often seeking work; many kids miss breakfast/morning meals",
          "Slum cluster with 500+ families; surveyed 46 children; >60 visited the center",
          "Classes were run in a tent until August",
        ],
      },
      {
        title: "Okhla Vihar – Strategy & status",
        bullets: [
          "Separate batches for boys and girls; TARL (English/Hindi/Math) methodology",
          "General awareness of professions; short dramas and storytelling",
          "Indoor sports every 6 months; weekly activities (drawing, painting, singing)",
          "Environment building from child’s perspective; ethics and moral education",
          "Cards/games/books introduced; counselor/nutrition assessment pending",
          "Center closed due to funds; nutrition assessment gaps made learning difficult",
        ],
      },
    ],
  },
];

const variants = {
  enter: { opacity: 0, y: 10 },
  center: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
};

export default function CenterSlides() {
  const [activeCenterIndex, setActiveCenterIndex] = useState(0);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const activeCenter = centersData[activeCenterIndex];
  const totalSlides = activeCenter.slides.length;

  const go = (dir: 1 | -1) => {
    setActiveSlideIndex((prev) => {
      const next = prev + dir;
      if (next < 0) return totalSlides - 1;
      if (next >= totalSlides) return 0;
      return next;
    });
  };

  return (
    <section className="mt-16 md:mt-24">
      <div className="text-center mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-[rgb(12,45,72)]">
          Center Reports
        </h2>
        <p className="text-gray-600">Two‑slide summaries for each center</p>
      </div>

      {/* Center Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {centersData.map((c, idx) => (
          <button
            key={c.centerName}
            onClick={() => {
              setActiveCenterIndex(idx);
              setActiveSlideIndex(0);
            }}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
              idx === activeCenterIndex
                ? "bg-[rgb(12,45,72)] text-white border-[rgb(12,45,72)]"
                : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
            }`}
          >
            {c.centerName} {c.location ? `• ${c.location}` : ""}
          </button>
        ))}
      </div>

      {/* Slide card */}
      <div className="max-w-4xl mx-auto">
        <div className="relative bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-8 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#4e73df] via-[#5a7fde] to-[#FF7846]" />

          {/* Header */}
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-[rgb(12,45,72)]">
                {activeCenter.centerName}
                {activeCenter.location ? ", " + activeCenter.location : ""}
              </h3>
              {activeCenter.strength && (
                <p className="text-gray-600">Strength – {activeCenter.strength}</p>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                aria-label="Previous slide"
                onClick={() => go(-1)}
                className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                aria-label="Next slide"
                onClick={() => go(1)}
                className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Animated slide content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCenterIndex}-${activeSlideIndex}`}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.25 }}
            >
              <h4 className="text-lg font-semibold text-[#0B2B4A] mb-3">
                {activeCenter.slides[activeSlideIndex].title}
              </h4>

              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                {activeCenter.slides[activeSlideIndex].bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>

              {activeCenter.slides[activeSlideIndex].notes && (
                <div className="mt-4 text-sm text-gray-600">
                  {activeCenter.slides[activeSlideIndex].notes!.map((n, i) => (
                    <p key={i} className="italic">*{n}</p>
                  ))}
                </div>
              )}

              {/* Dots */}
              <div className="mt-6 flex items-center gap-2">
                {Array.from({ length: totalSlides }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveSlideIndex(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={`h-2.5 rounded-full transition-all ${
                      i === activeSlideIndex ? "bg-[#4e73df] w-6" : "bg-gray-300 w-2.5"
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}


