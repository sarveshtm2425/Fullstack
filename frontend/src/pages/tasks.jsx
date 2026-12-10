
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/api";

function Tasks() {

    const navigate = useNavigate();

    const [tasks, setTasks] = useState([]);
    const [showform, setShowform] = useState(false);
    const [filter, setFilter] = useState("All");
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [error, setError] = useState("");

    const [taskdata, setTaskdata] = useState({
        taskname: "",
        description: "",
        priority: "Medium",
        status: "Pending",
        duedate: ""
    });

    const getTasks = async () => {
        try {
            setFetching(true);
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
            setFetching(false);
        }
    };

    useEffect(() => {
        getTasks();
    }, []);

    const handlechange = (e) => {
        setTaskdata({
            ...taskdata,
            [e.target.name]: e.target.value
        });
    };

    const handlesubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await API.post(
                "/api/tasks/createtask",
                taskdata,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            if (response.data.success === true) {

                alert("Task created successfully");

                setTaskdata({
                    taskname: "",
                    description: "",
                    priority: "Medium",
                    status: "Pending",
                    duedate: ""
                });

                setShowform(false);
                setFilter("All");
                getTasks();
            }

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Failed to create task"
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

    const progress = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    const filteredtasks = filter === "All"
        ? tasks
        : tasks.filter(task => task.status === filter);

    const inputstyle = "w-full border border-gray-300 rounded-lg p-3 mt-1 outline-none focus:border-pink-500";

    return (

        <div className="min-h-screen bg-gradient-to-br from-blue-400 to-pink-400 p-4 sm:p-8">

            <div className="max-w-6xl mx-auto space-y-6">

                <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">

                    <div className="flex flex-wrap justify-between items-center gap-3 mb-6">

                        <div>
                            <h1 className="text-3xl font-bold text-gray-800">
                                Task Manager
                            </h1>

                            <p className="text-gray-500 mt-1">
                                Create, manage and track your tasks
                            </p>
                        </div>

                        <button
                            onClick={() => navigate("/dashboard")}
                            className="text-pink-600 font-medium hover:underline cursor-pointer"
                        >
                            Back to Dashboard
                        </button>

                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

                        <div className="bg-gray-100 border border-gray-200 rounded-xl p-5">

                            <p className="text-sm font-medium text-gray-600">
                                TOTAL TASKS
                            </p>

                            <h2 className="text-3xl font-bold mt-2">
                                {total}
                            </h2>

                        </div>

                        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-5">

                            <p className="text-sm font-medium text-yellow-700">
                                PENDING
                            </p>

                            <h2 className="text-3xl font-bold text-yellow-700 mt-2">
                                {pending}
                            </h2>

                        </div>

                        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">

                            <p className="text-sm font-medium text-blue-700">
                                IN PROGRESS
                            </p>

                            <h2 className="text-3xl font-bold text-blue-700 mt-2">
                                {inprogress}
                            </h2>

                        </div>

                        <div className="bg-green-50 border border-green-200 rounded-xl p-5">

                            <p className="text-sm font-medium text-green-700">
                                COMPLETED
                            </p>

                            <h2 className="text-3xl font-bold text-green-700 mt-2">
                                {completed}
                            </h2>

                        </div>

                    </div>

                    <div className="mt-6">

                        <div className="flex justify-between items-center gap-2 mb-2">

                            <p className="font-medium text-gray-700">
                                Overall Progress
                            </p>

                            <p className="text-sm text-gray-600">
                                {completed} of {total} completed ({progress}%)
                            </p>

                        </div>

                        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">

                            <div
                                className="bg-pink-500 h-full rounded-full transition-all duration-500"
                                style={{ width: `${progress}%` }}
                            />

                        </div>

                    </div>

                </div>

                <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">

                    <div className="flex justify-between items-center gap-3 mb-6">

                        <h2 className="text-2xl font-bold text-gray-800">
                            Tasks
                        </h2>

                        <button
                            onClick={() => setShowform(true)}
                            className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-3 rounded-lg font-medium cursor-pointer"
                        >
                            + Create Task
                        </button>

                    </div>

                    <div className="flex flex-wrap justify-end gap-2 mb-5">

                        {["All", "Pending", "In Progress", "Completed"].map((item) => (

                            <button
                                key={item}
                                onClick={() => setFilter(item)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium cursor-pointer transition
                                    ${filter === item
                                        ? "bg-pink-500 text-white"
                                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                    }`}
                            >
                                {item}
                            </button>

                        ))}

                    </div>

                    {error && (

                        <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-4">
                            {error}
                        </div>

                    )}

                    <div className="overflow-x-auto border border-gray-200 rounded-xl">

                        <table className="w-full text-left">

                            <thead className="bg-gray-100 text-gray-700">

                                <tr>
                                    <th className="p-4">S.No</th>
                                    <th className="p-4">Task Name</th>
                                    <th className="p-4">Description</th>
                                    <th className="p-4">Priority</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4">Due Date</th>
                                </tr>

                            </thead>

                            <tbody>

                                {fetching ? (

                                    <tr>
                                        <td colSpan="6" className="text-center p-10 text-gray-500">
                                            Loading tasks...
                                        </td>
                                    </tr>

                                ) : error ? (

                                    <tr>
                                        <td colSpan="6" className="text-center p-10 text-gray-500">
                                            Unable to display tasks
                                        </td>
                                    </tr>

                                ) : filteredtasks.length === 0 ? (

                                    <tr>
                                        <td colSpan="6" className="text-center p-10 text-gray-500">
                                            No tasks found
                                        </td>
                                    </tr>

                                ) : (

                                    filteredtasks.map((task, index) => (

                                        <tr
                                            key={task._id}
                                            className="border-t border-gray-200 hover:bg-pink-50"
                                        >

                                            <td className="p-4">
                                                {index + 1}
                                            </td>

                                            <td className="p-4 font-medium">
                                                {task.taskname}
                                            </td>

                                            <td className="p-4">
                                                {task.description}
                                            </td>

                                            <td className="p-4">

                                                <span className={`px-3 py-1 rounded-full text-sm
                                                    ${task.priority === "High"
                                                        ? "bg-red-100 text-red-700"
                                                        : task.priority === "Medium"
                                                        ? "bg-yellow-100 text-yellow-700"
                                                        : "bg-green-100 text-green-700"
                                                    }`}
                                                >
                                                    {task.priority}
                                                </span>

                                            </td>

                                            <td className="p-4">

                                                <span className={`px-3 py-1 rounded-full text-sm whitespace-nowrap
                                                    ${task.status === "Completed"
                                                        ? "bg-green-100 text-green-700"
                                                        : task.status === "In Progress"
                                                        ? "bg-blue-100 text-blue-700"
                                                        : "bg-yellow-100 text-yellow-700"
                                                    }`}
                                                >
                                                    {task.status}
                                                </span>

                                            </td>

                                            <td className="p-4 whitespace-nowrap">

                                                {new Date(task.duedate).toLocaleDateString("en-IN")}

                                            </td>

                                        </tr>

                                    ))

                                )}

                            </tbody>

                        </table>

                    </div>

                    <p className="text-sm text-gray-500 mt-4">
                        Showing {filteredtasks.length} of {total} tasks
                    </p>

                </div>

            </div>

            {showform && (

                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">

                    <form
                        onSubmit={handlesubmit}
                        className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl p-6 sm:p-8"
                    >

                        <div className="flex justify-between items-center mb-6">

                            <h2 className="text-2xl font-bold text-gray-800">
                                Add New Task
                            </h2>

                            <button
                                type="button"
                                disabled={loading}
                                onClick={() => setShowform(false)}
                                className="text-3xl text-gray-500 hover:text-red-500 cursor-pointer"
                            >
                                &times;
                            </button>

                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                            <div>

                                <label className="font-medium text-gray-700">
                                    Task Name
                                </label>

                                <input
                                    type="text"
                                    name="taskname"
                                    placeholder="Enter task name"
                                    value={taskdata.taskname}
                                    onChange={handlechange}
                                    required
                                    className={inputstyle}
                                />

                            </div>

                            <div>

                                <label className="font-medium text-gray-700">
                                    Priority
                                </label>

                                <select
                                    name="priority"
                                    value={taskdata.priority}
                                    onChange={handlechange}
                                    className={inputstyle}
                                >
                                    <option value="Low">Low</option>
                                    <option value="Medium">Medium</option>
                                    <option value="High">High</option>
                                </select>

                            </div>

                            <div>

                                <label className="font-medium text-gray-700">
                                    Due Date
                                </label>

                                <input
                                    type="date"
                                    name="duedate"
                                    value={taskdata.duedate}
                                    onChange={handlechange}
                                    required
                                    className={inputstyle}
                                />

                            </div>

                            <div>

                                <label className="font-medium text-gray-700">
                                    Status
                                </label>

                                <select
                                    name="status"
                                    value={taskdata.status}
                                    onChange={handlechange}
                                    className={inputstyle}
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Completed">Completed</option>
                                </select>

                            </div>

                            <div className="sm:col-span-2">

                                <label className="font-medium text-gray-700">
                                    Description
                                </label>

                                <textarea
                                    name="description"
                                    placeholder="Enter task description"
                                    value={taskdata.description}
                                    onChange={handlechange}
                                    rows="4"
                                    required
                                    className={inputstyle}
                                />

                            </div>

                        </div>

                        <div className="flex justify-end gap-3 mt-6">

                            <button
                                type="button"
                                disabled={loading}
                                onClick={() => setShowform(false)}
                                className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-lg cursor-pointer"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-lg font-medium cursor-pointer disabled:opacity-50"
                            >
                                {loading ? "Creating..." : "ADD TASK"}
                            </button>

                        </div>

                    </form>

                </div>

            )}

        </div>

    );
}

export default Tasks;
