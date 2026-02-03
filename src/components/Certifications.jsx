import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaIndustry,
  FaUniversity,
  FaShieldAlt,
  FaChartBar,
  FaTrophy,
  FaCertificate,
  FaArrowRight,
} from "react-icons/fa";

/* =======================
   DATA
======================= */
const certificateGroups = [
  {
    id: "nptel",
    title: "NPTEL",
    subtitle: "Industry & Security",
    icon: <FaUniversity />,
    glow: "from-emerald-500/40 to-teal-400/40",
    span: "col-span-1",
    items: [
      {
        name: "Introduction to Industry 4.0 & Industrial IoT",
        link: "https://drive.google.com/file/d/1AMs6XEHcGZJaU84jyjnLZxai8cnueGl8/view",
      },
      {
        name: "Ethical Hacking",
        link: "https://drive.google.com/file/d/1GAzIN0rFFwMQ0EJORcvu9lwiNvWHA2Dr/view",
      },
    ],
  },

  {
    id: "events",
    title: "EVENTS",
    subtitle: "Competitions & Research",
    icon: <FaTrophy />,
    glow: "from-pink-500/40 to-rose-400/40",
    span: "col-span-2",
    items: [
      {
        name: "IEEE Conference Presentation",
        link: "https://drive.google.com/file/d/1xHYMEdeTJlGG_DlwtUvIZMbeHN9Rq89C/view",
      },
      {
        name: "Flipkart Runway Season 5",
        link: "https://drive.google.com/file/d/1_B7ylymZMxr7dEIPPoT02PQr7obbD0Sx/view",
      },
      {
        name: "Naukri Campus Young Turks – Certificate of Merit",
        link: "https://drive.google.com/file/d/1cyH_Ik8INZUBLX5V3TRSn3k3kD1d3BWB/view",
      },
      {
        name: "TechTrek Contest",
        link: "https://drive.google.com/file/d/1x_g2YpTfK67M6s_huFYt-QQueCWb_f3s/view",
      },
    ],
  },

  {
    id: "ibm",
    title: "IBM",
    subtitle: "AI • Big Data • SPSS",
    icon: <FaIndustry />,
    glow: "from-blue-500/40 to-cyan-400/40",
    span: "col-span-2",
    items: [
      {
        name: "SQL and Relational Databases",
        link: "https://drive.google.com/file/d/1Ch-CFjHd04hhD96Ayt107Tl7mJHkmBkv/view",
      },
      {
        name: "Spark Fundamentals",
        link: "https://drive.google.com/file/d/1GQa2w17jJ_mpFO2v_IdN-nSlGmAkbRLr/view",
      },
      {
        name: "Scala",
        link: "https://drive.google.com/file/d/1MwR5vOV2lSIVixwFNRy_PRifDS0UWVoL/view",
      },
      {
        name: "Big Data Technologies: Spark & Scala Fundamentals",
        link: "https://drive.google.com/file/d/1Bs3XchsRpzxli-Ppz8EKX8-wcUCsVnfS/view",
      },
      {
        name: "Predictive Modelling with IBM SPSS Modeler",
        link: "https://drive.google.com/file/d/165354eyVa3cKNr9VGQtk3ucUD66q2hKg/view",
      },
    ],
  },

  {
    id: "data",
    title: "DATA",
    subtitle: "Analytics & Tools",
    icon: <FaChartBar />,
    glow: "from-yellow-500/40 to-orange-400/40",
    span: "col-span-1",
    items: [
      {
        name: "Introduction to Data Analysis using Excel – UpGrad",
        link: "https://drive.google.com/file/d/1Jf0gLODFXo41BXIXifXxSt91EenZnc_r/view",
      },
      {
        name: "Data Visualization – Kaggle",
        link: "https://drive.google.com/file/d/1jqV7vxnGmpu8rDP9kWkiAqNpiW2L00Hr/view",
      },
      {
        name: "Data Science Tools – Infosys Springboard",
        link: "https://drive.google.com/file/d/1_VyRWOrkDDErOKhdZkk1mWlgjNjmFYv0/view",
      },
      {
        name: "Career Skills in Data Analytics – LinkedIn Learning",
        link: "https://drive.google.com/file/d/1BiDW4YRI9vyUrUt0nkqldo9aKLfBVYMZ/view",
      },
    ],
  },

  /* ✅ NEW COURSES CLASSIFICATION (SAME UI) */
  {
    id: "courses",
    title: "COURSES",
    subtitle: "Development & Soft Skills",
    icon: <FaCertificate />,
    glow: "from-teal-500/40 to-cyan-400/40",
    span: "col-span-1",
    items: [
      {
        name: "Full Stack Development – NoviTech R&D",
        link: "https://drive.google.com/file/d/14caeRzAcgSl5vLdv5FzS1eE-4acmbgpp/view",
      },
      {
        name: "Communication Skills Enhancement Course",
        link: "https://drive.google.com/file/d/1AH1DZjocN3qFCSe9fbe3Kkgr_NKWbZWg/view",
      },
    ],
  },

  {
    id: "cisco",
    title: "CISCO",
    subtitle: "Security & Networking",
    icon: <FaShieldAlt />,
    glow: "from-purple-500/40 to-indigo-400/40",
    span: "col-span-2",
    items: [
      {
        name: "Introduction to Data Science",
        link: "https://drive.google.com/file/d/1Ne5DoOmkSKWhc8HDAa2Ob8EBSJH-lRY_/view",
      },
      {
        name: "Endpoint Security",
        link: "https://drive.google.com/file/d/1HCm5_J0FWmzBqDvtckMwBWd9wQVC9g8w/view",
      },
    ],
  },
];
/* =======================
   MAIN COMPONENT
======================= */
export default function CertificatesGrid() {
  const [active, setActive] = useState(null);

  return (
    <section className="relative bg-neutral-950 py-28 overflow-hidden">

      {/* SIDE FLOATING ICONS */}
      <SideFloatingIcons />

      {/* TITLE */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="relative z-10 text-center mb-20"
      >
        <h2 className="text-5xl font-extrabold text-white flex items-center justify-center gap-4">
          <FaCertificate className="text-teal-400 drop-shadow-[0_0_12px_#14b8a6]" />
          Certifications
        </h2>
        <p className="text-gray-400 mt-4">
          A focused view of my academic & industry learning
        </p>
      </motion.div>

      {/* GRID (NARROW & CENTERED) */}
      <div className="relative z-10 max-w-4xl mx-auto grid grid-cols-3 gap-8 auto-rows-[180px]">
        {certificateGroups.map((group, i) => (
          <motion.div
            key={group.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className={group.span}
          >
            <CertificateCard
              group={group}
              onClick={() => setActive(group)}
            />
          </motion.div>
        ))}
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-neutral-900 border border-neutral-700 rounded-3xl p-8 max-w-xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="text-teal-400">{active.icon}</span>
                {active.title}
              </h3>

              <div className="space-y-4">
                {active.items.map((cert, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center bg-neutral-800 rounded-xl p-4"
                  >
                    <span className="text-gray-200 text-sm flex items-center gap-2">
                      <FaCertificate className="text-teal-400" />
                      {cert.name}
                    </span>
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-teal-400 text-sm hover:underline"
                    >
                      View <FaArrowRight className="inline ml-1" />
                    </a>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* =======================
   CARD
======================= */
function CertificateCard({ group, onClick }) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      className="relative h-full cursor-pointer bg-neutral-900/70
                 border border-neutral-700 rounded-3xl p-6 shadow-xl"
    >
      <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${group.glow} blur-xl opacity-60`} />
      <div className="relative h-full flex flex-col justify-center">
        <div className="text-3xl text-white mb-3">{group.icon}</div>
        <h4 className="text-2xl font-bold text-white">{group.title}</h4>
        <p className="text-sm text-gray-400 mt-1">{group.subtitle}</p>
      </div>
    </motion.div>
  );
}

/* =======================
   SIDE FLOATING ICONS
======================= */
function SideFloatingIcons() {
  const icons = [FaUniversity, FaChartBar, FaIndustry, FaTrophy, FaCertificate];

  return (
    <>
      {/* LEFT */}
      <div className="absolute left-8 top-0 h-full w-24">
        {icons.map((Icon, i) => (
          <motion.div
            key={i}
            className="absolute text-white/15 text-4xl"
            style={{ top: `${i * 18 + 10}%` }}
            animate={{ y: [0, -20, 0] }}
            transition={{
              duration: 8 + i,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Icon />
          </motion.div>
        ))}
      </div>

      {/* RIGHT */}
      <div className="absolute right-8 top-0 h-full w-24">
        {icons.map((Icon, i) => (
          <motion.div
            key={i}
            className="absolute text-white/15 text-4xl"
            style={{ top: `${i * 18 + 15}%` }}
            animate={{ y: [0, 20, 0] }}
            transition={{
              duration: 9 + i,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Icon />
          </motion.div>
        ))}
      </div>
    </>
  );
}