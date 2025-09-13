"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const MethodologySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.2,
        duration: 0.5,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const floatingVariants = {
    initial: { y: 0 },
    animate: {
      y: [0, -10, 0],
      transition: {
        repeat: Infinity,
        repeatType: "mirror",
        duration: 3,
        ease: "easeInOut",
      },
    },
  };

  return (
    <section
      ref={ref}
      id="methodology"
      className="w-full py-12 sm:py-16 md:py-24 overflow-hidden relative"
      style={{
        background: "linear-gradient(to bottom, #f0f4ff 0%, #ffffff 100%)",
      }}
    >
      {/* Animated background elements */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.5 } : { opacity: 0 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-orange-50/30 pointer-events-none"
      ></motion.div>

      {/* Animated floating circles - hidden on mobile for performance */}
      <motion.div
        variants={floatingVariants}
        initial="initial"
        animate="animate"
        className="absolute top-20 right-20 w-64 h-64 rounded-full bg-blue-100/30 blur-3xl pointer-events-none hidden md:block"
      ></motion.div>

      <motion.div
        variants={floatingVariants}
        initial="initial"
        animate="animate"
        transition={{ delay: 1.5 }}
        className="absolute bottom-20 left-20 w-72 h-72 rounded-full bg-orange-100/30 blur-3xl pointer-events-none hidden md:block"
      ></motion.div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* Methodology heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.7 }}
          className="relative mb-8 sm:mb-12 md:mb-16 text-center max-w-4xl mx-auto"
        >
          <div
            className="absolute inset-0 rounded-2xl shadow-xl overflow-hidden"
            style={{
              background: "#0B2B4A",
              boxShadow:
                "0 15px 30px rgba(11, 43, 74, 0.25), 0 0 0 1px rgba(255,255,255,0.05)",
              transform: "perspective(1000px) rotateX(1deg)",
            }}
          ></div>
          <h2
            className="relative py-4 sm:py-6 text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-wider"
            style={{
              textShadow: "0 2px 4px rgba(0,0,0,0.2)",
              letterSpacing: "0.1em",
            }}
          >
            METHODOLOGY
          </h2>
        </motion.div>

        {/* Introduction text */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-3xl mx-auto text-center mb-8 sm:mb-12 md:mb-16 px-4"
        >
          <motion.p
            variants={itemVariants}
            className="text-[#0B2B4A] text-lg sm:text-xl leading-relaxed relative"
          >
            <span className="bg-gradient-to-r from-[#0B2B4A] to-[#FF7846] inline-block h-1 w-12 absolute -top-4 left-1/2 transform -translate-x-1/2 rounded-full"></span>
            Our comprehensive approach connects children with five key
            institutions, creating an ecosystem that nurtures their holistic
            development and future potential.
            <span className="bg-gradient-to-r from-[#FF7846] to-[#0B2B4A] inline-block h-1 w-12 absolute -bottom-4 left-1/2 transform -translate-x-1/2 rounded-full"></span>
          </motion.p>
        </motion.div>

        {/* Two column layout with improved styling - stacks on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-20 items-center">
          {/* Left column - SVG Diagram - full width on mobile */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="mx-auto w-full max-w-lg md:max-w-xl"
          >
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="w-full aspect-square relative"
              style={{
                background: "white",
                borderRadius: "24px",
                padding: "22px",
                boxShadow:
                  "0 15px 30px rgba(11, 43, 74, 0.08), 0 5px 15px rgba(11, 43, 74, 0.04)",
                border: "1px solid rgba(255,255,255,0.8)",
              }}
            >
              {/* SVG diagram - make SVG responsive */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 500 500"
                width="100%"
                height="100%"
                preserveAspectRatio="xMidYMid meet"
                style={{ filter: "drop-shadow(0px 3px 5px rgba(0,0,0,0.2))" }}
              >
                <defs>
                  <radialGradient
                    id="nodeGradient"
                    cx="50%"
                    cy="40%"
                    r="60%"
                    fx="50%"
                    fy="40%"
                  >
                    <stop offset="0%" stopColor="#14365c" />
                    <stop offset="80%" stopColor="#0c2440" />
                    <stop offset="100%" stopColor="#092032" />
                  </radialGradient>
                  <linearGradient
                    id="blueStroke"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#7089e2" />
                    <stop offset="50%" stopColor="#4e73df" />
                    <stop offset="100%" stopColor="#3858c7" />
                  </linearGradient>
                  <linearGradient
                    id="orangeStroke"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#ff9671" />
                    <stop offset="50%" stopColor="#FF7846" />
                    <stop offset="100%" stopColor="#e55f2e" />
                  </linearGradient>
                  <filter
                    id="glow"
                    x="-40%"
                    y="-40%"
                    width="180%"
                    height="180%"
                  >
                    <feGaussianBlur stdDeviation="10" result="blur" />
                    <feFlood
                      floodColor="#4e73df"
                      floodOpacity="0.35"
                      result="glowColor"
                    />
                    <feComposite
                      in="glowColor"
                      in2="blur"
                      operator="in"
                      result="softGlow"
                    />
                    <feMerge>
                      <feMergeNode in="softGlow" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter
                    id="orangeGlow"
                    x="-40%"
                    y="-40%"
                    width="180%"
                    height="180%"
                  >
                    <feGaussianBlur stdDeviation="10" result="blur" />
                    <feFlood
                      floodColor="#FF7846"
                      floodOpacity="0.35"
                      result="glowColor"
                    />
                    <feComposite
                      in="glowColor"
                      in2="blur"
                      operator="in"
                      result="softGlow"
                    />
                    <feMerge>
                      <feMergeNode in="softGlow" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter
                    id="shadow"
                    x="-20%"
                    y="-20%"
                    width="140%"
                    height="140%"
                  >
                    <feDropShadow
                      dx="0"
                      dy="3"
                      stdDeviation="5"
                      floodColor="rgba(0,0,0,0.3)"
                    />
                  </filter>
                </defs>
                <style>
                  {`
                  .node {
                    fill: url(#nodeGradient);
                    stroke: url(#blueStroke);
                    stroke-width: 4px;
                    filter: url(#glow);
                  }
                  .center-node {
                    fill: url(#nodeGradient);
                    stroke: url(#orangeStroke);
                    stroke-width: 4.5px;
                    filter: url(#orangeGlow);
                  }
                  .dashed-line {
                    fill: none;
                    stroke: url(#blueStroke);
                    stroke-width: 2.5px;
                    stroke-dasharray: 6 6;
                    stroke-dashoffset: 0;
                    filter: drop-shadow(0px 0px 3px rgba(78,115,223,0.5));
                  }
                  .health-counselor-line {
                    fill: none;
                    stroke: #4e73df;
                    stroke-width: 3.5px;
                    stroke-dasharray: 8 8;
                    stroke-dashoffset: 0;
                    filter: drop-shadow(0px 0px 4px rgba(78,115,223,0.8));
                  }
                  .solid-line {
                    fill: none;
                    stroke: url(#blueStroke);
                    stroke-width: 4px;
                    filter: drop-shadow(0px 0px 4px rgba(78,115,223,0.6));
                  }
                  .arrowhead {
                    fill: url(#orangeStroke);
                    filter: drop-shadow(0px 0px 3px rgba(255,120,70,0.6));
                  }
                  text {
                    fill: white;
                    font-family: 'Segoe UI', Arial, sans-serif;
                    font-weight: bold;
                    text-shadow: 0px 2px 4px rgba(0,0,0,0.5);
                    dominant-baseline: middle;
                  }
                  .node-highlight {
                    fill-opacity: 0;
                    stroke: white;
                    stroke-width: 2px;
                    stroke-opacity: 0.3;
                  }
                  .node-text {
                    font-size: 16px;
                    text-anchor: middle;
                  }
                  .small-text {
                    font-size: 14px;
                    letter-spacing: -0.2px;
                  }
                  `}
                </style>

                {/* Background subtle pattern */}
                <rect x="0" y="0" width="500" height="500" fill="none" />

                {/* Dashed Lines with continuous animation */}
                <path
                  id="teachers-community"
                  className="dashed-line"
                  d="M250,100 L100,200"
                  filter="url(#shadow)"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    values="100;0;-100"
                    dur="8s"
                    repeatCount="indefinite"
                  />
                </path>

                <path
                  id="teachers-advisor"
                  className="dashed-line"
                  d="M250,100 L400,200"
                  filter="url(#shadow)"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    values="100;0;-100"
                    dur="8s"
                    repeatCount="indefinite"
                  />
                </path>

                <path
                  id="community-health"
                  className="dashed-line"
                  d="M100,200 L170,400"
                  filter="url(#shadow)"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    values="100;0;-100"
                    dur="8s"
                    repeatCount="indefinite"
                  />
                </path>

                <path
                  id="advisor-counselor"
                  className="dashed-line"
                  d="M400,200 L330,400"
                  filter="url(#shadow)"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    values="100;0;-100"
                    dur="8s"
                    repeatCount="indefinite"
                  />
                </path>

                {/* Remove the old path and add a new one with stronger styling */}
                {/* Health to Counselor connection - enhanced */}
                <path
                  id="health-counselor-new"
                  className="health-counselor-line"
                  d="M170,400 L330,400"
                  stroke="#4e73df"
                  strokeWidth="3.5"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    values="50;0;-50"
                    dur="6s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="stroke-opacity"
                    values="0.8;1;0.8"
                    dur="4s"
                    repeatCount="indefinite"
                  />
                </path>

                {/* Solid Lines with Arrows - with glow effect and animation */}
                <path
                  id="community-advisor"
                  className="solid-line"
                  d="M100,200 L400,200"
                  filter="url(#shadow)"
                  strokeWidth="4"
                  stroke="url(#blueStroke)"
                >
                  <animate
                    attributeName="stroke-opacity"
                    values="0.7;1;0.7"
                    dur="5s"
                    repeatCount="indefinite"
                  />
                </path>
                <polygon
                  id="community-advisor-arrow"
                  className="arrowhead"
                  points="390,200 375,190 375,210"
                  filter="url(#shadow)"
                  fill="url(#orangeStroke)"
                >
                  <animate
                    attributeName="opacity"
                    values="0.7;1;0.7"
                    dur="5s"
                    repeatCount="indefinite"
                  />
                </polygon>

                {/* NEW - Direct Community to Advisor connection as fallback */}
                <path
                  d="M100,200 L400,200"
                  stroke="#4e73df"
                  strokeWidth="4"
                  fill="none"
                  style={{
                    filter: "drop-shadow(0px 0px 4px rgba(78,115,223,0.6))",
                  }}
                />
                <polygon
                  points="390,200 375,190 375,210"
                  fill="#FF7846"
                  style={{
                    filter: "drop-shadow(0px 0px 3px rgba(255,120,70,0.6))",
                  }}
                />

                <path
                  id="health-advisor"
                  className="solid-line"
                  d="M170,400 L400,200"
                  filter="url(#shadow)"
                >
                  <animate
                    attributeName="stroke-opacity"
                    values="0.7;1;0.7"
                    dur="5s"
                    repeatCount="indefinite"
                  />
                </path>
                <polygon
                  id="health-advisor-arrow"
                  className="arrowhead"
                  points="390,210 375,190 365,225"
                  filter="url(#shadow)"
                >
                  <animate
                    attributeName="opacity"
                    values="0.7;1;0.7"
                    dur="5s"
                    repeatCount="indefinite"
                  />
                </polygon>

                {/* Nodes with enhanced animation and effects */}
                {/* Children node with highlight ring */}
                <circle
                  id="children-node-highlight"
                  className="node-highlight"
                  cx="250"
                  cy="250"
                  r="65"
                >
                  <animate
                    attributeName="r"
                    values="62;67;64;67;62"
                    dur="6s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="stroke-opacity"
                    values="0.2;0.5;0.2"
                    dur="4s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle
                  id="children-node"
                  className="center-node"
                  cx="250"
                  cy="250"
                  r="60"
                  filter="url(#shadow)"
                >
                  <animate
                    attributeName="r"
                    values="58;62;60;62;58"
                    dur="6s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="stroke-opacity"
                    values="0.8;1;0.8"
                    dur="4s"
                    repeatCount="indefinite"
                  />
                </circle>
                <text x="250" y="250" textAnchor="middle" className="node-text">
                  Children
                </text>

                {/* Teachers node with highlight */}
                <circle
                  id="teachers-node-highlight"
                  className="node-highlight"
                  cx="250"
                  cy="100"
                  r="48"
                >
                  <animate
                    attributeName="r"
                    values="46;50;47;50;46"
                    dur="6s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="stroke-opacity"
                    values="0.2;0.4;0.2"
                    dur="5s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle
                  id="teachers-node"
                  className="node"
                  cx="250"
                  cy="100"
                  r="45"
                  filter="url(#shadow)"
                >
                  <animate
                    attributeName="r"
                    values="43;47;45;47;43"
                    dur="6s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="stroke-opacity"
                    values="0.8;1;0.8"
                    dur="5s"
                    repeatCount="indefinite"
                  />
                </circle>
                <text x="250" y="100" textAnchor="middle" className="node-text">
                  Teachers
                </text>

                {/* Community node with highlight */}
                <circle
                  id="community-node-highlight"
                  className="node-highlight"
                  cx="100"
                  cy="200"
                  r="48"
                >
                  <animate
                    attributeName="r"
                    values="46;50;47;50;46"
                    dur="6s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="stroke-opacity"
                    values="0.2;0.4;0.2"
                    dur="5s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle
                  id="community-node"
                  className="node"
                  cx="100"
                  cy="200"
                  r="45"
                  filter="url(#shadow)"
                >
                  <animate
                    attributeName="r"
                    values="43;47;45;47;43"
                    dur="6s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="stroke-opacity"
                    values="0.8;1;0.8"
                    dur="5s"
                    repeatCount="indefinite"
                  />
                </circle>
                <text
                  x="100"
                  y="200"
                  textAnchor="middle"
                  className="small-text"
                >
                  Community
                </text>

                {/* Advisor node with highlight */}
                <circle
                  id="advisor-node-highlight"
                  className="node-highlight"
                  cx="400"
                  cy="200"
                  r="48"
                >
                  <animate
                    attributeName="r"
                    values="46;50;47;50;46"
                    dur="6s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="stroke-opacity"
                    values="0.2;0.4;0.2"
                    dur="5s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle
                  id="advisor-node"
                  className="node"
                  cx="400"
                  cy="200"
                  r="45"
                  filter="url(#shadow)"
                >
                  <animate
                    attributeName="r"
                    values="43;47;45;47;43"
                    dur="6s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="stroke-opacity"
                    values="0.8;1;0.8"
                    dur="5s"
                    repeatCount="indefinite"
                  />
                </circle>
                <text x="400" y="200" textAnchor="middle" className="node-text">
                  Advisor
                </text>

                {/* Health node with highlight */}
                <circle
                  id="health-node-highlight"
                  className="node-highlight"
                  cx="170"
                  cy="400"
                  r="48"
                >
                  <animate
                    attributeName="r"
                    values="46;50;47;50;46"
                    dur="6s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="stroke-opacity"
                    values="0.2;0.4;0.2"
                    dur="5s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle
                  id="health-node"
                  className="node"
                  cx="170"
                  cy="400"
                  r="45"
                  filter="url(#shadow)"
                >
                  <animate
                    attributeName="r"
                    values="43;47;45;47;43"
                    dur="6s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="stroke-opacity"
                    values="0.8;1;0.8"
                    dur="5s"
                    repeatCount="indefinite"
                  />
                </circle>
                <text x="170" y="400" textAnchor="middle" className="node-text">
                  Health
                </text>

                {/* Counselor node with highlight */}
                <circle
                  id="counselor-node-highlight"
                  className="node-highlight"
                  cx="330"
                  cy="400"
                  r="48"
                >
                  <animate
                    attributeName="r"
                    values="46;50;47;50;46"
                    dur="6s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="stroke-opacity"
                    values="0.2;0.4;0.2"
                    dur="5s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle
                  id="counselor-node"
                  className="node"
                  cx="330"
                  cy="400"
                  r="45"
                  filter="url(#shadow)"
                >
                  <animate
                    attributeName="r"
                    values="43;47;45;47;43"
                    dur="6s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="stroke-opacity"
                    values="0.8;1;0.8"
                    dur="5s"
                    repeatCount="indefinite"
                  />
                </circle>
                <text
                  x="330"
                  y="400"
                  textAnchor="middle"
                  className="small-text"
                >
                  Counselor
                </text>
              </svg>
            </motion.div>
          </motion.div>

          {/* Right column - Text with improved styling */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="flex flex-col justify-center"
          >
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl"
              style={{
                background: "linear-gradient(to bottom, #fff, #f8faff)",
                boxShadow:
                  "0 15px 30px rgba(11, 43, 74, 0.08), 0 5px 15px rgba(11, 43, 74, 0.04)",
                border: "1px solid rgba(255,255,255,0.8)",
                borderRadius: "24px",
              }}
            >
              <div className="relative">
                {/* Replace the icon with a clean circular one that matches the screenshot */}
                <div className="flex items-center mb-6 sm:mb-8">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-blue-100/70 flex items-center justify-center mr-3 sm:mr-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-6 h-6 sm:w-8 sm:h-8 text-[#0B2B4A]"
                    >
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </div>
                  <h3 className="text-[#0B2B4A] text-xl sm:text-2xl font-bold">
                    Collaborative Network
                  </h3>
                </div>

                {/* Remove the rotating icon that was previously here */}
              </div>

              <div className="space-y-4 sm:space-y-6">
                <motion.div
                  variants={itemVariants}
                  whileHover={{ x: 5 }}
                  className="group hover:bg-blue-50/30 p-1 rounded-lg transition-all duration-300"
                >
                  <div className="bg-gradient-to-r from-[#FF7846] to-transparent p-[1px] rounded-lg overflow-hidden">
                    <div className="bg-white p-3 sm:p-4 rounded-lg">
                      <p className="text-gray-800 text-base sm:text-lg leading-relaxed">
                        A child is connected to 5 different institutions to
                        bring about a global development. Teachers focus on
                        curriculum and daily activities providing feedback to
                        counselors and advisors.
                      </p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  whileHover={{ x: 5 }}
                  className="group hover:bg-blue-50/30 p-1 rounded-lg transition-all duration-300"
                >
                  <div className="bg-gradient-to-r from-[#0B2B4A] to-transparent p-[1px] rounded-lg overflow-hidden">
                    <div className="bg-white p-3 sm:p-4 rounded-lg">
                      <p className="text-gray-800 text-base sm:text-lg leading-relaxed">
                        A counselor helps the child to better understand his/her
                        challenges and communicates with the advisor to develop
                        a better link between a child and the community.
                      </p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  whileHover={{ x: 5 }}
                  className="group hover:bg-blue-50/30 p-1 rounded-lg transition-all duration-300"
                >
                  <div className="bg-gradient-to-r from-[#FF7846] to-transparent p-[1px] rounded-lg overflow-hidden">
                    <div className="bg-white p-3 sm:p-4 rounded-lg">
                      <p className="text-gray-800 text-base sm:text-lg leading-relaxed">
                        At the same time, a pediatrician/nutritionist provides
                        specific guidelines to the advisor and families for
                        healthy nourishment of that child.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MethodologySection;
