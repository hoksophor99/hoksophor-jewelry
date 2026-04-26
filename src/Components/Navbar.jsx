import {useState} from 'react'
import { motion } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import { Link } from "react-router-dom";

const Navbar = () => {
    const [open, setOpen] = useState(false);
  return (
   <>
   <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full fixed top-0 left-0 bg-white shadow-sm z-50"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <h1 className="text-xl font-semibold tracking-widest text-[#4b3f33]">
          L u m i n a
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10 text-[#4b3f33] font-medium tracking-wide">
          <Link to="/" className="hover:text-black transition">HOME</Link>
          <Link to="/about_us" className="hover:text-black transition">ABOUT</Link>
          <Link to="/stores" className="hover:text-black transition">STORES</Link>
          <Link to="/contact" className="hover:text-black transition">CONTACT</Link>
        </div>

        {/* Booking Button */}
        <Link to='/booking' className="hidden md:block bg-[#4b3f33] text-white px-6 py-2 rounded-md hover:bg-black transition">
          Booking
        </Link>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-3xl text-[#4b3f33]"
        >
          {open ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="md:hidden bg-white px-6 pb-4 shadow"
        >
          <div className="flex flex-col gap-4 text-[#4b3f33] font-medium tracking-wide">
            <Link to="/" className="hover:text-black transition">HOME</Link>
            <Link to="/about_us" className="hover:text-black transition">ABOUT</Link>
            <Link to="/stores" className="hover:text-black transition">STORES</Link>
            <Link to="/contact" className="hover:text-black transition">CONTACT</Link>

            <Link to="/booking" className="bg-[#4b3f33] text-white px-4 py-2 rounded-md mt-2">
              Booking
            </Link>
          </div>
        </motion.div>
      )}
    </motion.nav>
   </>
    )
}

export default Navbar
