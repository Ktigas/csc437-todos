import { useState } from "react";
import { nanoid } from "nanoid";
import AddTaskForm from "./AddTaskForm";
import TodoItem from "./TodoItem";
import Modal from "./Modal";

const INITIAL_TASKS = [
  { id: "todo-0", name: "Eat", isComplete: true },
  { id: "todo-1", name: "Sleep", isComplete: false },
  { id: "todo-2", name: "Repeat", isComplete: false },
];

function App() {
  const [taskList, setTaskList] = useState(INITIAL_TASKS);
  const [isModalOpen, setIsModalOpen] = useState(false);

  function addTask(taskName) {
    const newTask = {
      id: nanoid(),
      name: taskName,
      isComplete: false,
    };
    setTaskList([...taskList, newTask]);
    setIsModalOpen(false); // close modal after add
  }

  function toggleTaskCompleted(id) {
    setTaskList(
      taskList.map((task) =>
        task.id === id
          ? { ...task, isComplete: !task.isComplete }
          : task
      )
    );
  }

  function deleteTask(id) {
    setTaskList(taskList.filter((task) => task.id !== id));
  }

  return (
    <main className="m-4">
      <button
        onClick={() => setIsModalOpen(true)}
        className="mb-4 bg-blue-500 text-white px-3 py-1 rounded
                   hover:bg-blue-600 active:bg-blue-700"
      >
        Add Task
      </button>

      <section>
        <h1 className="text-xl font-bold mb-2">To do</h1>
        <ul className="space-y-1">
          {taskList.map((task) => (
            <TodoItem
              key={task.id}
              id={task.id}
              name={task.name}
              isComplete={task.isComplete}
              onToggle={toggleTaskCompleted}
              onDelete={deleteTask}
            />
          ))}
        </ul>
      </section>

      <Modal
        headerLabel="Add Task"
        isOpen={isModalOpen}
        onCloseRequested={() => setIsModalOpen(false)}
      >
        <AddTaskForm onNewTask={addTask} />
      </Modal>
    </main>
  );
}

export default App;