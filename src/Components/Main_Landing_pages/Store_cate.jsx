import React from 'react'
import { motion } from "framer-motion";
import Navbar from '../Navbar';
import Footer from '../Footer'
import {products} from '../../data/Project'
import Necklace from '../../assets/images/Necklace.png'


const Store_cate = () => {
  return (
    <>
   <Navbar/>
    <section className="py-20 px-4 md:px-10 lg:px-20 bg-white mt-15">
      <div className="max-w-4xl mx-auto text-center">
        
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="border border-gray-300 rounded-4xl p-10 md:p-16"
        >
          <img
            src={Necklace}
            alt="Moonlit Whisper Necklace"
            className="mx-auto max-h-80 md:max-h-[380px] object-contain"
          />
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-10 text-2xl md:text-3xl font-serif text-[#4a3b2a]"
        >
          Moonlit Whisper Necklace
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-6 text-gray-600 leading-relaxed text-sm md:text-base"
        >
          Experience timeless elegance with our exquisite Diamond Necklace,
          designed to illuminate every moment with unmatched brilliance.
          Expertly crafted by skilled artisans, this necklace features a
          meticulously hand-selected diamond that radiates exceptional sparkle
          and clarity. Set in high-polished precious metal, the design balances
          sophistication and simplicity — making it a perfect piece for both
          everyday luxury and special occasions.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-4 text-gray-600 leading-relaxed text-sm md:text-base"
        >
          Each diamond is chosen for its superior fire and luminosity, ensuring
          that every angle captures the light beautifully. The delicate chain
          adds a touch of refinement, allowing the diamond to remain the
          stunning centerpiece. Elegant, versatile, and gracefully designed
          for lasting beauty.
        </motion.p>
      </div>
    </section>

    <section className="p-16">
          <h2 className="text-center text-[#503F32] text-3xl md:text-4xl font-semibold tracking-wide mb-12">
            More Collection
          </h2>
            <p className="mt-4 text-sm text-center  text-[#7D7A77] ">
              Our team works with passion, precision, and purpose—bringing together
            </p>
            <p className=" text-sm text-center  text-[#7D7A77] ">
              creativity and craftsmanship to create jewelry that shines with
              meaning.
            </p>
    
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-15 px-6 md:px-45">
            {products.slice(0, 4).map((product) => (
              <div
                key={product.id}
                className="group cursor-pointer text-center relative"
              >
                {product.sale && (
                  <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                    10% Off
                  </span>
                )}
    
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-52 object-contain transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
    
                <h3 className="mt-4 text-sm md:text-base">{product.name}</h3>
    
                <div className="mt-2">
                  {product.oldPrice && (
                    <span className="text-gray-400 line-through mr-2">
                      {product.oldPrice}
                    </span>
                  )}
                  <span className="text-red-500 font-semibold">{product.price}</span>
                </div>
              </div>
            ))}
          </div>
    </section>
    <Footer/>
     </>
  )
}

export default Store_cate
