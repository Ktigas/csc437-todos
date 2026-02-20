import { useState } from "react";
import { nanoid } from "nanoid";
import AddTaskForm from "./AddTaskForm";
import TodoItem from "./TodoItem";

const INITIAL_TASKS = [
  { id: "todo-0", name: "Eat", isComplete: true },
  { id: "todo-1", name: "Sleep", isComplete: false },
  { id: "todo-2", name: "Repeat", isComplete: false },
];

function App() {
  const [taskList, setTaskList] = useState(INITIAL_TASKS);

  function addTask(taskName) {
    const newTask = {
      id: nanoid(),
      name: taskName,
      isComplete: false,
    };
    setTaskList([...taskList, newTask]);
  }

  function toggleTaskCompleted(id) {
    const updatedTasks = taskList.map((task) =>
      id === task.id
        ? { ...task, isComplete: !task.isComplete }
        : task
    );
    setTaskList(updatedTasks);
  }

  function deleteTask(id) {
    const updatedTasks = taskList.filter((task) => task.id !== id);
    setTaskList(updatedTasks);
  }

  return (
    <main className="m-4">
      <AddTaskForm onNewTask={addTask} />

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
    </main>
  );
}

export default App;