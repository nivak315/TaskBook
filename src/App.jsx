import Taskform from "./Components/Taskform";
import Tasklist from "./Components/Tasklist";
import Progresstracker from "./Components/Progresstracker";
import { useEffect, useState } from "react";
import "./Style.css";

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  });

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const toggleComplete = (index) => {
    const updatedTasks = tasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  const clearTasks = () => {
    setTasks([]);
  };

  return (
    <div className="app">
      <header>
        <h1>TaskBook</h1>
        <p>Your Friendly Task Manager</p>
      </header>

      <Taskform addTask={addTask} />
      <Tasklist
        tasks={tasks}
        toggleComplete={toggleComplete}
        deleteTask={deleteTask}
      />

      <Progresstracker tasks={tasks} />
      {tasks.length > 0 && (
        <div className="cls-btn">
          <button onClick={clearTasks}>Clear All Tasks</button>
        </div>
      )}
    </div>
  );
}

export default App;
