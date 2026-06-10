import { useEffect, useState } from "react";
import { ClipLoader } from "react-spinners";
import { supabase } from "../../lib/supabaseClient";
import ProjectCard from "../Projects/ProjectCard";
import ProjectModal from "../Projects/ProjectModal";
import ProjectsModal from "../Projects/ProjectsModal";

const PREVIEW_COUNT = 6;

const ProjectsSection = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAllModal, setShowAllModal] = useState(false);

  useEffect(() => {
    const fetchProjects = async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("order_index", { ascending: true });

      if (error) {
        setError(error.message);
      } else {
        setProjects(data || []);
      }
      setLoading(false);
    };

    fetchProjects();
  }, []);

  return (
    <section id="projects" className="px-[8vw] w-full bg-bg pb-[15vh] pt-[10vh] transition-colors duration-300">
      <div className="mb-12 md:mb-16">
        <p className="text-accent text-sm uppercase tracking-widest mb-2">My Projects</p>
        <h2 className="font-display text-4xl md:text-5xl font-semibold text-ink">
          My Recent <span className="italic text-muted">Works</span>
        </h2>
      </div>

      {loading && (
        <div className="flex justify-center py-16">
          <ClipLoader color="#16a34a" />
        </div>
      )}

      {error && (
        <p className="text-center text-muted py-8">
          Gagal memuat proyek: {error}
        </p>
      )}

      {!loading && !error && projects.length === 0 && (
        <p className="text-center text-muted py-8">Belum ada proyek.</p>
      )}

      {!loading && !error && projects.length > 0 && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {projects.slice(0, PREVIEW_COUNT).map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>

          {projects.length > PREVIEW_COUNT && (
            <button
              onClick={() => setShowAllModal(true)}
              className="cursor-target mt-10 text-right text-ink font-display text-xs uppercase tracking-widest hover:text-accent transition-colors duration-300 block ml-auto"
            >
              See All &rarr;
            </button>
          )}
        </>
      )}

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ProjectsModal
        open={showAllModal}
        projects={projects}
        onClose={() => setShowAllModal(false)}
        onSelectProject={(project) => {
          setShowAllModal(false);
          setSelectedProject(project);
        }}
      />
    </section>
  );
};

export default ProjectsSection;
