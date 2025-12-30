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

  const last7Days = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toDateString();
  });

  const weeklySummary = last7Days.map(day => {
    const count = tasks.filter(
      t => t.done && t.date === day
    ).length;

    return { day, count };
  });

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      alert("Summary copied!");
    } catch {
      alert(summaryText);
    }
  };

  const summaryText =
    todayCompleted.length === 0
      ? "No tasks completed today."
      : `Today I completed ${todayCompleted.length} task(s).`;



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
        <h2>Daily Accomplishment Tracker</h2>
        <p>Track what you actually finish each day.</p>

        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="What did you complete?"

        />
        <button onClick={addTask} disabled={!title.trim()}>
          Add
        </button>

        {tasks.length === 0 ? (
          <p>No tasks yet. Add what you worked on today.</p>
        ) : (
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
        )}

      </div>
      <div>
        <h3>Today's Completed</h3>

        {todayCompleted.length === 0 ? (
          <p>No completed tasks yet today.</p>
        ) : (
          <>
            <p>Count: {todayCompleted.length}</p>
            <ul>
              {todayCompleted.map(task => (
                <li key={task.id}>{task.title}</li>
              ))}
            </ul>
          </>
        )}

      </div>
      <div>
        <h3>Last 7 Days</h3>
        <ul>
          {weeklySummary.map(d => (
            <li key={d.day}>
              {d.day}: {d.count} done
            </li>
          ))}
        </ul>

      </div>
    </div>



  );
}
