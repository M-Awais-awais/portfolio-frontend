function About() {
  return (
    <section id="about" className="py-24 px-6 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-cyan-400 mb-12">
          About Me
        </h2>
        <div className="grid md:grid-cols-2 gap-10">
          {/* About Me */}
          <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/10 hover:-translate-y-2 transition duration-500 shadow-xl">
            <h3 className="text-3xl font-bold mb-6 text-white">About Me</h3>

            <p className="text-gray-300 leading-8 text-lg mb-5">
              Hello! I'm
              <span className="text-cyan-400 font-semibold">
                {" "}
                Muhammad Awais
              </span>
              , a passionate and self-motivated Full Stack Web Developer who
              loves building modern, responsive, and user-friendly web
              applications.
            </p>

            <p className="text-gray-300 leading-8 text-lg mb-5">
              I specialize in developing professional websites using
              <span className="text-cyan-400"> React.js</span>,
              <span className="text-cyan-400"> Tailwind CSS</span>,
              <span className="text-cyan-400"> JavaScript</span>, and
              <span className="text-cyan-400"> Django</span>. My focus is on
              creating attractive UI designs, smooth user experiences, and
              secure backend systems that solve real-world problems.
            </p>

            <p className="text-gray-300 leading-8 text-lg mb-5">
              I enjoy turning creative ideas into fully functional digital
              products. From frontend interfaces to backend APIs and database
              integration, I love working on every part of web development.
            </p>

            <p className="text-gray-300 leading-8 text-lg mb-5">
              I continuously learn new technologies and improve my development
              skills to stay updated with modern industry trends. I believe in
              clean code, responsive design, performance optimization, and
              delivering quality work.
            </p>

            <p className="text-gray-300 leading-8 text-lg">
              My goal is to grow as a professional software engineer and build
              innovative applications that provide value and amazing user
              experiences.
            </p>
          </div>

          {/* Education & Skills */}
          <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/10 hover:-translate-y-2 transition duration-500 shadow-xl">
            <h3 className="text-3xl font-bold mb-6 text-white">
              Education & Skills
            </h3>

            <div className="space-y-6 text-gray-300">
              <div className="border-b border-white/10 pb-4">
                <h4 className="text-xl font-semibold text-cyan-400 mb-2">
                  🎓 Education
                </h4>

                <p className="leading-7">
                  BS Computer Science graduate from Federal Urdu University
                  Islamabad with strong knowledge in programming, software
                  development, database systems, and modern web technologies.
                </p>
              </div>

              <div className="border-b border-white/10 pb-4">
                <h4 className="text-xl font-semibold text-cyan-400 mb-2">
                  💻 Frontend Development
                </h4>

                <p className="leading-7">
                  Experienced in building responsive and interactive user
                  interfaces using  React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Bootstrap, Responsive Web
Design

                </p>
              </div>

              <div className="border-b border-white/10 pb-4">
                <h4 className="text-xl font-semibold text-cyan-400 mb-2">
                  ⚙ Backend Development
                </h4>

                <p className="leading-7">
                  Skilled in backend development using Python, Django, Django REST Framework (DRF), RESTful API Design, Authentication &
Authorization

                </p>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-cyan-400 mb-2">
                  🚀 Career Objective
                </h4>

                <p className="leading-7">
                  Seeking opportunities to work on challenging projects, enhance
                  my technical skills, and contribute to innovative software
                  solutions in a professional environment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
