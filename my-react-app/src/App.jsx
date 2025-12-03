import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, { id: Date.now(), text: task, done: false }]);
    setTask("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div className="container">
      <h1>To-Do List</h1>

      <div className="inputArea">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter a task..."
          className="input"
        />
        <button onClick={addTask} className="addBtn">Add</button>
      </div>

      <ul className="list">
        {tasks.map((t) => (
          <li key={t.id} className="listItem">
            <span
              onClick={() => toggleTask(t.id)}
              className={t.done ? "task done" : "task"}
            >
              {t.text}
            </span>

            <button onClick={() => deleteTask(t.id)} className="deleteBtn">
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
