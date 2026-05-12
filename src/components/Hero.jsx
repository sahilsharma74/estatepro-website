"use client";

import { motion } from "framer-motion";

export default function Hero({ children }) {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-20 pb-32">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=80')" }}
      >
        <div className="absolute inset-0 bg-gray-900/60 mix-blend-multiply" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto space-y-6 text-white mb-12"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif tracking-tight leading-tight mb-4">
            Find Your Perfect Home or <br className="hidden md:block"/> Sell with Confidence
          </h1>
          <p className="text-lg md:text-xl font-light text-gray-200 max-w-2xl mx-auto">
            Experience luxury real estate services tailored to your lifestyle.
          </p>
        </motion.div>

        {/* Search Component injected here */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full max-w-5xl"
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}
