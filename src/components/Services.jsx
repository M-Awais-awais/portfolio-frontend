import { FaCode, FaLaptopCode, FaServer } from "react-icons/fa";

function Services() {
  const services = [
    {
      title: "Frontend Development",
      icon: <FaLaptopCode />,
      desc: "I build modern, responsive, and interactive user interfaces using React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Bootstrap, and Responsive Web Design, delivering clean, visually appealing designs with a smooth user experience"
    },

    {
      title: "Backend Development",
      icon: <FaServer />,
      desc: "I develop secure backend systems using Python, Django, Django REST Framework (DRF), RESTful API design, and authentication & authorization"
    },

    {
      title: "Full Stack Web Development",
      icon: <FaCode />,
      desc: "I create complete full stack web applications using React.js and Django with responsive layouts, modern UI, API integration, and dynamic functionality.",
    },
  ];

  return (
    <section id="services" className="py-24 px-6 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-cyan-400 mb-14">
          Services
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white/10 border border-white/10 rounded-2xl p-8 backdrop-blur-lg hover:scale-105 transition"
            >
              <div className="text-5xl text-cyan-400 mb-5">{service.icon}</div>

              <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>

              <p className="text-gray-300">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
