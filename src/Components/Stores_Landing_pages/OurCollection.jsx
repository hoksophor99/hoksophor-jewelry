import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { products } from "../../data/Project";




const categories = ["ALL", "Ring", "Bracelet", "Necklace", "Set"];
const ITEMS_PER_PAGE = 8;

const OurCollection = () => {
  const [active, setActive] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);

  const filtered =
    active === "ALL"
      ? products
      : products.filter((item) => item.category === active);

  // reset page when category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [active]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = filtered.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );
  return (
    <section className="py-20 px-4 md:px-10 lg:px-20 bg-white">
      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center text-3xl md:text-4xl font-serif text-[#4a3b2a]"
      >
        Our Collection
      </motion.h2>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-3 mt-8 mb-14">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-6 py-2 text-sm border rounded transition
              ${
                active === cat
                  ? "bg-[#4a3b2a] text-white"
                  : "border-gray-300 text-gray-600 hover:bg-gray-100"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>
    

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-14 px-6 md:px-16">
            {currentItems.map((product) => (
                <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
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
                    <span className="text-red-500 font-semibold">
                    {product.price}
                    </span>
                </div>
                </motion.div>
            ))}
        </div>
            {/* Pagination */}
{totalPages > 1 && (
  <div className="flex justify-center items-center gap-2 mt-16">
    <button
      onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
      disabled={currentPage === 1}
      className="px-4 py-2 border text-sm disabled:opacity-40"
    >
      Previous
    </button>

    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
      <button
        key={page}
        onClick={() => setCurrentPage(page)}
        className={`px-3 py-2 border text-sm
          ${
            currentPage === page
              ? "bg-black text-white"
              : "hover:bg-gray-100"
          }`}
      >
        {page}
      </button>
    ))}

    <button
      onClick={() =>
        setCurrentPage((p) => Math.min(p + 1, totalPages))
      }
      disabled={currentPage === totalPages}
      className="px-4 py-2 border text-sm disabled:opacity-40"
    >
      Next
    </button>
  </div>
)}

    </section>
  )
}

export default OurCollection
