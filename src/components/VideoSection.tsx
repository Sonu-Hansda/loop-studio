import React from "react";
import { motion } from "framer-motion";

const VideoSection: React.FC = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Outer White Card */}
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10">
          {/* Inner Gray Box */}
          <div className="bg-neutral-100 rounded-2xl p-10 md:p-16">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
                See the Magic in Action
              </h2>
              <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                Watch how our AI transforms ordinary product images into
                extraordinary advertising content
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <div className="aspect-video bg-neutral-200">
                  <video
                    className="w-full h-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster="/api/placeholder/1920/1080"
                  >
                    <source src="/demo-video.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>

                  {/* Video overlay with play button */}
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-20 h-20 bg-white/70 backdrop-blur-sm rounded-full flex items-center justify-center border border-neutral-300"
                    >
                      <svg
                        className="w-8 h-8 text-neutral-900 ml-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                      </svg>
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* Floating cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="absolute -top-6 -left-6 bg-neutral-900 text-white px-4 py-2 rounded-lg shadow-xl"
              >
                <span className="text-sm font-bold">AI Powered</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 3, delay: 1.5 }}
                className="absolute -bottom-6 -right-6 bg-neutral-900 text-white px-4 py-2 rounded-lg shadow-xl"
              >
                <span className="text-sm font-bold">100% Automated</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
