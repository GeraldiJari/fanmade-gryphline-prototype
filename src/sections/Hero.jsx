// src/sections/Hero.jsx
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center bg-black text-white overflow-hidden">
      {/* Background */}
      <video
        autoPlay
        loop
        muted
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      >
        <source src="/assets/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/90" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center max-w-3xl"
      >
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6">
          Welcome to Gryphline
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-8">
          Discover worlds, explore communities, and experience the future of gaming.
        </p>
        <button className="px-6 py-3 bg-white text-black rounded-full hover:bg-gray-200 transition">
          Explore Now
        </button>
      </motion.div>
    </section>
  );
}
