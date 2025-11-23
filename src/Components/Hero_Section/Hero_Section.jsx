import React from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'
// --- Hero Section 

const Hero_Section = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center text-center text-white">
      {/* Background video */}
      <video
        className="absolute inset-0 h-full w-full object-cover -z-10"
        src="src\assets\Videos\background.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 -z-10" />

      <motion.div
        className="px-4 max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6">
          Elevate Your Digital Presence
        </h1>
        <p className="text-lg sm:text-xl mb-8 text-gray-200">
          Clean design, smooth animations, and powerful web experiences.
        </p>

        <motion.a
          href="#"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block px-8 py-3 text-lg font-semibold rounded bg-violet-600 text-white shadow-lg mb-10"
        >
          Get in Touch
        </motion.a>

        {/* Social icons */}
        <motion.div
          className="flex justify-center space-x-6 text-2xl"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { staggerChildren: 0.2 },
            },
          }}
        >
          {[{
            href: "https://github.com",
            icon: <FaGithub />,
          },{
            href: "https://linkedin.com",
            icon: <FaLinkedin />,
          },{
            href: "https://twitter.com",
            icon: <FaTwitter />,
          }].map((item, idx) => (
            <motion.a
              key={idx}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-violet-400 transition-colors"
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            >
              {item.icon}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero_Section
