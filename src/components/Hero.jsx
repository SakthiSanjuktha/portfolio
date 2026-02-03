import { useEffect, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { FaReact, FaPython, FaDatabase } from "react-icons/fa";
import { SiJavascript } from "react-icons/si";
import heroImg from "../assets/hero-illustration.svg";

const roles = [
  "AI & Data Science Student",
  "Web Developer",
];

export default function Hero() {
  // Role swap state
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2500); // smooth, professional timing
    return () => clearInterval(interval);
  }, []);

  // Parallax scroll
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 300], [0, -60]);
  const yImage = useTransform(scrollY, [0, 300], [0, 60]);
  const yIcons = useTransform(scrollY, [0, 300], [0, -40]);

  return (
    <section className="relative min-h-screen bg-bg overflow-hidden flex items-center px-8 md:px-20">

      {/* 🔲 Animated Grid Background */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #14b8a6 1px, transparent 1px), linear-gradient(to bottom, #14b8a6 1px, transparent 1px)",
          backgroundSize: "70px 70px",
          animation: "gridMove 40s linear infinite",
        }}
      />

      {/* 🌈 Soft Glow Orbs */}
      <motion.div
        className="absolute -top-40 -left-40 w-[450px] h-[450px] bg-secondary rounded-full blur-[140px] opacity-30"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-40 -right-40 w-[450px] h-[450px] bg-primary rounded-full blur-[140px] opacity-30"
        animate={{ x: [0, -60, 0], y: [0, -40, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* 🌐 Floating Tech Icons (near image) */}
      <motion.div
        className="absolute top-[35%] right-[46%] text-accent text-5xl"
        style={{ y: yIcons }}
        animate={{ y: [0, -18, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      >
        <FaReact />
      </motion.div>

      <motion.div
        className="absolute top-[50%] right-[48%] text-secondary text-4xl"
        style={{ y: yIcons }}
        animate={{ y: [0, 22, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
      >
        <SiJavascript />
      </motion.div>

      <motion.div
        className="absolute top-[65%] right-[46%] text-primary text-4xl"
        style={{ y: yIcons }}
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        <FaPython />
      </motion.div>

      <motion.div
        className="absolute top-[58%] right-[42%] text-accent text-3xl"
        style={{ y: yIcons }}
        animate={{ y: [0, 18, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      >
        <FaDatabase />
      </motion.div>

      {/* 🧠 HERO CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT TEXT */}
        <motion.div
          style={{ y: yText }}
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          {/* 🔁 ROLE SWAP */}
          <div className="h-6 overflow-hidden mb-4">
            <AnimatePresence mode="wait">
              <motion.p
                key={roles[index]}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
                className="font-heading text-accent uppercase tracking-[0.3em] text-sm drop-shadow-md"
              >
                {roles[index]}
              </motion.p>
            </AnimatePresence>
          </div>

          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
            Hi, I’m <br />
            <span className="text-accent drop-shadow-lg">
              Sakthi Sanjuktha
            </span>
          </h1>

          <p className="font-sans text-gray-200 text-lg leading-relaxed max-w-xl">
            I design and develop{" "}
            <span className="font-heading text-accent font-semibold">
              modern web applications
            </span>{" "}
            and{" "}
            <span className="font-heading text-[#5eead4] font-bold">
              data-driven systems
            </span>{" "}
            with a strong focus on UI/UX, performance, and real-world usability.
          </p>
        </motion.div>

        {/* RIGHT ILLUSTRATION */}
        <motion.img
          style={{ y: yImage }}
          src={heroImg}
          alt="Web and Data Illustration"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="w-full max-w-md mx-auto"
        />
      </div>
    </section>
  );
}
