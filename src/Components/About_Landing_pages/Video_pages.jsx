import React from 'react'
import Video from '../../assets/images/Video_page.png'
import { motion } from "framer-motion";
import { BsPlay } from "react-icons/bs";

const Video_pages = () => {
  return (
    <section
        className="relative w-full min-h-screen flex items-center justify-center px-4 md:px-10 lg:px-20"
        style={{
            backgroundImage: `url(${Video})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
        }}
        >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative z-10 text-center max-w-2xl flex flex-col items-center"
      >
        {/* Play Button */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
        //   className="w-20 h-20 flex items-center justify-center bg-white rounded-full shadow-lg cursor-pointer hover:scale-110 transition"
        >
          <BsPlay className='w-40 h-40 text-white'/>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Video_pages
