import { useState, useEffect } from "react";
import { motion, AnimatePresence  } from "framer-motion";
import {slides} from '../../data/Project'


const Hero_stores = () => {
    const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-[550px] overflow-hidden mt-15">
        <AnimatePresence mode="wait">
        <motion.img
          key={slides[current].image}
          src={slides[current].image}
          alt="Hero Slide"
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1.2 }}
        />
      </AnimatePresence>


        {/* Overlay (soft luxury contrast) */}
        <div className="absolute inset-0 bg-black/20" />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
            {/* Title */}
            <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white font-light tracking-[0.4em] text-4xl sm:text-5xl md:text-6xl lg:text-7xl"
            >
            New
            </motion.h1>

            <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-white font-light tracking-[0.35em] text-4xl sm:text-5xl md:text-6xl lg:text-7xl mt-2"
            >
            Collection
            </motion.h1>

            {/* Subtitle */}
            <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-6 max-w-xl text-white/90 text-sm sm:text-base md:text-lg"
            >
            Discover our new collection—where modern elegance meets timeless shine.
            </motion.p>
        </div>
    </section>
  )
}

export default Hero_stores
