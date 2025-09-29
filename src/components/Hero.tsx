import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import profileImage from "../profile.jpeg"; // import image from src folder

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-gray-900 to-black text-white px-4">
      {/* Container for side-by-side layout */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-12 max-w-6xl w-full">
        
        {/* Profile Image */}
        <motion.img
          src={profileImage}
          alt="Chintha Bhavitha"
          className="w-48 h-48 md:w-56 md:h-56 rounded-xl border-4 border-purple-500 shadow-lg"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        />

        {/* Info Section */}
        <motion.div
          className="flex flex-col items-center md:items-start text-center md:text-left"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {/* Name */}
          <h1 className="text-4xl md:text-6xl font-bold">
            Chintha Bhavitha
          </h1>

          {/* Skills */}
          <p className="mt-3 text-lg md:text-xl text-gray-300">
             Sharpening DSA ⚡ | Exploring the Future with AI 🤖 | On the Journey to MERN Mastery 💻
          </p>

          {/* Download Resume Button */}
          <a
            href="https://drive.google.com/file/d/12SQ-gFaYtSJzlIJVCtNR8C15wN-6Yg3w/view?usp=sharing"
            download
            className="mt-5 px-6 py-3 bg-purple-600 rounded-lg text-white font-medium hover:bg-purple-700 hover:scale-105 transition-transform duration-300 shadow-lg"
          >
            Download Resume
          </a>

          {/* Social Icons */}
          <div className="flex gap-6 mt-6 text-3xl">
            <a
              href="https://github.com/Bhavitha2402"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-white hover:scale-110 transition-transform"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/chintha-bhavitha-6657782b9/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-blue-400 hover:scale-110 transition-transform"
            >
              <FaLinkedin />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
