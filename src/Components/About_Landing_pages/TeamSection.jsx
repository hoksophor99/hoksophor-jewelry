import React from 'react'
import { motion } from "framer-motion";
import {teamMembers } from '../../data/Project'



const TeamSection = () => {
  return (
    <section className="py-20 px-4 md:px-10 lg:px-20 bg-white">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-light tracking-wide text-[#503F32]">
          Team Members
        </h2>
        <p className="mt-4 text-sm md:text-base text-[#7D7A77]">
          Our team works with passion, precision, and purpose—bringing together
          creativity and craftsmanship to create jewelry that shines with
          meaning.
        </p>
      </motion.div>

      {/* Team Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {teamMembers.map((member, index) => (
         <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15, duration: 0.5 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center"
            >
            {/* Image wrapper */}
            <div className="relative w-48 h-48 mb-10">
                <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover rounded-sm hover:scale-105 transition duration-300"
                />

                {/* Name & Role badge */}
                <div className="absolute left-1/2 -bottom-5 -translate-x-1/2 bg-[#f5efe6] px-6 py-3 rounded-xl shadow-md">
                <h3 className="text-sm font-medium text-gray-800 whitespace-nowrap">
                    {member.name}
                </h3>
                <p className="text-xs text-gray-500">{member.role}</p>
                </div>
            </div>
            </motion.div>
        ))}
      </div>
    </section>
  )
}

export default TeamSection
