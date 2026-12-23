☁️ Ownlist — Todo List

A modern and minimalist Todo List application built with React, TypeScript and Vite.

Ownlist helps you organize your daily tasks through a simple, clean and intuitive interface.

✨ Features
Create tasks — Add new tasks with a title and description.
Complete tasks — Mark tasks as completed or undo their status.
Delete tasks — Remove tasks from your list.
Edit tasks - Edit tasks title or description.
Local storage — Automatically save tasks in the browser using localStorage.
Task statistics — Track total, completed and remaining tasks.
Responsive design — Interface adapted to desktop and mobile devices.
🎨 Design

Ownlist uses a modern Glassmorphism UI with:

Pastel blue color palette.
Translucent cards and subtle blur effects.
Soft shadows and rounded corners.
Clean typography and minimalist components.
AI was used for design
🛠️ Technologies
React — UI library.
TypeScript — Static typing.
Vite — Development environment and build tool.
CSS3 — Styling and responsive design.
React Router — Navigation between pages.
LocalStorage — Local data persistence.
📁 Project Structure
text
src/
├── interfaces/
│   └── Task.ts
├── pages/
│   ├── Home.tsx
│   ├── Home.css
│   ├── Form.tsx
│   └── Form.css
├── App.tsx
├── App.css
├── index.css
└── main.tsx

🚀 Getting Started
Prerequisites

Make sure you have installed:

Node.js
npm
Installation

Clone the repository:

bash
git clone <YOUR_REPOSITORY_URL>


Navigate to the project directory:

bash
cd Ownlist


Install dependencies:

bash
npm install

Run locally

Start the development server:

bash
npm run dev


Open the URL displayed in your terminal, usually:

text
http://localhost:5173

Build for production
bash
npm run build

💾 Data Storage

Tasks are stored locally in the browser using localStorage.

This means:

Tasks remain available after refreshing the page.
No backend or database is required.
Data is specific to the browser and device being used.
🔮 Future Improvements
Add task categories.
Add due dates and priorities.
Filter tasks by status.
Add dark mode.
Improve animations and transitions.
👨‍💻 Author

Developed as a personal project to practice React and TypeScript.

Stay focused. Keep growing. ☁️
