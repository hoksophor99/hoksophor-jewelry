import React from 'react'
import { motion } from "framer-motion";
import {testimonials} from '../../data/Project'


    const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
    };

const Feedback = () => {
  return (
    <section className="bg-white py-20 px-6">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">
    {/* Left Content */}
    <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    >
    <p className="text-sm text-gray-500 mb-3">Client Feedback</p>
    <h2 className="text-3xl font-semibold text-gray-900 leading-snug mb-4">
    What They Say After <br /> Using Our Product
    </h2>
    <p className="text-gray-600 mb-8 max-w-sm">
    Many of our members have started their early careers with us.
    </p>
    <div className="flex gap-4">
    <button className="px-6 py-3 bg-[#5c4632] text-white rounded-tr-[15px] rounded-bl-[15px] shadow hover:opacity-90 transition">
    Join Now!
    </button>
    <button className="px-6 py-3 border border-gray-300 rounded-br-[15px] rounded-tl-[15px]  text-black hover:text-white hover:bg-black transition">
    View All
    </button>
    </div>
    </motion.div>


    {/* Testimonials Grid */}
    <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-12">
    {testimonials.map((t, i) => (
    <motion.div
    key={i}
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: i * 0.1 }}
    className="flex flex-col items-center text-center"
    >
    <img
    src={t.avatar}
    alt={t.name}
    className="w-16 h-16 rounded-full mb-4"
    />
    <h4 className="font-medium text-gray-900 mb-2">{t.name}</h4>
    <p className="text-gray-600 text-sm mb-4">{t.text}</p>
    <div className="flex gap-1">
    {Array.from({ length: t.rating }).map((_, idx) => (
    <span key={idx} className="text-orange-400">★</span>
    ))}
    </div>
    </motion.div>
    ))}
    </div>
    </div>
    </section>
  )
}

export default Feedback
