
import { useState } from "react";
import API from "../components/api";

function Tasks() {

    const [taskdata, setTaskdata] = useState({
        taskname: "",
        description: "",
        priority: "Medium",
        status: "Pending",
        duedate: ""
    });

    const [loading, setLoading] = useState(false);

    const handlechange = (e) => {
        setTaskdata({
            ...taskdata,
            [e.target.name]: e.target.value
        });
    };

    const handlesubmit = async (e) => {
        e.preventDefault();

        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login first");
            return;
        }

        try {
            setLoading(true);

            const response = await API.post(
                "/api/tasks/createtask",
                taskdata,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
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

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">

            <form
                onSubmit={handlesubmit}
                className="w-full max-w-xl bg-white p-6 sm:p-8 rounded-2xl shadow-xl"
            >

                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    Create Task
                </h1>

                <p className="text-gray-500 mb-6">
                    Create a new task and set your deadline.
                </p>

                <div className="flex flex-col gap-4">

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
                            className="w-full border border-gray-300 p-3 mt-1 rounded-lg outline-none focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label className="font-medium text-gray-700">
                            Description
                        </label>

                        <textarea
                            name="description"
                            placeholder="Enter task description"
                            value={taskdata.description}
                            onChange={handlechange}
                            required
                            rows="4"
                            className="w-full border border-gray-300 p-3 mt-1 rounded-lg outline-none focus:border-blue-500 resize-none"
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        <div>
                            <label className="font-medium text-gray-700">
                                Priority
                            </label>

                            <select
                                name="priority"
                                value={taskdata.priority}
                                onChange={handlechange}
                                className="w-full border border-gray-300 p-3 mt-1 rounded-lg"
                            >
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                            </select>
                        </div>

                        <div>
                            <label className="font-medium text-gray-700">
                                Status
                            </label>

                            <select
                                name="status"
                                value={taskdata.status}
                                onChange={handlechange}
                                className="w-full border border-gray-300 p-3 mt-1 rounded-lg"
                            >
                                <option value="Pending">Pending</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Completed">Completed</option>
                            </select>
                        </div>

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
                            className="w-full border border-gray-300 p-3 mt-1 rounded-lg"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 rounded-lg transition cursor-pointer disabled:opacity-50"
                    >
                        {loading ? "Creating..." : "+ Create Task"}
                    </button>

                </div>

            </form>

        </div>
    );
}

export default Tasks;
