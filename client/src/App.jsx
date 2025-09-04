//Import the tools needed from React and CSS file
import { useState, useEffect } from 'react';
import './index.css';

// Base URL for the API. We'll use a relative path since both the client and server
// will be running on localhost. In a production environment, this would be a full URL.
const API_BASE_URL = 'http://localhost:3001/api/habits';

function App() {
  const [habits, setHabits] = useState([]);
  const [newHabitName, setNewHabitName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Function to fetch all habits from the API
  const fetchHabits = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(API_BASE_URL);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setHabits(data);
    } catch (e) {
      setError(`Failed to fetch habits: ${e.message}`);
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch habits on initial component load
  useEffect(() => {
    fetchHabits();
  }, []);

  // Handle form submission to add a new habit
  const handleAddHabit = async (e) => {
    e.preventDefault();
    if (!newHabitName) return;

    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: newHabitName,
          completion_date: new Date().toISOString().split('T')[0], // Use a simple date format
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const addedHabit = await response.json();
      setHabits([...habits, addedHabit]);
      setNewHabitName('');
    } catch (e) {
      setError(`Failed to add habit: ${e.message}`);
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle habit deletion
  const handleDeleteHabit = async (id) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Filter out the deleted habit from the state
      setHabits(habits.filter(habit => habit.id !== id));
    } catch (e) {
      setError(`Failed to delete habit: ${e.message}`);
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Habit Tracker</h1>

        {/* Display loading and error messages */}
        {isLoading && <p className="text-center text-gray-500">Loading...</p>}
        {error && <p className="text-center text-red-500 font-bold">{error}</p>}

        {/* Form to add new habits */}
        <form onSubmit={handleAddHabit} className="mb-6 flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={newHabitName}
            onChange={(e) => setNewHabitName(e.target.value)}
            placeholder="Enter a new habit..."
            className="flex-grow p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="p-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors duration-200"
            disabled={isLoading}
          >
            Add Habit
          </button>
        </form>

        {/* List of habits */}
        {habits.length > 0 ? (
          <ul className="space-y-3">
            {habits.map(habit => (
              <li
                key={habit.id}
                className="flex items-center justify-between bg-gray-50 p-4 rounded-lg shadow-sm"
              >
                <div className="flex flex-col">
                  <span className="text-lg font-medium text-gray-700">{habit.name}</span>
                  <span className="text-sm text-gray-500 mt-1">
                    Completed on: {new Date(habit.completion_date).toLocaleDateString()}
                  </span>
                </div>
                <button
                  onClick={() => handleDeleteHabit(habit.id)}
                  className="text-red-500 hover:text-red-700 transition-colors duration-200"
                  disabled={isLoading}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3m-2 2h10" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-gray-500">No habits yet. Add one above!</p>
        )}
      </div>
    </div>
  );
}

export default App;