import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaRobot,
  FaTimes,
  FaPaperPlane,
  FaUser,
  FaGithub,
  FaLinkedin,
  FaFileDownload,
} from "react-icons/fa";

const quickQuestions = [
  "Who is Sakthi?",
  "What are her skills?",
  "Tell me about her projects",
  "What is POULTRIX?",
  "How can I contact her?",
];

const getBotResponse = (message) => {
  const text = message.toLowerCase().trim();

  /* =========================
     GREETINGS
  ========================= */
  if (
    text.match(
      /^(hi|hello|hey|hii|helo|good morning|good afternoon|good evening)$/
    )
  ) {
    return {
      text: "Hi! 👋 I'm Sakthi's AI portfolio assistant. I can tell you about her skills, projects, education, certifications, and more. What would you like to know?",
    };
  }

  /* =========================
     WHO IS SAKTHI
  ========================= */
  if (
    text.includes("who is sakthi") ||
    text.includes("about sakthi") ||
    text.includes("who are you") ||
    text.includes("introduce sakthi")
  ) {
    return {
      text: "Sakthi Sanjuktha is an Artificial Intelligence and Data Science undergraduate passionate about AI, Data Science, Full Stack Development, and building practical technology-driven solutions.",
    };
  }

  /* =========================
     EDUCATION
  ========================= */
  if (
    text.includes("education") ||
    text.includes("college") ||
    text.includes("degree") ||
    text.includes("study") ||
    text.includes("university")
  ) {
    return {
      text: "Sakthi is pursuing a B.Tech in Artificial Intelligence and Data Science at M. Kumarasamy College of Engineering, Karur.",
    };
  }

  /* =========================
     SKILLS
  ========================= */
  if (
    text.includes("skill") ||
    text.includes("technolog") ||
    text.includes("technical") ||
    text.includes("know")
  ) {
    return {
      text: "Sakthi's technical skills include Python, Java, JavaScript, React, HTML, CSS, Node.js, Firebase, MySQL, Data Analytics, Data Science, Artificial Intelligence, Full Stack Development, and Database Management Systems.",
    };
  }

  /* =========================
     FULL STACK
  ========================= */
  if (
    text.includes("full stack") ||
    text.includes("web development") ||
    text.includes("frontend") ||
    text.includes("backend")
  ) {
    return {
      text: "Sakthi is interested in Full Stack Development and works with technologies such as React, JavaScript, HTML, CSS, Node.js, Firebase, MySQL, and PHP.",
    };
  }

  /* =========================
     AI / DATA SCIENCE
  ========================= */
  if (
    text.includes("artificial intelligence") ||
    text.includes(" ai ") ||
    text === "ai" ||
    text.includes("data science") ||
    text.includes("machine learning") ||
    text.includes("data analytics")
  ) {
    return {
      text: "Sakthi is pursuing Artificial Intelligence and Data Science and enjoys working with data-driven applications, analytics, AI concepts, and practical technology solutions.",
    };
  }

  /* =========================
     PROJECTS GENERAL
  ========================= */
  if (
    text.includes("project") ||
    text.includes("projects") ||
    text.includes("built") ||
    text.includes("developed")
  ) {
    return {
      text: "Some of Sakthi's projects include POULTRIX, Cab Management System, TimeSwap Platform, Ride Fare Estimator, Traffic Insights Dashboard, and her Personal Portfolio Website. You can explore them in the Projects section.",
    };
  }

  /* =========================
     POULTRIX
  ========================= */
  if (
    text.includes("poultrix") ||
    text.includes("poultry") ||
    text.includes("poultry project")
  ) {
    return {
      text: "POULTRIX is a poultry health management platform designed to monitor and manage poultry health, track farm-related information, and support efficient decision-making through centralized digital management.",
      link: "https://github.com/SakthiSanjuktha/poultry_health_management",
      linkText: "View POULTRIX on GitHub →",
    };
  }

  /* =========================
     CAB MANAGEMENT
  ========================= */
  if (
    text.includes("cab") ||
    text.includes("cab management") ||
    text.includes("transportation")
  ) {
    return {
      text: "The Cab Management System is a role-based corporate cab booking system with employee ride requests, admin approvals, driver allocation, and ride history management.",
      link: "https://github.com/SakthiSanjuktha/Cab-Management-System-for-Corporate-Transportation",
      linkText: "View Cab Management System →",
    };
  }

  /* =========================
     TIMESWAP
  ========================= */
  if (
    text.includes("timeswap") ||
    text.includes("time swap") ||
    text.includes("microtask")
  ) {
    return {
      text: "TimeSwap is an agile-based microtask bartering platform where users exchange skills instead of money. It includes authentication, task posting, and credit-based exchanges.",
      link: "https://github.com/SakthiSanjuktha/TimeSwap-Agile_based_Microtask_Bartering_System",
      linkText: "View TimeSwap on GitHub →",
    };
  }

  /* =========================
     RIDE FARE
  ========================= */
  if (
    text.includes("ride fare") ||
    text.includes("fare estimator") ||
    text.includes("spark") ||
    text.includes("scala")
  ) {
    return {
      text: "Ride Fare Estimator is a big-data machine learning project that predicts ride fares using Apache Spark MLlib and distributed data processing techniques.",
      link: "https://github.com/SakthiSanjuktha/Ride_Fare_Estimator",
      linkText: "View Ride Fare Estimator →",
    };
  }

  /* =========================
     TRAFFIC INSIGHTS
  ========================= */
  if (
    text.includes("traffic") ||
    text.includes("cognos") ||
    text.includes("dashboard")
  ) {
    return {
      text: "Traffic Insights is an interactive analytics dashboard developed using IBM Cognos to visualize traffic patterns, congestion trends, and decision-making insights.",
      link: "https://github.com/SakthiSanjuktha/Traffic_Insights",
      linkText: "View Traffic Insights →",
    };
  }

  /* =========================
     PORTFOLIO
  ========================= */
  if (
    text.includes("portfolio") ||
    text.includes("website") ||
    text.includes("personal website")
  ) {
    return {
      text: "Sakthi's personal portfolio is a React-based website with animated sections showcasing her skills, education, certifications, projects, and contact information.",
      link: "https://github.com/SakthiSanjuktha/portfolio",
      linkText: "View Portfolio GitHub →",
    };
  }

  /* =========================
     CERTIFICATIONS
  ========================= */
  if (
    text.includes("certification") ||
    text.includes("certificate") ||
    text.includes("certified")
  ) {
    return {
      text: "Sakthi has completed certifications and learning experiences related to AI, Data Science, Analytics, and technology. You can view the available certifications in the Certifications section of this portfolio.",
    };
  }

  /* =========================
     EXPERIENCE / INTERNSHIP
  ========================= */
  if (
    text.includes("experience") ||
    text.includes("internship") ||
    text.includes("intern")
  ) {
    return {
      text: "Sakthi is building practical experience through academic projects, technical projects, certifications, and internship opportunities in areas related to AI, Data Science, and Full Stack Development.",
    };
  }

  /* =========================
     CAREER / JOB
  ========================= */
  if (
    text.includes("job") ||
    text.includes("career") ||
    text.includes("role") ||
    text.includes("opportunity") ||
    text.includes("hire") ||
    text.includes("hiring")
  ) {
    return {
      text: "Sakthi is interested in opportunities related to Full Stack Development, Data Science, and Artificial Intelligence where she can contribute to innovative and technology-driven projects.",
    };
  }

  /* =========================
     GITHUB
  ========================= */
  if (
    text.includes("github") ||
    text.includes("source code") ||
    text.includes("repositories")
  ) {
    return {
      text: "You can explore Sakthi's projects and source code on her GitHub profile.",
      link: "https://github.com/SakthiSanjuktha",
      linkText: "Visit GitHub →",
    };
  }

  /* =========================
     LINKEDIN
  ========================= */
  if (text.includes("linkedin") || text.includes("professional profile")) {
    return {
      text: "You can connect with Sakthi professionally through LinkedIn.",
      link: "https://www.linkedin.com/in/sakthi-sanjuktha",
      linkText: "Visit LinkedIn →",
    };
  }

  /* =========================
     RESUME
  ========================= */
  if (
    text.includes("resume") ||
    text.includes("cv") ||
    text.includes("download resume")
  ) {
    return {
      text: "You can download Sakthi's resume using the Resume button in the Contact section.",
      link: "/resume.pdf",
      linkText: "Download Resume →",
    };
  }

  /* =========================
     CONTACT
  ========================= */
  if (
    text.includes("contact") ||
    text.includes("email") ||
    text.includes("reach") ||
    text.includes("mail")
  ) {
    return {
      text: "You can contact Sakthi through the contact form on this portfolio or directly via email at sanjuktha36@gmail.com.",
    };
  }

  /* =========================
     LOCATION
  ========================= */
  if (
    text.includes("where") ||
    text.includes("location") ||
    text.includes("live") ||
    text.includes("from")
  ) {
    return {
      text: "Sakthi is based in Karur, Tamil Nadu, India.",
    };
  }

  /* =========================
     THANK YOU
  ========================= */
  if (
    text.includes("thank") ||
    text.includes("thanks") ||
    text.includes("great")
  ) {
    return {
      text: "You're welcome! 😊 Feel free to ask me anything else about Sakthi or her work.",
    };
  }

  /* =========================
     DEFAULT RESPONSE
  ========================= */
  return {
    text: "I'm not sure about that yet. 🤔 Try asking me about Sakthi's skills, projects, POULTRIX, education, certifications, GitHub, resume, or contact information.",
  };
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi! 👋 I'm Sakthi's portfolio assistant. Ask me anything about her skills, projects, education, or experience!",
    },
  ]);

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef(null);

  /* =========================
     AUTO SCROLL
  ========================= */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isTyping]);

  /* =========================
     SEND MESSAGE
  ========================= */
  const sendMessage = (message = input) => {
    const cleanMessage = message.trim();

    if (!cleanMessage || isTyping) return;

    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: cleanMessage,
      },
    ]);

    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const response = getBotResponse(cleanMessage);

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: response.text,
          link: response.link,
          linkText: response.linkText,
        },
      ]);

      setIsTyping(false);
    }, 800);
  };

  /* =========================
     ENTER KEY
  ========================= */
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* =========================
          FLOATING CHAT BUTTON
      ========================= */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 w-16 h-16
                       rounded-full bg-accent text-black
                       flex items-center justify-center
                       shadow-[0_0_30px_rgba(20,184,166,0.7)]
                       hover:shadow-[0_0_45px_rgba(20,184,166,0.9)]
                       transition"
            aria-label="Open Sakthi AI Assistant"
          >
            <FaRobot className="text-2xl" />

            {/* Notification dot */}
            <span
              className="absolute top-0 right-0
                         w-4 h-4 rounded-full
                         bg-secondary border-2 border-neutral-950"
            />
          </motion.button>
        )}
      </AnimatePresence>

      {/* =========================
          CHAT WINDOW
      ========================= */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-6 right-6 z-50
                       w-[calc(100vw-32px)] sm:w-[390px]
                       h-[600px] max-h-[80vh]
                       bg-neutral-950
                       border border-accent/30
                       rounded-2xl
                       shadow-[0_0_40px_rgba(20,184,166,0.35)]
                       overflow-hidden flex flex-col"
          >
            {/* =========================
                HEADER
            ========================= */}
            <div
              className="flex items-center justify-between
                         px-5 py-4
                         bg-gradient-to-r
                         from-accent/20
                         to-secondary/10
                         border-b border-neutral-800"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-full
                             bg-accent text-black
                             flex items-center justify-center"
                >
                  <FaRobot className="text-xl" />
                </div>

                <div>
                  <h3 className="font-bold text-white">
                    Sakthi AI
                  </h3>

                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-400" />
                    <span className="text-xs text-gray-400">
                      Portfolio Assistant
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white
                           hover:rotate-90 transition text-xl"
                aria-label="Close chatbot"
              >
                <FaTimes />
              </button>
            </div>

            {/* =========================
                MESSAGES
            ========================= */}
            <div
              className="flex-1 overflow-y-auto p-4 space-y-4
                         scrollbar-hide"
            >
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className={`flex gap-2 ${
                    message.sender === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  {/* BOT ICON */}
                  {message.sender === "bot" && (
                    <div
                      className="flex-shrink-0 w-8 h-8
                                 rounded-full bg-accent/20
                                 text-accent
                                 flex items-center justify-center"
                    >
                      <FaRobot className="text-sm" />
                    </div>
                  )}

                  {/* MESSAGE */}
                  <div
                    className={`max-w-[78%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      message.sender === "user"
                        ? "bg-accent text-black rounded-br-sm"
                        : "bg-neutral-900 text-gray-200 border border-neutral-800 rounded-bl-sm"
                    }`}
                  >
                    <p>{message.text}</p>

                    {message.link && (
                      <a
                        href={message.link}
                        target={
                          message.link.startsWith("http")
                            ? "_blank"
                            : undefined
                        }
                        rel={
                          message.link.startsWith("http")
                            ? "noreferrer"
                            : undefined
                        }
                        className="inline-block mt-3
                                   text-accent font-semibold
                                   hover:underline"
                      >
                        {message.linkText}
                      </a>
                    )}
                  </div>

                  {/* USER ICON */}
                  {message.sender === "user" && (
                    <div
                      className="flex-shrink-0 w-8 h-8
                                 rounded-full bg-secondary/20
                                 text-secondary
                                 flex items-center justify-center"
                    >
                      <FaUser className="text-sm" />
                    </div>
                  )}
                </motion.div>
              ))}

              {/* =========================
                  TYPING INDICATOR
              ========================= */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-2"
                >
                  <div
                    className="w-8 h-8 rounded-full
                               bg-accent/20 text-accent
                               flex items-center justify-center"
                  >
                    <FaRobot className="text-sm" />
                  </div>

                  <div
                    className="bg-neutral-900
                               border border-neutral-800
                               rounded-2xl rounded-bl-sm
                               px-4 py-3 flex gap-1"
                  >
                    <span
                      className="w-2 h-2 bg-accent rounded-full
                                 animate-bounce"
                    />
                    <span
                      className="w-2 h-2 bg-accent rounded-full
                                 animate-bounce [animation-delay:150ms]"
                    />
                    <span
                      className="w-2 h-2 bg-accent rounded-full
                                 animate-bounce [animation-delay:300ms]"
                    />
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* =========================
                QUICK QUESTIONS
            ========================= */}
            <div
              className="px-4 py-3
                         border-t border-neutral-800
                         bg-neutral-950"
            >
              <p className="text-xs text-gray-500 mb-2">
                Quick questions
              </p>

              <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
                {quickQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => sendMessage(question)}
                    disabled={isTyping}
                    className="flex-shrink-0
                               px-3 py-2
                               text-xs
                               rounded-full
                               border border-neutral-700
                               text-gray-300
                               hover:border-accent
                               hover:text-accent
                               transition
                               disabled:opacity-50"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>

            {/* =========================
                INPUT
            ========================= */}
            <div
              className="p-4
                         border-t border-neutral-800
                         bg-neutral-950"
            >
              <div
                className="flex items-center gap-2
                           bg-neutral-900
                           rounded-xl
                           border border-neutral-800
                           focus-within:border-accent
                           px-3 py-2 transition"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask me something..."
                  disabled={isTyping}
                  className="flex-1 bg-transparent
                             outline-none
                             text-white text-sm
                             placeholder-gray-500"
                />

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || isTyping}
                  className="w-10 h-10
                             rounded-lg
                             bg-accent
                             text-black
                             flex items-center justify-center
                             disabled:opacity-40
                             disabled:cursor-not-allowed
                             transition"
                  aria-label="Send message"
                >
                  <FaPaperPlane />
                </motion.button>
              </div>

              <p className="text-[10px] text-gray-600 text-center mt-2">
                Sakthi AI • Portfolio Assistant
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}