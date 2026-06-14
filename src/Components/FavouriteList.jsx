import React, { useContext } from 'react';
import { StudentContext } from './StudentContext';

const FavouriteList = () => {
  const { favourites, removeFromFavourites } = useContext(StudentContext);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">My Favourite Students</h2>
      
      {favourites.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <p className="text-gray-500 text-lg">No favourite students added yet.</p>
        </div>
      ) : (
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <ul className="divide-y divide-gray-200">
            {favourites.map((student) => (
              <li key={student.id} className="flex items-center justify-between p-4 hover:bg-gray-50 transition">
                <div>
                  <p className="text-lg font-medium text-gray-900">{student.name}</p>
                  <p className="text-sm text-gray-500">Roll No: {student.rollNo}</p>
                </div>
                <button
                  onClick={() => removeFromFavourites(student.id)}
                  className="px-4 py-2 bg-red-500 text-white text-sm font-semibold rounded hover:bg-red-600 transition"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default FavouriteList;