import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { StudentProvider } from './Components/StudentContext.jsx';
import StudentList from './Components/StudentList.jsx';
import FavouriteList from './Components/FavouriteList.jsx';

function App() {
  return (
    <StudentProvider>
      <Router>
        <div className="min-h-screen bg-gray-100">
          {/* Navigation Bar */}
          <nav className="bg-slate-800 text-white p-4 shadow-md">
            <div className="max-w-4xl mx-auto flex justify-between items-center">
              <h1 className="text-xl font-bold tracking-wide text-blue-400">StudentPortal</h1>
              <div className="space-x-6">
                <Link to="/" className="hover:text-blue-400 transition font-medium">
                  Student List
                </Link>
                <Link to="/favourites" className="hover:text-blue-400 transition font-medium">
                  Favourites
                </Link>
              </div>
            </div>
          </nav>

          {/* Application Routes */}
          <main className="py-6">
            <Routes>
              <Route path="/" element={<StudentList />} />
              <Route path="/favourites" element={<FavouriteList />} />
            </Routes>
          </main>
        </div>
      </Router>
    </StudentProvider>
  );
}

export default App;