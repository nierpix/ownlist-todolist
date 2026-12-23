import { Link } from "react-router-dom";
import type { Task } from "../interfaces/Task";
import "./Home.css";

interface HomeProps {
    tasks: Task[];
    deleteTask: (id: number) => void;
    doneTask: (id: number) => void;
    editTask: (id: number) => void;
}


function Home({ tasks,deleteTask, doneTask, editTask }: HomeProps) {

    const completedTasks = tasks.filter((task) => task.completed).length;
    
    const remainingTasks = tasks.length - completedTasks;

    return (
        <main className="home-container">

      {/* HEADER */}
      <header className="home-header">
        <Link to="/" className="home-logo">
          <span className="logo-icon">✓</span>
          Ownlist.
        </Link>

        <span className="header-label">
          MY PERSONAL SPACE
        </span>
      </header>

      {/* WELCOME */}
      <section className="welcome-section">
        <div>
          <span className="welcome-label">
            YOUR PRODUCTIVITY SPACE
          </span>

          <h1>
            Make today<br />
            <span>count.</span>
          </h1>

          <p>
            Organize your day, one task at a time.
          </p>
        </div>

        <div className="welcome-decoration">✳</div>
      </section>

      {/* STATISTICS */}
      <section className="stats-container">

        <div className="stat-card">
          <span>TOTAL TASKS</span>
          <strong>{tasks.length}</strong>
        </div>

        <div className="stat-card">
          <span>COMPLETED</span>
          <strong>{completedTasks}</strong>
        </div>

        <div className="stat-card stat-highlight">
          <span>REMAINING</span>
          <strong>{remainingTasks}</strong>
        </div>

      </section>

      {/* TASKS */}
      <section className="tasks-section">

        <div className="tasks-header">
          <div>
            <h2>My tasks</h2>
            <p>You have {remainingTasks} tasks to complete.</p>
          </div>

          <Link to="/form" className="add-task-button">
            <span>+</span> Add a task
          </Link>
        </div>

        <div className="task-list">

          {tasks.length === 0 ? (

            <div className="empty-state">
              <span>☁</span>
              <h3>No tasks yet</h3>
              <p>Start by adding your first task.</p>
            </div>

          ) : (

            tasks.map((task) => (

              <article className="task-card" key={task.id}>

                <div className={`task-check ${task.completed ? "checked" : ""}`}>
                  {task.completed && "✓"}
                </div>

                <div className="task-info">
                  <h3 className={task.completed ? "task-completed" : ""}>
                    {task.title}
                  </h3>

                  <span className={`task-status ${task.completed ? "status-done" : ""}`}>
                    {task.completed ? "Completed" : "In progress"}
                  </span>
                </div>

                <div className="task-actions">

                  <button
                    className={`done-button ${task.completed ? "undo-button" : ""}`}
                    onClick={() => doneTask(task.id)}
                  >
                    {task.completed ? "Undo" : "Done"}
                  </button>

                  <button
                    className="delete-task-button"
                    onClick={() => deleteTask(task.id)}
                    aria-label={`Delete ${task.title}`}
                  >
                    x
                  </button>

                  <button 
                    className={`edit-task-button`}
                    onClick={() => editTask(task.id)}
                  >
                    Edit
                  </button>
                </div>

              </article>

            ))

          )}

        </div>

      </section>

      {/* FOOTER */}
      <footer className="home-footer">
        <span>Ownlist. © 2026</span>
        <span>Stay focused. Keep growing.</span>
      </footer>

    </main>
    );
}

export default Home;