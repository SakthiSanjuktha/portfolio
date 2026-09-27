import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaReact,
  FaLaptopCode,
  FaChartLine,
  FaProjectDiagram,
} from "react-icons/fa";

/* 🔹 Project Images */
import portfolioImg from "../assets/portfolio.png";
import cabImg from "../assets/project1.png";
import trafficImg from "../assets/project2.png";
import fareImg from "../assets/project3.png";
import timeswapImg from "../assets/project4.png";
import pimage from "../assets/pimage.png";

/* ======================
   TECH → PROJECT DATA
====================== */
const techMap = [
  {
    tech: "React",
    icon: <FaReact />,
    projects: [
      {
        name: "Personal Portfolio Website",
        image: portfolioImg,
        desc: "A modern, animated personal portfolio built with React and Framer Motion. Includes interactive sections for education, certifications, projects, and skills with smooth UI transitions.",
        link: "https://github.com/SakthiSanjuktha/portfolio",
      },
    ],
  },
  {
    tech: "Full Stack Projects",
    icon: <FaLaptopCode />,
    projects: [
      {
        name: "Cab Management System",
        image: cabImg,
        desc: "A role-based corporate cab booking system with employee ride requests, admin approvals, driver allocation, and complete ride history management.",
        link: "https://github.com/SakthiSanjuktha/Cab-Management-System-for-Corporate-Transportation",
      },
      {
        name: "TimeSwap Platform",
        image: timeswapImg,
        desc: "An agile-based microtask bartering platform where users exchange skills instead of money. Built with authentication, task posting, and credit-based exchanges.",
        link: "https://github.com/SakthiSanjuktha/TimeSwap-Agile_based_Microtask_Bartering_System",
      },
      {
  name: "POULTRIX",
  image: pimage,
  desc: "An IoT-driven wearable solution engineered for precision livestock farming to continuously track individual poultry health, reduce flock mortality, and prevent epidemic outbreaks.",
  link: "https://github.com/SakthiSanjuktha/poultry_health_management",
},
    ],
  },
  {
    tech: "Spark & Scala",
    icon: <FaChartLine />,
    projects: [
      {
        name: "Ride Fare Estimator",
        image: fareImg,
        desc: "A big data machine learning system that predicts ride fares at scale using Apache Spark MLlib and distributed data processing techniques.",
        link: "https://github.com/SakthiSanjuktha/Ride_Fare_Estimator",
      },
    ],
  },
  {
    tech: "IBM Cognos",
    icon: <FaChartLine />,
    projects: [
      {
        name: "Traffic Insights Dashboard",
        image: trafficImg,
        desc: "An interactive analytics dashboard developed using IBM Cognos to visualize traffic patterns, congestion trends, and decision-making insights.",
        link: "https://github.com/SakthiSanjuktha/Traffic_Insights",
      },
    ],
  },
];

/* ======================
   COMPONENT
====================== */
export default function TechProjectMap() {
  const [activeTech, setActiveTech] = useState(techMap[0]);

  return (
   <section className="relative bg-neutral-950 px-8 py-28 text-white overflow-hidden">
{/* ================= FLOATING BACKGROUND ICONS ================= */}

<motion.div
  className="absolute top-16 left-20 text-accent text-7xl opacity-30"
  animate={{ y: [0, -30, 0], rotate: [0, 10, 0] }}
  transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
>
  <FaReact />
</motion.div>

<motion.div
  className="absolute top-1/3 right-24 text-secondary text-8xl opacity-25"
  animate={{ y: [0, 40, 0], x: [0, -20, 0] }}
  transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
>
  <FaLaptopCode />
</motion.div>

<motion.div
  className="absolute bottom-28 left-24 text-accent text-9xl opacity-20"
  animate={{ y: [0, -35, 0], scale: [1, 1.1, 1] }}
  transition={{ duration: 26, repeat: Infinity }}
>
  <FaChartLine />
</motion.div>

<motion.div
  className="absolute bottom-20 right-32 text-secondary text-7xl opacity-25"
  animate={{ rotate: [0, -15, 0], y: [0, 25, 0] }}
  transition={{ duration: 20, repeat: Infinity }}
>
  <FaProjectDiagram />
</motion.div>
      {/* TITLE */}
      <div className="text-center mb-20">
        <h2 className="text-4xl font-extrabold">
          Tech <span className="text-accent">→</span> Projects
        </h2>
        <p className="text-gray-400 mt-3">
          Technologies mapped to real-world applications
        </p>
      </div>

      {/* TECH SELECTOR */}
      <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-6 mb-20">
        {techMap.map((item) => (
          <motion.button
            key={item.tech}
            onClick={() => setActiveTech(item)}
            whileHover={{ scale: 1.08 }}
            className={`flex items-center gap-3 px-6 py-4 rounded-xl border
              ${
                activeTech.tech === item.tech
                  ? "border-accent shadow-[0_0_30px_rgba(20,184,166,0.6)]"
                  : "border-neutral-800"
              }
              bg-bg transition`}
          >
            <span className="text-2xl text-accent">{item.icon}</span>
            <span className="font-semibold">{item.tech}</span>
          </motion.button>
        ))}
      </div>

      {/* PROJECT OUTPUT */}
      <div className="max-w-5xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTech.tech}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
            className="space-y-10"
          >
            {activeTech.projects.map((project, i) => (
              <motion.a
                key={i}
                href={project.link}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.02 }}
                className="grid md:grid-cols-2 gap-6 bg-card border border-neutral-800
                           rounded-2xl p-6 hover:border-accent transition
                           shadow-[0_0_25px_rgba(20,184,166,0.25)]"
              >
                {/* IMAGE */}
               <div className="w-full h-48 bg-neutral-900 rounded-xl overflow-hidden flex items-center justify-center">
  <img
    src={project.image}
    alt={project.name}
    className="max-w-full max-h-full object-contain"
  />
</div>
                {/* CONTENT */}
                <div>
                  <h3 className="text-2xl font-bold flex items-center gap-3 mb-3">
                    <FaProjectDiagram className="text-accent" />
                    {project.name}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {project.desc}
                  </p>
                  <p className="text-accent text-sm mt-4">
                    View Project →
                  </p>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}