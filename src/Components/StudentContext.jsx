import React, { createContext, useState, useEffect } from 'react';

export const StudentContext = createContext();

export const StudentProvider = ({ children }) => {
  const [students] = useState([
    { id: 1, name: "Alice Johnson", rollNo: "101" },
    { id: 2, name: "Bob Smith", rollNo: "102" },
    { id: 3, name: "Charlie Brown", rollNo: "103" },
    { id: 4, name: "Diana Prince", rollNo: "104" },
    { id: 5, name: "Evan Wright", rollNo: "105" },
  ]);

  // Initializing state directly from localStorage if it exists
  const [favourites, setFavourites] = useState(() => {
    const localData = localStorage.getItem('favouriteStudents');
    return localData ? JSON.parse(localData) : [];
  });

  // Sync state variations directly to localStorage on updates
  useEffect(() => {
    localStorage.setItem('favouriteStudents', JSON.stringify(favourites));
  }, [favourites]);

  const addToFavourites = (student) => {
    if (!favourites.some((fav) => fav.id === student.id)) {
      setFavourites([...favourites, student]);
    }
  };

  const removeFromFavourites = (id) => {
    setFavourites(favourites.filter((student) => student.id !== id));
  };

  return (
    <StudentContext.Provider value={{ students, favourites, addToFavourites, removeFromFavourites }}>
      {children}
    </StudentContext.Provider>
  );
};