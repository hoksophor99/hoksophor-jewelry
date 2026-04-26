import React from 'react'
import { motion } from "framer-motion";
import Hero_img from '../../assets/images/Hero_img.png'
import { Link } from "react-router-dom";


const Hero = () => {
  return (
 <section className="w-full bg-linear-to-r from-[#FAF7F0] to-[#D5C6AD] flex flex-col md:flex-row items-center justify-between px-6 md:px-20 overflow-hidden mt-18">
    {/* Left Text Section */}
    <motion.div
    initial={{ opacity: 0, x: -50 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 1 }}
    className="max-w-xl z-10 text-center md:text-left"
    >
    <h1 className="text-5xl md:text-6xl font-semibold tracking-wide bg-linear-to-r from-[#D5C6AD] to-[#666666] 
             bg-clip-text text-transparent">
    L u m i n a
    </h1>
    <h2 className="text-5xl md:text-6xl font-semibold tracking-wide mt-2">
    Royale
    </h2>
    <h2 className="text-5xl md:text-6xl font-semibold tracking-wide mb-6">
    Collection
    </h2>


    <p className="text-[#544b44] leading-relaxed mb-6">
    A celebration of luminous beauty. The Lumina Royale Collection showcases intricately cut
    crystals that dance with the light, paired with a modern silhouette that elevates every
    moment. A statement of refined luxury and effortless poise.
    </p>


    <Link to='/stores' className="px-6 py-3 border border-black rounded-tr-[15px] rounded-bl-[15px] hover:bg-black hover:text-white transition-all duration-300 text-sm tracking-wide">
    SHOP COLLECTION
    </Link>
    </motion.div>


    {/* Right Image Section */}
    <motion.div
    initial={{ opacity: 0, x: 50 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 1 }}
    className="relative mt-10 md:mt-0"
    >
    <img
    src={Hero_img}
    alt="Lumina Model"
    className="w-[320px] md:w-[800px] lg:w-[900px]"
    />
    </motion.div>
 </section>
  )
}

export default Hero
