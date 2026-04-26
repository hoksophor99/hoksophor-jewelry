import React from 'react'
import {products} from '../../data/Project'
import { Link } from "react-router-dom";



const Trending = () => {
  return (
    <section className="p-16">
      <h2 className="text-center text-3xl md:text-4xl font-semibold tracking-wide mb-12">
        Trending Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-15 px-6 md:px-16">
        {products.map((product) => (
          <Link
          to='/store_category'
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
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Trending
