// Conditional.jsx
import React from "react";
import "./Conditional.css";

function Conditional() {
  const tasks = [
    { id: "t1", title: "Learn React", completed: true },
    { id: "t2", title: "Do homework", completed: false },
    { id: "t3", title: "Buy groceries", completed: true },
    { id: "t4", title: "Clean room", completed: false },
    { id: "t5", title: "Practice coding", completed: true },
  ];

  // Filter only completed tasks
  const completedTasks = tasks.filter((task) => task.completed);

  return (
    <div className="task-card">
      <h2>Completed Tasks</h2>

      {completedTasks.length > 0 ? (
        <ul className="task-list">
          {completedTasks.map((task) => (
            <li key={task.id} className="task-item">
              {task.title}
            </li>
          ))}
        </ul>
      ) : (
        <p className="no-task">No completed tasks found.</p>
      )}
    </div>
  );
}

export default Conditional;
