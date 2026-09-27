import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
  FaPaperPlane,
  FaEnvelope,
  FaUser,
  FaCommentDots,
  FaGithub,
  FaLinkedin,
  FaFileDownload,
} from "react-icons/fa";

export default function Contact() {
  const formRef = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
  e.preventDefault();
  setStatus("sending");

  emailjs
    .sendForm(
      "service_efsaduk",
      "template_dihclum",
      formRef.current,
      {
        publicKey: "qRmZmjuMw1Wh2-eXC",
      }
    )
    .then(
      () => {
        setStatus("success");
        formRef.current.reset();
      },
      (error) => {
        console.error("EmailJS Error:", error);
        setStatus("error");
      }
    );
};

  return (
    <section
      id="contact"
      className="relative bg-neutral-950 px-8 py-28 text-white"
    >
      {/* 🌌 FLOATING BACKGROUND ICONS */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Envelope */}
        <motion.div
          className="absolute top-24 left-16 text-accent/20 text-6xl"
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <FaEnvelope />
        </motion.div>

        {/* Paper Plane */}
        <motion.div
          className="absolute bottom-32 right-24 text-accent/20 text-7xl"
          animate={{ y: [0, 40, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        >
          <FaPaperPlane />
        </motion.div>

        {/* Extra soft glow circle */}
        <motion.div
          className="absolute top-1/2 left-1/3 w-64 h-64 bg-accent/10 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* TITLE */}
      <div className="text-center mb-20">
        <h2 className="text-4xl font-extrabold">
          Let’s <span className="text-accent">Talk</span>
        </h2>

        <p className="text-gray-400 mt-3">
          Have an idea, project, or opportunity? Drop a message 👇
        </p>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-accent/20 to-transparent
                     border border-accent/40 rounded-2xl p-10
                     shadow-[0_0_40px_rgba(20,184,166,0.35)]"
        >
          <h3 className="text-3xl font-bold mb-4">
            Talk with Me 💬
          </h3>

          <p className="text-gray-300 leading-relaxed mb-6">
            I’m open to internships, full-time roles, collaborations,
            freelance projects, and technical discussions.
            Let’s build something impactful together.
          </p>

          <div className="space-y-4 text-gray-300">
            <p className="flex items-center gap-3">
              <FaEnvelope className="text-accent" />
              sanjuktha36@gmail.com
            </p>

            <p>📍 Karur, Tamil Nadu, India</p>
          </div>
        </motion.div>

        {/* RIGHT FORM */}
        <motion.form
          ref={formRef}
          onSubmit={sendEmail}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-card border border-neutral-800 rounded-2xl p-8
                     shadow-[0_0_30px_rgba(0,0,0,0.6)] space-y-6"
        >
          {/* NAME */}
          <div>
            <label className="text-sm text-gray-400">
              Your Name
            </label>

            <div className="flex items-center gap-3 bg-neutral-900 rounded-lg px-4 py-3 mt-1">
              <FaUser className="text-accent" />

              <input
                type="text"
                name="name"
                required
                placeholder="Enter your name"
                className="bg-transparent outline-none w-full text-white"
              />
            </div>
          </div>

          {/* EMAIL */}
          <div>
            <label className="text-sm text-gray-400">
              Your Email
            </label>

            <div className="flex items-center gap-3 bg-neutral-900 rounded-lg px-4 py-3 mt-1">
              <FaEnvelope className="text-accent" />

              <input
                type="email"
                name="email"
                required
                placeholder="Enter your email"
                className="bg-transparent outline-none w-full text-white"
              />
            </div>
          </div>

          {/* MESSAGE */}
          <div>
            <label className="text-sm text-gray-400">
              Message
            </label>

            <div className="flex gap-3 bg-neutral-900 rounded-lg px-4 py-3 mt-1">
              <FaCommentDots className="text-accent mt-1" />

              <textarea
                name="message"
                rows="4"
                required
                placeholder="Write your message..."
                className="bg-transparent outline-none w-full text-white resize-none"
              />
            </div>
          </div>

          {/* SEND BUTTON */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full flex items-center justify-center gap-3
                       bg-accent text-black font-semibold py-3 rounded-xl"
          >
            <FaPaperPlane />

            {status === "sending"
              ? "Sending..."
              : "Send Message"}
          </motion.button>

          {/* STATUS */}
          {status === "success" && (
            <p className="text-green-400 text-sm text-center">
              ✅ Message sent successfully!
            </p>
          )}

          {status === "error" && (
            <p className="text-red-400 text-sm text-center">
              ❌ Something went wrong. Try again.
            </p>
          )}
        </motion.form>
      </div>

      {/* 🌐 CONNECT WITH ME */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mt-24 text-center"
      >
        <h3 className="text-2xl font-bold mb-6">
          Connect With Me
        </h3>

        <div className="flex justify-center gap-6 flex-wrap">
          {/* GitHub */}
          <a
            href="https://github.com/SakthiSanjuktha"
            target="_blank"
            rel="noreferrer"
            className="glow-border flex items-center gap-2 px-4 py-2 rounded-lg
                       border border-neutral-700 text-gray-300
                       hover:text-accent
                       transition overflow-hidden"
          >
            <FaGithub />
            GitHub
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/sakthi-sanjuktha"
            target="_blank"
            rel="noreferrer"
            className="glow-border flex items-center gap-2 px-4 py-2 rounded-lg
                       border border-neutral-700 text-gray-300
                       hover:text-accent
                       transition overflow-hidden"
          >
            <FaLinkedin />
            LinkedIn
          </a>

          {/* Resume */}
          <motion.a
            href="/resume.pdf"
            download
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: [
                "0 0 15px rgba(20,184,166,0.4)",
                "0 0 30px rgba(20,184,166,0.9)",
                "0 0 15px rgba(20,184,166,0.4)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex items-center gap-2 px-6 py-2 rounded-lg
                       bg-accent text-black font-semibold"
          >
            <FaFileDownload />
            Resume
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}