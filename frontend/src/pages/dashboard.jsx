
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/api";

function Dashboard() {

    const navigate = useNavigate();

    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const getTasks = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get(
                "/api/tasks/gettasks",
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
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

    useEffect(() => {

        if (!localStorage.getItem("token")) {
            navigate("/", { replace: true });
            return;
        }

        getTasks();

    }, [navigate]);

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/", { replace: true });
    };

    const total = tasks.length;

    const pending = tasks.filter(
        task => task.status === "Pending"
    ).length;

    const inprogress = tasks.filter(
        task => task.status === "In Progress"
    ).length;

    const completed = tasks.filter(
        task => task.status === "Completed"
    ).length;

    const progress = total
        ? Math.round((completed / total) * 100)
        : 0;

    const recenttasks = tasks.slice(0, 5);

    const stats = [
        {
            title: "Total Tasks",
            count: total,
            icon: "▤",
            color: "text-indigo-600",
            bg: "bg-indigo-50",
            bar: "bg-indigo-500"
        },
        {
            title: "Pending",
            count: pending,
            icon: "◷",
            color: "text-amber-600",
            bg: "bg-amber-50",
            bar: "bg-amber-500"
        },
        {
            title: "In Progress",
            count: inprogress,
            icon: "↗",
            color: "text-blue-600",
            bg: "bg-blue-50",
            bar: "bg-blue-500"
        },
        {
            title: "Completed",
            count: completed,
            icon: "✓",
            color: "text-emerald-600",
            bg: "bg-emerald-50",
            bar: "bg-emerald-500"
        }
    ];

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

                {error && (
                    <div className="bg-red-50 text-red-600 rounded-xl p-4 flex justify-between items-center gap-3">

                        <span>{error}</span>

                        <button
                            onClick={getTasks}
                            className="font-semibold underline cursor-pointer"
                        >
                            Retry
                        </button>

                    </div>
                )}

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

                    {stats.map(item => (

                        <div
                            key={item.title}
                            className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg hover:-translate-y-1 transition duration-300"
                        >

                            <div className="flex flex-wrap items-center gap-3">

                                <div className={`${item.bg} ${item.color} w-12 h-12 rounded-xl flex items-center justify-center text-2xl`}>
                                    {item.icon}
                                </div>

                                <div>

                                    <p className="text-sm font-medium text-slate-500">
                                        {item.title}
                                    </p>

                                    <h2 className="text-3xl font-bold text-slate-800">
                                        {loading || error ? "—" : item.count}
                                    </h2>

                                </div>

                            </div>

                            <div className="w-full h-1.5 bg-slate-100 rounded-full mt-5 overflow-hidden">

                                <div
                                    className={`${item.bar} h-full rounded-full transition-all duration-500`}
                                    style={{
                                        width: `${!error && total ? item.count / total * 100 : 0}%`
                                    }}
                                />

                            </div>

                        </div>

                    ))}

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div className="bg-white rounded-3xl shadow-lg p-7 hover:-translate-y-1 transition duration-300">

                        <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 text-3xl">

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

                <div className="bg-white rounded-3xl shadow-lg p-6 sm:p-8">

                    <h2 className="text-2xl font-bold text-slate-800 mb-6">
                        Overall Progress
                    </h2>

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
                                            {loading || error ? "—" : `${item.count} Tasks`}
                                        </p>

                                    </div>

                                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">

                                        <div
                                            className={`${item.color} h-full rounded-full transition-all duration-500`}
                                            style={{
                                                width: `${!error && total ? item.count / total * 100 : 0}%`
                                            }}
                                        />

                                    </div>

                                </div>

                            ))}

                        </div>

                        <div
                            className="w-40 h-40 rounded-full flex items-center justify-center shrink-0"
                            style={{
                                background: `conic-gradient(#6366f1 ${error ? 0 : progress}%, #e2e8f0 0)`
                            }}
                        >

                            <div className="w-[136px] h-[136px] bg-white rounded-full flex flex-col items-center justify-center">

                                <h2 className="text-4xl font-bold text-indigo-600">
                                    {loading || error ? "—" : `${progress}%`}
                                </h2>

                                <p className="text-sm text-slate-500 mt-1">
                                    Completed
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

                <div className="bg-white rounded-3xl shadow-lg p-5 sm:p-7">

                    <div className="flex justify-between items-center gap-3 mb-6">

                        <h2 className="text-2xl font-bold text-slate-800">
                            Recent Tasks
                        </h2>

                        <button
                            onClick={() => navigate("/tasks")}
                            className="text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-lg font-semibold cursor-pointer"
                        >
                            View All →
                        </button>

                    </div>

                    <div className="overflow-x-auto">

                        <table className="w-full min-w-[600px] text-left text-sm">

                            <thead className="bg-slate-50 text-slate-500">

                                <tr>
                                    <th className="p-4 rounded-l-lg">S.No</th>
                                    <th className="p-4">Task Name</th>
                                    <th className="p-4">Priority</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4 rounded-r-lg">Due Date</th>
                                </tr>

                            </thead>

                            <tbody>

                                {loading ? (

                                    <tr>
                                        <td colSpan="5" className="p-10 text-center text-slate-400">
                                            Loading tasks...
                                        </td>
                                    </tr>

                                ) : error ? (

                                    <tr>
                                        <td colSpan="5" className="p-10 text-center text-red-500">
                                            Unable to load tasks
                                        </td>
                                    </tr>

                                ) : recenttasks.length === 0 ? (

                                    <tr>
                                        <td colSpan="5" className="p-10 text-center text-slate-400">
                                            No tasks available
                                        </td>
                                    </tr>

                                ) : (

                                    recenttasks.map((task, index) => (

                                        <tr
                                            key={task._id}
                                            className="border-b border-slate-100 hover:bg-indigo-50/50 transition"
                                        >

                                            <td className="p-4 text-slate-400">
                                                {index + 1}
                                            </td>

                                            <td className="p-4 font-semibold text-slate-800">
                                                {task.taskname}
                                            </td>

                                            <td className="p-4">

                                                <span className={`px-3 py-1 rounded-lg text-xs font-semibold
                                                    ${task.priority === "High"
                                                        ? "bg-red-50 text-red-600"
                                                        : task.priority === "Medium"
                                                        ? "bg-amber-50 text-amber-600"
                                                        : "bg-green-50 text-green-600"
                                                    }`}
                                                >
                                                    {task.priority}
                                                </span>

                                            </td>

                                            <td className="p-4">

                                                <div className={`flex items-center gap-2 whitespace-nowrap
                                                    ${task.status === "Completed"
                                                        ? "text-emerald-600"
                                                        : task.status === "In Progress"
                                                        ? "text-blue-600"
                                                        : "text-amber-600"
                                                    }`}
                                                >

                                                    <span className="w-2 h-2 bg-current rounded-full" />

                                                    {task.status}

                                                </div>

                                            </td>

                                            <td className="p-4 text-slate-500 whitespace-nowrap">

                                                {task.duedate
                                                    ? new Date(task.duedate).toLocaleDateString("en-IN", {
                                                        timeZone: "UTC"
                                                    })
                                                    : "—"}

                                            </td>

                                        </tr>

                                    ))

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default Dashboard;
