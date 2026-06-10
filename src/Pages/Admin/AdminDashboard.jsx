import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast, Slide } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ClipLoader } from "react-spinners";
import { supabase } from "../../lib/supabaseClient";
import ProjectForm from "../../Components/Admin/ProjectForm";
import ProjectTable from "../../Components/Admin/ProjectTable";
import ThemeToggle from "../../Components/ThemeToggle";
import { Button } from "../../Components/Button/Button";

export default function AdminDashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const navigate = useNavigate();

  const fetchProjects = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("order_index", { ascending: true });

    if (error) {
      toast.error(error.message, { position: "bottom-center", theme: "dark", transition: Slide });
    } else {
      setProjects(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleSubmit = async (values) => {
    const action = editing
      ? supabase.from("projects").update(values).eq("id", editing.id)
      : supabase.from("projects").insert(values);

    const { error } = await action;

    if (error) {
      toast.error(error.message, { position: "bottom-center", theme: "dark", transition: Slide });
      return;
    }

    toast.success(editing ? "Project updated" : "Project added", { position: "bottom-center", theme: "dark", transition: Slide });
    setEditing(null);
    fetchProjects();
  };

  const handleDelete = async (project) => {
    if (!window.confirm(`Hapus project "${project.title}"?`)) return;

    const { error } = await supabase.from("projects").delete().eq("id", project.id);

    if (error) {
      toast.error(error.message, { position: "bottom-center", theme: "dark", transition: Slide });
      return;
    }

    toast.success("Project deleted", { position: "bottom-center", theme: "dark", transition: Slide });
    fetchProjects();
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-bg text-ink px-[4vw] py-8 transition-colors duration-300">
      <ToastContainer />
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-display font-semibold text-ink">Admin Dashboard</h1>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <ProjectForm
            initialValues={editing}
            onSubmit={handleSubmit}
            onCancel={() => setEditing(null)}
          />
        </div>

        <div className="lg:col-span-2">
          {loading ? (
            <div className="flex justify-center py-16">
              <ClipLoader color="#22c55e" />
            </div>
          ) : (
            <ProjectTable projects={projects} onEdit={setEditing} onDelete={handleDelete} />
          )}
        </div>
      </div>
    </div>
  );
}
