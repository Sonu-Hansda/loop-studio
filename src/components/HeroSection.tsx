import React from 'react';
import { motion } from 'framer-motion';

const HeroSection: React.FC = () => (
  <section className="relative min-h-screen flex items-center justify-center bg-neutral-900 overflow-hidden">

    {/* ==== STARFIELD ==== */}
    {[...Array(120)].map((_, i) => (
      <div
        key={`star-${i}`}
        className="absolute rounded-full bg-neutral-300"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          width: `${Math.random() * 1.5 + 0.5}px`,
          height: `${Math.random() * 1.5 + 0.5}px`,
          opacity: Math.random() * 0.5 + 0.2,
          animation: `twinkle ${3 + Math.random() * 4}s infinite alternate`
        }}
      />
    ))}

    {/* ==== FLOATING PARTICLES (Tech Accent) ==== */}
    {[...Array(6)].map((_, i) => (
      <motion.div
        key={`particle-${i}`}
        className="absolute w-1 h-1 bg-accent-400 rounded-full"
        style={{
          left: `${20 + Math.random() * 60}%`,
          top: `${20 + Math.random() * 60}%`
        }}
        animate={{
          y: [-10, 10, -10],
          opacity: [0.3, 1, 0.3],
          scale: [0.8, 1.2, 0.8]
        }}
        transition={{
          duration: 4 + Math.random() * 3,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: Math.random() * 2
        }}
      />
    ))}

    {/* ==== CONTENT ==== */}
    <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          <span className="text-accent-400">Transform</span>
          <br />
          <span className="text-white">Your Products</span>
          <br />
          <span className="text-accent-400">Into AI Models</span>
        </h1>

        <p className="text-xl md:text-2xl text-neutral-300 mb-10 max-w-3xl mx-auto">
          Upload any product image and watch our AI craft professional advertising
          visuals in seconds—no studio required.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-accent-600 text-white font-bold rounded-full text-lg shadow-xl hover:bg-accent-700 transition-colors"
          >
            Join Exclusive Waitlist
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 border-2 border-neutral-600 text-neutral-200 font-bold rounded-full text-lg hover:bg-neutral-800 transition-colors"
          >
            Watch Demo
          </motion.button>
        </div>
      </motion.div>
    </div>

    {/* ==== KEYFRAMES ==== */}
    <style>{`
      @keyframes twinkle {
        0%   { opacity: 0.3; }
        100% { opacity: 1; }
      }
    `}</style>
  </section>
);

export default HeroSection;