# 🎓 StudentPortal — Favourite Student List App

A modern, responsive React 19 application designed to manage a list of students and maintain a curated list of favourites. Built using Tailwind CSS for a premium design, React Router v7 for seamless client-side navigation, and React Context API coupled with LocalStorage for robust, persistent state management.

---

## 🌟 Key Features

- **Dynamic Student Directory**: View a list of enrolled students and quickly toggle their favourite status.
- **Dedicated Favourites Section**: A clean, focused view listing only your favourite students.
- **Persistent State**: Favourites are synced directly to browser `localStorage`, ensuring data persists across page refreshes.
- **Seamless Navigation**: Zero-reload client-side routing implemented with React Router.
- **Modern Responsive Design**: A beautifully structured dashboard styled with Tailwind CSS, supporting mobile and desktop views.

---

## 🛠️ Tech Stack & Architecture

- **Framework**: [React 19](https://react.dev)
- **Routing**: [React Router DOM v7](https://reactrouter.com)
- **State Management**: React Context API
- **Styling**: [Tailwind CSS](https://tailwindcss.com)
- **Storage**: Browser LocalStorage API

---

## 📂 Project Directory Structure

```text
favourite-student-list/
├── public/                  # Static assets and PWA manifest
├── src/
│   ├── Components/
│   │   ├── FavouriteList.jsx  # Favourites view component
│   │   ├── StudentContext.jsx # Global state provider & actions
│   │   └── StudentList.jsx    # General student list component
│   ├── App.js               # Router setup & layout
│   ├── index.css            # Tailwind directives & base styles
│   └── index.js             # React DOM entry point
├── package.json             # Project dependencies and npm scripts
└── README.md                # Documentation (this file)
```

---

## 🏗️ Core Implementation Details

### Global State Management
The application's state is encapsulated within [StudentContext.jsx](file:///f:/FSWD/React%20Files/favourite-student-list/src/Components/StudentContext.jsx). It defines the baseline student directory, holds the current list of favourites, and exports key actions:
- `addToFavourites(student)`: Safely adds a student to the favourites list if they are not already present.
- `removeFromFavourites(studentId)`: Removes a student from favourites.

State is kept in sync with the browser's storage using a `useEffect` hook:
```javascript
useEffect(() => {
  localStorage.setItem('favouriteStudents', JSON.stringify(favourites));
}, [favourites]);
```

### Component Breakdown
1. **[App.js](file:///f:/FSWD/React%20Files/favourite-student-list/src/App.js)**: Wraps the app in the `<StudentProvider>` context and orchestrates the `<Router>` logic with client-side navigation links.
2. **[StudentList.jsx](file:///f:/FSWD/React%20Files/favourite-student-list/src/Components/StudentList.jsx)**: Connects to the context, renders the primary student list directory, and provides interactive buttons to add/remove students to/from favourites.
3. **[FavouriteList.jsx](file:///f:/FSWD/React%20Files/favourite-student-list/src/Components/FavouriteList.jsx)**: Connects to the context and renders a curated list of favourited students, showing an empty state if no favourites exist.

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org) (v18+ recommended) installed on your system.

### Installation

1. Clone or navigate into the project directory:
   ```bash
   cd "f:\FSWD\React Files\favourite-student-list"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Launch the development server:
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

4. Build for production:
   ```bash
   npm run build
   ```
