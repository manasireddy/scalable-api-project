import { useState, useEffect } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });
  const [message, setMessage] = useState("");

  const fetchTasks = async () => {
    const res = await API.get("/tasks/");
    setTasks(res.data);
  };

  const createTask = async () => {
    try {
      await API.post("/tasks/", form);
      setForm({ title: "", description: "" });
      fetchTasks();
    } catch {
      setMessage("Error creating task");
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
    } catch {
      setMessage("Only admin can delete");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h2>Dashboard</h2>

      <button onClick={logout}>Logout</button>

      <h3>Create Task</h3>
      <input
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      /><br /><br />

      <input
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      /><br /><br />

      <button onClick={createTask}>Add Task</button>

      <h3>All Tasks</h3>
      {tasks.map((task) => (
        <div key={task.id} style={{ marginBottom: 10 }}>
          <b>{task.title}</b> - {task.description}
          <button
            onClick={() => deleteTask(task.id)}
            style={{ marginLeft: 10 }}
          >
            Delete
          </button>
        </div>
      ))}

      <p>{message}</p>
    </div>
  );
}

export default Dashboard;
