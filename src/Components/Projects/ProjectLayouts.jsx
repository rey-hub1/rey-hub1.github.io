import { useState } from "react";
import { FiArrowUpRight, FiGrid, FiLayout, FiList } from "react-icons/fi";
import { Link, useSearchParams } from "react-router-dom";
import "./ProjectLayouts.css";

const layouts = {
  gallery: { label: "Gallery", title: "Selected work", icon: FiGrid, view: Gallery },
  spotlight: { label: "Spotlight", title: "Project spotlight", icon: FiLayout, view: Spotlight },
  index: { label: "Index", title: "Project index", icon: FiList, view: Index },
};

const statusLabels = { ongoing: "In progress", private: "Private" };

function resolveLayout(layout) {
  return Object.hasOwn(layouts, layout) ? layout : "gallery";
}

export function ProjectLayoutHeader({ layout, showSwitcher }) {
  const [params] = useSearchParams();
  const activeLayout = resolveLayout(layout);

  return (
    <header className="project-preview-header">
      {showSwitcher && <nav className="project-layout-switch" aria-label="Compare project layouts">
        {Object.entries(layouts).map(([value, { label, icon: Icon }]) => {
          const search = new URLSearchParams(params);
          search.set("projects-layout", value);

          return (
            <Link
              key={value}
              to={{ search: `?${search}`, hash: "#projects" }}
              replace
              aria-current={activeLayout === value ? "true" : undefined}
              className="cursor-target"
            >
              <Icon aria-hidden="true" /> {label}
            </Link>
          );
        })}
      </nav>}
      <h2>{layouts[activeLayout].title}<span aria-hidden="true">.</span></h2>
    </header>
  );
}

function ProjectImage({ project }) {
  const cover = project.image_url || project.images?.[0];

  return (
    <div className="project-preview-image">
      {cover && <img src={cover} alt="" loading="lazy" decoding="async" />}
    </div>
  );
}

function ProjectStack({ project, limit = 3 }) {
  const stack = Array.isArray(project.tech_stack) ? project.tech_stack.slice(0, limit) : [];
  if (!stack.length) return null;

  return <p className="project-preview-stack">{stack.join(" · ")}</p>;
}

function ProjectStatus({ status }) {
  const label = statusLabels[status];
  return label ? <span className="project-preview-status">{label}</span> : null;
}

function Gallery({ projects, onSelect }) {
  return (
    <div className="project-gallery">
      {projects.map((project, index) => (
        <article key={project.id} className={`project-gallery-card cursor-target${index === 0 ? " pixel-studio-grid" : ""}`}>
          <ProjectImage project={project} />
          <div className="project-gallery-caption">
            <h3>
              <button type="button" className="project-preview-card-action" onClick={() => onSelect(project, index)}>
                {project.title}
                <FiArrowUpRight className="project-preview-arrow" aria-hidden="true" />
              </button>
            </h3>
            <ProjectStatus status={project.status} />
            {index === 0 && project.description && <p className="project-gallery-description">{project.description}</p>}
            <ProjectStack project={project} />
          </div>
        </article>
      ))}
    </div>
  );
}

function Spotlight({ projects, onSelect }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const project = projects[activeIndex];

  return (
    <div className="project-spotlight">
      <ul className="project-spotlight-picker" aria-label="Choose a project to preview">
        {projects.map((item, index) => (
          <li key={item.id}>
            <button
              type="button"
              aria-pressed={index === activeIndex}
              aria-controls="project-spotlight-panel"
              className="cursor-target"
              onClick={() => setActiveIndex(index)}
            >
              <ProjectImage project={item} />
              <span>{item.title}</span>
            </button>
          </li>
        ))}
      </ul>

      <article id="project-spotlight-panel" className="project-spotlight-panel" aria-labelledby="project-spotlight-title">
        <ProjectImage key={project.id} project={project} />
        <div className="project-spotlight-caption">
          <div>
            <ProjectStatus status={project.status} />
            <h3 id="project-spotlight-title">{project.title}</h3>
          </div>
          {project.description && <p className="project-spotlight-description">{project.description}</p>}
          <ProjectStack project={project} limit={4} />
          <button type="button" className="project-spotlight-action cursor-target" onClick={() => onSelect(project, activeIndex)}>
            View project <FiArrowUpRight aria-hidden="true" />
          </button>
        </div>
      </article>
    </div>
  );
}

function Index({ projects, onSelect }) {
  return (
    <ul className="project-index">
      {projects.map((project, index) => (
        <li key={project.id} className="project-index-row cursor-target">
          <ProjectImage project={project} />
          <div className="project-index-caption">
            <h3>
              <button type="button" className="project-preview-card-action" onClick={() => onSelect(project, index)}>
                {project.title}
                <FiArrowUpRight className="project-preview-arrow" aria-hidden="true" />
              </button>
            </h3>
            <ProjectStatus status={project.status} />
            {project.description && <p className="project-index-description">{project.description}</p>}
          </div>
          <ProjectStack project={project} />
        </li>
      ))}
    </ul>
  );
}

export function ProjectLayouts({ layout, projects, onSelect, total, onShowAll }) {
  const Layout = layouts[resolveLayout(layout)].view;

  return (
    <div className="project-preview">
      <Layout projects={projects} onSelect={onSelect} />
      {total > projects.length && (
        <div className="project-preview-footer">
          <span>Showing {projects.length} of {total} projects</span>
          <button type="button" className="cursor-target" onClick={onShowAll}>
            View all projects <FiArrowUpRight aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
