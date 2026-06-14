import React, { useContext } from 'react';
import { StudentContext } from './StudentContext';

const StudentList = () => {
  const { students, favourites, addToFavourites, removeFromFavourites } = useContext(StudentContext);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">All Students</h2>
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <ul className="divide-y divide-gray-200">
          {students.map((student) => {
            const isFav = favourites.some((fav) => fav.id === student.id);
            
            return (
              <li key={student.id} className="flex items-center justify-between p-4 hover:bg-gray-50 transition">
                <div>
                  <p className="text-lg font-medium text-gray-900">{student.name}</p>
                  <p className="text-sm text-gray-500">Roll No: {student.rollNo}</p>
                </div>
                {isFav ? (
                  <button
                    onClick={() => removeFromFavourites(student.id)}
                    className="px-4 py-2 bg-amber-100 text-amber-700 text-sm font-semibold rounded hover:bg-red-100 hover:text-red-700 transition"
                  >
                    Remove Favourite
                  </button>
                ) : (
                  <button
                    onClick={() => addToFavourites(student)}
                    className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded hover:bg-blue-700 transition"
                  >
                    Add to Favourite
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default StudentList;