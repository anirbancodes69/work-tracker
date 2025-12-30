import { useState, useEffect } from "react";

export default function App() {

  const today = new Date().toDateString();

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [title, setTitle] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);


  const todayCompleted = tasks.filter(
    task => task.done && task.date === today
  );


  const addTask = () => {
    if (!title.trim()) return;
    setTasks([
      ...tasks,
      { id: Date.now(), title, done: false, date: new Date().toDateString() }
    ]);
    setTitle("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, done: !t.done } : t
    ));
  };

  return (
    <div style={{ padding: 20 }}>

      <div>
        <h2>Daily Work Tracker</h2>
        <p>Track what you finish today.</p>

        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="What did you work on?"
        />
        <button onClick={addTask} disabled={!title.trim()}>
          Add
        </button>

        <ul>
          {tasks.map(task => (
            <li key={task.id}>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
              />
              {task.title}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3>Today's Completed</h3>
        <p>Count: {todayCompleted.length}</p>

        <ul>
          {todayCompleted.map(task => (
            <li key={task.id}>{task.title}</li>
          ))}
        </ul>
      </div>
    </div>



  );
}
