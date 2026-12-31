import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("myTasks");
    if (savedTasks) {
      return JSON.parse(savedTasks);
    }
    return [];
  });
  const [filter, setFilter] = useState("all");

  // Save - Whenever tasks changes
  useEffect(() => {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask() {
    if (task === "") {
      alert("Please enter a task!");
      return;
    }
    const newTask = { text: task, completed: false };
    setTasks([...tasks, newTask]);
    setTask("");
  }

  function deleteTask(indexToDelete) {
    const newTasks = tasks.filter((t, index) => index !== indexToDelete);
    setTasks(newTasks);
  }

  function toggleComplete(indexToToggle) {
    const newTasks = tasks.map((t, index) => {
      if (index === indexToToggle) {
        return { ...t, completed: !t.completed };
      }
      return t;
    });
    setTasks(newTasks);
  }

  function editTask(indexToEdit) {
    const newText = prompt("Edit your task:", tasks[indexToEdit].text);
    if (newText === null || newText === "") {
      return;
    }
    const newTasks = tasks.map((t, index) => {
      if (index === indexToEdit) {
        return { ...t, text: newText };
      }
      return t;
    });
    setTasks(newTasks);
  }

  const filteredTasks = tasks.filter((t) => {
    if (filter === "all") return true;
    if (filter === "pending") return t.completed === false;
    if (filter === "completed") return t.completed === true;
    return true;
  });

  const pendingCount = tasks.filter((t) => t.completed === false).length;

  return (
    <div className="app">
      <div className="container">
        <h1>TaskFlow</h1>
        <p>Smart Task Manager</p>

        <p>You have {pendingCount} pending tasks</p>

        <div className="input-row">
          <input
            type="text"
            placeholder="Enter your task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button className="add-btn" onClick={addTask}>
            Add Task
          </button>
        </div>

        <div className="filter-row">
          <button onClick={() => setFilter("all")}>All</button>
          <button onClick={() => setFilter("pending")}>Pending</button>
          <button onClick={() => setFilter("completed")}>Completed</button>
        </div>

        <div className="task-list">
          {filteredTasks.map((t, index) => (
            <div className="task-card" key={index}>
              <span
                style={{ textDecoration: t.completed ? "line-through" : "none" }}
                onClick={() => toggleComplete(index)}
              >
                {t.text}
              </span>
              <div>
                <button className="complete-btn" onClick={() => toggleComplete(index)}>
                  {t.completed ? "Undo" : "Done"}
                </button>
                <button className="edit-btn" onClick={() => editTask(index)}>
                  Edit
                </button>
                <button className="delete-btn" onClick={() => deleteTask(index)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;