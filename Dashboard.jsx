import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTasks } from "../context/TaskContext";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

const Dashboard = () => {
 const { user, logout } = useAuth();
  const {
    tasks,
    loading,
    error,
    fetchTasks,
    addTask,
    updateTask,
    deleteTask,
    clearTasks,
  } = useTasks();


  const navigate = useNavigate();
  const [notice, setNotice] = useState("");
 useEffect(() => {
    fetchTasks().catch(() => {});
  }, [fetchTasks]);
  const handleLogout = () => {
    clearTasks();
    logout();
    navigate("/login");
  };
  const handleAdd = async (taskData) => {
    await addTask(taskData);
    setNotice("Task added successfully.");
  };

  const handleUpdate = async (id, updates) => {
    await updateTask(id, updates);
    setNotice("Task updated successfully.");
  };
  const handleDelete = async (id) => {
    await deleteTask(id);
    setNotice("Task deleted successfully.");
  };
  return (
    <main className="dashboard">
      {/* Display the dashboard title, welcome message, and logout button. */}
      <header className="dashboard-header">
        <div>
          <h1>My Task Dashboard</h1>
          {/* Display the logged-in user's name. */}
          <p>Welcome, {user?.name || "User"}!</p>
        </div>
        {/* Allow the user to log out of the application. */}
        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </header>
      {/* Display a success notification after task operations. */}
      {notice && (
        <div className="alert success" role="status">
          {notice}

          {/* Allow the user to dismiss the notification. */}
          <button
            type="button"
            className="close-notice"
            onClick={() => setNotice("")}
            aria-label="Dismiss notification"
          >
            ×
          </button>
        </div>
      )}
      {/* Display an error message if loading tasks fails. */}
      {error && (
        <div className="alert error" role="alert">
          {error}
          {/* Allow the user to retry loading tasks. */}
          <button
            type="button"
            className="close-notice"
            onClick={() => fetchTasks().catch(() => {})}
          >
            Retry
          </button>
        </div>
      )}
      {/* Main dashboard section containing the task form and task list. */}
      <section className="dashboard-content">
        {/* Display the form for creating new tasks. */}
        <TaskForm onAdd={handleAdd} />

        {/* Section for displaying all user tasks. */}
        <section className="task-section">
          <div className="section-heading">
            <h2>Your Tasks</h2>
            {/* Display the total number of tasks. */}
            <span>{tasks.length} tasks</span>
          </div>
          {/* Show loading placeholders while tasks are being retrieved. */}
          {loading ? (
            <div className="task-grid" aria-label="Loading tasks">
              {[1, 2, 3].map((item) => (
                <div className="skeleton-card" key={item}>
                  <div className="skeleton-line" />
                  <div className="skeleton-line short" />
                  <div className="skeleton-line" />
                </div>
              ))}
            </div>

          ) : tasks.length === 0 ? (
            <div className="empty-state">
              <h3>No tasks yet</h3>
              <p>Add your first task using the form.</p>
            </div>

          ) : (
            <div className="task-grid">
              {tasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onUpdate={handleUpdate}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </section>
      </section>
    </main>
  );
};

export default Dashboard;
