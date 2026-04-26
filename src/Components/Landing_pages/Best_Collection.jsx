import React from 'react'
import {collections} from '../../data/Project'
import { Link } from "react-router-dom";



const Best_Collection = () => {
  return (
    <section className="bg-[#f4efe6] py-16 px-6 md:px-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* LEFT TEXT SECTION */}
        <div className="flex flex-col justify-center items-center text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-3">
            Best Collection
          </h2>

          <p className="text-gray-700 max-w-md mx-auto md:mx-0 leading-relaxed">
            Our Best Jewelry Collection redefines simplicity with a touch of
            luxury. Sleek lines, polished finishes, and contemporary silhouettes
            make each piece effortlessly wearable.
          </p>
          <Link 
          to='/stores'
          className="mt-10 border w-40 rounded-tr-[15px] rounded-bl-[15px] border-gray-800 px-6 py-2 text-sm hover:bg-gray-800 hover:text-white transition-all duration-300">
            SHOP NOW
          </Link>
        </div>

        {/* RIGHT COLLECTION CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {collections.map((item) => (
            <div
              key={item.id}
              className="group text-center"
            >
              {/* IMAGE */}
              <div className="overflow-hidden rounded-xl shadow-md">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* TITLE */}
              <h3 className="mt-4 text-lg font-medium text-gray-800">
                {item.title}
              </h3>

              {/* BUTTON */}
              <Link 
              to='/stores'
              className="mt-3 rounded-tr-[15px] rounded-bl-[15px] bg-white px-5 py-2 text-xs hover:bg-gray-800 hover:text-white transition-all duration-300">
                {item.btnText}
              </Link>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Best_Collection
