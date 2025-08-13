import { Link, useNavigate } from 'react-router-dom';
import { clearAuthData, getRole } from '../auth/authUtils';
import { Moon, Sun, LogOut, Users } from 'lucide-react';
import { useState, useEffect } from 'react';

const Home = () => {
  const navigate = useNavigate();
  const role = getRole();

  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem('darkMode') === 'true'
  );

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  const handleLogout = () => {
    clearAuthData();
    navigate('/auth/signin');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 
      bg-gray-100 dark:bg-gray-900 transition-colors duration-500">
      
      {/* Theme toggle */}
      <button
        onClick={() => setDarkMode((prev) => !prev)}
        className="absolute top-5 right-5 p-2 rounded-full 
        bg-gray-200 dark:bg-gray-800 hover:scale-110 transition"
        title="Toggle Dark Mode"
      >
        {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-gray-700" />}
      </button>

      {/* Card */}
      <div
        className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg 
        text-center w-full max-w-lg transform transition-all duration-500 
        animate-fadeIn"
      >
        <h1 className="text-3xl font-bold mb-4 text-gray-800 dark:text-gray-100">
          Welcome to Employee Management
        </h1>

        <p className="mb-6 text-gray-600 dark:text-gray-300">
          You are logged in as <strong>{role}</strong>
        </p>

        <div className="flex justify-center gap-4 mb-4">
          <Link
            to="/employees"
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 
            text-white px-6 py-2 rounded-lg shadow transition-transform 
            hover:scale-105"
          >
            <Users size={18} /> View Employees
          </Link>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-500 hover:bg-red-600 
          text-white px-6 py-2 rounded-lg shadow transition-transform 
          hover:scale-105"
        >
          <LogOut size={18} /> Logout
        </button>
      </div>
    </div>
  );
};

export default Home;
