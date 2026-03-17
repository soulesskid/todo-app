import { useState } from "react";
import TodoList from "./components/TodoList";
import "./index.css";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Learn React" },
    { id: 2, title: "Build Todo App" },
  ]);

  const [newTask, setNewTask] = useState("");

  // Добавление задачи
  const addTask = () => {
    if (newTask.trim() === "") return;

    const task = {
      id: Date.now(),
      title: newTask,
    };

    setTasks([...tasks, task]);
    setNewTask("");
  };

  // Удаление задачи
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="app">
      <h1>Todo List</h1>

      <div className="input-section">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Enter new task"
        />
        <button onClick={addTask}>Add</button>
      </div>

      <TodoList tasks={tasks} onDelete={deleteTask} />
    </div>
  );
}

export default App;