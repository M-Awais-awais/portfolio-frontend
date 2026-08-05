import Modal from "react-modal";

Modal.setAppElement("#root");

function ProjectModal({ modalIsOpen, closeModal, project }) {
  return (
    <Modal
      isOpen={modalIsOpen}
      onRequestClose={closeModal}
      className="bg-slate-900 p-8 rounded-2xl max-w-2xl mx-auto mt-24 text-white max-h-[80vh] overflow-y-auto outline-none"
      overlayClassName="fixed inset-0 bg-black/70 flex items-start justify-center"
    >
      {project && (
        <div>
          <img
            src={project.image}
            alt={project.title}
            className="rounded-xl mb-6 w-full"
          />

          <h2 className="text-3xl font-bold text-cyan-400 mb-4">
            {project.title}
          </h2>

          <p className="text-gray-300 mb-6">{project.description}</p>

          <div className="flex gap-4 flex-wrap">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="bg-cyan-500 px-5 py-2 rounded-lg"
            >
              GitHub
            </a>

            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="bg-purple-500 px-5 py-2 rounded-lg"
            >
              Live Demo
            </a>

            <button
              onClick={closeModal}
              className="bg-red-500 px-5 py-2 rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}

export default ProjectModal;
