import { useState } from "react";
const TaskForm = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!title.trim()) {
      setError("Task title is required.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      await onAdd({
        title: title.trim(),
        description: description.trim(),
        dueDate: dueDate || null,
      });
      setTitle("");
      setDescription("");
      setDueDate("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to create task."
      );
    } finally {
      setSaving(false);
    }
  };
  return (
    <form className="task-form" onSubmit={handleSubmit}>
      {/* Display the form heading. */}
      <h2>Add a New Task</h2>
      {/* Display an error message when task creation fails. */}
      {error && <div className="alert error">{error}</div>}
      {/* Label and input field for the task title. */}
      <label htmlFor="task-title">Task Title</label>
      <input
        id="task-title"
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        maxLength={100}
        placeholder="Enter task title"
        required
      />

      {/* Label and text area for the task description. */}
      <label htmlFor="task-description">Description</label>
      <textarea
        id="task-description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        placeholder="Describe your task"
        rows={3}
      />
      {/* Label and date input for the task due date. */}
      <label htmlFor="task-due-date">Due Date</label>
      <input
        id="task-due-date"
        type="date"
        value={dueDate}
        onChange={(event) => setDueDate(event.target.value)}
      />
      {/* Submit the form and display the current saving status. */}
      <button type="submit" disabled={saving}>
        {saving ? "Adding..." : "Add Task"}
      </button>
    </form>
  );
};

export default TaskForm;
