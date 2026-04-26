import React from 'react'
import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";


const fadeUp = {
hidden: { opacity: 0, y: 24 },
visible: { opacity: 1, y: 0 },
};

const Footer = () => {
  return (
    <footer className="bg-[#5b4636] text-white px-6 py-20">
      <div className="max-w-5xl mx-auto text-center">
        
        {/* Navigation */}
        <motion.nav
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-8 text-sm tracking-wide mb-6"
        >
          <Link to="/" className="hover:opacity-80">Home</Link>
          <Link to="/about_us" className="hover:opacity-80">About</Link>
          <Link to="/stores" className="hover:opacity-80">Store</Link>
          <Link to="/contact" className="hover:opacity-80">Contact</Link>
        </motion.nav>

        {/* Social Icons */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex justify-center gap-6 mb-12"
        >
          <Facebook className="w-5 h-5 cursor-pointer hover:opacity-70" />
          <Twitter className="w-5 h-5 cursor-pointer hover:opacity-70" />
          <Instagram className="w-5 h-5 cursor-pointer hover:opacity-70" />
          <Youtube className="w-5 h-5 cursor-pointer hover:opacity-70" />
        </motion.div>

        {/* Newsletter */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <h3 className="text-2xl md:text-3xl font-serif max-w-2xl mx-auto leading-snug mb-8">
            Sign up for our newsletter to receive special offers, news, and events.
          </h3>

          <div className="max-w-md mx-auto flex items-center border-b border-white/40">
            <input
              type="email"
              placeholder="example@gmail.com"
              className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-white/50"
            />
            <button className="text-sm tracking-widest hover:opacity-80 transition">
              SIGN UP
            </button>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-white/20 mb-10" />

        {/* Brand */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-3xl tracking-[0.4em] font-light mb-6"
        >
          Lumina
        </motion.div>

        {/* Copyright */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-xs text-white/70 flex flex-wrap justify-center gap-4"
        >
          <span>© 2025 Uxper. All Rights Reserved</span>
          <span>•</span>
          <a href="#" className="hover:underline">Terms & conditions</a>
          <span>•</span>
          <a href="#" className="hover:underline">Privacy policy</a>
        </motion.div>

      </div>
    </footer>
  )
}

export default Footer
