import { useState } from "react";
import projects from "../data/projects";
import ProjectModal from "./ProjectModal";

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = (project) => {
    setSelectedProject(project);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <section id="projects" className="py-24 px-6 bg-slate-950 text-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-cyan-400 mb-14">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white/10 rounded-2xl overflow-hidden border border-white/10 hover:scale-105 transition"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-4">{project.title}</h3>

                <button
                  onClick={() => openModal(project)}
                  className="bg-cyan-500 px-5 py-2 rounded-lg inline-block"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        <ProjectModal
          modalIsOpen={modalOpen}
          closeModal={closeModal}
          project={selectedProject}
        />
      </div>
    </section>
  );
}

export default Projects;
