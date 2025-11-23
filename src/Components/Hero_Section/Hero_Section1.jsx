import React from 'react'
import { motion } from 'framer-motion'
// --- Hero Section with animated background and floating orbs ---

const Hero_Section1 = () => {
  return (
    <section className="relative top-15 overflow-hidden dark:bg-gray-100 dark:text-gray-800">
      {/* Animated background gradient */}
      <motion.div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background: "linear-gradient(135deg, #c084fc, #60a5fa, #34d399)",
          backgroundSize: "400% 400%",
        }}
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      {/* Floating blurred orbs */}
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl opacity-30"
          style={{
            width: `${150 + i * 40}px`,
            height: `${150 + i * 40}px`,
            background: i % 2 === 0 ? "#6366f1" : "#0ea5e9",
            top: `${20 * i}%`,
            left: `${15 * i}%`,
          }}
          animate={{
            y: [0, 60, 0],
            x: [0, -40, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 10 + i * 4, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <div className="container relative z-10 mx-auto flex flex-col justify-center p-6 sm:py-12 lg:flex-row lg:justify-between lg:py-24">
        {/* Text Content */}
        <motion.div
          className="flex flex-col justify-center p-6 text-center rounded-sm lg:max-w-md xl:max-w-lg lg:text-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl font-bold leading-none sm:text-6xl">
            Elevate your
            <span className="dark:text-violet-600"> business </span>
            with style
          </h1>
          <motion.p
            className="mt-6 mb-8 text-lg sm:mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            Modern design, smooth animations, and clean code to take your digital presence to the next level.
          </motion.p>

          <motion.div
            className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-center sm:space-y-0 sm:space-x-4 lg:justify-start"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
          >
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 text-lg font-semibold rounded bg-violet-600 text-gray-50 shadow-lg"
            >
              Get Started
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 text-lg font-semibold border rounded border-gray-800"
            >
              Learn More
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Image Content with floating animation */}
        <motion.div
          className="flex items-center justify-center p-6 mt-8 lg:mt-0 h-72 sm:h-80 lg:h-96 xl:h-112 2xl:h-128"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
            alt="Illustration"
            className="object-contain h-72 sm:h-80 lg:h-96 xl:h-112 2xl:h-128 drop-shadow-2xl"
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </section>
  )
}

export default Hero_Section1
