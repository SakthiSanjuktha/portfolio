import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaBookOpen,
  FaCertificate,
  FaLaptopCode,
  FaDatabase,
  FaChartLine,
} from "react-icons/fa";
import { MdSchool } from "react-icons/md";
import { HiOutlineAcademicCap } from "react-icons/hi";
import { BsBraces } from "react-icons/bs";
import { GiBrain } from "react-icons/gi";

const education = [
  {
    title: "B.Tech – Artificial Intelligence & Data Science",
    institute: "M. Kumarasamy College of Engineering",
    period: "2023 – 2027",
    score: "CGPA: 8.4",
    icon: <GiBrain />,
  },
  {
    title: "Higher Secondary Certificate (HSC)",
    institute: "Mahabharathi International School",
    period: "2022 – 2023",
    score: "83.2%",
    icon: <FaBookOpen />,
  },
  {
    title: "Secondary School Leaving Certificate (SSLC)",
    institute: "Mahabharathi International School",
    period: "2020 – 2021",
    score: "98%",
    icon: <MdSchool />,
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative bg-bg px-8 py-32 overflow-hidden"
    >
      {/* ================= FLOATING BACKGROUND ICONS ================= */}

      {/* BIG ICONS */}
      <motion.div
        className="absolute top-10 left-10 text-accent text-8xl opacity-40 drop-shadow-[0_0_20px_rgba(20,184,166,0.6)]"
        animate={{ y: [0, -40, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 14, repeat: Infinity }}
      >
        <FaGraduationCap />
      </motion.div>

      <motion.div
        className="absolute top-1/4 right-12 text-secondary text-8xl opacity-40 drop-shadow-[0_0_20px_rgba(30,58,138,0.6)]"
        animate={{ y: [0, 35, 0], x: [0, -25, 0] }}
        transition={{ duration: 16, repeat: Infinity }}
      >
        <GiBrain />
      </motion.div>

      <motion.div
        className="absolute bottom-32 left-24 text-accent text-9xl opacity-35"
        animate={{ y: [0, -30, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 18, repeat: Infinity }}
      >
        <MdSchool />
      </motion.div>

      <motion.div
        className="absolute bottom-20 right-28 text-secondary text-9xl opacity-35"
        animate={{ y: [0, 40, 0], rotate: [0, -12, 0] }}
        transition={{ duration: 20, repeat: Infinity }}
      >
        <HiOutlineAcademicCap />
      </motion.div>

      {/* MEDIUM ICONS */}
      <motion.div
        className="absolute top-1/2 left-1/4 text-accent text-6xl opacity-45"
        animate={{ x: [0, 35, 0], y: [0, -30, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
      >
        <FaCertificate />
      </motion.div>

      <motion.div
        className="absolute top-1/3 left-2/3 text-secondary text-6xl opacity-45"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      >
        <FaBookOpen />
      </motion.div>

      {/* SMALL TECH ICONS */}
      <motion.div
        className="absolute top-16 right-1/3 text-accent text-4xl opacity-50"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
      >
        <BsBraces />
      </motion.div>

      <motion.div
        className="absolute bottom-1/2 right-10 text-secondary text-4xl opacity-50"
        animate={{ y: [0, -25, 0] }}
        transition={{ duration: 9, repeat: Infinity }}
      >
        <FaLaptopCode />
      </motion.div>

      <motion.div
        className="absolute bottom-1/3 left-10 text-accent text-4xl opacity-50"
        animate={{ x: [0, 25, 0] }}
        transition={{ duration: 11, repeat: Infinity }}
      >
        <FaDatabase />
      </motion.div>

      <motion.div
        className="absolute top-2/3 right-1/2 text-secondary text-4xl opacity-50"
        animate={{ y: [0, 25, 0] }}
        transition={{ duration: 13, repeat: Infinity }}
      >
        <FaChartLine />
      </motion.div>

      {/* ================= TITLE ================= */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center mb-24"
      >
        <h2 className="font-heading text-5xl md:text-6xl font-extrabold text-white flex justify-center items-center gap-3">
          Education
          <span className="text-accent flex items-center gap-2">
            Journey <FaGraduationCap />
          </span>
        </h2>

        <motion.div
          className="mx-auto mt-4 h-[3px] w-24 bg-accent rounded-full"
          animate={{ width: ["40px", "96px", "40px"] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </motion.div>

      {/* ================= TIMELINE ================= */}
      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="absolute left-4 top-0 h-full w-[2px] bg-neutral-700" />

        <div className="space-y-20">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="relative flex gap-10"
            >
              <div className="relative z-10">
                <div className="w-4 h-4 rounded-full bg-accent shadow-[0_0_20px_rgba(20,184,166,1)]" />
              </div>

              <div className="relative bg-card border border-neutral-800 rounded-xl p-6 w-full 
                transition-all hover:-translate-y-1
                shadow-[0_0_25px_rgba(20,184,166,0.25)]
                hover:shadow-[0_0_40px_rgba(20,184,166,0.6)]">
                <h3 className="text-white text-xl font-bold mb-1 flex items-center gap-3">
                  <span className="text-accent text-2xl">{edu.icon}</span>
                  {edu.title}
                </h3>
                <p className="text-gray-300 font-medium">
                  {edu.institute}
                </p>
                <p className="text-gray-400 text-sm mt-1">
                  {edu.period}
                </p>
                <p className="text-accent font-semibold mt-3">
                  {edu.score}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}