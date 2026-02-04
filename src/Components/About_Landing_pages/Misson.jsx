import React from 'react'
import { motion } from "framer-motion";
import {items} from '../../data/Project'



const Mission = () => {
  return (
    <section className="w-full py-16 flex flex-col items-center text-center px-4">
    {/* Title */}
    <motion.h2
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className="text-xl md:text-2xl tracking-widest text-gray-700 mb-10"
    >
    MISSION & VALUES
    </motion.h2>


    {/* Icons */}
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 md:gap-10">
    {items.map((item, index) => (
    <motion.div
    key={index}
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.4, delay: index * 0.1 }}
    viewport={{ once: true }}
    className="border border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center w-32 h-32 shadow-sm hover:shadow-md transition-shadow bg-white"
    >
    <div className="text-3xl mb-3">{item.icon}</div>
    <p className="text-xs text-gray-600 leading-tight">{item.title}</p>
    </motion.div>
    ))}
    </div>
    </section>
  )
}

export default Mission
