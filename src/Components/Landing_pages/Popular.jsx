import React from 'react'
import { motion } from "framer-motion";
import {categories} from '../../data/Project'
import { Link } from "react-router-dom";

const MotionLink = motion(Link);

const Popular = () => {
  return (
    <section className="w-full py-20 bg-white">
      <h2 className="text-center text-3xl md:text-4xl font-semibold tracking-[0.3em] text-[#4b3f33] mb-16">
        Popular Categories
      </h2>

        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 px-6">
        {categories.map((item) => (
          <MotionLink
            to='/store_category'
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            className="text-center"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-32 h-32 md:w-40 lg:w-48 mx-auto object-contain transition duration-300"
            />

            <h3 className="text-xl font-semibold text-[#4b3f33] mt-6">
              {item.title}
            </h3>
            <p className="text-[#b58855] font-semibold underline mt-1">
              {item.price}
            </p>
          </MotionLink>
        ))}
      </div>
    </section>
  )
}

export default Popular
