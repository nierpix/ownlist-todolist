import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import type { Task } from "../interfaces/Task"

import "./Form.css"

interface FormProps {
    addTask: (title: string, description: string) => void;
    taskToEdit: Task | null;
    updateTask: (id: number, title: string, description: string) => void;
    cancelEdit: ()  => void;
}

function Form({ addTask, taskToEdit, updateTask, cancelEdit }: FormProps) {
    const[title, setTitle] = useState(taskToEdit?.title ?? "");
    const[description, setDescription] = useState(taskToEdit?.title ?? "");
    const navigate = useNavigate();

    const isEditing = taskToEdit !== null;

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (title.trim() === "") return;

        if (isEditing) {
          updateTask(taskToEdit.id, title, description);
        } else {
          addTask(title, description);
          navigate("/");
        }
    };

    return (
        <main className="form-page">

      <header className="form-header">
        <Link to="/" className="home-logo">
          <span className="logo-icon">✓</span>
          Ownlist.
        </Link>

        <span className="header-label">MY PERSONAL SPACE</span>
      </header>

      <section className="form-content">

        <button
          type="button"
          className="back-link"
          onClick={cancelEdit}
        >
          ← Back to my tasks
        </button>

        <div className="form-heading">
          <span className="form-label">{isEditing ? "EDIT TASK" : "NEW TASK"}</span>

          <h1>
            {isEditing ? (
              <>Make it<br /><span>better.</span></>
            ) : (
              <>What's on<br /><span>your mind ?</span></>
            )}
          </h1>

          <p>
            {isEditing
              ? "Update your task and keep moving forward."
              :  "Add something to your list and make it happen."
            }
          </p>
        </div>

        <form className="task-form" onSubmit={handleSubmit}>

          <div className="form-group">
            <label htmlFor="task-title">
              Task name
            </label>

            <input
              id="task-title"
              type="text"
              placeholder="Ex: Finish my React project..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="task-description">
                 Description
            <span className="optional-label">OPTIONAL</span>
            </label>

            <textarea
            id="task-description"
            placeholder="Add some details about your task..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            />
          </div>

          <div className="form-actions">

            <button
              type="button"
              className="cancel-button"
              onClick={cancelEdit}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="submit-button"
              disabled={!title.trim()}
            >
              {isEditing ? "Save changes" : <><span>+</span> Create task</>}
            </button>

          </div>

        </form>

        <div className="form-decoration">
          <span>✳</span>
          ONE STEP AT A TIME.
        </div>

      </section>

      <footer className="home-footer">
        <span>Ownlist. © 2026</span>
        <span>Stay focused. Keep growing.</span>
      </footer>

    </main>
    );
}

export default Form;