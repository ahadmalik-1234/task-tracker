import React, { useState, useEffect } from "react";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    console.log("Tasks changed:", tasks);
  }, [tasks]);

  const addTask = () => {
    if (input === "") return;

    setTasks([
      ...tasks,
      { id: Date.now(), text: input, completed: false }
    ]);
    setInput("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <h1>Task Tracker</h1>

      <button onClick={() => setDarkMode(!darkMode)}>
        Toggle {darkMode ? "Light" : "Dark"} Mode
      </button>

      <br /><br />

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter task"
      />

      <button onClick={addTask}>Add</button>

      <TaskList tasks={tasks} toggleTask={toggleTask} />
    </div>
  );
}

export default App;