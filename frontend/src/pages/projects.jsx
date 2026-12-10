
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../components/api";

const initialForm = {
    projectname: "",
    description: "",
    priority: "Medium",
    status: "Pending",
    startdate: "",
    deadline: ""
};

function Projects() {

    const navigate = useNavigate();

    const [projects, setProjects] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);
    const [deleteId, setDeleteId] = useState(null);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const auth = () => ({
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }
    });

    const getProjects = async () => {
        try {

            setLoading(true);
            setError("");

            const response = await API.get(
                "/api/projects/getprojects",
                auth()
            );

            if (response.data.success === true) {
                setProjects(response.data.data);
            } else {
                setError("Failed to load projects");
            }

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to load projects"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {

        if (!localStorage.getItem("token")) {
            navigate("/", { replace: true });
            return;
        }

        getProjects();

    }, [navigate]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const openCreateForm = () => {
        setForm(initialForm);
        setEditId(null);
        setShowForm(true);
    };

    const closeForm = () => {
        setShowForm(false);
        setEditId(null);
        setForm(initialForm);
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (form.deadline < form.startdate) {
            toast.error("Deadline cannot be before start date");
            return;
        }

        try {

            setSaving(true);

            let response;

            if (editId) {

                response = await API.put(
                    `/api/projects/updateproject/${editId}`,
                    form,
                    auth()
                );

            } else {

                response = await API.post(
                    "/api/projects/createproject",
                    form,
                    auth()
                );

            }

            if (response.data.success === true) {

                toast.success(response.data.message);
                closeForm();
                await getProjects();

            } else {
                toast.error(response.data.message);
            }

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Something went wrong"
            );
        } finally {
            setSaving(false);
        }
    };

    const handleEdit = (project) => {

        setEditId(project._id);

        setForm({
            projectname: project.projectname,
            description: project.description,
            priority: project.priority,
            status: project.status,
            startdate: project.startdate?.split("T")[0] || "",
            deadline: project.deadline?.split("T")[0] || ""
        });

        setShowForm(true);
    };

    const handleDelete = async () => {

        if (!deleteId) return;

        try {

            setSaving(true);

            const response = await API.delete(
                `/api/projects/deleteproject/${deleteId}`,
                auth()
            );

            if (response.data.success === true) {

                toast.success(response.data.message);
                setDeleteId(null);
                await getProjects();

            } else {
                toast.error(response.data.message);
            }

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to delete project"
            );
        } finally {
            setSaving(false);
        }
    };

    const total = projects.length;

    const pending = projects.filter(
        project => project.status === "Pending"
    ).length;

    const inprogress = projects.filter(
        project => project.status === "In Progress"
    ).length;

    const completed = projects.filter(
        project => project.status === "Completed"
    ).length;

    const filteredProjects = projects.filter(project => {

        const matchSearch = project.projectname
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchStatus =
            filter === "All" || project.status === filter;

        return matchSearch && matchStatus;
    });

    const statusColors = {
        Pending: "bg-amber-100 text-amber-700",
        "In Progress": "bg-blue-100 text-blue-700",
        Completed: "bg-green-100 text-green-700"
    };

    const priorityColors = {
        High: "bg-red-100 text-red-600",
        Medium: "bg-orange-100 text-orange-600",
        Low: "bg-green-100 text-green-600"
    };

    const stats = [
        {
            title: "Total Projects",
            count: total,
            color: "text-indigo-600",
            bg: "bg-indigo-100",
            icon: "▤"
        },
        {
            title: "Pending",
            count: pending,
            color: "text-amber-600",
            bg: "bg-amber-100",
            icon: "◷"
        },
        {
            title: "In Progress",
            count: inprogress,
            color: "text-blue-600",
            bg: "bg-blue-100",
            icon: "↗"
        },
        {
            title: "Completed",
            count: completed,
            color: "text-green-600",
            bg: "bg-green-100",
            icon: "✓"
        }
    ];

    const inputStyle =
        "w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400";

    const formatDate = (date) => {
        return date
            ? new Date(date).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
                timeZone: "UTC"
            })
            : "—";
    };

    return (

        <div className="min-h-screen bg-gradient-to-br from-blue-400 to-pink-400 p-4 sm:p-8">

            <div className="max-w-7xl mx-auto space-y-6">

                <div className="bg-white rounded-2xl shadow-lg p-5 sm:p-6 flex flex-wrap justify-between items-center gap-4">

                    <div className="flex items-center gap-4">

                        <button
                            onClick={() => navigate("/dashboard")}
                            className="w-10 h-10 bg-slate-100 hover:bg-slate-200 rounded-xl text-xl cursor-pointer"
                        >
                            ←
                        </button>

                        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
                            Projects
                        </h1>

                    </div>

                    <button
                        onClick={openCreateForm}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-semibold cursor-pointer transition"
                    >
                        + New Project
                    </button>

                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

                    {stats.map(item => (

                        <div
                            key={item.title}
                            className="bg-white rounded-2xl shadow-lg p-5 hover:-translate-y-1 transition duration-300"
                        >

                            <div className="flex flex-wrap items-center gap-3">

                                <div className={`${item.bg} ${item.color} w-12 h-12 rounded-xl flex items-center justify-center text-2xl`}>
                                    {item.icon}
                                </div>

                                <div>

                                    <p className="text-sm text-slate-500">
                                        {item.title}
                                    </p>

                                    <h2 className={`text-3xl font-bold ${item.color}`}>
                                        {loading || error ? "—" : item.count}
                                    </h2>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

                <div className="bg-white rounded-2xl shadow-lg p-4 flex flex-col sm:flex-row gap-4">

                    <input
                        type="text"
                        placeholder="Search projects..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className={inputStyle}
                    />

                    <select
                        value={filter}
                        onChange={e => setFilter(e.target.value)}
                        className="border border-slate-200 rounded-xl px-5 py-3 outline-none bg-white"
                    >
                        <option value="All">All Status</option>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>

                </div>

                {loading ? (

                    <div className="bg-white rounded-2xl p-12 text-center text-slate-500 shadow-lg">
                        Loading projects...
                    </div>

                ) : error ? (

                    <div className="bg-white rounded-2xl p-12 text-center shadow-lg">

                        <p className="text-red-500">
                            {error}
                        </p>

                        <button
                            onClick={getProjects}
                            className="mt-4 text-indigo-600 font-semibold cursor-pointer"
                        >
                            Retry
                        </button>

                    </div>

                ) : filteredProjects.length === 0 ? (

                    <div className="bg-white rounded-2xl shadow-lg p-12 text-center">

                        <div className="text-5xl mb-4">
                            📁
                        </div>

                        <h2 className="text-xl font-semibold text-slate-700">
                            No projects found
                        </h2>

                        <button
                            onClick={openCreateForm}
                            className="mt-5 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl cursor-pointer"
                        >
                            Create Project
                        </button>

                    </div>

                ) : (

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                        {filteredProjects.map(project => (

                            <div
                                key={project._id}
                                className="bg-white rounded-3xl shadow-lg p-6 flex flex-col hover:-translate-y-1 transition duration-300"
                            >

                                <div className="flex justify-between items-center gap-2">

                                    <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600">

                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            strokeWidth="1.5"
                                            stroke="currentColor"
                                            className="w-7 h-7"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M3 7V5a2 2 0 0 1 2-2h4l3 3h7a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"
                                            />
                                        </svg>

                                    </div>

                                    <span className={`${statusColors[project.status]} px-3 py-1.5 rounded-lg text-xs font-semibold`}>
                                        {project.status}
                                    </span>

                                </div>

                                <h2 className="text-xl font-bold text-slate-800 mt-5 break-words">
                                    {project.projectname}
                                </h2>

                                <p className="text-sm text-slate-500 mt-2 leading-relaxed break-words">
                                    {project.description}
                                </p>

                                <div className="mt-6 space-y-3">

                                    <div className="flex justify-between items-center">

                                        <span className="text-sm text-slate-500">
                                            Priority
                                        </span>

                                        <span className={`${priorityColors[project.priority]} px-3 py-1 rounded-lg text-xs font-semibold`}>
                                            {project.priority}
                                        </span>

                                    </div>

                                    <div className="flex justify-between items-center">

                                        <span className="text-sm text-slate-500">
                                            Start Date
                                        </span>

                                        <span className="text-sm font-medium text-slate-700">
                                            {formatDate(project.startdate)}
                                        </span>

                                    </div>

                                    <div className="flex justify-between items-center">

                                        <span className="text-sm text-slate-500">
                                            Deadline
                                        </span>

                                        <span className="text-sm font-medium text-slate-700">
                                            {formatDate(project.deadline)}
                                        </span>

                                    </div>

                                </div>

                                <div className="flex-1" />

                                <div className="border-t border-slate-100 mt-6 pt-5 flex gap-3">

                                    <button
                                        onClick={() => handleEdit(project)}
                                        className="flex-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-xl py-2.5 font-semibold cursor-pointer transition"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => setDeleteId(project._id)}
                                        className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl py-2.5 font-semibold cursor-pointer transition"
                                    >
                                        Delete
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

            {showForm && (

                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">

                    <div className="bg-white w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl p-6 sm:p-8">

                        <div className="flex justify-between items-center mb-6">

                            <h2 className="text-2xl font-bold text-slate-800">
                                {editId ? "Edit Project" : "Create Project"}
                            </h2>

                            <button
                                onClick={closeForm}
                                disabled={saving}
                                className="text-2xl text-slate-500 hover:text-red-500 cursor-pointer"
                            >
                                ×
                            </button>

                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">

                            <div>

                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Project Name
                                </label>

                                <input
                                    type="text"
                                    name="projectname"
                                    value={form.projectname}
                                    onChange={handleChange}
                                    placeholder="Enter project name"
                                    className={inputStyle}
                                    required
                                />

                            </div>

                            <div>

                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Description
                                </label>

                                <textarea
                                    name="description"
                                    value={form.description}
                                    onChange={handleChange}
                                    placeholder="Enter project description"
                                    rows="4"
                                    className={inputStyle}
                                    required
                                />

                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                <div>

                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        Priority
                                    </label>

                                    <select
                                        name="priority"
                                        value={form.priority}
                                        onChange={handleChange}
                                        className={inputStyle}
                                    >
                                        <option>Low</option>
                                        <option>Medium</option>
                                        <option>High</option>
                                    </select>

                                </div>

                                <div>

                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        Status
                                    </label>

                                    <select
                                        name="status"
                                        value={form.status}
                                        onChange={handleChange}
                                        className={inputStyle}
                                    >
                                        <option>Pending</option>
                                        <option>In Progress</option>
                                        <option>Completed</option>
                                    </select>

                                </div>

                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                <div>

                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        Start Date
                                    </label>

                                    <input
                                        type="date"
                                        name="startdate"
                                        value={form.startdate}
                                        onChange={handleChange}
                                        className={inputStyle}
                                        required
                                    />

                                </div>

                                <div>

                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        Deadline
                                    </label>

                                    <input
                                        type="date"
                                        name="deadline"
                                        value={form.deadline}
                                        min={form.startdate}
                                        onChange={handleChange}
                                        className={inputStyle}
                                        required
                                    />

                                </div>

                            </div>

                            <div className="flex gap-3 pt-4">

                                <button
                                    type="button"
                                    onClick={closeForm}
                                    disabled={saving}
                                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl py-3 font-semibold cursor-pointer"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl py-3 font-semibold cursor-pointer disabled:opacity-50"
                                >
                                    {saving
                                        ? "Saving..."
                                        : editId
                                        ? "Update Project"
                                        : "Create Project"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

            {deleteId && (

                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">

                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 text-center">

                        <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-3xl mx-auto">
                            !
                        </div>

                        <h2 className="text-2xl font-bold text-slate-800 mt-5">
                            Delete Project?
                        </h2>

                        <p className="text-slate-500 mt-3">
                            Are you sure you want to delete this project?
                            This action cannot be undone.
                        </p>

                        <div className="flex gap-3 mt-7">

                            <button
                                onClick={() => setDeleteId(null)}
                                disabled={saving}
                                className="flex-1 bg-slate-100 hover:bg-slate-200 rounded-xl py-3 text-slate-600 font-semibold cursor-pointer"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleDelete}
                                disabled={saving}
                                className="flex-1 bg-red-600 hover:bg-red-700 text-white rounded-xl py-3 font-semibold cursor-pointer disabled:opacity-50"
                            >
                                {saving ? "Deleting..." : "Delete"}
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>

    );
}

export default Projects;
