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
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [showAllModal, setShowAllModal] = useState(false);

  const openProject = (project, idx) => {
    setSelectedProject(project);
    setSelectedIndex(idx);
  };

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
    <section id="projects" className="bg-bg border-t border-line transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-24 md:py-32 lg:py-40">
      <div className="mb-12 md:mb-16">
        <p className="font-display italic text-accent text-lg md:text-xl mb-4 transition-colors duration-300">My Projects</p>
        <h2 className="font-display text-4xl md:text-6xl tracking-tight text-ink">
          My Recent <span className="italic text-accent">Works</span>
        </h2>
      </div>

      {loading && (
        <div className="flex justify-center py-16">
          <ClipLoader color="hsl(var(--accent))" />
        </div>
      )}

      {error && (
        <p className="text-center text-muted py-8">
          Failed to load projects: {error}
        </p>
      )}

      {!loading && !error && projects.length === 0 && (
        <p className="text-center text-muted py-8">No projects yet.</p>
      )}

      {!loading && !error && projects.length > 0 && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {projects.slice(0, PREVIEW_COUNT).map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                onClick={() => openProject(project, i)}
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

      <ProjectModal
        project={selectedProject}
        index={selectedIndex}
        total={projects.length}
        onClose={() => {
          setSelectedProject(null);
          setSelectedIndex(null);
        }}
      />
      <ProjectsModal
        open={showAllModal}
        projects={projects}
        onClose={() => setShowAllModal(false)}
        onSelectProject={(project, idx) => {
          setShowAllModal(false);
          openProject(project, idx);
        }}
      />
      </div>
    </section>
  );
};

export default ProjectsSection;
