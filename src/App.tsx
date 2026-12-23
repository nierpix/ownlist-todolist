import { useState, useEffect } from 'react'
import { Routes, Route, useNavigate } from "react-router-dom";

import Home from "./pages/Home";
import Form from "./pages/Form";
import type { Task } from "./interfaces/Task";

import './App.css'

function App() {

  //Récupération des tâches sauvegardées
  const [tasks, setTasks] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem("tasks");

    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [nextId, setNextId] = useState<number>(() => {
    const savedTasks = localStorage.getItem("tasks");

    if (!savedTasks) return 1;

    const parsedTasks: Task[] = JSON.parse(savedTasks);

    return parsedTasks.length > 0 ? Math.max(...parsedTasks.map(task => task.id)) + 1 : 1;
  });

//Sauvegarde Automatique à chaque modification
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);
  
//Ajout d'une tâche
  const addTask = (title: string, description: string) => {
    const newTask: Task = {
      id: nextId,
      title: title,
      description: description,
      completed: false
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
    setNextId((prevId) => prevId + 1);
  };

//Supprime une tâche
  const deleteTask = (id: number) => {
    setTasks((prevTasks) =>
    prevTasks.filter((task) => task.id !== id)
  );
  };

//Change le statut
 const doneTask = (id: number) => {
  setTasks((prevTasks) =>
    prevTasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    )
  );
};

//Selection d'une tâche
  const navigate = useNavigate();
  const [taskToEdit, setTaskToEdit] = useState<Task | null >(null);

  const editTask = (id: number) => {
    const selectedTask = tasks.find((task) => task.id === id);

    if (!selectedTask) return;

    setTaskToEdit(selectedTask);
    navigate("/form");
  };

//Enregistrer une modification
  const updateTask = (id: number, title: string, description: string) => {
    setTasks((prevTasks) => 
      prevTasks.map((task) =>
        task.id === id
        ? {...task, title, description }
        : task
      )
    );
    
    setTaskToEdit(null);
    navigate("/");
  };

//Réinitialise Edit lorsqu'on cancel un Edit
  const cancelEdit = () => {
    setTaskToEdit(null);
    navigate("/");
  };

  return (
    <Routes>
      <Route path="/" element={
        <Home 
          tasks={tasks}
          deleteTask={deleteTask}
          doneTask={doneTask}
          editTask={editTask}
        />}
      />

      <Route path="/form" element={
        <Form 
          addTask={addTask}
          taskToEdit={taskToEdit}
          updateTask={updateTask}
          cancelEdit={cancelEdit}
        />}
      />
    </Routes>
  );
}

export default App
