import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast, Slide } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ClipLoader } from "react-spinners";
import { supabase } from "../../lib/supabaseClient";
import { canEditPortfolio, editPortfolio, readPortfolio } from "../../lib/portfolioContent";
import ProjectForm from "../../Components/Admin/ProjectForm";
import ProjectTable from "../../Components/Admin/ProjectTable";
import ExperienceForm from "../../Components/Admin/ExperienceForm";
import ExperienceTable from "../../Components/Admin/ExperienceTable";
import CertificateForm from "../../Components/Admin/CertificateForm";
import CertificateTable from "../../Components/Admin/CertificateTable";
import SettingsForm from "../../Components/Admin/SettingsForm";
import ThemeToggle from "../../Components/ThemeToggle";
import { Button } from "../../Components/Button/Button";

export default function AdminDashboard() {
  const [tab, setTab] = useState(canEditPortfolio ? "projects" : "experience");

  const [projects, setProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [editingProject, setEditingProject] = useState(null);

  const [experiences, setExperiences] = useState([]);
  const [loadingExperiences, setLoadingExperiences] = useState(true);
  const [editingExperience, setEditingExperience] = useState(null);

  const [certificates, setCertificates] = useState([]);
  const [loadingCertificates, setLoadingCertificates] = useState(true);
  const [editingCertificate, setEditingCertificate] = useState(null);

  const [settings, setSettings] = useState(null);

  const navigate = useNavigate();

  const fetchProjects = async () => {
    setLoadingProjects(true);
    const { data, error } = await readPortfolio("projects");

    if (error) {
      toast.error(error.message, { position: "bottom-center", theme: "dark", transition: Slide });
    } else {
      setProjects(data || []);
    }
    setLoadingProjects(false);
  };

  const fetchExperiences = async () => {
    setLoadingExperiences(true);
    const { data, error } = await supabase
      .from("experiences")
      .select("*")
      .order("order_index", { ascending: true });

    if (error) {
      toast.error(error.message, { position: "bottom-center", theme: "dark", transition: Slide });
    } else {
      setExperiences(data || []);
    }
    setLoadingExperiences(false);
  };

  const fetchCertificates = async () => {
    setLoadingCertificates(true);
    const { data, error } = await readPortfolio("certificates");

    if (error) {
      toast.error(error.message, { position: "bottom-center", theme: "dark", transition: Slide });
    } else {
      setCertificates(data || []);
    }
    setLoadingCertificates(false);
  };

  const fetchSettings = async () => {
    const { data, error } = await supabase
      .from("site_settings")
      .select("*")
      .eq("id", 1)
      .single();

    if (!error) setSettings(data);
  };

  useEffect(() => {
    if (canEditPortfolio) {
      fetchProjects();
      fetchCertificates();
    }
    fetchExperiences();
    fetchSettings();
  }, []);

  const handleProjectSubmit = async (values, images) => {
    const { error } = await editPortfolio("projects", {
      action: "save",
      id: editingProject?.id,
      values,
    }, images);

    if (error) {
      toast.error(error.message, { position: "bottom-center", theme: "dark", transition: Slide });
      return false;
    }

    toast.success(editingProject ? "Project updated" : "Project added", { position: "bottom-center", theme: "dark", transition: Slide });
    setEditingProject(null);
    fetchProjects();
    return true;
  };

  const handleProjectReorder = async (project, direction) => {
    const { error } = await editPortfolio("projects", { action: "move", id: project.id, direction });

    if (error) {
      toast.error(error.message, { position: "bottom-center", theme: "dark", transition: Slide });
      return;
    }

    fetchProjects();
  };

  const handleProjectDelete = async (project) => {
    if (!window.confirm(`Hapus project "${project.title}"?`)) return;

    const { error } = await editPortfolio("projects", { action: "delete", id: project.id });

    if (error) {
      toast.error(error.message, { position: "bottom-center", theme: "dark", transition: Slide });
      return;
    }

    toast.success("Project deleted", { position: "bottom-center", theme: "dark", transition: Slide });
    fetchProjects();
  };

  const handleExperienceSubmit = async (values) => {
    const action = editingExperience
      ? supabase.from("experiences").update(values).eq("id", editingExperience.id)
      : supabase.from("experiences").insert(values);

    const { error } = await action;

    if (error) {
      toast.error(error.message, { position: "bottom-center", theme: "dark", transition: Slide });
      return false;
    }

    toast.success(editingExperience ? "Experience updated" : "Experience added", { position: "bottom-center", theme: "dark", transition: Slide });
    setEditingExperience(null);
    fetchExperiences();
    return true;
  };

  const handleExperienceDelete = async (exp) => {
    if (!window.confirm(`Hapus experience "${exp.title}"?`)) return;

    const { error } = await supabase.from("experiences").delete().eq("id", exp.id);

    if (error) {
      toast.error(error.message, { position: "bottom-center", theme: "dark", transition: Slide });
      return;
    }

    toast.success("Experience deleted", { position: "bottom-center", theme: "dark", transition: Slide });
    fetchExperiences();
  };

  const handleCertificateSubmit = async (values, images) => {
    const { error } = await editPortfolio("certificates", {
      action: "save",
      id: editingCertificate?.id,
      values,
    }, images);

    if (error) {
      toast.error(error.message, { position: "bottom-center", theme: "dark", transition: Slide });
      return false;
    }

    toast.success(editingCertificate ? "Certificate updated" : "Certificate added", { position: "bottom-center", theme: "dark", transition: Slide });
    setEditingCertificate(null);
    fetchCertificates();
    return true;
  };

  const handleCertificateReorder = async (cert, direction) => {
    const { error } = await editPortfolio("certificates", { action: "move", id: cert.id, direction });

    if (error) {
      toast.error(error.message, { position: "bottom-center", theme: "dark", transition: Slide });
      return;
    }

    fetchCertificates();
  };

  const handleCertificateDelete = async (cert) => {
    if (!window.confirm(`Hapus certificate "${cert.title}"?`)) return;

    const { error } = await editPortfolio("certificates", { action: "delete", id: cert.id });

    if (error) {
      toast.error(error.message, { position: "bottom-center", theme: "dark", transition: Slide });
      return;
    }

    toast.success("Certificate deleted", { position: "bottom-center", theme: "dark", transition: Slide });
    fetchCertificates();
  };

  const handleSettingsSubmit = async (values) => {
    const { error } = await supabase.from("site_settings").update(values).eq("id", 1);

    if (error) {
      toast.error(error.message, { position: "bottom-center", theme: "dark", transition: Slide });
      return;
    }

    toast.success("Settings updated", { position: "bottom-center", theme: "dark", transition: Slide });
    fetchSettings();
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-bg text-ink px-4 sm:px-[4vw] py-6 sm:py-8 transition-colors duration-300">
      <ToastContainer />
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-10">
        <h1 className="text-2xl md:text-3xl font-display font-semibold text-ink">Admin Dashboard</h1>
        <div className="flex flex-wrap items-center gap-3">
          <ThemeToggle />
          <a href="/" target="_blank" rel="noreferrer">
            <Button variant="outline">View Site</Button>
          </a>
          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        {canEditPortfolio && (
          <Button variant={tab === "projects" ? "solid" : "outline"} onClick={() => setTab("projects")}>
            Projects
          </Button>
        )}
        <Button variant={tab === "experience" ? "solid" : "outline"} onClick={() => setTab("experience")}>
          Experience
        </Button>
        {canEditPortfolio && (
          <Button variant={tab === "certificates" ? "solid" : "outline"} onClick={() => setTab("certificates")}>
            Certificates
          </Button>
        )}
        <Button variant={tab === "settings" ? "solid" : "outline"} onClick={() => setTab("settings")}>
          Settings
        </Button>
      </div>

      {!canEditPortfolio && (
        <p className="mb-6 text-sm text-muted">Proyek dan sertifikat bisa diedit dari dashboard lokal saat Vite berjalan dengan <code>npm run dev</code>.</p>
      )}

      {tab === "settings" ? (
        <SettingsForm settings={settings} onSubmit={handleSettingsSubmit} />
      ) : tab === "projects" ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <ProjectForm
              initialValues={editingProject}
              onSubmit={handleProjectSubmit}
              onCancel={() => setEditingProject(null)}
            />
          </div>

          <div className="lg:col-span-2">
            {loadingProjects ? (
              <div className="flex justify-center py-16">
                <ClipLoader color="#22c55e" />
              </div>
            ) : (
              <ProjectTable
                projects={projects}
                onEdit={setEditingProject}
                onDelete={handleProjectDelete}
                onReorder={handleProjectReorder}
              />
            )}
          </div>
        </div>
      ) : tab === "certificates" ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <CertificateForm
              initialValues={editingCertificate}
              onSubmit={handleCertificateSubmit}
              onCancel={() => setEditingCertificate(null)}
            />
          </div>

          <div className="lg:col-span-2">
            {loadingCertificates ? (
              <div className="flex justify-center py-16">
                <ClipLoader color="#22c55e" />
              </div>
            ) : (
              <CertificateTable
                certificates={certificates}
                onEdit={setEditingCertificate}
                onDelete={handleCertificateDelete}
                onReorder={handleCertificateReorder}
              />
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <ExperienceForm
              initialValues={editingExperience}
              onSubmit={handleExperienceSubmit}
              onCancel={() => setEditingExperience(null)}
            />
          </div>

          <div className="lg:col-span-2">
            {loadingExperiences ? (
              <div className="flex justify-center py-16">
                <ClipLoader color="#22c55e" />
              </div>
            ) : (
              <ExperienceTable experiences={experiences} onEdit={setEditingExperience} onDelete={handleExperienceDelete} />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
