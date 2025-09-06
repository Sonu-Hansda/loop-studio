import React from "react";
import { motion } from "framer-motion";

const HeroSection: React.FC = () => (
  <section className="relative min-h-screen flex items-center justify-center bg-white overflow-hidden">
    {/* Outer White Card */}
    <div className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10">
        {/* Inner Gray Box */}
        <div className="bg-neutral-100 rounded-2xl p-10 md:p-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            {/* Small Badge */}
            <div className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lime-200 text-lime-800 text-sm font-medium">
              <span className="bg-lime-500 text-white px-2 py-0.5 rounded-full text-xs">
                New
              </span>
              September updates is here
            </div>

            {/* Heading */}
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight text-neutral-900">
              Transform Your <br /> Workflow With Flexi
            </h1>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-neutral-600 mb-10 max-w-2xl mx-auto">
              Streamline your processes and enhance productivity with our
              cutting-edge solution.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-neutral-900 text-white font-bold rounded-full text-lg shadow-md hover:bg-neutral-800 transition-colors"
              >
                Join Exclusive Waitlist
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 border-2 border-neutral-300 text-neutral-700 font-bold rounded-full text-lg hover:bg-neutral-200 transition-colors"
              >
                Watch Demo
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
