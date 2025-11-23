import { motion, useMotionValue, useSpring, useMotionTemplate, AnimatePresence } from "framer-motion";
import { useEffect, useRef } from "react";

export default function Hero() {
  const containerRef = useRef(null);

  // Cursor position as percentages (0-100)
  const x = useMotionValue(50);
  const y = useMotionValue(50);

  // Smooth spring motion
  const sx = useSpring(x, { stiffness: 120, damping: 25 });
  const sy = useSpring(y, { stiffness: 120, damping: 25 });

  // Spotlight gradient following cursor
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${sx}% ${sy}%, rgba(99,102,241,0.35), rgba(14,165,233,0.35), rgba(30,41,59,0) 70%)`;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handlePoint = (clientX, clientY) => {
      const rect = el.getBoundingClientRect();
      const px = ((clientX - rect.left) / rect.width) * 100;
      const py = ((clientY - rect.top) / rect.height) * 100;
      x.set(Math.max(0, Math.min(100, px)));
      y.set(Math.max(0, Math.min(100, py)));
    };

    const onMouseMove = (e) => handlePoint(e.clientX, e.clientY);
    const onTouchMove = (e) => {
      const t = e.touches[0];
      if (t) handlePoint(t.clientX, t.clientY);
    };

    el.addEventListener("mousemove", onMouseMove);
    el.addEventListener("touchmove", onTouchMove, { passive: true });
    return () => {
      el.removeEventListener("mousemove", onMouseMove);
      el.removeEventListener("touchmove", onTouchMove);
    };
  }, [x, y]);

  return (
    <section
      ref={containerRef}
      className="relative isolate flex h-screen w-full items-center justify-center overflow-hidden bg-gray-950 text-white"
      aria-label="Hero"
    >
      {/* Animated rotating conic gradient background */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-[20%] opacity-30 blur-3xl"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
      >
        <div className="absolute inset-0 rounded-full bg-[conic-gradient(at_50%_50%,#0ea5e9_0deg,#6366f1_120deg,#22d3ee_240deg,#0ea5e9_360deg)]" />
      </motion.div>

      {/* Cursor-reactive spotlight */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: spotlight }}
      />

      {/* Floating particles */}
      <AnimatePresence>
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.span
            key={i}
            className="pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-white/50"
            initial={{ opacity: 0, x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight }}
            animate={{
              opacity: [0, 1, 0],
              y: ["0%", "-120%"],
              x: `+=${Math.random() * 100 - 50}`,
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 5,
            }}
          />
        ))}
      </AnimatePresence>

      {/* Content */}
      <motion.div
        className="relative z-10 mx-auto max-w-3xl px-6 text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <motion.h1
          className="text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          Building the Future of Tech
        </motion.h1>
        <motion.p
          className="mt-4 text-base text-gray-300 sm:mt-6 sm:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          I craft modern, performant, and visually engaging digital experiences
          with creativity and precision.
        </motion.p>

        <motion.div
          className="mt-9 flex items-center justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="group relative inline-flex items-center justify-center rounded-2xl bg-indigo-500 px-6 py-3 text-lg font-semibold text-white shadow-lg ring-1 ring-inset ring-white/10 transition-colors hover:bg-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
          >
            Get in Touch
            <span className="ml-2 inline-block translate-x-0 transition-transform group-hover:translate-x-0.5">→</span>
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Background blob for depth */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[140vmax] w-[140vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-indigo-500/20 via-cyan-400/10 to-transparent blur-3xl" />
    </section>
  );
}

