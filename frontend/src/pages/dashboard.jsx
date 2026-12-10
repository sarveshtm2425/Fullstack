
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/api";

function Dashboard() {

    const navigate = useNavigate();

    const [tasks, setTasks] = useState([]);
    const [projects, setProjects] = useState([]);

    const [loading, setLoading] = useState(true);
    const [projectLoading, setProjectLoading] = useState(true);

    const [error, setError] = useState("");
    const [projectError, setProjectError] = useState("");

    const auth = () => ({
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }
    });

    const getTasks = async () => {
        try {

            setLoading(true);
            setError("");

            const response = await API.get(
                "/api/tasks/gettasks",
                auth()
            );

            if (response.data.success === true) {
                setTasks(response.data.data);
            } else {
                setError("Failed to load tasks");
            }

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Failed to load tasks"
            );

        } finally {
            setLoading(false);
        }
    };

    const getProjects = async () => {
        try {

            setProjectLoading(true);
            setProjectError("");

            const response = await API.get(
                "/api/projects/getprojects",
                auth()
            );

            if (response.data.success === true) {
                setProjects(response.data.data);
            } else {
                setProjectError("Failed to load projects");
            }

        } catch (error) {

            setProjectError(
                error.response?.data?.message ||
                "Failed to load projects"
            );

        } finally {
            setProjectLoading(false);
        }
    };

    useEffect(() => {

        if (!localStorage.getItem("token")) {
            navigate("/", { replace: true });
            return;
        }

        getTasks();
        getProjects();

    }, [navigate]);

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/", { replace: true });
    };

    const totalTasks = tasks.length;

    const pendingTasks = tasks.filter(
        task => task.status === "Pending"
    ).length;

    const inprogressTasks = tasks.filter(
        task => task.status === "In Progress"
    ).length;

    const completedTasks = tasks.filter(
        task => task.status === "Completed"
    ).length;

    const taskProgress = totalTasks
        ? Math.round(completedTasks / totalTasks * 100)
        : 0;

    const totalProjects = projects.length;

    const pendingProjects = projects.filter(
        project => project.status === "Pending"
    ).length;

    const inprogressProjects = projects.filter(
        project => project.status === "In Progress"
    ).length;

    const completedProjects = projects.filter(
        project => project.status === "Completed"
    ).length;

    const projectProgress = totalProjects
        ? Math.round(completedProjects / totalProjects * 100)
        : 0;

    const recentTasks = [...tasks].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    ).slice(0, 5);

    const recentProjects = [...projects].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    ).slice(0, 5);

    const taskStats = [
        {
            title: "Total Tasks",
            count: totalTasks,
            icon: "▤",
            color: "text-indigo-600",
            bg: "bg-indigo-100",
            bar: "bg-indigo-500"
        },
        {
            title: "Pending Tasks",
            count: pendingTasks,
            icon: "◷",
            color: "text-amber-600",
            bg: "bg-amber-100",
            bar: "bg-amber-500"
        },
        {
            title: "In Progress",
            count: inprogressTasks,
            icon: "↗",
            color: "text-blue-600",
            bg: "bg-blue-100",
            bar: "bg-blue-500"
        },
        {
            title: "Completed Tasks",
            count: completedTasks,
            icon: "✓",
            color: "text-emerald-600",
            bg: "bg-emerald-100",
            bar: "bg-emerald-500"
        }
    ];

    const projectStats = [
        {
            title: "Total Projects",
            count: totalProjects,
            icon: "▣",
            color: "text-pink-600",
            bg: "bg-pink-100",
            bar: "bg-pink-500"
        },
        {
            title: "Pending Projects",
            count: pendingProjects,
            icon: "◷",
            color: "text-amber-600",
            bg: "bg-amber-100",
            bar: "bg-amber-500"
        },
        {
            title: "In Progress",
            count: inprogressProjects,
            icon: "↗",
            color: "text-blue-600",
            bg: "bg-blue-100",
            bar: "bg-blue-500"
        },
        {
            title: "Completed Projects",
            count: completedProjects,
            icon: "✓",
            color: "text-emerald-600",
            bg: "bg-emerald-100",
            bar: "bg-emerald-500"
        }
    ];

    const statusColors = {
        Pending: "bg-amber-100 text-amber-700",
        "In Progress": "bg-blue-100 text-blue-700",
        Completed: "bg-emerald-100 text-emerald-700"
    };

    const priorityColors = {
        High: "bg-red-100 text-red-600",
        Medium: "bg-orange-100 text-orange-600",
        Low: "bg-green-100 text-green-600"
    };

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

    const renderStats = (stats, total, isLoading, apiError) => (

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

            {stats.map(item => (

                <div
                    key={item.title}
                    className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:-translate-y-1 transition duration-300"
                >

                    <div className="flex flex-wrap items-center gap-3">

                        <div className={`${item.bg} ${item.color} w-12 h-12 rounded-xl flex items-center justify-center text-2xl`}>
                            {item.icon}
                        </div>

                        <div>

                            <p className="text-sm font-medium text-slate-500">
                                {item.title}
                            </p>

                            <h2 className={`text-3xl font-bold ${item.color}`}>
                                {isLoading || apiError ? "—" : item.count}
                            </h2>

                        </div>

                    </div>

                    <div className="w-full h-1.5 bg-slate-100 rounded-full mt-5 overflow-hidden">

                        <div
                            className={`${item.bar} h-full rounded-full transition-all duration-500`}
                            style={{
                                width: `${!apiError && total
                                    ? item.count / total * 100
                                    : 0}%`
                            }}
                        />

                    </div>

                </div>

            ))}

        </div>
    );

    const renderProgress = (
        title,
        total,
        completed,
        inprogress,
        pending,
        progress,
        unit,
        circleColor,
        textColor,
        isLoading,
        apiError,
        retry
    ) => (

        <div className="bg-white rounded-3xl shadow-lg p-6 sm:p-8">

            <h2 className="text-2xl font-bold text-slate-800 mb-6">
                {title}
            </h2>

            {isLoading ? (

                <p className="text-center text-slate-500 py-8">
                    Loading...
                </p>

            ) : apiError ? (

                <div className="text-center py-8">

                    <p className="text-red-500">
                        {apiError}
                    </p>

                    <button
                        onClick={retry}
                        className="text-indigo-600 font-semibold mt-3 cursor-pointer"
                    >
                        Retry
                    </button>

                </div>

            ) : (

                <div className="flex flex-col sm:flex-row items-center justify-between gap-8">

                    <div className="w-full sm:w-2/3 space-y-5">

                        {[
                            {
                                title: "Completed",
                                count: completed,
                                color: "bg-emerald-500"
                            },
                            {
                                title: "In Progress",
                                count: inprogress,
                                color: "bg-blue-500"
                            },
                            {
                                title: "Pending",
                                count: pending,
                                color: "bg-amber-500"
                            }
                        ].map(item => (

                            <div key={item.title}>

                                <div className="flex justify-between items-center mb-2">

                                    <div className="flex items-center gap-2">

                                        <span className={`${item.color} w-3 h-3 rounded-full`} />

                                        <p className="text-sm font-medium text-slate-600">
                                            {item.title}
                                        </p>

                                    </div>

                                    <p className="text-sm font-semibold text-slate-700">
                                        {item.count} {unit}
                                    </p>

                                </div>

                                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">

                                    <div
                                        className={`${item.color} h-full rounded-full transition-all duration-500`}
                                        style={{
                                            width: `${total
                                                ? item.count / total * 100
                                                : 0}%`
                                        }}
                                    />

                                </div>

                            </div>

                        ))}

                    </div>

                    <div
                        className="w-40 h-40 rounded-full flex items-center justify-center shrink-0"
                        style={{
                            background: `conic-gradient(
                                ${circleColor} ${progress}%,
                                #e2e8f0 0
                            )`
                        }}
                    >

                        <div className="w-[136px] h-[136px] bg-white rounded-full flex flex-col items-center justify-center">

                            <h2 className={`text-4xl font-bold ${textColor}`}>
                                {progress}%
                            </h2>

                            <p className="text-sm text-slate-500 mt-1">
                                Completed
                            </p>

                        </div>

                    </div>

                </div>

            )}

        </div>
    );

    const renderRecentTable = (
        title,
        data,
        nameKey,
        dateKey,
        route,
        nameLabel,
        dateLabel,
        isLoading,
        apiError
    ) => (

        <div className="bg-white rounded-3xl shadow-lg p-5 sm:p-7">

            <div className="flex justify-between items-center gap-3 mb-6">

                <h2 className="text-2xl font-bold text-slate-800">
                    {title}
                </h2>

                <button
                    onClick={() => navigate(route)}
                    className="text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-lg font-semibold cursor-pointer whitespace-nowrap"
                >
                    View All →
                </button>

            </div>

            <div className="overflow-x-auto">

                <table className="w-full min-w-[600px] text-left text-sm">

                    <thead className="bg-slate-50 text-slate-500">

                        <tr>
                            <th className="p-4 rounded-l-lg">S.No</th>
                            <th className="p-4">{nameLabel}</th>
                            <th className="p-4">Priority</th>
                            <th className="p-4">Status</th>
                            <th className="p-4 rounded-r-lg">{dateLabel}</th>
                        </tr>

                    </thead>

                    <tbody>

                        {isLoading ? (

                            <tr>
                                <td colSpan="5" className="p-10 text-center text-slate-400">
                                    Loading...
                                </td>
                            </tr>

                        ) : apiError ? (

                            <tr>
                                <td colSpan="5" className="p-10 text-center text-red-500">
                                    {apiError}
                                </td>
                            </tr>

                        ) : data.length === 0 ? (

                            <tr>
                                <td colSpan="5" className="p-10 text-center text-slate-400">
                                    No records available
                                </td>
                            </tr>

                        ) : (

                            data.map((item, index) => (

                                <tr
                                    key={item._id}
                                    className="border-b border-slate-100 hover:bg-indigo-50/50 transition"
                                >

                                    <td className="p-4 text-slate-400">
                                        {index + 1}
                                    </td>

                                    <td className="p-4 font-semibold text-slate-800">
                                        {item[nameKey]}
                                    </td>

                                    <td className="p-4">

                                        <span className={`${priorityColors[item.priority]} px-3 py-1 rounded-lg text-xs font-semibold`}>
                                            {item.priority}
                                        </span>

                                    </td>

                                    <td className="p-4">

                                        <span className={`${statusColors[item.status]} px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap`}>
                                            {item.status}
                                        </span>

                                    </td>

                                    <td className="p-4 text-slate-500 whitespace-nowrap">
                                        {formatDate(item[dateKey])}
                                    </td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );

    return (

        <div className="min-h-screen bg-gradient-to-br from-blue-400 to-pink-400 p-4 sm:p-8">

            <div className="max-w-7xl mx-auto space-y-6">

                <div className="bg-white rounded-2xl shadow-lg px-6 py-5 flex justify-between items-center">

                    <div className="flex items-center gap-3">

                        <div className="w-11 h-11 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center text-2xl">
                            ▦
                        </div>

                        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
                            Dashboard
                        </h1>

                    </div>

                    <button
                        onClick={logout}
                        className="bg-red-50 hover:bg-red-100 text-red-600 px-5 py-2.5 rounded-xl font-semibold cursor-pointer transition"
                    >
                        Logout
                    </button>

                </div>

                <div className="space-y-3">

                    <h2 className="text-xl font-bold text-slate-800">
                        Task Overview
                    </h2>

                    {renderStats(
                        taskStats,
                        totalTasks,
                        loading,
                        error
                    )}

                </div>

                <div className="space-y-3">

                    <h2 className="text-xl font-bold text-slate-800">
                        Project Overview
                    </h2>

                    {renderStats(
                        projectStats,
                        totalProjects,
                        projectLoading,
                        projectError
                    )}

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div className="bg-white rounded-3xl shadow-lg p-7 hover:-translate-y-1 transition duration-300">

                        <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600">

                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="1.5"
                                stroke="currentColor"
                                className="w-8 h-8"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M3 7V5a2 2 0 0 1 2-2h4l3 3h7a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"
                                />
                            </svg>

                        </div>

                        <h2 className="text-2xl font-bold text-slate-800 mt-5">
                            Projects
                        </h2>

                        <p className="text-slate-500 mt-2">
                            View and manage your projects.
                        </p>

                        <button
                            onClick={() => navigate("/projects")}
                            className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-5 py-3.5 font-semibold flex justify-between items-center cursor-pointer transition"
                        >
                            Open Projects
                            <span className="text-xl">→</span>
                        </button>

                    </div>

                    <div className="bg-white rounded-3xl shadow-lg p-7 hover:-translate-y-1 transition duration-300">

                        <div className="w-16 h-16 bg-pink-100 rounded-2xl flex items-center justify-center text-pink-600">

                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="1.5"
                                stroke="currentColor"
                                className="w-8 h-8"
                            >
                                <rect
                                    x="5"
                                    y="4"
                                    width="14"
                                    height="17"
                                    rx="2"
                                />
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M9 4V2h6v2M8 10l2 2 5-5M8 16h8"
                                />
                            </svg>

                        </div>

                        <h2 className="text-2xl font-bold text-slate-800 mt-5">
                            Task Manager
                        </h2>

                        <p className="text-slate-500 mt-2">
                            Create, edit and manage your tasks.
                        </p>

                        <button
                            onClick={() => navigate("/tasks")}
                            className="w-full mt-6 bg-pink-600 hover:bg-pink-700 text-white rounded-xl px-5 py-3.5 font-semibold flex justify-between items-center cursor-pointer transition"
                        >
                            Open Tasks
                            <span className="text-xl">→</span>
                        </button>

                    </div>

                </div>

                {renderProgress(
                    "Overall Task Progress",
                    totalTasks,
                    completedTasks,
                    inprogressTasks,
                    pendingTasks,
                    taskProgress,
                    "Tasks",
                    "#6366f1",
                    "text-indigo-600",
                    loading,
                    error,
                    getTasks
                )}

                {renderProgress(
                    "Overall Project Progress",
                    totalProjects,
                    completedProjects,
                    inprogressProjects,
                    pendingProjects,
                    projectProgress,
                    "Projects",
                    "#db2777",
                    "text-pink-600",
                    projectLoading,
                    projectError,
                    getProjects
                )}

                {renderRecentTable(
                    "Recent Tasks",
                    recentTasks,
                    "taskname",
                    "duedate",
                    "/tasks",
                    "Task Name",
                    "Due Date",
                    loading,
                    error
                )}

                {renderRecentTable(
                    "Recent Projects",
                    recentProjects,
                    "projectname",
                    "deadline",
                    "/projects",
                    "Project Name",
                    "Deadline",
                    projectLoading,
                    projectError
                )}

            </div>

        </div>
    );
}

export default Dashboard;
