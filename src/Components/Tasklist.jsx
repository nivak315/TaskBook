export default function Tasklist({ tasks, toggleComplete, deleteTask }) {
  return (
    <div className="task-list">
      {tasks.length === 0 ? (
        <p className="no-tasks">No tasks available. Add some tasks!</p>
      ) : (
        tasks.map((tasks, index) => (
          <div key={index} className="task-item">
            <div className="task-info">
              <pre className={tasks.completed ? "completed" : ""}>
                {tasks.text} ({tasks.priority}, {tasks.category})
              </pre>
            </div>

            <div className="task-actions">
              <button
                onClick={() => toggleComplete(index)}
                className="complete-btn"
              >
                {tasks.completed ? "Undo" : "Complete"}
              </button>

              <button onClick={() => deleteTask(index)} className="delete-btn">
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
