import React, { useState } from "react";
import { motion } from "framer-motion";

const BeforeAfterSlider: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);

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
                Transform Your Products
              </h2>
              <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                From simple product shots to professional advertising campaigns
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative max-w-4xl mx-auto"
            >
              {/* Before/After Slider */}
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl">
                {/* After image */}
                <div className="absolute inset-0">
                  <img
                    src="/After.jpg"
                    alt="Before - Original product"
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute top-4 left-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
                    Before
                  </div>
                </div>

                {/* Before image */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                >
                  <img
                    src="/Before.JPG"
                    alt="After - AI generated model"
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute top-4 right-4 bg-neutral-900 text-white px-3 py-1 rounded-full text-sm">
                    After
                  </div>
                </div>

                {/* Slider handle */}
                <div
                  className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-neutral-800"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 9l4-4 4 4m0 6l-4 4-4-4"
                      />
                    </svg>
                  </div>
                </div>

                {/* Interactive slider input */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliderPosition}
                  onChange={(e) => setSliderPosition(Number(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                />
              </div>

              {/* Feature Cards */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { label: "Original Product", value: "Simple photo" },
                  { label: "AI Enhancement", value: "Professional model" },
                  { label: "Time Saved", value: "95% faster" },
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2 }}
                    viewport={{ once: true }}
                    className="text-center p-6 bg-white rounded-xl shadow-md"
                  >
                    <div className="text-2xl font-bold text-neutral-900 mb-1">
                      {item.value}
                    </div>
                    <div className="text-sm text-neutral-600">{item.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterSlider;
