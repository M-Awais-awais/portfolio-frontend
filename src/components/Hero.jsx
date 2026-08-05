import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

// Make sure your avatar image is located at src/assets/images/ai.jpg
import ai from "../assets/images/ai.jpg";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-950 px-6"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Left Content Column */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-6xl font-bold text-white leading-tight"
          >
            Hi, I'm <span className="text-cyan-400">Muhammad Awais</span>
          </motion.h2>

          <div className="text-2xl text-purple-400 mt-4 font-semibold">
            <TypeAnimation
              sequence={[
                "Frontend Developer",
                2000,
                "React Developer",
                2000,
                "Full Stack Developer",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </div>

          <p className="text-gray-300 mt-6 leading-7">
            I create modern, responsive, and professional websites using
            React.js, Tailwind CSS, Bootstrap and Django.
          </p>

          <div className="flex gap-4 mt-8">
            <a
              href="#contact"
              className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition text-white font-medium"
            >
              Hire Me
            </a>

      <a
  href="/CV/Muhammad_Awais_Resume.pdf"
  download="Muhammad_Awais_Resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="px-6 py-3 rounded-xl border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition font-medium"
>
  Download CV
</a>
          </div>

          <div className="flex gap-5 mt-8 text-3xl text-white">
            <a
              href="https://github.com/M-Awais-awais"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
            >
              <FaGithub className="hover:text-cyan-400 cursor-pointer transition-colors" />
            </a>

            <a
              href="https://www.linkedin.com/in/muhammad-awais-b21496315/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin className="hover:text-cyan-400 cursor-pointer transition-colors" />
            </a>
          </div>
        </div>

        {/* Right Avatar Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <img
            src={ai}
            alt="Muhammad Awais Profile"
            className="w-[350px] h-[350px] p-4 rounded-full border-4 border-cyan-400 object-cover shadow-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;