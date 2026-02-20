import { useState } from "react";

function AddTaskForm({ onNewTask }) {
  const [taskName, setTaskName] = useState("");

  function handleAddTask() {
    if (taskName.trim() === "") return;
    onNewTask(taskName);
    setTaskName("");
  }

  return (
    <div className="flex gap-2">
      <input
        type="text"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
        placeholder="New task name"
        aria-label="New task name"
        className="border border-gray-300 rounded px-2 py-1 flex-1"
      />

      <button
        onClick={handleAddTask}
        className="bg-blue-500 text-white px-3 py-1 rounded
                   hover:bg-blue-600 active:bg-blue-700"
      >
        Add Task
      </button>
    </div>
  );
}

export default AddTaskForm;