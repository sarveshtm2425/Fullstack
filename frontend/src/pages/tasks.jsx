
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/api";

function Tasks() {

    const navigate = useNavigate();

    const initialdata = {
        taskname: "",
        description: "",
        priority: "Medium",
        status: "Pending",
        duedate: ""
    };

    const [tasks, setTasks] = useState([]);
    const [taskdata, setTaskdata] = useState(initialdata);
    const [showform, setShowform] = useState(false);
    const [editid, setEditid] = useState(null);
    const [deletetask, setDeletetask] = useState(null);
    const [filter, setFilter] = useState("All");
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [error, setError] = useState("");
    const [formerror, setFormerror] = useState("");
    const [message, setMessage] = useState("");

    const authconfig = () => ({
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }
    });

    const getTasks = async () => {
        try {

            setFetching(true);
            setError("");

            const response = await API.get(
                "/api/tasks/gettasks",
                authconfig()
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
            setFetching(false);
        }
    };

    useEffect(() => {
        getTasks();
    }, []);

    useEffect(() => {
        if (message) {
            const timer = setTimeout(() => {
                setMessage("");
            }, 3000);

            return () => clearTimeout(timer);
        }
    }, [message]);

    const handlechange = (e) => {
        setTaskdata({
            ...taskdata,
            [e.target.name]: e.target.value
        });
    };

    const opencreate = () => {
        setTaskdata(initialdata);
        setEditid(null);
        setFormerror("");
        setShowform(true);
    };

    const openedit = (task) => {
        setEditid(task._id);
        setFormerror("");

        setTaskdata({
            taskname: task.taskname,
            description: task.description,
            priority: task.priority,
            status: task.status,
            duedate: task.duedate.split("T")[0]
        });

        setShowform(true);
    };

    const closeform = () => {
        setShowform(false);
        setEditid(null);
        setTaskdata(initialdata);
        setFormerror("");
    };

    const handlesubmit = async (e) => {
        e.preventDefault();

        try {

            setLoading(true);
            setFormerror("");

            let response;

            if (editid) {

                response = await API.put(
                    `/api/tasks/updatetask/${editid}`,
                    taskdata,
                    authconfig()
                );

            } else {

                response = await API.post(
                    "/api/tasks/createtask",
                    taskdata,
                    authconfig()
                );

            }

            if (response.data.success === true) {

                setMessage(response.data.message);
                closeform();
                setFilter("All");
                await getTasks();

            } else {
                setFormerror(
                    response.data.message || "Operation failed"
                );
            }

        } catch (error) {
            setFormerror(
                error.response?.data?.message ||
                "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    };

    const handledelete = async () => {

        if (!deletetask) return;

        try {

            setLoading(true);
            setFormerror("");

            const response = await API.delete(
                `/api/tasks/deletetask/${deletetask._id}`,
                authconfig()
            );

            if (response.data.success === true) {

                setMessage("Task deleted successfully");
                setDeletetask(null);
                await getTasks();

            } else {
                setFormerror(
                    response.data.message || "Failed to delete task"
                );
            }

        } catch (error) {
            setFormerror(
                error.response?.data?.message ||
                "Failed to delete task"
            );
        } finally {
            setLoading(false);
        }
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

    const filteredtasks = filter === "All"
        ? tasks
        : tasks.filter(task => task.status === filter);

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

    const priorities = [
        {
            name: "Low",
            style: "bg-green-50 text-green-700 border-green-200",
            active: "ring-2 ring-green-500"
        },
        {
            name: "Medium",
            style: "bg-amber-50 text-amber-700 border-amber-200",
            active: "ring-2 ring-amber-500"
        },
        {
            name: "High",
            style: "bg-red-50 text-red-700 border-red-200",
            active: "ring-2 ring-red-500"
        }
    ];

    const inputstyle =
        "w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 mt-2 outline-none focus:ring-2 focus:ring-indigo-400 transition";

    return (

        <div className="min-h-screen w-full bg-gradient-to-br from-blue-400 to-pink-400 p-4 sm:p-8">

            {message && (
                <div className="fixed top-5 right-5 z-[70] bg-emerald-600 text-white px-6 py-4 rounded-xl shadow-xl">
                    ✓ {message}
                </div>
            )}

            <div className="w-full max-w-7xl mx-auto space-y-6">

                <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 to-indigo-900 rounded-3xl p-6 sm:p-9 shadow-xl text-white">

                    <div className="absolute -top-20 -right-20 w-72 h-72 bg-indigo-400/10 rounded-full"></div>

                    <div className="relative flex flex-wrap items-center justify-between gap-6">

                        <div>

                            <p className="text-indigo-300 text-xs tracking-widest font-semibold">
                                PERSONAL WORKSPACE
                            </p>

                            <h1 className="text-4xl font-bold mt-2">
                                My Tasks
                            </h1>

                            <p className="text-indigo-200 mt-2">
                                Stay organized and make every task count.
                            </p>

                            <button
                                onClick={() => navigate("/dashboard")}
                                className="mt-5 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg text-sm cursor-pointer transition"
                            >
                                ← Back to Dashboard
                            </button>

                        </div>

                        <div
                            className="w-32 h-32 rounded-full flex items-center justify-center"
                            style={{
                                background: `conic-gradient(#a5b4fc ${progress}%, #ffffff20 0)`
                            }}
                        >

                            <div className="w-[108px] h-[108px] rounded-full bg-indigo-950 flex flex-col items-center justify-center">

                                <h2 className="text-3xl font-bold">
                                    {progress}%
                                </h2>

                                <p className="text-xs text-indigo-200">
                                    Completed
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

                    {stats.map((item) => (

                        <div
                            key={item.title}
                            className="bg-white rounded-2xl p-5 shadow-md hover:-translate-y-1 transition duration-300"
                        >

                            <div className="flex items-center gap-3">

                                <div className={`${item.bg} ${item.color} w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0`}>
                                    {item.icon}
                                </div>

                                <div>

                                    <p className="text-sm text-slate-500">
                                        {item.title}
                                    </p>

                                    <h2 className="text-3xl font-bold text-slate-800">
                                        {item.count}
                                    </h2>

                                </div>

                            </div>

                            <div className="w-full h-1.5 bg-slate-100 rounded-full mt-5 overflow-hidden">

                                <div
                                    className={`${item.bar} h-full rounded-full transition-all duration-500`}
                                    style={{
                                        width: `${total ? item.count / total * 100 : 0}%`
                                    }}
                                />

                            </div>

                        </div>

                    ))}

                </div>

                <div className="bg-white rounded-3xl shadow-xl p-4 sm:p-7">

                    <div className="flex flex-wrap justify-between items-center gap-4 mb-6">

                        <div>

                            <h2 className="text-2xl font-bold text-slate-800">
                                Task Overview
                            </h2>

                            <p className="text-slate-400 text-sm mt-1">
                                Manage and track your activities
                            </p>

                        </div>

                        <button
                            onClick={opencreate}
                            className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg cursor-pointer transition"
                        >
                            + Create Task
                        </button>

                    </div>

                    <div className="flex gap-6 border-b border-slate-200 overflow-x-auto mb-5">

                        {["All", "Pending", "In Progress", "Completed"].map(item => (

                            <button
                                key={item}
                                onClick={() => setFilter(item)}
                                className={`pb-3 border-b-2 text-sm font-medium whitespace-nowrap cursor-pointer transition
                                    ${filter === item
                                        ? "border-indigo-600 text-indigo-600"
                                        : "border-transparent text-slate-500 hover:text-indigo-600"
                                    }`}
                            >
                                {item === "All" ? "All Tasks" : item}
                            </button>

                        ))}

                    </div>

                    {error && (

                        <div className="flex justify-between items-center gap-3 bg-red-50 text-red-600 p-4 rounded-xl mb-4">

                            <span>{error}</span>

                            <button
                                onClick={getTasks}
                                className="underline font-semibold cursor-pointer"
                            >
                                Retry
                            </button>

                        </div>

                    )}

                    <div className="overflow-x-auto">

                        <table className="w-full min-w-[850px] text-left text-sm">

                            <thead className="bg-slate-50 text-slate-500">

                                <tr>
                                    <th className="p-4 rounded-l-xl">No.</th>
                                    <th className="p-4">Task Name</th>
                                    <th className="p-4">Description</th>
                                    <th className="p-4">Priority</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4">Due Date</th>
                                    <th className="p-4 rounded-r-xl">Actions</th>
                                </tr>

                            </thead>

                            <tbody>

                                {fetching ? (

                                    <tr>
                                        <td colSpan="7" className="text-center p-12 text-slate-400">
                                            Loading tasks...
                                        </td>
                                    </tr>

                                ) : error ? (

                                    <tr>
                                        <td colSpan="7" className="text-center p-12 text-slate-400">
                                            Unable to display tasks
                                        </td>
                                    </tr>

                                ) : filteredtasks.length === 0 ? (

                                    <tr>

                                        <td colSpan="7" className="text-center p-12">

                                            <div className="w-16 h-16 mx-auto rounded-2xl bg-indigo-50 text-indigo-400 flex items-center justify-center text-3xl mb-4">
                                                ▤
                                            </div>

                                            <h3 className="font-semibold text-slate-700">
                                                No tasks found
                                            </h3>

                                            <p className="text-slate-400 mt-1">
                                                Create a task to get started
                                            </p>

                                            <button
                                                onClick={opencreate}
                                                className="text-indigo-600 font-medium mt-4 cursor-pointer"
                                            >
                                                + Add a task
                                            </button>

                                        </td>

                                    </tr>

                                ) : (

                                    filteredtasks.map((task, index) => (

                                        <tr
                                            key={task._id}
                                            className="border-b border-slate-100 hover:bg-indigo-50/40 transition"
                                        >

                                            <td className="p-4 text-slate-400">
                                                {index + 1}
                                            </td>

                                            <td className="p-4 font-semibold text-slate-800">
                                                {task.taskname}
                                            </td>

                                            <td className="p-4 text-slate-500 max-w-xs break-words">
                                                {task.description}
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

                                                    <span className="w-2 h-2 bg-current rounded-full"></span>

                                                    {task.status}

                                                </div>

                                            </td>

                                            <td className="p-4 text-slate-500 whitespace-nowrap">

                                                {new Date(task.duedate).toLocaleDateString("en-IN", {
                                                    timeZone: "UTC"
                                                })}

                                            </td>

                                            <td className="p-4">

                                                <div className="flex items-center gap-2">

                                                    <button
                                                        onClick={() => openedit(task)}
                                                        className="bg-indigo-50 hover:bg-indigo-100 text-indigo-600 px-3 py-2 rounded-lg font-medium cursor-pointer"
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        onClick={() => {
                                                            setFormerror("");
                                                            setDeletetask(task);
                                                        }}
                                                        className="bg-red-50 hover:bg-red-100 text-red-600 px-3 py-2 rounded-lg font-medium cursor-pointer"
                                                    >
                                                        Delete
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    ))

                                )}

                            </tbody>

                        </table>

                    </div>

                    <div className="text-sm text-slate-400 mt-5">
                        Showing {filteredtasks.length} of {total} tasks
                    </div>

                </div>

            </div>

            {showform && (

                <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">

                    <form
                        onSubmit={handlesubmit}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="task-form-title"
                        className="w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-white rounded-3xl shadow-2xl"
                    >

                        <div className="relative overflow-hidden bg-gradient-to-r from-indigo-700 to-violet-600 p-6 sm:p-8 text-white">

                            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10"></div>

                            <div className="relative flex justify-between items-start gap-4">

                                <div className="flex items-center gap-4">

                                    <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-3xl">
                                        {editid ? "✎" : "+"}
                                    </div>

                                    <div>

                                        <h2 id="task-form-title" className="text-2xl font-bold">
                                            {editid ? "Edit Task" : "Create a new task"}
                                        </h2>

                                        <p className="text-indigo-100 text-sm mt-1">
                                            {editid
                                                ? "Update your task information"
                                                : "Turn your plans into progress"}
                                        </p>

                                    </div>

                                </div>

                                <button
                                    type="button"
                                    aria-label="Close task form"
                                    disabled={loading}
                                    onClick={closeform}
                                    className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-xl text-2xl cursor-pointer"
                                >
                                    ×
                                </button>

                            </div>

                        </div>

                        <div className="p-6 sm:p-8 space-y-5">

                            {formerror && (
                                <div className="bg-red-50 text-red-600 rounded-xl p-3 text-sm">
                                    {formerror}
                                </div>
                            )}

                            <div>

                                <h3 className="font-bold text-slate-800 mb-4">
                                    01 — Task Details
                                </h3>

                                <label className="text-sm font-semibold text-slate-600">

                                    Task Name

                                    <input
                                        type="text"
                                        name="taskname"
                                        value={taskdata.taskname}
                                        onChange={handlechange}
                                        placeholder="What are you working on?"
                                        required
                                        className={inputstyle}
                                    />

                                </label>

                            </div>

                            <div>

                                <label className="text-sm font-semibold text-slate-600">

                                    Description

                                    <textarea
                                        name="description"
                                        value={taskdata.description}
                                        onChange={handlechange}
                                        placeholder="Add some details about your task..."
                                        rows="3"
                                        required
                                        className={`${inputstyle} resize-none`}
                                    />

                                </label>

                            </div>

                            <div className="border-t border-slate-100 pt-5">

                                <h3 className="font-bold text-slate-800 mb-4">
                                    02 — Set Priority
                                </h3>

                                <div className="grid grid-cols-3 gap-3">

                                    {priorities.map(item => (

                                        <button
                                            type="button"
                                            key={item.name}
                                            aria-pressed={taskdata.priority === item.name}
                                            onClick={() => setTaskdata({
                                                ...taskdata,
                                                priority: item.name
                                            })}
                                            className={`border rounded-2xl p-4 flex flex-col items-center gap-2 cursor-pointer transition
                                                ${item.style}
                                                ${taskdata.priority === item.name
                                                    ? item.active
                                                    : "opacity-70 hover:opacity-100"
                                                }`}
                                        >

                                            <span className="text-xl">
                                                ⚑
                                            </span>

                                            <span className="text-sm font-semibold">
                                                {item.name}
                                            </span>

                                        </button>

                                    ))}

                                </div>

                            </div>

                            <div className="border-t border-slate-100 pt-5">

                                <h3 className="font-bold text-slate-800 mb-4">
                                    03 — Schedule & Status
                                </h3>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                    <div>

                                        <label className="text-sm font-semibold text-slate-600">

                                            Status

                                            <select
                                                name="status"
                                                value={taskdata.status}
                                                onChange={handlechange}
                                                className={inputstyle}
                                            >
                                                <option>Pending</option>
                                                <option>In Progress</option>
                                                <option>Completed</option>
                                            </select>

                                        </label>

                                    </div>

                                    <div>

                                        <label className="text-sm font-semibold text-slate-600">

                                            Due Date

                                            <input
                                                type="date"
                                                name="duedate"
                                                value={taskdata.duedate}
                                                onChange={handlechange}
                                                required
                                                className={inputstyle}
                                            />

                                        </label>

                                    </div>

                                </div>

                            </div>

                        </div>

                        <div className="bg-slate-50 border-t border-slate-100 p-5 sm:px-8 flex justify-end gap-3">

                            <button
                                type="button"
                                disabled={loading}
                                onClick={closeform}
                                className="px-6 py-3 bg-white border border-slate-200 text-slate-600 rounded-xl font-medium hover:bg-slate-100 cursor-pointer"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:opacity-90 cursor-pointer disabled:opacity-50"
                            >
                                {loading
                                    ? "Saving..."
                                    : editid
                                    ? "Save Changes"
                                    : "+ Create Task"
                                }
                            </button>

                        </div>

                    </form>

                </div>

            )}

            {deletetask && (

                <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">

                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="delete-title"
                        className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-7 text-center"
                    >

                        <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto text-3xl font-bold">
                            !
                        </div>

                        <h2 id="delete-title" className="text-2xl font-bold text-slate-800 mt-5">
                            Delete Task?
                        </h2>

                        <p className="text-slate-500 mt-3">
                            Are you sure you want to delete
                            <span className="font-semibold text-slate-800">
                                {" "}{deletetask.taskname}
                            </span>?
                        </p>

                        <p className="text-sm text-red-500 mt-2">
                            This action cannot be undone.
                        </p>

                        {formerror && (
                            <p className="text-sm text-red-600 mt-3">
                                {formerror}
                            </p>
                        )}

                        <div className="flex gap-3 mt-7">

                            <button
                                disabled={loading}
                                onClick={() => {
                                    setDeletetask(null);
                                    setFormerror("");
                                }}
                                className="w-1/2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl p-3 font-medium cursor-pointer"
                            >
                                Cancel
                            </button>

                            <button
                                disabled={loading}
                                onClick={handledelete}
                                className="w-1/2 bg-red-600 hover:bg-red-700 text-white rounded-xl p-3 font-semibold cursor-pointer disabled:opacity-50"
                            >
                                {loading ? "Deleting..." : "Delete Task"}
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>

    );
}

export default Tasks;
