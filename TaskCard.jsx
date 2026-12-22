import { useState } from "react";
const TaskCard = ({ task, onUpdate, onDelete }) => {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(
    task.description || ""
  );
  const [dueDate, setDueDate] = useState(
    task.dueDate ? task.dueDate.slice(0, 10) : ""
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const handleUpdate = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
     await onUpdate(task._id, {
        title,
        description,
        dueDate: dueDate || null,
      });
      setEditing(false);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update task."
      );
    } finally {
      setSaving(false);
    }
  };
  const handleComplete = async () => {
    try {
      await onUpdate(task._id, {
        isCompleted: !task.isCompleted,
      });
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update task."
      );
    }
  };
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }
    try {
      await onDelete(task._id);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete task."
      );
    }
  };
  return (
    <article className={`task-card ${task.isCompleted ? "completed" : ""}`}>
      {/* Display an error message when an operation fails. */}
      {error && <div className="alert error">{error}</div>}
      {/* Show the editing form when editing is enabled. */}
      {editing ? (
        <form onSubmit={handleUpdate}>
          {/* Input field for editing the task title. */}
          <label htmlFor={`title-${task._id}`}>Task Title</label>
          <input
            id={`title-${task._id}`}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={100}
            required
          />
          {/* Text area for editing the task description. */}
          <label htmlFor={`description-${task._id}`}>Description</label>
          <textarea
            id={`description-${task._id}`}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
          {/* Date input for editing the task due date. */}
          <label htmlFor={`date-${task._id}`}>Due Date</label>
          <input
            id={`date-${task._id}`}
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
          />
          {/* Submit the updated task and show saving status. */}
          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </button>
          {/* Cancel editing and return to the task display. */}
          <button
            type="button"
            className="secondary-button"
            onClick={() => setEditing(false)}
          >
            Cancel
          </button>
        </form>
      ) : (
        <>
          {/* Display the task title and its current status. */}
          <div className="task-heading">
            <h3>{task.title}</h3>
            <span className={task.isCompleted ? "status done" : "status pending"}>
              {task.isCompleted ? "Completed" : "Pending"}
            </span>
          </div>
          {/* Display the task description or a default message. */}
          <p>{task.description || "No description provided."}</p>
          {/* Display the formatted due date or indicate that none exists. */}
          <p className="due-date">
            Due:{" "}
            {task.dueDate
              ? new Date(task.dueDate).toLocaleDateString()
              : "No due date"}
          </p>
          {/* Display buttons for completing, editing, and deleting the task. */}
          <div className="task-actions">
            {/* Change the task between completed and pending. */}
            <button type="button" onClick={handleComplete}>
              {task.isCompleted ? "Mark Pending" : "Complete"}
            </button>
            {/* Enable editing mode for the selected task. */}
            <button
              type="button"
              className="secondary-button"
              onClick={() => setEditing(true)}
            >
              Edit
            </button>

            {/* Request confirmation and delete the selected task. */}
            <button
              type="button"
              className="delete-button"
              onClick={handleDelete}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </article>
  );
};

export default TaskCard;
