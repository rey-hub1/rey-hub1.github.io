import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { readPortfolio } from "../../lib/portfolioContent";
import { ProjectLayoutHeader, ProjectLayouts } from "../Projects/ProjectLayouts";
import ProjectModal from "../Projects/ProjectModal";
import ProjectsModal from "../Projects/ProjectsModal";

const PREVIEW_COUNT = 6;

const ProjectsSection = () => {
  const [params] = useSearchParams();
  const previewLayout = import.meta.env.DEV ? params.get("projects-layout") : null;
  const layout = previewLayout || "gallery";
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [showAllModal, setShowAllModal] = useState(false);
  const closeAllProjects = useCallback(() => setShowAllModal(false), []);

  const openProject = (project, idx) => {
    setSelectedProject(project);
    setSelectedIndex(idx);
  };

  useEffect(() => {
    const fetchProjects = async () => {
      const { data, error } = await readPortfolio("projects");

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
    <section id="projects" tabIndex={-1} className="bg-bg border-t border-line transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 md:px-12 pt-24 pb-20">
        <ProjectLayoutHeader layout={layout} showSwitcher={Boolean(previewLayout)} />

        {loading && (
          <div className="flex justify-center py-16">
            <ClipLoader color="hsl(var(--accent))" />
          </div>
        )}

        {error && (
          <p className="text-center text-muted py-8">Failed to load projects: {error}</p>
        )}

        {!loading && !error && projects.length === 0 && (
          <p className="text-center text-muted py-8">No projects yet.</p>
        )}

        {!loading && !error && projects.length > 0 && (
          <ProjectLayouts
            layout={layout}
            projects={projects.slice(0, PREVIEW_COUNT)}
            total={projects.length}
            onSelect={openProject}
            onShowAll={() => setShowAllModal(true)}
          />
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
          onClose={closeAllProjects}
          onSelectProject={openProject}
        />
      </div>
    </section>
  );
};

export default ProjectsSection;
