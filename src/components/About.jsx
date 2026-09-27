import { motion } from "framer-motion";
import profileImg from "../assets/profile.jpeg";
import { FaBrain } from "react-icons/fa";
import { BsBraces } from "react-icons/bs";
import { MdAnalytics } from "react-icons/md";

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-neutral-950 px-8 py-32 overflow-hidden"
    >
      {/* ================= FLOATING BACKGROUND ICONS (IMAGE SIDE ONLY) ================= */}

      <motion.div
        className="absolute top-20 right-16 text-secondary text-7xl opacity-35"
        animate={{ y: [0, 40, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 18, repeat: Infinity }}
      >
        <BsBraces />
      </motion.div>

      <motion.div
        className="absolute bottom-32 right-28 text-accent text-8xl opacity-30"
        animate={{ y: [0, -30, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 20, repeat: Infinity }}
      >
        <MdAnalytics />
      </motion.div>

      {/* ================= GLOW BLOBS ================= */}

      <motion.div
        className="absolute top-[-30%] left-[-20%] w-[500px] h-[500px] bg-secondary rounded-full blur-[160px] opacity-20"
        animate={{ x: [0, 80, 0], y: [0, 60, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-[-30%] right-[-20%] w-[500px] h-[500px] bg-primary rounded-full blur-[160px] opacity-20"
        animate={{ x: [0, -80, 0], y: [0, -60, 0] }}
        transition={{ duration: 34, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* ================= SECTION TITLE ================= */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="relative z-10 text-center mb-20"
      >
        <h2 className="font-heading text-5xl md:text-6xl font-extrabold text-white flex justify-center items-center gap-3">
          About
          <span className="text-accent flex items-center gap-2">
            Me <FaBrain />
          </span>
        </h2>

        <motion.div
          className="mx-auto mt-4 h-[3px] w-24 bg-accent rounded-full"
          animate={{ width: ["40px", "96px", "40px"] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </motion.div>

      {/* ================= MAIN CONTENT ================= */}
      <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">

        {/* TEXT (CLEAN – NO ICONS) */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="text-center md:text-left"
        >
          <p className="font-sans text-gray-200 text-lg leading-relaxed">
            I am a{" "}
            <span className="text-accent font-semibold">
              B.Tech student in Artificial Intelligence & Data Science
            </span>{" "}
            with a strong passion for{" "}
            <span className="text-white font-semibold">
              Full Stack development
            </span>{" "}
            and{" "}
            <span className="text-white font-semibold">
              data analytics
            </span>.
            <br /><br />
            I enjoy building{" "}
            <span className="text-[#5eead4] font-bold">
              data-driven applications
            </span>{" "}
            that blend clean UI design with meaningful insights.
            <br /><br />
            I am a{" "}
            <span className="text-accent font-semibold">
              quick learner
            </span>, a{" "}
            <span className="text-accent font-semibold">
              collaborative team player
            </span>, and someone who constantly explores new technologies to solve real-world problems.
          </p>
{/* SKILL TAGS */}
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.3 }}
  className="mt-10 flex flex-wrap gap-4 justify-center md:justify-start"
>
  {[
  { name: "Data Science", icon: "📊" },
  { name: "Web Development", icon: "🌐" },
  { name: "Full Stack Development", icon: "💻" },
  { name: "Data Analytics", icon: "📈" },
  { name: "Database Management System", icon: "🗄️" },
  { name: "Machine Learning", icon: "🎨" },
  { name: "Artificial Intelligence", icon: "🧠" },
].map((skill, index) => (
    <motion.div
      key={index}
      whileHover={{ scale: 1.1 }}
      className="relative group"
    >
      {/* Gradient border */}
      <div className="absolute -inset-[1.5px] rounded-full 
                      bg-gradient-to-r from-accent via-secondary to-primary 
                      opacity-0 group-hover:opacity-100 
                      transition duration-300 blur-[1px]" />

      {/* Tag */}
      <span
        className="relative flex items-center gap-2 px-4 py-1.5 
                   text-sm rounded-full 
                   bg-neutral-950 
                   border border-neutral-800 
                   text-accent
                   cursor-default"
      >
        <span>{skill.icon}</span>
        {skill.name}
      </span>
    </motion.div>
  ))}
</motion.div>
        </motion.div>

        {/* IMAGE + ORBIT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center"
        >
          {/* Orbit ring */}
          <motion.div
            className="absolute w-80 h-80 rounded-full border border-accent/40"
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          />

          {/* Inner dotted ring */}
          <motion.div
            className="absolute w-64 h-64 rounded-full border border-dashed border-secondary/40"
            animate={{ rotate: -360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          />

          {/* Image */}
          <div className="relative z-10">
            <img
              src={profileImg}
              alt="Sakthi Sanjuktha"
              className="w-64 h-64 object-cover rounded-2xl border border-neutral-800 shadow-lg"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}