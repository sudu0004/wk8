import {
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";
import api from "../services/api";
const TaskContext = createContext(null);
export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await api.get("/tasks");
      setTasks(response.data.tasks);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load tasks."
      );
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);
  const addTask = async (taskData) => {
    const response = await api.post("/tasks", taskData);
    setTasks((previous) => [
      response.data.task,
      ...previous,
    ]);
  return response.data.task;
  };
  const updateTask = async (id, updates) => {
    const response = await api.patch(`/tasks/${id}`, updates);
    setTasks((previous) =>
      previous.map((task) =>
        task._id === id ? response.data.task : task
      )
    );
    return response.data.task;
  };
  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    setTasks((previous) =>
      previous.filter((task) => task._id !== id)
    );
  };
  const clearTasks = () => {
   setTasks([]);
    setError("");
  };
 return (
    <TaskContext.Provider
      value={{
        tasks,
        loading,
        error,
        fetchTasks,
        addTask,
        updateTask,
        deleteTask,
        clearTasks,
      }}
    >
      {/* Render child components inside the task provider. */}
      {children}
    </TaskContext.Provider>
  );
};
export const useTasks = () => {
  const context = useContext(TaskContext);

  if (!context) {
    throw new Error("useTasks must be used inside TaskProvider");
  }

  return context;
};
