import { motion } from "framer-motion";
import { useRef } from "react";
import {
  FaReact,
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaDatabase,
  FaTools,
  FaChartLine,
  FaLaptopCode,
  FaJava,
} from "react-icons/fa";
import { SiJavascript, SiFirebase, SiNodedotjs } from "react-icons/si";
import { MdAnalytics } from "react-icons/md";
import { GiBrain } from "react-icons/gi";
import { BsBraces } from "react-icons/bs";

/* =======================
   RUNNING SKILLS
======================= */
const skills = [
  { icon: <FaReact />, name: "React" },
  { icon: <SiJavascript />, name: "JavaScript" },
  { icon: <FaJava />, name: "Java" },
  { icon: <FaPython />, name: "Python" },
  { icon: <FaHtml5 />, name: "HTML" },
  { icon: <FaCss3Alt />, name: "CSS" },
  { icon: <FaDatabase />, name: "MySQL" },
  { icon: <SiFirebase />, name: "Firebase" },
  { icon: <SiNodedotjs />, name: "Node.js" },
  { icon: <MdAnalytics />, name: "Data Analytics" },
];

/* =======================
   TOOLS WITH LEVELS
======================= */
const tools = [
  { name: "IBM Cognos Analytics", level: 88 },
  { name: "IBM SPSS Modeler", level: 87 },
  { name: "IBM Watson AI", level: 86 },
  { name: "Microsoft Excel (Advanced)", level: 92 },
  { name: "Python Data Libraries (NumPy, Pandas)", level: 90 },
];

export default function Skills() {
const toolsRef = useRef(null);

const scrollLeft = () => {
  toolsRef.current.scrollBy({ left: -300, behavior: "smooth" });
};

const scrollRight = () => {
  toolsRef.current.scrollBy({ left: 300, behavior: "smooth" });
};
  return (
    <section
      id="skills"
      className="relative bg-bg px-8 py-32 overflow-hidden"
    >
      {/* ================= FLOATING BACKGROUND ICONS ================= */}

      <motion.div
        className="absolute top-10 left-10 text-accent text-8xl opacity-40"
        animate={{ y: [0, -35, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 14, repeat: Infinity }}
      >
        <GiBrain />
      </motion.div>

      <motion.div
        className="absolute top-1/4 right-16 text-secondary text-8xl opacity-40"
        animate={{ y: [0, 40, 0], x: [0, -25, 0] }}
        transition={{ duration: 16, repeat: Infinity }}
      >
        <FaLaptopCode />
      </motion.div>

      <motion.div
        className="absolute bottom-28 left-20 text-accent text-9xl opacity-35"
        animate={{ y: [0, -30, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 18, repeat: Infinity }}
      >
        <FaDatabase />
      </motion.div>

      <motion.div
        className="absolute bottom-24 right-24 text-secondary text-9xl opacity-35"
        animate={{ y: [0, 35, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 20, repeat: Infinity }}
      >
        <FaChartLine />
      </motion.div>

      <motion.div
        className="absolute top-1/2 left-1/3 text-accent text-6xl opacity-45"
        animate={{ x: [0, 30, 0], y: [0, -25, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
      >
        <FaTools />
      </motion.div>

      <motion.div
        className="absolute top-20 right-1/3 text-secondary text-5xl opacity-50"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
      >
        <BsBraces />
      </motion.div>

      {/* ================= SECTION TITLE ================= */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center mb-20"
      >
        <h2 className="font-heading text-5xl md:text-6xl font-extrabold text-white flex justify-center items-center gap-3">
          My
          <span className="text-accent flex items-center gap-2">
            Skills <FaTools />
          </span>
        </h2>

        <motion.div
          className="mx-auto mt-4 h-[3px] w-24 bg-accent rounded-full"
          animate={{ width: ["40px", "96px", "40px"] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </motion.div>

      {/* ================= RUNNING SKILLS STRIP ================= */}
      <div className="relative w-full overflow-hidden mb-28 group z-10">
        <motion.div
          className="flex gap-20 w-max group-hover:[animation-play-state:paused]"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 22,
            ease: "linear",
          }}
        >
          {[...skills, ...skills].map((skill, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center min-w-[140px]"
            >
              <div className="text-5xl text-accent mb-4">
                {skill.icon}
              </div>
              <p className="text-gray-200 font-semibold tracking-wide">
                {skill.name}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

     {/* ================= TOOLS SECTION (HORIZONTAL SLIDER) ================= */}
<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.9 }}
  className="relative z-10 max-w-6xl mx-auto"
>
  <h3 className="font-heading text-4xl font-bold text-white text-center mb-12 flex justify-center items-center gap-3">
    Tools & <span className="text-accent">Expertise</span>
    <FaChartLine className="text-accent" />
  </h3>

  {/* Arrows */}
  <div className="flex justify-between items-center mb-6 px-2">
    <button
      onClick={scrollLeft}
      className="text-accent text-3xl hover:scale-110 transition"
    >
      ←
    </button>
    <button
      onClick={scrollRight}
      className="text-accent text-3xl hover:scale-110 transition"
    >
      →
    </button>
  </div>

  {/* Slider */}
  <div
    ref={toolsRef}
    className="flex gap-8 overflow-x-auto scrollbar-hide px-2"
  >
    {tools.map((tool, index) => (
      <motion.div
        key={index}
        whileHover={{ y: -8, scale: 1.03 }}
        className="min-w-[260px] relative group rounded-2xl p-6
                   bg-white/5 backdrop-blur-lg
                   border border-white/10
                   shadow-lg"
      >
        {/* Glow */}
        <div className="absolute inset-0 rounded-2xl 
                        bg-gradient-to-r from-accent/20 to-secondary/20 
                        opacity-0 group-hover:opacity-100 blur-xl transition" />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center gap-6">
          {/* Circular meter */}
          <div className="relative w-24 h-24">
            <svg className="w-full h-full -rotate-90">
              <circle
                cx="48"
                cy="48"
                r="40"
                stroke="#1f2933"
                strokeWidth="8"
                fill="none"
              />
              <motion.circle
                cx="48"
                cy="48"
                r="40"
                stroke="url(#grad)"
                strokeWidth="8"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 40}
                strokeDashoffset={2 * Math.PI * 40}
                whileInView={{
                  strokeDashoffset:
                    2 * Math.PI * 40 * (1 - tool.level / 100),
                }}
                transition={{ duration: 1.4 }}
              />
              <defs>
                <linearGradient id="grad">
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>
            </svg>

            <span className="absolute inset-0 flex items-center justify-center 
                             text-lg font-bold text-accent">
              {tool.level}%
            </span>
          </div>

          <p className="text-gray-100 font-semibold text-center">
            {tool.name}
          </p>
        </div>
      </motion.div>
    ))}
  </div>
</motion.div>
    </section>
  );
}