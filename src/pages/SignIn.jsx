// src/pages/SignIn.jsx
import { useState } from 'react';
import axios from '../api/axiosInstance';
import { setAuthData } from '../auth/authUtils';
import { useNavigate } from 'react-router-dom';

const SignIn = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/auth/signin', formData);
      console.log('Full response:', res.data);

      // Make sure these match your backend's JSON keys
      const token = res.data.accessToken; 
      const role = res.data.roles?.[0] || null;
      const id = res.data.id || res.data.userId; // adjust key name if needed
      const username = res.data.username;
      const email = res.data.email;

      if (!token) {
        console.error('Token is missing in response!');
        alert('Login failed: no token returned.');
        return;
      }

      // Store in localStorage using your authUtils helper
      setAuthData(token, role, id, username, email);

      console.log('Token stored in localStorage:', localStorage.getItem('token'));
      console.log('User info stored:', {
        id: localStorage.getItem('userId'),
        username: localStorage.getItem('username'),
        email: localStorage.getItem('email'),
        role: localStorage.getItem('role'),
      });

      navigate('/');
    } catch (err) {
      console.error('Login failed:', err.response?.data || err.message);
      alert('Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800 dark:text-white">
          Sign In
        </h2>

        {/* Username */}
        <div className="mb-4">
          <label className="block text-gray-700 dark:text-gray-300 mb-1">Username</label>
          <input
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Enter your username"
            required
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
          />
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="block text-gray-700 dark:text-gray-300 mb-1">Password</label>
          <input
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            type="password"
            required
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition duration-300"
        >
          Sign In
        </button>
      </form>
    </div>
  );
};

export default SignIn;
